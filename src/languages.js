// Used by both the static build and the browser so headings and controls agree.
globalThis.notebookLanguages = (() => {
  const codes = ['zh', 'en'];
  const valid = order => Array.isArray(order) && order.length <= 2 &&
    order.every(code => codes.includes(code)) && new Set(order).size === order.length;

  function controls(label) {
    return `<div class="reading-language-control" role="group" aria-label="${label}">
      <span class="reading-language-label" aria-hidden="true">${label}</span>
      <span class="reading-language-options">
        <button type="button" data-reading-choice="zh" aria-pressed="true" lang="zh-CN">中文</button>
        <button type="button" data-reading-choice="en" aria-pressed="false" lang="en">English</button>
      </span></div>`;
  }

  function title(zh, en) {
    return `<span data-language-pair><span class="title-zh" lang="zh-CN">${zh}</span> <span class="title-en" lang="en" hidden>${en}</span></span>`;
  }

  // Native select options only accept plain text. Keep their stable values
  // while changing the displayed label to match the surrounding lesson.
  function option(index, label, escape, selected = false) {
    const attrs = Array.isArray(label) ? ` data-label-zh="${escape(label[0])}" data-label-en="${escape(label[1])}"` : '';
    return `<option value="${index}"${selected ? ' selected' : ''}${attrs}>${escape(Array.isArray(label) ? label[0] : label)}</option>`;
  }

  function orderOf(scope) {
    return (scope.dataset.languageScope ?? 'zh').split(' ').filter(Boolean);
  }

  // Captions and readouts share a graph. Move only the two translations,
  // leaving editable controls, focus, and the plotted state in place.
  const figurePartners = new WeakMap();
  function syncFigureText(root, scope, order) {
    const shown = order.length ? order : ['zh'];
    for (const option of root.querySelectorAll('figure option[data-label-zh]')) {
      if (option.closest('[data-language-scope]') !== scope) continue;
      const label = shown.map(code => option.getAttribute('data-label-' + code)).join(' / ');
      if (option.textContent !== label) option.textContent = label;
    }
    for (const en of root.querySelectorAll('figure span[lang="en"]')) {
      if (en.parentElement.hasAttribute('data-language-pair')) continue;
      if (en.closest('[data-language-scope]') !== scope) continue;
      const zh = figurePartners.get(en) ?? en.previousElementSibling;
      if (zh?.lang !== 'zh-CN' || zh.parentElement !== en.parentElement) continue;
      figurePartners.set(en, zh);
      zh.hidden = !shown.includes('zh');
      en.hidden = !shown.includes('en');
      if (shown.length < 2) continue;
      const first = shown[0] === 'en' ? en : zh;
      const second = first === en ? zh : en;
      if (first.nextElementSibling !== second) second.before(first);
    }
  }

  function sync(root) {
    const scope = root.closest('[data-language-scope]');
    if (!scope) return;
    const order = orderOf(scope);
    for (const button of root.querySelectorAll('[data-reading-choice]')) {
      if (button.closest('[data-language-scope]') === scope) button.setAttribute('aria-pressed', String(order.includes(button.dataset.readingChoice)));
    }
    for (const pair of root.querySelectorAll('[data-language-pair], .lesson-language-panels')) {
      if (pair.closest('[data-language-scope]') !== scope) continue;
      // Keep navigation and disclosure labels accessible even with all prose folded.
      const shown = order.length || !pair.hasAttribute('data-language-pair') ? order : ['zh'];
      const texts = [...pair.children];
      for (const text of texts) text.hidden = !shown.includes(text.lang === 'en' ? 'en' : 'zh');
      if (shown.length === 2 && texts.length === 2 && texts[0].lang !== (shown[0] === 'en' ? 'en' : 'zh-CN')) {
        pair.append(texts[0]);
      }
    }
    syncFigureText(root, scope, order);
  }

  function set(scope, order) {
    scope.dataset.languageScope = order.join(' ');
    sync(scope);
  }

  function key(kind) {
    return 'math-courses/languages/' + document.body.dataset.course + '/' + kind;
  }

  function preferred(kind, fallback = ['zh']) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key(kind)));
      if (valid(saved)) return saved;
    } catch { /* Session storage is optional for offline reading. */ }
    return fallback;
  }

  function toggle(scope, code, kind) {
    const current = orderOf(scope);
    const order = current.includes(code) ? current.filter(item => item !== code) : [...current, code];
    set(scope, order);
    try { sessionStorage.setItem(key(kind), JSON.stringify(order)); } catch { /* The current view still works. */ }
  }

  return { controls, title, option, orderOf, sync, set, valid, preferred, toggle };
})();
