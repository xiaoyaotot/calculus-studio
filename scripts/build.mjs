import { cp, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { micromark } from 'micromark';
import { math, mathHtml } from 'micromark-extension-math';
import '../src/components.js';
import '../src/linear-visuals.js';
import { buildPractice } from './practice.mjs';
import { searchPassages } from './search-passages.mjs';
import { renderDerivation } from './derivation.mjs';

const contentRoot = new URL('../content/', import.meta.url);
const output = new URL('../dist/', import.meta.url);
const markdownOptions = {
  extensions: [math()],
  htmlExtensions: [mathHtml({ throwOnError: true, trust: false })],
};

function renderMarkdown(source) {
  return micromark(source, markdownOptions);
}

function inlineMarkdown(source) {
  return renderMarkdown(source).replace(/^<p>([\s\S]*)<\/p>$/u, '$1');
}

function titles(en, zh) {
  return { en: inlineMarkdown(en), zh: inlineMarkdown(zh) };
}

const blockKinds = new Set(['why', 'rule', 'steps', 'boundary', 'proof', 'check']);
const chineseBody = /<details class="lesson-chinese">\s*<summary>Show Chinese \/ 显示中文<\/summary>\s*([\s\S]+?)<\/details>/u;

function markdownBody(source) {
  return renderMarkdown(source.replace(/<!--[\s\S]*?-->/gu, '').trim());
}

const languageLabels = {
  lesson: ['讲解语言', '中文讲解', '英文讲解'],
  question: ['题干语言', '中文题干', '英文题干'],
  answer: ['解析语言', '中文解析', '英文解析'],
};

function solutionBody(source, lang) {
  const sections = /^\s*\*\*(思路|Approach)\*\*\s*([\s\S]*?)\s*^\*\*(解答|证明|Solution|Proof)\*\*\s*([\s\S]+)$/mu.exec(source);
  if (!sections) return '<div class="solution-steps derivation-flow">' + renderDerivation(source, lang, markdownBody) + '</div>';
  const [, hintTitle, hint, title, steps] = sections;
  return '<div class="solution-guidance"><strong>' + hintTitle + '</strong>' + markdownBody(hint) + '</div>' +
    '<details class="solution-derivation" open><summary>' + title + '</summary><div class="solution-steps derivation-flow">' +
    renderDerivation(steps, lang, markdownBody) + '</div></details>';
}

function bilingualPanels({ chinese, english }, id, type, initial = 'zh', body = markdownBody) {
  const [group, zhLabel, enLabel] = languageLabels[type];
  const languages = [
    { code: 'zh', lang: 'zh-CN', label: zhLabel, source: chinese },
    { code: 'en', lang: 'en', label: enLabel, source: english },
  ];
  return `<div class="lesson-languages" data-lesson-languages>
    <div class="lesson-language-controls" role="group" aria-label="${group}">
      ${languages.map(({ code, label }) => `<button type="button" class="button small lesson-language-button"
        data-toggle-lesson-language aria-expanded="${code === initial}" aria-controls="${id}-${code}">${label}</button>`).join('')}
    </div>
    <div class="lesson-language-panels">${languages.map(({ code, lang, source }) =>
      `<div class="lesson-language-panel" id="${id}-${code}" lang="${lang}"${code === initial ? '' : ' hidden'}>${type === 'answer' ? solutionBody(source, code) : body(source, code)}</div>`).join('')}
    </div></div>`;
}

function splitBilingual(source, context) {
  const chinese = chineseBody.exec(source);
  if (!chinese || !source.slice(0, chinese.index).trim()) throw new Error('Incomplete bilingual content: ' + context);
  return {
    english: source.slice(0, chinese.index),
    chinese: chinese[1],
    tail: source.slice(chinese.index + chinese[0].length).trim(),
  };
}

function parseBlocks(source, id, componentIds) {
  const markers = [...source.matchAll(/^<!-- site:block ([a-z]+) -->[ \t]*$/gmu)];
  const components = [];
  const passages = [];
  let checks = 0;
  if (!markers.length) throw new Error('No teaching blocks for ' + id);
  const html = markers.map((marker, index) => {
    const kind = marker[1];
    const raw = source.slice(marker.index + marker[0].length, markers[index + 1]?.index).trim();
    const heading = /^#{4,5} (.+)\n/u.exec(raw);
    if (!blockKinds.has(kind) || !heading) throw new Error('Invalid block ' + kind + ' in ' + id);
    const contents = splitBilingual(raw.slice(heading[0].length), id + '/' + kind);
    const { english, chinese, tail } = contents;
    const chineseTitle = /^\*\*(.+?)\*\*[ \t]*\n(?:[ \t]*\n)+/u.exec(chinese);
    if (!chineseTitle) throw new Error('Missing Chinese block heading in ' + id + '/' + kind);
    if (kind !== 'check') passages.push(...searchPassages(chinese.slice(chineseTitle[0].length), 'zh', kind),
      ...searchPassages(english, 'en', kind));
    const blockId = `lesson-${id}-${index}`;
    const figures = [...english.matchAll(/<!-- site:component\s+([\s\S]*?)-->/gu)].map((match) => {
      const spec = JSON.parse(match[1]);
      if (componentIds.has(spec.id) || !['after-current-paragraph', kind].includes(spec.mount) || !spec.behavior || !spec.fallback) {
        throw new Error('Invalid or duplicate component ' + spec.id);
      }
      componentIds.add(spec.id);
      components.push({ id: spec.id, data: spec.data, a11y: spec.a11y });
      return globalThis.notebookComponents.staticFigure(spec);
    });
    for (const match of english.matchAll(/<!-- site:(visual|illustration)\s+([\s\S]*?)-->/gu)) {
      const spec = JSON.parse(match[2]);
      if (!/^[a-z][a-z0-9-]*$/u.test(spec.id) || componentIds.has(spec.id) || spec.lessonId !== id ||
          spec.mountBlock !== kind || !spec.data || !spec.staticText?.zh || !spec.staticText?.en) {
        throw new Error('Invalid lesson visualization in ' + id);
      }
      componentIds.add(spec.id);
      const supplemental = match[1] === 'illustration';
      const component = { ...spec, supplemental };
      components.push(component);
      const reference = globalThis.linearAlgebraVisuals.staticFigure(component);
      figures.push(`<div data-component="${spec.id}"${supplemental ? ' data-illustration' : ''}>${reference}</div>`);
    }
    let answer = '';
    if (kind === 'check') {
      checks++;
      const solution = /^<details class="lesson-answer">\s*<summary>Show solution \/ 查看解析<\/summary>\s*([\s\S]+)<\/details>$/u.exec(tail);
      if (!solution) throw new Error('Missing closed self-check answer for ' + id);
      const solutionContents = splitBilingual(solution[1], id + '/answer');
      if (solutionContents.tail) throw new Error('Unexpected content after Chinese answer for ' + id);
      answer = `<details class="lesson-answer"><summary>查看解析 / Show solution</summary>
        ${bilingualPanels(solutionContents, blockId + '-answer', 'answer', null)}</details>`;
    } else if (tail) {
      throw new Error('Unexpected content after Chinese explanation in ' + id + '/' + kind);
    }
    const body = kind === 'steps' || kind === 'proof'
      ? (source, lang) => '<div class="derivation-flow">' + renderDerivation(source, lang, markdownBody) + '</div>'
      : markdownBody;
    return `<section class="lesson-block lesson-${kind}" aria-labelledby="${blockId}-title">
      <h2 class="lesson-block-title" id="${blockId}-title"><span lang="zh-CN">${inlineMarkdown(chineseTitle[1])}</span>
        <span class="title-en" lang="en">${inlineMarkdown(heading[1])}</span></h2>
      ${bilingualPanels({ english, chinese: chinese.slice(chineseTitle[0].length) }, blockId, kind === 'check' ? 'question' : 'lesson', 'zh', body)}
      ${figures.join('\n')}${answer}</section>`;
  }).join('\n');
  if (checks !== 1) throw new Error('Expected one self-check for ' + id);
  return { html, components, passages };
}

function parseOutline(source) {
  if (!/^<!-- site:handoff\s+[\s\S]+?-->$/mu.test(source)) throw new Error('Missing site handoff in course outline.');
  const chapters = [];
  const numbers = new Set();
  for (const line of source.split(/\r?\n/u)) {
    const chapter = /^### 第 (\d+) 章 (.+?) \/ (.+)$/u.exec(line);
    if (chapter) {
      const [, number, english, chinese] = chapter;
      if (numbers.has(number)) throw new Error('Duplicate chapter ' + number);
      numbers.add(number);
      chapters.push({ number, title: titles(english, chinese), sections: [] });
      continue;
    }
    const currentChapter = chapters.at(-1);
    const currentSection = currentChapter?.sections.at(-1);
    if (!/^\s*- \d/u.test(line)) continue;
    const match = /^\s*- (\d+\.\d+(?:\.\d+)?)(\\\*)? (.+?) \/ (.+)$/u.exec(line);
    if (!match) throw new Error('Invalid outline entry: ' + line);
    const [, number, star, english, chinese] = match;
    if (numbers.has(number)) throw new Error('Duplicate outline entry ' + number);
    numbers.add(number);
    const entry = { number, title: titles(english, chinese), starred: Boolean(star) };
    const parent = number.slice(0, number.lastIndexOf('.'));
    if (parent === currentChapter?.number) {
      currentChapter.sections.push({ ...entry, subsections: [] });
    } else {
      if (parent !== currentSection?.number) throw new Error('Missing outline parent for ' + number);
      currentSection.subsections.push(entry);
    }
  }
  if (!chapters.length) throw new Error('The course outline is empty.');
  return chapters;
}

function parseChapter(source, chapter, file, componentIds) {
  const positions = new Map();
  for (const section of chapter.sections) {
    positions.set(section.number, section.number);
    for (const subsection of section.subsections) positions.set(subsection.number, section.number);
  }

  const text = source.replace(/\r\n/gu, '\n');
  const anchors = [...text.matchAll(/^<a id="([a-z][a-z\d-]*)"><\/a>[ \t]*$/gmu)];
  const linkedTopics = [...text.slice(0, anchors[0]?.index)
    .matchAll(/^[ \t]*- \[.+\]\(#([a-z][a-z\d-]*)\)[ \t]*$/gmu)].map((match) => match[1]);
  const seenSections = new Set();
  const tasks = [];
  let outlineNumber;
  for (const [index, anchor] of anchors.entries()) {
    const [, id] = anchor;
    const block = text.slice(anchor.index + anchor[0].length, anchors[index + 1]?.index).trim();
    if (id.startsWith('section-')) {
      outlineNumber = id.slice('section-'.length).replaceAll('-', '.');
      if (!positions.has(outlineNumber) || seenSections.has(outlineNumber) ||
          !block.replace(/^#{2,3} /u, '').startsWith(outlineNumber + ' ')) {
        throw new Error('Invalid directory anchor ' + id + ' in ' + file);
      }
      seenSections.add(outlineNumber);
      continue;
    }

    const sectionNumber = positions.get(outlineNumber);
    const heading = /^#{3,4} (.+?) \/ (.+)\n/u.exec(block);
    const body = heading && block.slice(heading[0].length);
    const directive = body && /<!-- site:lesson\s+([\s\S]*?)-->/u.exec(body);
    if (!sectionNumber || !directive || !/^[a-z][a-z\d]*(?:-[a-z\d]+)*$/u.test(id)) {
      throw new Error('Invalid bilingual topic ' + id + ' in ' + file);
    }
    const lesson = JSON.parse(directive[1]);
    if (lesson.id !== id || lesson.status !== 'deep' || !Number.isInteger(lesson.phase) || !Array.isArray(lesson.prerequisites)) {
      throw new Error('Invalid lesson metadata for ' + id);
    }
    if (lesson.aliases !== undefined && (!Array.isArray(lesson.aliases) ||
        lesson.aliases.some((name) => typeof name !== 'string' || !name.trim()))) {
      throw new Error('Invalid former topic title for ' + id);
    }
    const lecture = parseBlocks(body.slice(directive.index + directive[0].length), id, componentIds);
    tasks.push({ id, sectionNumber, outlineNumber, title: titles(heading[1], heading[2]), lecture,
      prerequisites: lesson.prerequisites, ...(lesson.aliases?.length ? { aliases: lesson.aliases } : {}) });
  }
  if (seenSections.size !== positions.size || tasks.length !== linkedTopics.length ||
      tasks.some((task, index) => task.id !== linkedTopics[index])) {
    throw new Error('Directory or topic index does not match the lecture anchors in ' + file);
  }
  return tasks;
}

const serialize = (value) => JSON.stringify(value).replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029');

async function buildCourse(listing) {
  const content = new URL(listing.id + '/', contentRoot);
  const courseOutput = new URL('courses/' + listing.id + '/', output);
  const [metadata, outline, chapterFiles, resourceSource, aliasSource] = await Promise.all([
    readFile(new URL('course.json', content), 'utf8'),
    readFile(new URL('outline.md', content), 'utf8'),
    readdir(new URL('chapters/', content)),
    readFile(new URL('resources.json', content), 'utf8'),
    readFile(new URL('title-aliases.json', content), 'utf8'),
  ]);

  const details = { ...JSON.parse(metadata), name: listing.name };
  if (details.id !== listing.id) throw new Error('Course ID mismatch in ' + listing.id);
  const chapters = parseOutline(outline);
  const componentIds = new Set();
  if (listing.printedOutline) {
    const printed = JSON.parse(await readFile(new URL('textbook-outline.json', content), 'utf8'));
    const entries = chapters.flatMap((chapter) => [chapter, ...chapter.sections.flatMap((section) => [section, ...section.subsections])]);
    if (entries.length !== Object.keys(printed).length) throw new Error('Printed outline has extra or missing entries');
    for (const entry of entries) {
      const reference = printed[entry.number];
      if (!Number.isInteger(reference?.page) || reference.page < 1 || !reference.originalEn?.trim()) {
        throw new Error('Invalid textbook reference at ' + entry.number);
      }
      entry.printed = reference;
    }
  }
  const sources = new Map();
  for (const file of chapterFiles.filter((name) => name.endsWith('.md'))) {
    const source = await readFile(new URL('chapters/' + file, content), 'utf8');
    const number = /^# Chapter (\d+) /u.exec(source)?.[1];
    if (!chapters.some((chapter) => chapter.number === number) || sources.has(number)) {
      throw new Error('Invalid or duplicate chapter source: ' + file);
    }
    sources.set(number, { source, file });
  }
  const tasks = chapters.flatMap((chapter) => {
    const input = sources.get(chapter.number);
    if (!input) throw new Error('Missing lecture for chapter ' + chapter.number);
    const introduction = /^# [^\n]+\n+\[[^\n]+\]\([^\n]+\)\n+([\s\S]*?)^## /mu.exec(input.source.replaceAll('\r\n', '\n'))?.[1];
    if (introduction && chineseBody.test(introduction)) {
      chapter.introduction = bilingualPanels(splitBilingual(introduction, input.file), listing.id + '-intro-' + chapter.number, 'lesson');
    }
    return parseChapter(input.source, chapter, input.file, componentIds);
  });
  const tasksById = new Map(tasks.map((task) => [task.id, task]));
  if (!tasks.length || tasksById.size !== tasks.length) throw new Error('Empty or duplicate learning task list.');
  for (const task of tasks) {
    for (const prerequisite of task.prerequisites) {
      if (!tasksById.has(prerequisite) || prerequisite === task.id) {
        throw new Error('Invalid prerequisite for ' + task.id + ': ' + prerequisite);
      }
    }
  }
  const resources = JSON.parse(resourceSource);
  const resourceScopes = new Set(['course', ...chapters.map((chapter) => chapter.number)]);
  const resourceUrls = new Set();
  for (const [scope, items] of Object.entries(resources)) {
    if (!resourceScopes.has(scope) || !Array.isArray(items)) throw new Error('Invalid resource group: ' + scope);
    for (const item of items) {
      if (!['title', 'source', 'format', 'language', 'note', 'url'].every((key) => typeof item[key] === 'string' && item[key].trim())) {
        throw new Error('Missing learning resource information in ' + scope);
      }
      const url = new URL(item.url);
      if (url.protocol !== 'https:' || url.username || url.password || resourceUrls.has(url.href)) {
        throw new Error('Invalid or duplicate learning resource URL: ' + item.url);
      }
      resourceUrls.add(url.href);
      if (item.topics !== undefined && (!Array.isArray(item.topics) ||
          item.topics.some((id) => tasksById.get(id)?.sectionNumber.split('.')[0] !== scope))) {
        throw new Error('Invalid learning resource topic for ' + item.title);
      }
    }
  }
  const sheets = listing.practice
    ? await buildPractice(chapters, tasksById, bilingualPanels, courseOutput, content, details)
    : {};
  const titleAliases = JSON.parse(aliasSource);
  const searchableIds = new Set(tasksById.keys());
  for (const chapter of chapters) {
    searchableIds.add(chapter.number);
    for (const section of chapter.sections) {
      searchableIds.add(section.number);
      for (const subsection of section.subsections) searchableIds.add(subsection.number);
    }
  }
  for (const [id, original] of Object.entries(titleAliases)) {
    if (!searchableIds.has(id) || typeof original !== 'string' || !original.trim()) {
      throw new Error('Invalid original English title for ' + id);
    }
  }
  await mkdir(new URL('lectures/', courseOutput), { recursive: true });
  await mkdir(new URL('search/', courseOutput), { recursive: true });
  const search = Object.fromEntries(tasks.map(t => [t.id, t.lecture.passages]));
  await writeFile(new URL('search/body.js', courseOutput),
    `(globalThis.notebookChunks ??= {})[${serialize(listing.id + '/search/body')}] = ${serialize(search)};\n`);
  await Promise.all(chapters.map(({ number }) => {
    const lectures = Object.fromEntries(tasks.filter((task) => task.sectionNumber.startsWith(number + '.'))
      .map(({ id, lecture: { html, components } }) => [id, { html, components }]));
    const key = listing.id + '/lectures/' + number;
    return writeFile(new URL('lectures/' + number + '.js', courseOutput),
      `(globalThis.notebookChunks ??= {})[${serialize(key)}] = ${serialize(lectures)};\n`);
  }));
  const sectionCount = chapters.reduce((total, chapter) => total + chapter.sections.length, 0);
  const illustrations = tasks.flatMap((task) => task.lecture.components).filter((spec) => spec.supplemental).length;
  console.log(`${listing.name}: ${chapters.length} 章，${sectionCount} 节，${tasks.length} 个双语单元，${componentIds.size - illustrations} 份原稿图表，${illustrations} 幅补充插图。`);
  return { ...details, subject: listing.subject, english: listing.english, summary: listing.summary,
    cover: listing.cover, exampleSearch: listing.exampleSearch, chapters, resources, ...sheets, titleAliases,
    tasks: tasks.map(({ lecture, ...task }) => task) };
}

const listings = JSON.parse(await readFile(new URL('courses.json', contentRoot), 'utf8'));
if (new Set(listings.map(({ id }) => id)).size !== listings.length ||
    listings.some(({ id }) => !/^[a-z][a-z0-9-]*$/u.test(id))) throw new Error('Invalid course catalog');
const courses = await Promise.all(listings.map(buildCourse));
const katexDist = new URL('../node_modules/katex/dist/', import.meta.url);
await mkdir(new URL('math/', output), { recursive: true });
await Promise.all([
  cp(new URL('../src/', import.meta.url), output, { recursive: true }),
  cp(new URL('katex.min.css', katexDist), new URL('math/katex.min.css', output)),
  cp(new URL('katex.min.js', katexDist), new URL('math/katex.min.js', output)),
  cp(new URL('fonts/', katexDist), new URL('math/fonts/', output), { recursive: true }),
  cp(new URL('../node_modules/katex/LICENSE', import.meta.url), new URL('math/LICENSE', output)),
  writeFile(new URL('course.js', output), 'globalThis.mathCourses = ' + serialize(courses) + ';\n'),
]);
