'use strict';

const paperSnapshots = new Map();
function rememberPaper(panel, question) {
  const snapshot = {
    hash: location.hash, course: document.body.dataset.course, chapter: panel.dataset.exercises, question,
    tools: panel.classList.contains('show-exam-tools'),
    languageOrder: notebookLanguages.orderOf(panel),
    answers: [...panel.querySelectorAll('.exam-solution[open]')].map(answer => answer.closest('.exam-question').id),
    folded: [...panel.querySelectorAll('.solution-derivation:not([open])')].map(detail => detail.closest('[lang]').id),
  };
  const key = 'math-courses/paper/' + snapshot.course + '/' + question;
  paperSnapshots.set(key, snapshot);
  try { sessionStorage.setItem(key, JSON.stringify(snapshot)); } catch { /* Available in memory for this visit. */ }
  try { history.replaceState({ ...history.state, paperReturn: snapshot }, ''); } catch { /* The return link remains usable. */ }
}

function restorePaper(panel, question, historySnapshot) {
  const key = 'math-courses/paper/' + document.body.dataset.course + '/' + question;
  let saved = historySnapshot ?? paperSnapshots.get(key);
  if (!saved) {
    try { saved = JSON.parse(sessionStorage.getItem(key)); } catch { /* A fresh tab can open the question directly. */ }
  }
  const valid = saved?.question === question && saved.course === document.body.dataset.course &&
    saved.chapter === panel.dataset.exercises && Array.isArray(saved.answers) && Array.isArray(saved.folded);
  const tools = valid ? saved.tools : true;
  panel.classList.toggle('show-exam-tools', tools);
  panel.querySelector('[data-exam-tools]').setAttribute('aria-pressed', String(tools));
  for (const answer of panel.querySelectorAll('.exam-solution')) {
    const id = answer.closest('.exam-question').id;
    answer.open = valid ? saved.answers.includes(id) : id === question;
  }
  if (!valid) return;
  let order = saved.languageOrder;
  if (!notebookLanguages.valid(order) && Array.isArray(saved.languages)) {
    // Old snapshots stored separate panel IDs for each question. Resume the
    // language the reader was using at the question they followed.
    const oldGroup = prefix => saved.languages.find(group => Array.isArray(group) && group.length &&
      group.every(id => id === prefix + 'zh' || id === prefix + 'en'));
    order = (oldGroup(question + '-a-') ?? oldGroup(question + '-q-'))?.map(id => id.split('-').at(-1));
  }
  if (notebookLanguages.valid(order)) notebookLanguages.set(panel, order);
  for (const detail of panel.querySelectorAll('.solution-derivation')) {
    detail.open = !saved.folded.includes(detail.closest('[lang]').id);
  }
}

const paperLoads = new WeakMap();
function populateExercises(panel, loadChapter) {
  if (panel.dataset.loaded === 'ready') return Promise.resolve();
  if (paperLoads.has(panel)) return paperLoads.get(panel);
  const body = panel.querySelector('.exercise-body');
  panel.dataset.loaded = 'pending';
  body.setAttribute('aria-busy', 'true');
  const key = panel.dataset.exercises + (panel.dataset.sheet === 'supplement' ? '-extra' : '');
  const request = loadChapter(key, 'practice').then(html => {
    if (!panel.isConnected) return;
    body.innerHTML = html;
    notebookLanguages.set(panel, notebookLanguages.preferred('paper', notebookLanguages.orderOf(document.querySelector('#main'))));
    panel.dataset.loaded = 'ready';
  }).catch(() => {
    delete panel.dataset.loaded;
    body.innerHTML = '<p>本章习题暂时无法加载。</p><button class="button small" type="button" data-retry-exercises>重新加载</button>';
  }).finally(() => {
    paperLoads.delete(panel);
    body.removeAttribute('aria-busy');
  });
  paperLoads.set(panel, request);
  return request;
}

(() => {
  const main = document.querySelector('#main');
  let lastPaper;

  // Only this chapter takes part in the print layout, even when several are open.
  function preparePrint() {
    const available = [...main.querySelectorAll('.outline-chapter[open] .chapter-practice[open][data-loaded="ready"]')];
    if (!available.length) return;
    const current = available.includes(lastPaper) ? lastPaper : available.reduce((nearest, panel) =>
      Math.abs(panel.getBoundingClientRect().top) < Math.abs(nearest.getBoundingClientRect().top) ? panel : nearest);
    for (const panel of available) panel.classList.toggle('print-exam', panel === current);
    document.body.classList.add('printing-exam');
  }
  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-exam');
    for (const panel of main.querySelectorAll('.print-exam')) panel.classList.remove('print-exam');
  });

  main.addEventListener('click', (event) => {
    const panel = event.target.closest('.chapter-practice');
    if (!panel) return;
    lastPaper = panel;
    if (event.target.closest('[data-exercise-topic]')) {
      rememberPaper(panel, event.target.closest('.exam-question').id);
      return;
    }
    const control = event.target.closest('button');
    if (!control) return;
    if (control.hasAttribute('data-reading-choice')) {
      const toolbar = control.closest('.exam-toolbar');
      const edge = toolbar.getBoundingClientRect().bottom;
      // When using the pinned toolbar halfway down a paper, expanding all
      // preceding translations must not send the reader to a different question.
      const question = [...panel.querySelectorAll('.exam-question')].find(item => item.getBoundingClientRect().bottom > edge);
      const top = question?.getBoundingClientRect().top;
      notebookLanguages.toggle(panel, control.dataset.readingChoice, 'paper');
      if (question && top < window.innerHeight && toolbar.getBoundingClientRect().top <= parseFloat(getComputedStyle(toolbar).top) + 1) {
        const updated = question.getBoundingClientRect();
        window.scrollBy(0, updated.top - Math.max(top, edge - updated.height + 24));
      }
    } else if (control.hasAttribute('data-print-exam')) {
      preparePrint();
      window.print();
    } else if (control.hasAttribute('data-exam-tools')) {
      const showing = panel.classList.toggle('show-exam-tools');
      control.setAttribute('aria-pressed', String(showing));
    }
  });
})();
