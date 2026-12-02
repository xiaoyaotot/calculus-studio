'use strict';

async function populateExercises(panel, loadChapter) {
  if (panel.dataset.loaded) return;
  const body = panel.querySelector('.exercise-body');
  panel.dataset.loaded = 'pending';
  body.setAttribute('aria-busy', 'true');
  try {
    const key = panel.dataset.exercises + (panel.dataset.sheet === 'supplement' ? '-extra' : '');
    const html = await loadChapter(key, 'practice');
    if (!panel.isConnected) return;
    body.innerHTML = html;
    panel.dataset.loaded = 'ready';
  } catch {
    delete panel.dataset.loaded;
    body.innerHTML = '<p>本章习题暂时无法加载。</p><button class="button small" type="button" data-retry-exercises>重新加载</button>';
  } finally {
    body.removeAttribute('aria-busy');
  }
}

(() => {
  const main = document.querySelector('#main');
  let lastPaper;

  function syncLanguageControls(panel) {
    for (const button of panel.querySelectorAll('[data-exam-lang]')) {
      const lang = button.dataset.examLang === 'zh' ? 'zh-CN' : 'en';
      const texts = [...panel.querySelectorAll('.exam-prompt .lesson-language-panel[lang="' + lang + '"]')];
      const count = texts.filter((text) => !text.hidden).length;
      button.setAttribute('aria-pressed', count === texts.length ? 'true' : count ? 'mixed' : 'false');
    }
  }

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
