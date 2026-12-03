import { mkdir, readFile, writeFile } from 'node:fs/promises';

const kinds = ['填空题', '计算题', '综合解答题'];
const englishKinds = ['Fill in the blanks', 'Calculations', 'Extended problems'];
const sourceNotes = new Map([
  ['未附解答', '原书未附解答。'],
  ['证明略', '原书省略了证明。'],
  ['证明略（附提示）', '原书仅给出证明提示。'],
]);
const numerals = ['一', '二', '三', '四', '五', '六', '七'];
const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function examSheet(chapter, title, sections, isSupplement, course) {
  return `<article class="exam-paper"${course.id === 'linear-algebra' ? ' data-linear-algebra' : ''}${isSupplement ? ' data-supplement' : ''} aria-labelledby="exam-title-${chapter}">
      <header class="exam-header">
        <div class="exam-running-head"><span>${escapeHtml(course.name === course.title.zh ? '数学学习站' : course.name)}</span><span>${escapeHtml(course.title.zh)}（${escapeHtml(course.volume.zh)}）</span>
          <button type="button" data-print-exam>打印本卷</button></div>
        <h2 id="exam-title-${chapter}">${notebookLanguages.title('第' + (numerals[Number(chapter) - 1] ?? chapter) + '章　' + title.zh, 'Chapter ' + chapter + ' · ' + title.en)}</h2>
        <p class="exam-subtitle">${notebookLanguages.title(isSupplement ? '补充训练卷' : '章节训练卷', isSupplement ? 'Supplementary exercises' : 'Chapter exercises')}</p>
      </header>
      <div class="exam-toolbar" aria-label="本卷工具">
        ${notebookLanguages.controls('整卷语言')}
        <div class="exam-actions"><button type="button" data-exam-tools aria-pressed="false">解析与出处</button></div>
      </div>
      ${sections.join('')}
      <footer class="exam-footer"><span>题源 · 《大邮数学集》1.5.0</span><a href="https://pub.fa-555.com/bump-1.5.0#page=7" target="_blank" rel="noopener noreferrer">编者署名及许可</a></footer>
    </article>`;
}

// A whole source problem and any of its subparts may only appear once across all papers.
function checkSourceReference(used, paper, label) {
  const match = /^([一二三四五六七八九十]+)(?:\((\d+)(?:[-–—](\d+))?\))?$/u.exec(label);
  if (!match) throw new Error('Unrecognized source number: ' + paper + ' ' + label);
  const key = paper + '/' + match[1];
  const first = match[2] ? Number(match[2]) : 0;
  const last = match[3] ? Number(match[3]) : match[2] ? first : Infinity;
  const ranges = used.get(key) ?? [];
  if (last < first || ranges.some(([a, b]) => a <= last && first <= b)) {
    throw new Error('Overlapping source questions: ' + paper + ' ' + label);
  }
  ranges.push([first, last]);
  used.set(key, ranges);
}

async function buildSheet({ number: chapter, title }, isSupplement, { papers, tasks, used, bilingualPanels, folder, readJson, course }) {
  const dataFile = chapter.padStart(2, '0') + '.json';
  const entries = await readJson(isSupplement ? 'supplement/' + dataFile : dataFile);
  const counts = isSupplement ? [3, 5, 2] : [6, 10, 4];
  const ids = [];
  const sections = [];
  for (const [index, kind] of kinds.entries()) {
    const count = counts[index];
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
      checkSourceReference(used, paper, label);
      ids.push(id);
      const blank = (text) => kind === '填空题' ? text.replaceAll('\\underline{\\qquad}', '\\underline{\\hspace{3.5em}}') : text;
      const promptPanels = bilingualPanels({ chinese: blank(prompt), english: blank(promptEn) }, id + '-q', 'question');
      const solutionPanels = bilingualPanels({ chinese: answer, english: answerEn }, id + '-a', 'answer');
      const concepts = topics.map(topicId => {
        const title = tasks.get(topicId).title;
        return `<a data-exercise-topic href="#/course/${course.id}/topic/${topicId}?from=${id}">${notebookLanguages.title(title.zh, title.en)}</a>`;
      }).join('');
      const adaptation = entry.adaptation ? escapeHtml(entry.adaptation) + ' · ' : '';
      const sourceLabel = `${adaptation}${escapeHtml(source.title)} · ${escapeHtml(number)} · 书内第 ${page} 页`;
      if ((isSupplement || course.id === 'linear-algebra') && (entry.solutionOrigin !== '本站编写' ||
          (entry.sourceSolution && !sourceNotes.has(entry.sourceSolution)))) {
        throw new Error('Invalid solution credit for ' + paper + ' ' + number);
      }
      const credit = entry.solutionOrigin === '本站编写' ? '<p class="solution-credit">' +
        (sourceNotes.get(entry.sourceSolution) ?? '') + '本题解析由本站编写。' +
        (entry.adaptationNote ? escapeHtml(entry.adaptationNote) : '') + '</p>' : '<p class="solution-credit">本题解析由本站编写。</p>';
      exercises.push(`<article class="exam-question" id="${id}" aria-labelledby="${id}-heading">
          <h4 class="exam-number" data-question-number id="${id}-heading" tabindex="-1" aria-label="第 ${ids.length} 题">${ids.length}.</h4>
          <div class="exam-prompt">${promptPanels}</div>
          <div class="exam-question-tools">
            <details class="exam-solution lesson-answer"><summary>${notebookLanguages.title('查看解析', 'Show solution')}</summary>${solutionPanels}
              <nav class="exercise-concepts" aria-label="关联知识点"><strong>关联知识点</strong>${concepts}</nav>${credit}</details>
            <a class="exercise-source" href="https://pub.fa-555.com/bump-1.5.0#page=${page + 14}" target="_blank" rel="noopener noreferrer">${sourceLabel} ↗</a>
          </div>
          ${sections.length ? '<div class="exam-workspace" aria-hidden="true"></div>' : ''}
        </article>`);
    }
    const part = sections.length;
    sections.push(`<section class="exam-section" data-part="${part + 1}" aria-labelledby="exam-part-${chapter}-${part}">
        <h3 id="exam-part-${chapter}-${part}">${notebookLanguages.title(numerals[part] + '、' + kind + '<small>（共 ' + count + ' 题）</small>', (part + 1) + '. ' + englishKinds[part] + ' <small>(' + count + ' questions)</small>')}</h3>${exercises.join('')}
      </section>`);
  }
  if (ids.length !== entries.length) throw new Error('Unknown exercise type in chapter ' + chapter);
  const key = isSupplement ? chapter + '-extra' : chapter;
  await writeFile(new URL(key + '.js', folder),
    '(globalThis.notebookChunks ??= {})[' + JSON.stringify(course.id + '/practice/' + key) + '] = ' +
    JSON.stringify(examSheet(chapter, title, sections, isSupplement, course)) + ';\n');
  return ids;
}

export async function buildPractice(chapters, tasks, bilingualPanels, output, content, course) {
  const sourceDir = new URL('practice/', content);
  const readJson = async (name) => JSON.parse(await readFile(new URL(name, sourceDir), 'utf8'));
  const papers = new Map((await readJson('papers.json')).map((paper) => [paper.id, paper]));
  const folder = new URL('practice/', output);
  await mkdir(folder, { recursive: true });
  const context = { papers, tasks, used: new Map(), bilingualPanels, folder, readJson, course };
  const practice = {};
  const supplements = {};
  for (const chapter of chapters) {
    practice[chapter.number] = await buildSheet(chapter, false, context);
    supplements[chapter.number] = await buildSheet(chapter, true, context);
  }
  return { practice, supplements };
}
