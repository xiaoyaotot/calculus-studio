(() => {
  'use strict';

  const courses = new Map(globalThis.mathCourses.map((item) => [item.id, item]));
  const indexes = new Map();
  const sessionStates = new Map();
  const unsavedCourses = new Set();
  const chapterLoads = new Map();
  const main = document.querySelector('#main');
  const header = document.querySelector('.app-header');
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--reader-header-height', header.getBoundingClientRect().height + 'px');
  }).observe(header);
  const sidebar = document.querySelector('#course-sidebar');
  const backupDialog = document.querySelector('#backup-dialog');
  const backupFile = document.querySelector('#backup-file');
  const restoreButton = document.querySelector('#restore-backup');
  const restoreStatus = document.querySelector('#restore-status');
  const storageNotice = document.querySelector('#storage-notice');

  const picker = document.querySelector('#course-picker');
  let course, tasksById, sections, tasksBySection, entriesByNumber;
  function courseIndex(item) {
    if (!indexes.has(item.id)) {
      const bySection = new Map();
      const sectionMap = new Map();
      const entries = new Map();
      for (const chapter of item.chapters) {
        entries.set(chapter.number, chapter);
        for (const section of chapter.sections) {
          sectionMap.set(section.number, { chapter, section });
          bySection.set(section.number, []);
          for (const entry of [section, ...section.subsections]) entries.set(entry.number, entry);
        }
      }
      for (const task of item.tasks) bySection.get(task.sectionNumber).push(task);
      indexes.set(item.id, {
        tasksById: new Map(item.tasks.map((task) => [task.id, task])),
        sections: sectionMap, tasksBySection: bySection, entriesByNumber: entries,
      });
    }
    return indexes.get(item.id);
  }
  // The calculus namespace and v1 payload are also used by the original single-course site.
  const storageKey = (id) => 'calculus-study-notebook/' + id + '/v1';
  const emptyRecord = { completed: false, needsReview: false, notes: '' };
  const validId = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u;
  let state;
  let pendingBackup;
  let selectedTasks;

  function validateState(value, courseId) {
    if (value?.version !== 1 || value.courseId !== courseId ||
        !(value.lastTopicId === null || (typeof value.lastTopicId === 'string' && validId.test(value.lastTopicId))) ||
        !value.records || typeof value.records !== 'object' || Array.isArray(value.records)) {
      throw new Error('此文件不是本课程支持的备份。');
    }
    const records = Object.create(null);
    for (const [id, record] of Object.entries(value.records)) {
      if (!validId.test(id) || typeof record?.completed !== 'boolean' ||
          typeof record.needsReview !== 'boolean' || typeof record.notes !== 'string') {
        throw new Error('备份文件中有格式无效的学习记录。');
      }
      records[id] = { completed: record.completed, needsReview: record.needsReview, notes: record.notes };
    }
    return { version: 1, courseId, lastTopicId: value.lastTopicId, records };
  }

  function reportStorageError(id) {
    unsavedCourses.add(id);
    storageNotice.hidden = false;
  }

  function readState(id) {
    const empty = () => ({ version: 1, courseId: id, lastTopicId: null, records: Object.create(null) });
    if (!unsavedCourses.has(id)) {
      try {
        const saved = localStorage.getItem(storageKey(id));
        sessionStates.set(id, saved ? validateState(JSON.parse(saved), id) : empty());
      } catch {
        reportStorageError(id);
      }
    }
    if (!sessionStates.has(id)) sessionStates.set(id, empty());
    return sessionStates.get(id);
  }

  function syncState() {
    state = readState(course.id);
  }

  function saveState() {
    sessionStates.set(course.id, state);
    try {
      localStorage.setItem(storageKey(course.id), JSON.stringify(state));
      unsavedCourses.delete(course.id);
      storageNotice.hidden = !unsavedCourses.size;
    } catch {
      reportStorageError(course.id);
    }
  }

  function recordFor(task) {
    return state.records[task.id] ?? emptyRecord;
  }

  function updateRecord(task, changes) {
    syncState();
    state.records[task.id] = { ...recordFor(task), ...changes };
    saveState();
  }

  const escapedCharacters = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (value) => String(value).replace(/[&<>"']/gu, (character) => escapedCharacters[character]);
  const courseUrl = (path = '', id = course.id) => '#/course/' + id + (path ? '/' + path : '');
  const taskUrl = (task) => courseUrl('topic/' + task.id);
  const sectionUrl = (section, number = section.number) =>
    courseUrl('section/' + section.number + (number === section.number ? '' : '/' + number));
  const chapterUrl = (chapter) => courseUrl('outline/' + chapter.number);

  function route() {
    const [hash, query] = location.hash.slice(1).split('?');
    const parts = hash.split('/').filter(Boolean);
    if (!parts.length) return {};
    if (parts[0] === 'course') {
      const [, courseId, page, id, entryId] = parts;
      return { courseId, page, id, entryId, query };
    }
    const [page, id, entryId] = parts;
    return { courseId: 'calculus', page, id, entryId, query };
  }

  function bilingualTitle({ zh, en }) {
    return notebookLanguages.title(zh, en);
  }

  const titleSymbols = { varepsilon: 'ε', delta: 'δ', Gamma: 'Γ', phi: 'φ', infty: '∞', to: '→', sin: 'sin' };

  function plainTitleMath(value) {
    return value.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/gu, '$1/$2')
      .replace(/\\([A-Za-z]+)/gu, (command, name) => titleSymbols[name] ?? command)
      .replace(/\^\{([^{}]+)\}/gu, '^($1)');
  }

  function searchKey(value) {
    return plainTitleMath(value).normalize('NFKD').toLowerCase().replace(/\p{M}+/gu, '')
      .replace(/[\s$§'’‐‑–-]+/gu, '');
  }

  function titleText(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    for (const formula of template.content.querySelectorAll('.katex')) {
      formula.replaceWith(plainTitleMath(formula.querySelector('annotation')?.textContent ?? formula.textContent));
    }
    return template.content.textContent;
  }

  function searchItem(id, title, href, description, aliases = []) {
    const keys = [id, titleText(title.zh), titleText(title.en), ...aliases];
    if (course.titleAliases?.[id]) keys.push(course.titleAliases[id]);
    return { id, title, href, description: course.name + ' · ' + description, keys: keys.map(searchKey) };
  }

  function searchIndex() {
    const index = courseIndex(course);
    if (index.search) return index.search;
    const items = [];
    for (const task of course.tasks) {
      const entry = entriesByNumber.get(task.outlineNumber);
      const aliases = [task.outlineNumber, titleText(entry.title.en), titleText(entry.title.zh), ...(task.aliases ?? [])];
      if (entry.printed) aliases.push(entry.printed.originalEn);
      items.push(searchItem(task.id, task.title, taskUrl(task), '知识点 · §' + task.outlineNumber, aliases));
    }
    for (const chapter of course.chapters) {
      const { number, title } = chapter;
      items.push(searchItem(number, title, chapterUrl(chapter), `第 ${number} 章`, [`第 ${number} 章`, 'Chapter ' + number]));
      for (const section of chapter.sections) {
        for (const entry of [section, ...section.subsections]) {
          const kind = entry === section ? '课程小节' : '细分主题';
          items.push(searchItem(entry.number, entry.title, sectionUrl(section, entry.number), kind + ' · ' + entry.number));
        }
      }
    }
    index.search = items;
    return items;
  }

  const blockPriority = { rule: 0, boundary: 1, proof: 2, steps: 3, why: 4 };
  let mathRenderer;
  function loadSearchMath() {
    if (!mathRenderer) mathRenderer = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = './math/katex.min.js';
      script.onload = resolve;
      script.onerror = () => { mathRenderer = undefined; resolve(); };
      document.head.append(script);
    });
    return mathRenderer;
  }

  function loadPassages(index) {
    if (index.loadingPassages || index.passages) return;
    const courseId = course.id;
    index.loadingPassages = Promise.all([loadChapter('body', 'search'), loadSearchMath()]).then(([body]) => {
      index.passages = new Map(Object.entries(body).map(([id, lines]) => [id, lines.map(([kind, lang, sentence]) =>
        ({ kind, lang, sentence, key: searchKey(sentence) })).sort((a,b) => blockPriority[a.kind] - blockPriority[b.kind])]));
      const input = main.querySelector('#course-search');
      if (course?.id === courseId && input?.value) showSearchResults(input.value);
    }).catch(() => {
      const status = main.querySelector('#course-search-results:not([hidden]) .search-count');
      if (course?.id === courseId && status) status.textContent = '正文索引暂时无法加载。仍可搜索题名和编号，重新输入可重试正文检索。';
    }).finally(() => { index.loadingPassages = undefined; });
  }

  function searchExcerpt(passage, value) {
    if (!passage) return '';
    const needle = value.trim().split(/[\s'’‐‑–-]+/u).filter(Boolean)
      .map(word => word.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')).join("[\\s'’‐‑–-]*");
    const match = new RegExp('(' + needle + ')', 'igu');
    const markup = passage.sentence.split(/(\$[^$\n]+\$)/gu).map(part => {
      if (part.startsWith('$') && part.endsWith('$')) {
        const tex = part.slice(1, -1);
        return globalThis.katex?.renderToString(tex, {throwOnError: false, trust: false}) ?? escapeHtml(plainTitleMath(tex));
      }
      return part.split(match).map((word, i) => i % 2 ? '<mark>' + escapeHtml(word) + '</mark>' : escapeHtml(word)).join('');
    }).join('');
    return `<span class="search-excerpt" lang="${passage.lang === 'zh' ? 'zh-CN' : 'en'}">${markup}</span>`;
  }

  function showSearchResults(value) {
    const query = searchKey(value);
    const results = document.querySelector('#course-search-results');
    const outlineList = document.querySelector('.outline-list');
    results.hidden = !query;
    outlineList.hidden = Boolean(query);
    if (!query) return;

    const index = courseIndex(course);
    const withBody = query.length >= 2 && /\p{L}/u.test(query);
    if (withBody) loadPassages(index);
    const matches = [];
    for (const item of searchIndex()) {
      const passage = withBody && index.passages?.get(item.id)?.find(line => line.key.includes(query));
      let rank;
      if (item.keys.slice(0, 3).includes(query)) rank = 0;
      else if (item.keys.includes(query)) rank = 1;
      else if (item.keys.some(key => key.includes(query))) rank = 2;
      else if (passage) rank = 3 + blockPriority[passage.kind];
      else continue;
      const href = rank > 2 ? item.href + '?passage=' + passage.kind + '.' + passage.lang : item.href;
      matches.push({ ...item, href, passage, rank });
    }
    matches.sort((a, b) => a.rank - b.rank);
    const visible = matches.slice(0, 25);
    const status = matches.length > visible.length
      ? `找到 ${matches.length} 项，显示前 ${visible.length} 项。`
      : `找到 ${matches.length} 项。`;

    const pending = withBody && !index.passages;
    results.querySelector('.search-count').textContent = pending ? '正在检索讲义正文…' : status;
    const focused = results.contains(document.activeElement) ? document.activeElement.closest('.search-result')?.hash : null;
    results.querySelector('.search-results-list').innerHTML = visible.length
      ? `<ul class="task-list">${visible.map((item) => `<li><a class="task-row search-result" href="${item.href}">
          <span><strong>${bilingualTitle(item.title)}</strong><small>${item.description}</small>${searchExcerpt(item.passage, value)}</span>
        </a></li>`).join('')}</ul>`
      : pending ? '' : '<p class="empty-state">没有找到相关内容。可以换一个术语或输入章节编号。</p>';
    notebookLanguages.sync(results);
    if (focused) [...results.querySelectorAll('.search-result')].find(link => link.hash === focused)?.focus({ preventScroll: true });
  }

  function rememberListControl(control) {
    const { value } = control;
    const saved = history.state?.courseList;
    if (saved?.hash === location.hash && saved.value === value) return;
    try {
      history.replaceState({ ...history.state, courseList: { hash: location.hash, value } }, '');
    } catch {
      // The current search or filter still works when browser history is unavailable.
    }
  }

  function buttonLink(href, text, style = '') {
    return `<a class="button ${style}" href="${href}">${text}</a>`;
  }

  function courseOverview() {
    return `<header class="library-heading"><h1>数学课程</h1><span lang="en">Mathematics Courses</span></header>
      <div class="course-shelf">${[...courses.values()].map((item) => {
        const saved = readState(item.id);
        const index = courseIndex(item);
        const last = index.tasksById.get(saved.lastTopicId);
        const done = item.tasks.filter((task) => saved.records[task.id]?.completed).length;
        const toReview = item.tasks.filter((task) => saved.records[task.id]?.needsReview).length;
        const reading = last ?? item.tasks[0];
        const scope = item.subject === item.name ? item.english : item.subject + ' / ' + item.english;
        return `<article class="shelf-card" data-course-card="${item.id}">
          <a class="card-cover" href="${courseUrl('', item.id)}" aria-label="进入${item.name}课程首页">
            <img src="./assets/${item.cover}" width="1120" height="360" alt=""></a>
          <div class="card-content"><p class="subject-line">${escapeHtml(scope)}</p>
            <h2><a href="${courseUrl('', item.id)}">${escapeHtml(item.name)}</a></h2>
            <p class="course-summary">${escapeHtml(item.summary)}</p>
            <p class="catalog-size">${item.chapters.length} 章 · ${index.sections.size} 节 · ${item.tasks.length} 个知识点</p>
            <div class="card-progress"><div><span>已学完 <strong>${done}</strong> / ${item.tasks.length}</span>
              ${toReview ? `<a href="${courseUrl('review', item.id)}">待复习 ${toReview}</a>` : ''}</div>
              <progress max="${item.tasks.length}" value="${done}" aria-label="${item.name}学习进度"></progress></div>
            <p class="card-bookmark">${last ? '上次读到' : '首篇讲义'} <a href="${courseUrl('topic/' + reading.id, item.id)}">${reading.title.zh}</a></p>
            <div class="card-actions">${buttonLink(courseUrl('outline', item.id), '进入目录', last ? '' : 'primary')}
              ${buttonLink(courseUrl('topic/' + reading.id, item.id), last ? '继续学习' : '开始学习', last ? 'primary' : '')}</div>
          </div></article>`;
      }).join('')}</div>`;
  }

  function stats(tasks) {
    return {
      completed: tasks.filter((task) => recordFor(task).completed).length,
      review: tasks.filter((task) => recordFor(task).needsReview).length,
      total: tasks.length,
    };
  }

  function chapterTasks(chapter) {
    return chapter.sections.flatMap((section) => tasksBySection.get(section.number));
  }

  function resourceList(label, items) {
    if (!items?.length) return '';
    return `<details class="learning-resources">
      <summary>${label}<span class="resource-count">${items.length} 项</span></summary>
      <ul>${items.map((item) => `<li>
        <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
          <strong>${escapeHtml(item.title)}</strong>
          <span class="resource-meta">${[item.source, item.language, item.format].map(escapeHtml).join(' · ')}</span>
          <span class="resource-note">${escapeHtml(item.note)}</span>
          <span class="resource-external" aria-hidden="true">↗</span>
          <span class="resource-link-hint">（在新标签页打开）</span>
        </a>
      </li>`).join('')}</ul>
    </details>`;
  }

  function renderSidebar(activeChapter) {
    sidebar.innerHTML = `
      <div class="sidebar-course">
        <strong>${escapeHtml(course.name)}</strong>
        <span>${escapeHtml(course.english)} · ${escapeHtml(course.volume.zh)}</span>
      </div>
      <nav aria-label="章节目录">
        <h2>章节</h2>
        ${course.chapters.map((chapter) => {
          const progress = stats(chapterTasks(chapter));
          const active = chapter.number === activeChapter ? ' aria-current="location"' : '';
          const description = progress.total ? `已学完 ${progress.completed} / ${progress.total} 项` : '章节目录';
          return `<a class="chapter-link" href="${chapterUrl(chapter)}"${active}>
            <span class="chapter-indicator">${chapter.number}</span>
            <span><strong>${bilingualTitle(chapter.title)}</strong><small>${description}</small></span>
          </a>`;
        }).join('')}
      </nav>`;
    notebookLanguages.set(sidebar, notebookLanguages.orderOf(main));
  }

  function nextStudyTask() {
    const previous = tasksById.get(state.lastTopicId);
    if (previous && !recordFor(previous).completed) return previous;
    const previousIndex = previous ? course.tasks.indexOf(previous) : -1;
    return course.tasks.slice(previousIndex + 1).find((task) => !recordFor(task).completed) ??
      course.tasks.find((task) => !recordFor(task).completed);
  }

  function dashboard(chapter, next) {
    const progress = stats(course.tasks);
    const primary = next
      ? buttonLink(taskUrl(next), state.lastTopicId ? '继续学习' : '开始学习', 'primary')
      : buttonLink(courseUrl('outline'), '查看课程目录', 'primary');
    const taskHint = next ? `<p class="next-hint">${state.lastTopicId ? '接下来读' : '首篇讲义'} <a href="${taskUrl(next)}">${bilingualTitle(next.title)}</a></p>` : '';
    return `
      <section class="dashboard-hero">
        <div class="hero-copy">
          <h1>${escapeHtml(course.name)}</h1>
          <p class="course-subtitle">${course.name === course.subject ? '' : escapeHtml(course.subject) + ' · '}<span lang="en">${escapeHtml(course.english)}</span></p>
          <p class="syllabus-description">${escapeHtml(course.summary)}</p>
          <div class="hero-actions">
            ${primary}
            ${next ? buttonLink(courseUrl('outline'), '课程目录') : ''}
          </div>
        </div>
        <div class="hero-progress">
          <p class="progress-caption">已学完的知识点</p>
          <p class="progress-count"><strong>${progress.completed}</strong><span> / ${progress.total}</span></p>
          <progress value="${progress.completed}" max="${progress.total}" aria-label="课程进度"></progress>
          ${taskHint}
        </div>
      </section>
      <div class="dashboard-bar">
        <div><p class="chapter-reference">第 ${chapter.number} 章</p>
          <h2><a href="${chapterUrl(chapter)}">${bilingualTitle(chapter.title)}</a></h2>${notebookLanguages.controls('目录语言')}</div>
        <a class="review-link" href="${courseUrl('review')}"><span>待复习</span> <strong>${progress.review}</strong></a>
      </div>
      <div class="section-grid">
        ${chapter.sections.map((section) => {
          const sectionProgress = stats(tasksBySection.get(section.number));
          return `<a class="section-card" href="${sectionUrl(section)}">
            <span class="section-number">§ ${section.number}</span>
            <h3>${bilingualTitle(section.title)}</h3>
            <div class="section-progress"><span>已学完 ${sectionProgress.completed} / ${sectionProgress.total}</span>
              <progress value="${sectionProgress.completed}" max="${sectionProgress.total || 1}" aria-label="本节学习进度"></progress>
            </div>
          </a>`;
        }).join('')}
      </div>`;
  }

  function outlineEntry(entry, href) {
    const title = bilingualTitle(entry.title);
    return `<div class="outline-entry" id="outline-${entry.number}" tabindex="-1">
      <span class="outline-number">${entry.number}${entry.starred ? '*' : ''}</span>
      <span><a href="${href}">${title}</a>${entry.printed ? ` <small class="printed-page">p. ${entry.printed.page}</small>` : ''}</span>
    </div>`;
  }

  function outlineSection(section) {
    return `<li>${outlineEntry(section, sectionUrl(section))}
      ${section.subsections.length ? `<ol>${section.subsections.map((entry) => `<li>${outlineEntry(entry, sectionUrl(section, entry.number))}</li>`).join('')}</ol>` : ''}
    </li>`;
  }

  function textbookReference(entry) {
    if (!entry?.printed) return '';
    return `<p class="textbook-reference">教材 §${entry.number} · <span lang="en">${escapeHtml(entry.printed.originalEn)}</span> · 第 ${entry.printed.page} 页</p>`;
  }

  function practicePanel(chapter, target) {
    const regular = course.practice?.[chapter.number];
    if (!regular?.length) return '';
    const extra = course.supplements?.[chapter.number] ?? [];
    const showExtra = target === 'supplement' || extra.includes(target);
    return `<details class="chapter-practice" data-language-scope="zh" data-exercises="${chapter.number}" data-sheet="${showExtra ? 'supplement' : 'exercises'}">
      <summary>章节练习<span class="exercise-count">${regular.length + extra.length} 道</span></summary>
      <nav class="exam-switcher" aria-label="选择本章试卷">
        <a href="${chapterUrl(chapter)}/exercises"${showExtra ? '' : ' aria-current="page"'}>章节训练卷 · ${regular.length} 题</a>
        ${extra.length ? `<a href="${chapterUrl(chapter)}/supplement"${showExtra ? ' aria-current="page"' : ''}>补充训练卷 · ${extra.length} 题</a>` : ''}
      </nav><div class="exercise-body"><p class="lecture-loading" role="status">正在加载本章习题…</p></div>
    </details>`;
  }

  function outline(activeChapter, target) {
    return `
      <header class="page-heading outline-heading">
        <div>
          <p class="eyebrow">${escapeHtml(course.name)} <span aria-hidden="true">/</span> ${escapeHtml(course.volume.zh)}</p>
          <h1>课程目录</h1>
          <p class="outline-counts">${course.chapters.length} 章 <span aria-hidden="true">/</span> ${sections.size} 节 <span aria-hidden="true">/</span> ${course.tasks.length} 个知识点</p>
          ${notebookLanguages.controls('目录语言')}
        </div>
        <div class="course-search" role="search" aria-label="课程搜索">
          <label for="course-search">在${escapeHtml(course.name)}中搜索</label>
          <input id="course-search" type="search" placeholder="${escapeHtml(course.exampleSearch)}" autocomplete="off">
        </div>
      </header>
      <section id="course-search-results" aria-label="搜索结果" hidden>
        <p class="search-count" role="status"></p>
        <div class="search-results-list"></div>
      </section>
      <div class="outline-list">
        ${resourceList('课程公开资源', course.resources.course)}
        ${course.chapters.map((chapter) => {
          const taskCount = chapterTasks(chapter).length;
          return `<details class="outline-chapter"${chapter.number === activeChapter ? ' open' : ''}>
            <summary><span class="outline-chapter-label">第 ${chapter.number} 章</span>
              <strong>${bilingualTitle(chapter.title)}</strong>
              <span class="chapter-size">${chapter.sections.length} 节 · ${taskCount} 个知识点</span>
            </summary>
            <div class="outline-body">
              ${textbookReference(chapter)}
              ${chapter.introduction ? `<div class="chapter-introduction">${chapter.introduction}</div>` : ''}
              ${resourceList('本章学习资源', course.resources[chapter.number])}
              <ol>${chapter.sections.map(outlineSection).join('')}</ol>
              ${practicePanel(chapter, activeChapter === chapter.number ? target : undefined)}
            </div>
          </details>`;
        }).join('')}
      </div>`;
  }

  function taskRows(tasks, emptyMessage, view) {
    if (!tasks.length) return `<p class="empty-state">${emptyMessage}</p>`;
    const withLectures = view === 'section';
    return `<ul class="task-list">
      ${tasks.map((task) => {
        const record = recordFor(task);
        const note = view === 'review' && record.notes.trim();
        return `<li${withLectures ? ' class="task-with-lecture"' : ''}><a class="task-row" href="${taskUrl(task)}">
          <span class="task-copy"><strong>${bilingualTitle(task.title)}</strong><small>§${task.outlineNumber}</small>
            ${note ? `<span class="review-note"><b>笔记</b> ${escapeHtml(note)}</span>` : ''}</span>
          <span class="task-labels">
            ${record.completed ? '<span class="pill completed">已学完</span>' : ''}
            ${record.needsReview && view !== 'review' ? '<span class="pill review">待复习</span>' : ''}
          </span>
        </a>${withLectures ? `<details class="lesson-preview"><summary>${notebookLanguages.title('阅读讲义', 'Read lesson')}</summary>
          ${lecturePlaceholder(task)}</details>` : ''}</li>`;
      }).join('')}
    </ul>`;
  }

  function sectionPage({ section, chapter }, subsection, tasks) {
    const progress = stats(tasks);
    const entry = subsection ?? section;
    return `
      <header class="page-heading">
        <p class="breadcrumb"><a href="${chapterUrl(chapter)}">第 ${chapter.number} 章目录</a>
          ${subsection ? `<span aria-hidden="true">/</span> <a href="${sectionUrl(section)}">${section.number} ${bilingualTitle(section.title)}</a>` : ''}
        </p>
        <h1>${entry.number} ${bilingualTitle(entry.title)}</h1>
        ${textbookReference(entry)}
        <p>已学完 ${progress.completed} / ${progress.total} 项</p>
        ${notebookLanguages.controls('本节语言')}
      </header>
      <div class="list-toolbar"><h2>本节知识点</h2>
        <label for="task-filter">筛选
          <select id="task-filter">
            <option value="all">全部</option>
            <option value="todo">未学完</option>
            <option value="review">待复习</option>
          </select>
        </label>
      </div>
      <div id="section-task-list">${taskRows(tasks, '本节暂未收录知识点。', 'section')}</div>`;
  }

  function reviewPage() {
    const tasks = course.tasks.filter((task) => recordFor(task).needsReview);
    return `<header class="page-heading">
      <h1>待复习</h1>
      <p>${escapeHtml(course.name)} · 共 ${tasks.length} 项</p>
      ${tasks.length ? notebookLanguages.controls('列表语言') : ''}
    </header>
    ${taskRows(tasks, '在知识点页勾选「待复习」，就能在这里找到它。', 'review')}`;
  }

  function lecturePlaceholder(task) {
    return `<div class="lecture" data-lecture-id="${task.id}">
      <p class="lecture-loading" role="status">正在加载讲解…</p>
    </div>`;
  }

  function loadChapter(number, folder = 'lectures') {
    const key = course.id + '/' + folder + '/' + number;
    if (!chapterLoads.has(key)) {
      const request = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = './courses/' + key + '.js';
        script.addEventListener('load', () => {
          const lectures = globalThis.notebookChunks?.[key];
          if (lectures) resolve(lectures);
          else reject(new Error('Missing chapter content'));
        }, { once: true });
        script.addEventListener('error', () => reject(new Error('Unable to load chapter')), { once: true });
        document.head.append(script);
      });
      chapterLoads.set(key, request);
      request.catch(() => chapterLoads.delete(key));
    }
    return chapterLoads.get(key);
  }

  function rememberTask(id) {
    if (state.lastTopicId !== id) {
      state.lastTopicId = id;
      saveState();
    }
  }

  async function populateLecture(container) {
    if (container.dataset.loaded) return;
    const task = tasksById.get(container.dataset.lectureId);
    const number = sections.get(task.sectionNumber).chapter.number;
    container.dataset.loaded = 'pending';
    container.setAttribute('aria-busy', 'true');
    try {
      const lecture = (await loadChapter(number))[task.id];
      if (!container.isConnected) return;
      if (!lecture) throw new Error('Missing topic content');
      const related = course.resources[number]?.filter((item) => item.topics?.includes(task.id));
      container.innerHTML = lecture.html + resourceList('相关学习资源', related);
      for (const spec of lecture.components) {
        const figure = container.querySelector('[data-component="' + spec.id + '"]');
        try {
          if (spec.kind) globalThis.linearAlgebraVisuals.render(figure, spec);
          else globalThis.notebookComponents.mount(figure, spec);
        } catch (error) {
          console.warn('Using the static version of ' + spec.id, error);
        }
      }
      notebookLanguages.sync(container);
      container.dataset.loaded = 'ready';
      const current = route();
      if (current.page === 'topic' && current.id === task.id) {
        const where = new URLSearchParams(current.query).get('passage');
        const match = /^(rule|steps|boundary|proof|why)\.(zh|en)$/u.exec(where ?? '');
        if (match) {
          const block = container.querySelector('.lesson-' + match[1]);
          const panel = block?.querySelector('.lesson-language-panel[lang="' + (match[2] === 'zh' ? 'zh-CN' : 'en') + '"]');
          if (panel) {
            if (panel.hidden) {
              const order = [...notebookLanguages.orderOf(main), match[2]];
              notebookLanguages.set(main, order);
              notebookLanguages.set(sidebar, order);
            }
            const heading = block.querySelector('.lesson-block-title');
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
            block.scrollIntoView({ block: 'start' });
          }
        }
      }
    } catch {
      delete container.dataset.loaded;
      container.innerHTML = '<p class="lecture-loading" role="status">讲解暂时无法加载。</p>' +
        '<button class="button small" type="button" data-retry-lecture>重新加载讲解</button>';
    } finally {
      container.removeAttribute('aria-busy');
    }
  }

  function prerequisiteList(task) {
    return `<ul class="prerequisite-list">
      ${task.prerequisites.map((id) => {
        const prerequisite = tasksById.get(id);
        return `<li><a href="${taskUrl(prerequisite)}">${bilingualTitle(prerequisite.title)}</a></li>`;
      }).join('')}
    </ul>`;
  }

  function recordStatus() {
    return unsavedCourses.has(course.id) ? '暂未保存，请导出备份' : '已保存在此浏览器';
  }

  function questionLocation(id) {
    if (!id) return;
    for (const [sheet, chapters] of [['章节训练卷', course.practice], ['补充训练卷', course.supplements]]) {
      for (const [chapter, questions] of Object.entries(chapters ?? {})) {
        const index = questions.indexOf(id);
        if (index >= 0) return { chapter, sheet, number: index + 1 };
      }
    }
  }

  function topicPage(task, from) {
    const { chapter, section } = sections.get(task.sectionNumber);
    const record = recordFor(task);
    const index = course.tasks.indexOf(task);
    const previous = course.tasks[index - 1];
    const next = course.tasks[index + 1];
    const paper = questionLocation(from);
    return `
      <header class="page-heading lesson-heading">
        <p class="breadcrumb">
          <a href="${courseUrl()}">${escapeHtml(course.name)}</a> <span aria-hidden="true">/</span>
          <a href="${chapterUrl(chapter)}">第 ${chapter.number} 章</a> <span aria-hidden="true">/</span>
          <a href="${sectionUrl(section)}">${section.number} ${bilingualTitle(section.title)}</a>
        </p>
        ${paper ? `<a class="paper-return" href="${courseUrl('outline/' + paper.chapter + '/' + from)}?resume=1">← 返回第 ${paper.chapter} 章${paper.sheet} · 第 ${paper.number} 题</a>` : ''}
        <h1>${bilingualTitle(task.title)}</h1>
        ${textbookReference(entriesByNumber.get(task.outlineNumber))}
        ${notebookLanguages.controls('讲义语言')}
      </header>
      <div class="lesson-layout">
        <article class="lesson-content" aria-label="知识点内容">
          ${task.prerequisites.length ? `<section class="lesson-prerequisites"><h2>先修知识</h2>${prerequisiteList(task)}</section>` : ''}
          ${lecturePlaceholder(task)}
          <nav class="topic-navigation" aria-label="知识点导航">
            ${previous ? `<a href="${taskUrl(previous)}"><small>上一个知识点</small><strong>${bilingualTitle(previous.title)}</strong></a>` : ''}
            ${next ? `<a href="${taskUrl(next)}" class="topic-next"><small>下一个知识点</small><strong>${bilingualTitle(next.title)}</strong></a>` : `<a class="topic-next" href="${sectionUrl(section)}"><small>返回本节</small><strong>${bilingualTitle(section.title)}</strong></a>`}
          </nav>
        </article>
        <aside class="learning-record" aria-labelledby="record-title">
          <h2 id="record-title">学习记录</h2>
          <label class="checkbox-row"><input id="task-completed" type="checkbox"${record.completed ? ' checked' : ''}> 标记学完</label>
          <label class="checkbox-row"><input id="task-review" type="checkbox"${record.needsReview ? ' checked' : ''}> 待复习</label>
          <label class="notes-label" for="personal-notes">个人笔记</label>
          <textarea id="personal-notes" rows="5" placeholder="记下要点或疑问"></textarea>
          <p class="record-caption" id="record-caption" role="status">${recordStatus()}</p>
        </aside>
      </div>`;
  }

  function setCourse(item) {
    if (course !== item) {
      if (backupDialog.open) backupDialog.close();
      pendingBackup = undefined;
      backupFile.value = '';
      restoreStatus.textContent = '';
      restoreButton.disabled = true;
    }
    course = item;
    picker.value = item?.id ?? '';
    sidebar.hidden = !item;
    document.querySelector('.primary-nav').hidden = !item;
    document.querySelector('#open-backup').hidden = !item;
    document.body.classList.toggle('at-overview', !item);
    document.body.dataset.course = item?.id ?? '';
    if (!item) return;
    ({ tasksById, sections, tasksBySection, entriesByNumber } = courseIndex(item));
    syncState();
    document.querySelector('[data-nav="study"]').href = courseUrl();
    document.querySelector('[data-nav="outline"]').href = courseUrl('outline');
    document.querySelector('[data-nav="review"]').href = courseUrl('review');
    document.querySelector('#backup-title').textContent = item.name + ' · 数据备份';
  }

  function render({ moveFocus = false, rememberVisit = true } = {}) {
    const current = route();
    let { id, entryId } = current;
    const { courseId, page, query } = current;
    setCourse(courses.get(courseId));
    selectedTasks = undefined;
    if (!course) {
      delete main.dataset.languageScope;
      main.innerHTML = courseId ? '<h1>未找到课程</h1><p><a href="#/">返回课程总览</a></p>' : courseOverview();
      document.title = '数学学习站 · 课程总览';
      if (moveFocus) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
      return;
    }
    const options = new URLSearchParams(query);
    const savedPaper = history.state?.paperReturn;
    const returning = page === 'outline' && savedPaper?.hash === location.hash && savedPaper.course === courseId;
    if (returning) {
      id = savedPaper.chapter;
      entryId = savedPaper.question;
    }
    const firstChapter = course.chapters[0];
    // Older saved links now open the exercises at their place in the outline.
    if (page === 'practice' || page === 'question') {
      const chapter = page === 'question'
        ? Object.keys(course.practice ?? {}).find((number) => course.practice[number].includes(id) || course.supplements?.[number]?.includes(id))
        : new URLSearchParams(query).get('chapter');
      const knownChapter = Object.hasOwn(course.practice ?? {}, chapter);
      location.replace(knownChapter
        ? courseUrl('outline/' + chapter + '/' + (page === 'question' ? id : 'exercises'))
        : courseUrl('outline'));
      return;
    }
    let html;
    let activeNav = 'study';
    let activeChapter = firstChapter.number;
    let selectedTask;

    if (page === 'topic' && tasksById.has(id)) {
      activeNav = 'outline';
      selectedTask = tasksById.get(id);
      if (rememberVisit) rememberTask(id);
      activeChapter = sections.get(selectedTask.sectionNumber).chapter.number;
      html = topicPage(selectedTask, options.get('from'));
    } else if (page === 'section' && sections.has(id)) {
      activeNav = 'outline';
      const context = sections.get(id);
      const subsection = context.section.subsections.find((entry) => entry.number === entryId);
      const tasks = tasksBySection.get(id);
      selectedTasks = subsection ? tasks.filter((task) => task.outlineNumber === subsection.number) : tasks;
      activeChapter = context.chapter.number;
      html = sectionPage(context, subsection, selectedTasks);
    } else if (page === 'outline') {
      activeNav = 'outline';
      activeChapter = course.chapters.find((chapter) => chapter.number === id)?.number;
      html = outline(activeChapter, entryId);
    } else if (page === 'review') {
      activeNav = 'review';
      activeChapter = undefined;
      html = reviewPage();
    } else if (!page) {
      const next = nextStudyTask();
      const activeTask = next ?? tasksById.get(state.lastTopicId);
      const chapter = sections.get(activeTask?.sectionNumber)?.chapter ?? firstChapter;
      activeChapter = chapter.number;
      html = dashboard(chapter, next);
    } else {
      html = `<header class="page-heading"><h1>未找到页面</h1><p>可以从课程目录查找章节或知识点。</p>
        ${buttonLink(courseUrl('outline'), '课程目录', 'primary')}</header>`;
    }

    for (const link of document.querySelectorAll('[data-nav]')) {
      if (link.dataset.nav === activeNav) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    main.innerHTML = html;
    notebookLanguages.set(main, notebookLanguages.preferred('reading'));
    document.title = (selectedTask ? titleText(selectedTask.title.zh) + ' · ' : '') + course.name + ' · 数学学习站';
    const savedList = history.state?.courseList;
    if (savedList?.hash === location.hash && typeof savedList.value === 'string') {
      if (page === 'outline' && savedList.value && !returning) {
        main.querySelector('#course-search').value = savedList.value;
        showSearchResults(savedList.value);
      }
      if (selectedTasks && ['todo', 'review'].includes(savedList.value)) {
        main.querySelector('#task-filter').value = savedList.value;
        filterSectionTasks(savedList.value);
      }
    }
    if (selectedTask) {
      document.querySelector('#personal-notes').value = recordFor(selectedTask).notes;
      populateLecture(main.querySelector('[data-lecture-id]'));
    }
    renderSidebar(activeChapter);
    if (page === 'outline' && activeChapter && course.practice?.[activeChapter] &&
        (entryId === 'exercises' || entryId === 'supplement' ||
        course.practice[activeChapter].includes(entryId) || course.supplements?.[activeChapter]?.includes(entryId))) {
      const panel = main.querySelector('[data-exercises="' + activeChapter + '"]');
      panel.open = true;
      const summary = panel.querySelector('summary');
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: 'start' });
      populateExercises(panel, loadChapter).then(() => {
        const item = panel.isConnected && document.getElementById(entryId);
        if (!item) return;
        if (returning || options.get('resume') === '1') {
          restorePaper(panel, entryId, returning ? savedPaper : null);
        } else {
          // A question permalink lands below the toolbar. Expose its controls while leaving its answer folded.
          panel.classList.add('show-exam-tools');
          panel.querySelector('[data-exam-tools]').setAttribute('aria-pressed', 'true');
        }
        item.querySelector('[data-question-number]').focus({ preventScroll: true });
        item.scrollIntoView({ block: 'start' });
      });
      return;
    }
    const target = page === 'outline' && entryId ? document.getElementById('outline-' + entryId) : null;
    if (target?.closest('details').open) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center' });
      return;
    }
    if (moveFocus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function currentTask() {
    const { courseId, page, id } = route();
    return page === 'topic' && courseId === course?.id ? tasksById.get(id) : undefined;
  }

  function filterSectionTasks(value) {
    const filtered = selectedTasks.filter((task) => {
      const record = recordFor(task);
      if (value === 'todo') return !record.completed;
      if (value === 'review') return record.needsReview;
      return true;
    });
    const list = document.querySelector('#section-task-list');
    list.innerHTML = taskRows(filtered, '没有符合筛选条件的知识点。', 'section');
    notebookLanguages.sync(list);
  }

  function showSavedStatus(task) {
    const caption = document.querySelector('#record-caption');
    if (caption) caption.textContent = recordStatus();
    renderSidebar(sections.get(task.sectionNumber).chapter.number);
  }

  main.addEventListener('change', (event) => {
    const { id, checked, value } = event.target;
    if (id === 'course-search') {
      rememberListControl(event.target);
      return;
    }
    if (id === 'task-filter' && selectedTasks) {
      rememberListControl(event.target);
      filterSectionTasks(value);
      return;
    }
    const task = currentTask();
    if (!task) return;
    if (id === 'task-completed') updateRecord(task, { completed: checked });
    else if (id === 'task-review') updateRecord(task, { needsReview: checked });
    else return;
    showSavedStatus(task);
  });

  main.addEventListener('input', (event) => {
    if (event.target.id === 'course-search') {
      showSearchResults(event.target.value);
      return;
    }
    if (event.target.id !== 'personal-notes') return;
    const task = currentTask();
    if (!task) return;
    updateRecord(task, { notes: event.target.value });
    document.querySelector('#record-caption').textContent = recordStatus();
  });

  main.addEventListener('click', (event) => {
    const retryExercises = event.target.closest('[data-retry-exercises]');
    if (retryExercises) {
      populateExercises(retryExercises.closest('[data-exercises]'), loadChapter);
      return;
    }
    const language = event.target.closest('[data-reading-choice]');
    if (language) {
      const scope = language.closest('[data-language-scope]');
      if (scope === main) {
        notebookLanguages.toggle(main, language.dataset.readingChoice, 'reading');
        notebookLanguages.set(sidebar, notebookLanguages.orderOf(main));
      }
      return;
    }
    const retry = event.target.closest('[data-retry-lecture]');
    if (retry) {
      populateLecture(retry.closest('[data-lecture-id]'));
      return;
    }
    const result = event.target.closest('.search-result');
    if (result) {
      const search = main.querySelector('#course-search');
      if (result.hash === location.hash) {
        search.value = '';
        rememberListControl(search);
        render({ moveFocus: true });
      } else {
        rememberListControl(search);
      }
    }
  });

  main.addEventListener('toggle', (event) => {
    const preview = event.target;
    if (!preview.open) return;
    if (preview.matches('[data-exercises]')) {
      populateExercises(preview, loadChapter);
      return;
    }
    if (!preview.classList.contains('lesson-preview')) return;
    const container = preview.querySelector('[data-lecture-id]');
    syncState();
    rememberTask(container.dataset.lectureId);
    populateLecture(container);
  }, true);

  document.querySelector('#skip-link').addEventListener('click', (event) => {
    event.preventDefault();
    main.focus();
  });

  document.querySelector('#open-backup').addEventListener('click', () => backupDialog.showModal());
  document.querySelector('#export-backup').addEventListener('click', () => {
    syncState();
    const file = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(file);
    const download = document.createElement('a');
    download.href = url;
    download.download = course.id + '.study-backup.json';
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  backupFile.addEventListener('change', async () => {
    const file = backupFile.files[0];
    pendingBackup = undefined;
    restoreButton.disabled = true;
    restoreStatus.textContent = '';
    if (!file || !course) return;
    const courseId = course.id;
    try {
      const backup = validateState(JSON.parse(await file.text()), courseId);
      if (course?.id !== courseId || backupFile.files[0] !== file) return;
      pendingBackup = backup;
      restoreButton.disabled = false;
      const count = Object.keys(backup.records).length;
      restoreStatus.textContent = `备份包含 ${count} 项学习记录。`;
    } catch (error) {
      if (backupFile.files[0] !== file) return;
      restoreStatus.textContent = error instanceof SyntaxError ? '文件格式无效，请选择 JSON 备份。' : error.message;
    }
  });

  document.querySelector('#restore-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!pendingBackup || course?.id !== pendingBackup.courseId) return;
    state = pendingBackup;
    saveState();
    render({ rememberVisit: false });
    pendingBackup = undefined;
    backupFile.value = '';
    restoreButton.disabled = true;
    restoreStatus.textContent = unsavedCourses.has(course.id) ? '已在此页面恢复记录，浏览器暂时无法保存。' : '已恢复学习记录。';
  });

  for (const item of courses.values()) {
    picker.add(new Option(item.name === item.subject ? item.name : item.subject + ' · ' + item.name, item.id));
  }
  picker.addEventListener('change', () => { location.hash = picker.value ? courseUrl('', picker.value) : '#/'; });
  window.addEventListener('storage', (event) => {
    if (event.key !== null && ![...courses.keys()].some((id) => storageKey(id) === event.key)) return;
    if (!course) { render(); return; }
    if (event.key !== null && event.key !== storageKey(course.id)) return;
    const task = currentTask();
    if (!task) { render({ rememberVisit: false }); return; }
    syncState();
    const record = recordFor(task);
    main.querySelector('#task-completed').checked = record.completed;
    main.querySelector('#task-review').checked = record.needsReview;
    const notes = main.querySelector('#personal-notes');
    if (document.activeElement !== notes) notes.value = record.notes;
    showSavedStatus(task);
  });
  window.addEventListener('hashchange', () => render({ moveFocus: true }));
  render();
})();
