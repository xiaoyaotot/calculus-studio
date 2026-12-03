'use strict';

const paperSnapshots = new Map();
function rememberPaper(panel, question) {
  const snapshot = {
    hash: location.hash, course: document.body.dataset.course, chapter: panel.dataset.exercises, question,
    tools: panel.classList.contains('show-exam-tools'),
    languages: [...panel.querySelectorAll('.lesson-language-panels')].map(group =>
      [...group.children].filter(text => !text.hidden).map(text => text.id)),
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
  const groups = [...panel.querySelectorAll('.lesson-language-panels')];
  const valid = saved?.question === question && saved.course === document.body.dataset.course &&
    saved.chapter === panel.dataset.exercises && saved.languages?.length === groups.length &&
    saved.languages.every(Array.isArray) && Array.isArray(saved.answers) && Array.isArray(saved.folded);
  const tools = valid ? saved.tools : true;
  panel.classList.toggle('show-exam-tools', tools);
  panel.querySelector('[data-exam-tools]').setAttribute('aria-pressed', String(tools));
  for (const answer of panel.querySelectorAll('.exam-solution')) {
    const id = answer.closest('.exam-question').id;
    answer.open = valid ? saved.answers.includes(id) : id === question;
  }
  if (!valid) return;
  groups.forEach((group, index) => {
    const order = saved.languages[index];
    const texts = [...group.children];
    for (const text of texts) {
      text.hidden = !order.includes(text.id);
      document.querySelector('[aria-controls="' + text.id + '"]').setAttribute('aria-expanded', String(!text.hidden));
    }
    for (const id of order) {
      const text = texts.find(node => node.id === id);
      if (text) group.append(text);
    }
  });
  for (const detail of panel.querySelectorAll('.solution-derivation')) {
    detail.open = !saved.folded.includes(detail.closest('[lang]').id);
  }
  syncLanguageControls(panel);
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

function syncLanguageControls(panel) {
  for (const button of panel.querySelectorAll('[data-exam-lang]')) {
    const lang = button.dataset.examLang === 'zh' ? 'zh-CN' : 'en';
    const texts = [...panel.querySelectorAll('.exam-prompt .lesson-language-panel[lang="' + lang + '"]')];
    const count = texts.filter((text) => !text.hidden).length;
    button.setAttribute('aria-pressed', count === texts.length ? 'true' : count ? 'mixed' : 'false');
  }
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
    if (control.hasAttribute('data-print-exam')) {
      preparePrint();
      window.print();
    } else if (control.hasAttribute('data-exam-tools')) {
      const showing = panel.classList.toggle('show-exam-tools');
      control.setAttribute('aria-pressed', String(showing));
    } else if (control.hasAttribute('data-exam-lang')) {
      const lang = control.dataset.examLang === 'zh' ? 'zh-CN' : 'en';
      const opening = control.getAttribute('aria-pressed') !== 'true';
      for (const text of panel.querySelectorAll('.exam-prompt .lesson-language-panel[lang="' + lang + '"]')) {
        if (opening && text.hidden) text.parentElement.append(text);
        text.hidden = !opening;
        document.querySelector('[aria-controls="' + text.id + '"]').setAttribute('aria-expanded', String(opening));
      }
      syncLanguageControls(panel);
    } else if (control.closest('.exam-prompt') && control.hasAttribute('data-toggle-lesson-language')) {
      // app.js handles the individual language button in the same click event.
      queueMicrotask(() => syncLanguageControls(panel));
    }
  });
})();
