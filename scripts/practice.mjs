import { mkdir, readFile, writeFile } from 'node:fs/promises';

const sourceDir = new URL('../content/calculus/practice/', import.meta.url);
const readJson = async (name) => JSON.parse(await readFile(new URL(name, sourceDir), 'utf8'));
const kinds = [['填空题', 6], ['计算题', 10], ['综合解答题', 4]];
const numerals = ['一', '二', '三', '四', '五', '六'];
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function examSheet(chapter, title, sections) {
  return `<div class="exam-toolbar" aria-label="本卷工具">
      <div class="exam-language" role="group" aria-label="整卷题干语言"><span>题干</span>
        <button type="button" data-exam-lang="zh" aria-pressed="true">中文</button>
        <button type="button" data-exam-lang="en" aria-pressed="false" lang="en">English</button>
      </div>
      <div class="exam-actions"><button type="button" data-exam-tools aria-pressed="false">解析与出处</button>
        <button type="button" data-print-exam>打印本卷</button></div>
    </div>
    <article class="exam-paper" aria-labelledby="exam-title-${chapter}">
      <header class="exam-header">
        <div class="exam-running-head"><span>微积之间</span><span>高等数学（上册）</span></div>
        <h2 id="exam-title-${chapter}">第${numerals[Number(chapter) - 1]}章<span class="exam-title-gap"> </span>${title.zh}</h2>
        <p class="exam-subtitle">章节训练卷</p>
      </header>
      ${sections.join('')}
      <footer class="exam-footer"><span>题源 · 《大邮数学集》1.5.0</span><a href="https://pub.fa-555.com/bump-1.5.0#page=7" target="_blank" rel="noopener noreferrer">编者署名及许可</a></footer>
    </article>`;
}

export async function buildPractice(chapters, tasks, bilingualPanels, output) {
  const papers = new Map((await readJson('papers.json')).map((paper) => [paper.id, paper]));
  const byChapter = {};
  const seen = new Set();
  const folder = new URL('practice/', output);
  await mkdir(folder, { recursive: true });

  for (const { number: chapter, title } of chapters) {
    const entries = await readJson(chapter.padStart(2, '0') + '.json');
    const ids = [];
    const sections = [];
    for (const [kind, count] of kinds) {
      const group = entries.filter((entry) => entry.kind === kind);
      if (group.length !== count) throw new Error(`第 ${chapter} 章${kind}需要 ${count} 题，现有 ${group.length} 题`);
      const exercises = [];
      for (const entry of group) {
        const { paper, number, page, topics, prompt, promptEn, answer, answerEn } = entry;
        const source = papers.get(paper);
        if (!source || !Number.isInteger(page) || page < source.firstPage || page > source.lastPage ||
            ![number, prompt, promptEn, answer, answerEn].every((v) => typeof v === 'string' && v.trim()) ||
            !Array.isArray(topics) || !topics.length || topics.some((t) => !tasks.has(t)) ||
            tasks.get(topics[0]).sectionNumber.split('.')[0] !== chapter) {
          throw new Error(`Invalid exercise in chapter ${chapter}: ${paper} ${number}`);
        }
        const label = number.normalize('NFKC').replace(/\s+/gu, '');
        const id = 'b150-' + paper + '-' + Buffer.from(label).toString('hex');
        if (seen.has(id)) throw new Error('Duplicate exercise: ' + paper + ' ' + number);
        seen.add(id);
        ids.push(id);
        const blank = (text) => kind === '填空题' ? text.replaceAll('\\underline{\\qquad}', '\\underline{\\hspace{3.5em}}') : text;
        const promptPanels = bilingualPanels({ chinese: blank(prompt), english: blank(promptEn) }, id + '-q', 'question');
        const solutionPanels = bilingualPanels({ chinese: answer, english: answerEn }, id + '-a', 'answer', null);
        const sourceLabel = `${escapeHtml(source.title)} · ${escapeHtml(number)} · 书内第 ${page} 页`;
        exercises.push(`<article class="exam-question" id="${id}" aria-labelledby="${id}-heading">
          <h4 class="exam-number" data-question-number id="${id}-heading" tabindex="-1" aria-label="第 ${ids.length} 题">${ids.length}.</h4>
          <div class="exam-prompt">${promptPanels}</div>
          <div class="exam-question-tools">
            <details class="exam-solution lesson-answer"><summary>查看解析 / Show solution</summary>${solutionPanels}</details>
            <a class="exercise-source" href="https://pub.fa-555.com/bump-1.5.0#page=${page + 14}" target="_blank" rel="noopener noreferrer">${sourceLabel} ↗</a>
          </div>
          ${sections.length ? '<div class="exam-workspace" aria-hidden="true"></div>' : ''}
        </article>`);
      }
      const part = sections.length;
      sections.push(`<section class="exam-section" data-part="${part + 1}" aria-labelledby="exam-part-${chapter}-${part}">
        <h3 id="exam-part-${chapter}-${part}">${numerals[part]}、${kind}<small>（共 ${count} 题）</small></h3>${exercises.join('')}
      </section>`);
    }
    if (ids.length !== entries.length) throw new Error('Unknown exercise type in chapter ' + chapter);
    byChapter[chapter] = ids;
    await writeFile(new URL(chapter + '.js', folder),
      '(globalThis.calculusPractice ??= {})[' + JSON.stringify(chapter) + '] = ' +
      JSON.stringify(examSheet(chapter, title, sections)) + ';\n');
  }
  return byChapter;
}
