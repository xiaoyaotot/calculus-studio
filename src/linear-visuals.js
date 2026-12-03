(() => {
  'use strict';

  const escape = (value) => String(value).replace(/[&<>"']/gu, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const number = (n) => String(Number(n.toFixed(4))).replace('-', '−');
  const tuple = (values) => '(' + values.map(number).join(', ') + ')';
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const times = (a, k) => a.map((v) => v * k);
  const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
  const bil = (zh, en) => `<span lang="zh-CN">${escape(zh)}</span><span class="la-en" lang="en">${escape(en)}</span>`;
  const expression = (plain) => `<span class="la-expression">${escape(plain)}</span>`;
  const tile = (drawing, label) => `<div class="la-tile">${drawing}<div class="la-tile-label">${label}</div></div>`;
  const scroll = (content) => `<div class="la-table-wrap">${content}</div>`;
  const note = (markup) => `<div class="la-visual-note">${markup}</div>`;

  function matrix(data, { cellClass = () => '', cutCol = -1, cutRow = -1, label = '', cellContent } = {}) {
    const rows = data.map((row, i) => `<tr>${row.map((v, j) => {
      const classes = [cellClass(i, j), j === cutCol ? 'la-cut-col' : '', i === cutRow ? 'la-cut-row' : ''];
      return `<td class="${classes.join(' ')}">${cellContent ? cellContent(v, i, j) : escape(number(v))}</td>`;
    }).join('')}</tr>`).join('');
    return `<span class="la-brackets"><table aria-label="${escape(label)}"><tbody>${rows}</tbody></table></span>`;
  }

  function cellMatrix(key, values, selected, label, options = {}) {
    return matrix(values, { ...options, label, cellContent(value, row, col) {
      const index = row * values[0].length + col;
      const active = index === selected;
      const accessible = `第 ${row + 1} 行第 ${col + 1} 列 / Row ${row + 1}, column ${col + 1}: ${number(value)}`;
      return `<button type="button" data-la-cell="${escape(key)}" data-index="${index}" aria-pressed="${active}"
        tabindex="${active ? 0 : -1}" aria-label="${escape(accessible)}">${escape(number(value))}</button>`;
    } });
  }

  function table(headers, rows) {
    return scroll(`<table class="la-grid-table"><thead><tr>${headers.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((row) =>
      `<tr>${row.map((v, i) => i ? `<td>${v}</td>` : `<th scope="row">${v}</th>`).join('')}</tr>`).join('')}</tbody></table>`);
  }

  // Every drawing uses a single uniform scale along both axes, including the ellipse and right angles.
  function plot(bounds, { grid = true, axes = ['x', 'y'], compact = false } = {}) {
    const [xmin, xmax, ymin, ymax] = bounds;
    const [width, height] = compact ? [190, 138] : [300, 220];
    const scale = Math.min((width - 36) / (xmax - xmin), (height - 34) / (ymax - ymin));
    const px = (x) => width / 2 + (x - (xmin + xmax) / 2) * scale;
    const py = (y) => height / 2 - (y - (ymin + ymax) / 2) * scale;
    const xy = ([x, y]) => `${px(x).toFixed(2)},${py(y).toFixed(2)}`;
    const shapes = [], labels = [];
    const line = (a, b, style = 'curve') => shapes.push(`<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" class="la-${style}"/>`);
    const path = (points, style = 'curve') => shapes.push(`<polyline points="${points.map(xy).join(' ')}" class="la-${style}"/>`);
    const region = (points) => shapes.push(`<polygon points="${points.map(xy).join(' ')}" class="la-region"/>`);
    const mark = (p, style = 'point') => shapes.push(`<circle cx="${px(p[0])}" cy="${py(p[1])}" r="3.8" class="la-${style}"/>`);
    const text = (p, t, dx = 0, dy = -8, anchor = 'middle') => labels.push(`<text x="${px(p[0]) + dx}" y="${py(p[1]) + dy}" text-anchor="${anchor}">${escape(t)}</text>`);
    const arrow = (a, b, style = 'curve') => {
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-10) return;
      line(a, b, style);
      const angle = Math.atan2(py(b[1]) - py(a[1]), px(b[0]) - px(a[0]));
      const head = (offset) => [px(b[0]) - 7 * Math.cos(angle + offset), py(b[1]) - 7 * Math.sin(angle + offset)].join(',');
      shapes.push(`<polyline points="${head(-0.46)} ${xy(b)} ${head(0.46)}" class="la-${style}"/>`);
    };
    if (grid) {
      for (let i = Math.ceil(xmin); i <= xmax; i++) line([i, ymin], [i, ymax], 'grid');
      for (let j = Math.ceil(ymin); j <= ymax; j++) line([xmin, j], [xmax, j], 'grid');
    }
    if (axes) {
      line([xmin, 0], [xmax, 0], 'axis');
      line([0, ymin], [0, ymax], 'axis');
      text([xmax, 0], axes[0], 5, 4, 'start');
      text([0, ymax], axes[1], 0, -5);
    }
    const svg = () => `<svg class="la-plot" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">${shapes.join('')}${labels.join('')}</svg>`;
    return { line, path, region, arrow, mark, text, svg };
  }

  function interactiveFigure(spec, title, content) {
    const figure = document.createElement('figure');
    figure.className = 'la-visual';
    figure.dataset.visualId = spec.id;
    figure.dataset.visualMode = 'interactive';
    figure.innerHTML = `<figcaption>${bil(...title)}</figcaption>${content}`;
    return figure;
  }

  function constraintOverlay(d) {
    const g = plot([-0.3, 3.55, -0.6, 3.6]);
    const [first, second, third] = d.equations;
    for (const [eq, style] of [[first, 'curve'], [second, 'warm']]) {
      const [a, b, c] = eq;
      const y = (x) => (c - a * x) / b;
      const endpoints = [[0, y(0)], [3.4, y(3.4)]];
      if (endpoints[0][1] < -0.6) endpoints[0] = [(c + b * 0.6) / a, -0.6];
      g.line(...endpoints, style);
    }
    for (const [i, rhs] of d.thirdRhs.entries()) {
      const x = rhs / third[0];
      g.line([x, -0.6], [x, 3.6], i ? 'dotted' : 'dashed');
      g.text([x, 3.35], `2x = ${rhs}`, i ? 4 : -4, 0, i ? 'start' : 'end');
    }
    g.text([0.2, 2.8], 'x + y = 3', 2, -9, 'start');
    g.text([3.35, 2.35], 'x − y = 1', 0, -8, 'end');
    g.mark(d.candidate); g.text(d.candidate, tuple(d.candidate), -8, -9, 'end');
    return g.svg();
  }

  function blockProduct(d) {
    const cut = d.innerCuts[0];
    const a = matrix(d.A, { cutCol: cut, cellClass: (i) => i === 1 ? 'la-active-cell' : '', label: 'A' });
    const b = matrix(d.B, { cutRow: cut, cellClass: (i, j) => j === 0 ? 'la-active-cell' : '', label: 'B' });
    const c = matrix(d.output, { cellClass: (i, j) => i === 1 && j === 0 ? 'la-result-cell' : '', label: 'AB' });
    const terms = d.A[1].map((v, i) => v * d.B[i][0]);
    const left = terms.slice(0, cut).reduce((sum, x) => sum + x, 0);
    const right = terms.slice(cut).reduce((sum, x) => sum + x, 0);
    return `<div class="la-math-line">${a}<span>×</span>${b}<span>=</span>${c}</div>` + note(expression(`(AB)₂₁ = ${left} + ${right} = ${d.output[1][0]}`));
  }

  function parallelograms(d) {
    const origin = [0, 0];
    const possibilities = d.secondEndpoints.map((v, i) => {
      const g = plot([-0.5, 6.4, -0.55, 4.45], { compact: true, grid: false });
      g.region([origin, d.u, add(d.u, v), v]);
      g.arrow(origin, d.u); g.arrow(origin, v, 'warm');
      return tile(g.svg(), `v = ${tuple(v)}<br>det[u　v] = ${number(d.determinants[i])}`);
    });
    return `<div class="la-tiles">${possibilities.join('')}</div>` + note(expression(`u = ${tuple(d.u)}　·　det[v　u] = −det[u　v]`));
  }

  function cofactor(d) {
    const [row, col] = d.initialEntry.map((n) => n - d.indexBase);
    const full = matrix(d.matrix, { label: 'A', cellClass: (i, j) => i === row && j === col ? 'la-result-cell' : i === row || j === col ? 'la-removed-cell' : '' });
    const minorMatrix = d.matrix.filter((_, i) => i !== row).map((r) => r.filter((_, j) => j !== col));
    return `<div class="la-math-line">${full}<span>→</span>${matrix(minorMatrix, { label: 'Minor submatrix / 余子阵' })}</div>` +
      note(expression(`M₂₃ = ${number(d.minor)}　·　C₂₃ = ${number(d.cofactor)}　·　a₂₃ C₂₃ = ${number(d.term)}`));
  }

  const oblique = ([x, y, z]) => [x - 0.48 * y, 0.22 * x + 0.38 * y + 0.92 * z];

  function span(d) {
    const [u, v] = d.generators, [a, b] = d.initial;
    const p = add(times(u, a), times(v, b));
    const at = (i, j) => oblique(add(times(u, i), times(v, j)));
    const g = plot([-2.1, 3.55, -0.5, 8.25], { axes: false, grid: false });
    g.region([at(0, 0), at(3, 0), at(3, 3), at(0, 3)]);
    for (let i = 0; i <= 3; i++) {
      g.line(at(i, 0), at(i, 3), 'faint');
      g.line(at(0, i), at(3, i), 'faint');
    }
    const ground = oblique([p[0], p[1], 0]);
    g.line(ground, at(a, b), 'dashed'); g.mark(ground, 'hollow');
    g.arrow(at(0, 0), at(a, 0)); g.arrow(at(a, 0), at(a, b), 'warm'); g.mark(at(a, b));
    g.text(at(a, b), tuple(p), 7, -6, 'start'); g.text(ground, tuple([p[0], p[1], 0]), -4, 15);
    return g.svg() + note(expression(`${a} ${tuple(u)} + ${b} ${tuple(v)} = ${tuple(p)}　·　z = x + y`));
  }

  function basis(d) {
    const [u, v] = d.basisColumns, [a, b] = d.basisCoordinates;
    const g = plot([-0.5, 3.55, -1.2, 2.55]);
    g.line([-0.4, -0.4], [2.45, 2.45], 'dashed');
    g.line([-0.4, 0.4], [1.15, -1.15], 'dashed');
    g.arrow([0, 0], times(u, a)); g.arrow(times(u, a), d.standardPoint, 'warm');
    g.mark(d.standardPoint); g.text(d.standardPoint, 'P', 9, -3, 'start');
    g.text(u, 'b₁', -9, -6); g.text(v, 'b₂', 10, 1);
    return g.svg() + note(expression(`P = ${tuple(d.standardPoint)} = ${a}b₁ + ${b === 1 ? '' : b}b₂`));
  }

  function projection(d) {
    const g = plot([-0.45, 2.7, -0.55, 2.3]);
    g.line([-0.4, -0.4], [2.2, 2.2], 'dashed');
    g.arrow([0, 0], d.point, 'faint'); g.arrow([0, 0], d.foot); g.arrow(d.foot, d.point, 'warm');
    const [x, y] = d.foot;
    g.path([[x - 0.15, y - 0.15], [x, y - 0.3], [x + 0.15, y - 0.15]], 'axis');
    g.mark(d.foot); g.text(d.foot, `F ${tuple(d.foot)}`, -6, -10, 'end'); g.text(d.point, `P ${tuple(d.point)}`, 0, 16);
    const coefficients = d.directionScale.map((k) => k === 1 || k === -1 ? number(k) : `1/${k}`);
    return g.svg() + table([bil('方向倍数', 'Scale'), ...d.directionScale.map((v) => expression(number(v)))], [[bil('投影系数', 'Coefficient'), ...coefficients.map(expression)]]);
  }

  function linePair(d) {
    const common = [-1.45, 1.45, -0.7, 1.5];
    const top = plot(common, { compact: true, axes: ['x', 'y'], grid: false });
    top.line([-1.35, 0], [1.35, 0]); top.line([0, -0.65], [0, 1.3], 'warm');
    const sides = d.heights.map((h) => {
      const g = plot(common, { compact: true, axes: ['x', 'z'], grid: false });
      g.line([-1.35, 0], [1.35, 0]); g.mark([0, h], 'point-warm'); g.text([0, h], `h = ${h}`, 8, -6, 'start');
      return tile(g.svg(), h ? bil('异面', 'Skew lines') : bil('相交', 'Intersecting lines'));
    });
    return `<div class="la-tiles">${tile(top.svg(), bil('共同的俯视图', 'Shared top view'))}${sides.join('')}</div>`;
  }

  function distancePlane(d) {
    const [a, b] = [[1.35, -1.35, 0], [0, 1.15, -1.15]];
    const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => oblique(add(d.foot, add(times(a, i), times(b, j)))));
    const g = plot([-4, 2, -1, 4.9], { axes: false, grid: false });
    g.region(corners);
    const f = oblique(d.foot), p = oblique(d.point);
    g.arrow(f, p, 'warm'); g.mark(f); g.mark(p, 'point-warm'); g.text(f, `F ${tuple(d.foot)}`, -6, 16); g.text(p, `P ${tuple(d.point)}`, 0, -10);
    const residual = add(d.point, times(d.foot, -1));
    return g.svg() + note(expression(`F · n = ${number(dot(d.foot, d.normal))}　·　P − F = ${tuple(residual)} = 2n　·　‖P − F‖² = ${d.distanceSquared}`));
  }

  function fibres(d) {
    return table(['t', bil('输入', 'Input'), bil('输出', 'Output')], d.parameters.map((t) => {
      const point = add(d.particular, times(d.kernelDirection, t));
      return [number(t), expression(tuple(point)), expression(tuple(d.matrix.map((row) => dot(row, point))))];
    }));
  }

  function derivativeColumns(d) {
    const third = (i, j) => j === 2 ? 'la-active-cell' : '';
    const tupleText = (basis) => '(' + basis.join(', ') + ')';
    const orderedMatrix = (basis, rows) => `<div class="la-labelled-matrix">${expression(tupleText(basis))}${matrix(rows, { cellClass: third, label: 'D ' + tupleText(basis) })}</div>`;
    return `<div class="la-math-line">${orderedMatrix(d.codomain, d.matrix)}<span>⇄</span>${orderedMatrix([...d.codomain].reverse(), [...d.matrix].reverse())}</div>` + note(expression(`D(${d.domain[2]}) = 2t`));
  }

  function gramSchmidt(d) {
    const s = Math.sqrt(dot(d.projected, d.projected)), r = Math.sqrt(dot(d.residual, d.residual));
    const g = plot([-0.2, 1.6, -0.25, 1.55], { axes: false, grid: false });
    g.line([-0.16, 0], [1.55, 0], 'dashed'); g.arrow([0, 0], [s, r], 'faint');
    g.arrow([0, 0], [s, 0]); g.arrow([s, 0], [s, r], 'warm');
    g.path([[s - 0.12, 0], [s - 0.12, 0.12], [s, 0.12]], 'axis');
    g.text([0, 0], 'O', -5, 15); g.text([s / 2, 0], 'proj', 0, 18); g.text([s, r / 2], 'r', 12, 3); g.text([s, r], 'v₂', 0, -9);
    return g.svg() + note(expression(`r = (½, −½, 1)　·　r · v₁ = ${number(dot(d.residual, d.inputs[0]))}　·　q₂ = ${tuple(d.unitNumerator)}/√${d.unitDenominatorSquared}`));
  }

  function eigenpairs(d) {
    return `<div class="la-tiles">${d.inputs.map((v, i) => {
      const image = d.outputs[i], det = v[0] * image[1] - v[1] * image[0];
      const g = plot([-0.45, 3.35, -0.45, 3.45], { compact: true });
      g.arrow([0, 0], image, 'warm'); g.arrow([0, 0], v); g.mark(v, 'hollow');
      return tile(g.svg(), `${expression(tuple(v) + ' → ' + tuple(image))}<br>det[v　Av] = ${number(det)}`);
    }).join('')}</div>`;
  }

  function eigenvectorOrder(d) {
    const [first, second] = d.orders;
    const cases = [[first, first], [first, second], [second, second]];
    return table([bil('向量列', 'Columns of P'), bil('对角元', 'Diagonal of D'), bil('逐列相等', 'Equality')], cases.map(([p, order]) => {
      const targets = p.map((index) => d.matrix.map((row) => dot(row, d.columns[index])));
      const results = p.map((index, j) => times(d.columns[index], d.values[order[j]]));
      const same = targets.every((col, j) => col.every((v, i) => v === results[j][i]));
      return [p.map((i) => ['v₁', 'v₂'][i]).join(', '), expression(tuple(order.map((i) => d.values[i]))), same ? 'AP = PD' : 'AP ≠ PD'];
    }));
  }

  function ellipse(d, center) {
    const axes = d.axes.map((axis) => times(axis, 1 / Math.sqrt(dot(axis, axis))));
    const lengths = d.eigenvalues.map((lambda) => Math.sqrt(d.level / lambda));
    const extent = 2.62, [cx, cy] = center;
    const g = plot([cx - extent, cx + extent, cy - extent, cy + extent]);
    const endpoint = (i, length) => add(center, times(axes[i], length));
    const points = Array.from({ length: 129 }, (_, i) => {
      const theta = 2 * Math.PI * i / 128;
      return add(endpoint(0, lengths[0] * Math.cos(theta)), times(axes[1], lengths[1] * Math.sin(theta)));
    });
    g.region(points);
    for (const i of [0, 1]) {
      g.line(endpoint(i, -2.72), endpoint(i, 2.72), 'dashed');
      const end = endpoint(i, lengths[i]);
      g.arrow(center, end, i ? 'warm' : 'curve');
      g.text(end, i ? '√5' : '1', i ? -4 : 7, -8);
    }
    g.mark(center); g.text(center, 'C', -3, 17);
    const params = `<div class="la-ellipse-facts"><div>${bil('中心', 'Center')}${expression('C = ' + tuple(center))}</div><div>${bil('短半轴', 'Semiminor axis')}${expression('ℓ = 1　u ∥ ' + tuple(d.axes[0]))}</div><div>${bil('长半轴', 'Semimajor axis')}${expression('ℓ = √5　v ∥ ' + tuple(d.axes[1]))}</div></div>`;
    return `<div class="la-ellipse">${g.svg()}${params}</div>` + `<div class="la-math-line la-equation"><span>A =</span>${matrix(d.matrix, { label: 'A' })}${expression('5s² + t² = 5')}</div>`;
  }

  function conicTypes(d) {
    const chinese = ['抛物线', '两条平行线', '二重直线'];
    return `<div class="la-tiles">${d.presets.map((eq, i) => {
      const g = plot([-2.55, 2.55, -1.85, 2], { compact: true, grid: false });
      if (i === 0) g.path(Array.from({ length: 51 }, (_, k) => { const x = -2.55 + k * 5.1 / 50; return [x, x * x / 4]; }));
      if (i === 1) for (const x of [-2, 2]) g.line([x, -1.85], [x, 2]);
      if (i === 2) g.line([-2, 2], [1.85, -1.85]);
      return tile(g.svg(), `${expression(eq)}<br>${bil(chinese[i], d.loci[i])}`);
    }).join('')}</div>` + note(expression('b² − 4ac = 0'));
  }

  function slices(d) {
    const k = d.initial.k;
    const possibilities = d.heights.filter((h) => h >= 0).map((h) => {
      const r2 = k + h * h, g = plot([-2.1, 2.1, -2, 2], { compact: true, grid: false });
      let description;
      if (r2 < 0) { g.text([0.7, 0.8], '∅', 0, 0); description = bil('无实截线', 'Empty trace'); }
      else if (r2 === 0) { g.mark([0, 0]); description = bil('一个点', 'One point'); }
      else {
        g.path(Array.from({ length: 81 }, (_, i) => [Math.cos(i * Math.PI / 40) * Math.sqrt(r2), Math.sin(i * Math.PI / 40) * Math.sqrt(r2)]));
        description = expression(`r = √${r2}`);
      }
      return tile(g.svg(), `${expression(`z = ${h}　·　r² = ${number(r2)}`)}<br>${description}`);
    });
    return `<div class="la-tiles">${possibilities.join('')}</div>` + note(expression(`x² + y² = k + h²　·　k = ${number(k)}`));
  }

  const staticViews = {
    'translated-principal-axes': [['平移后的中心与主轴', 'Center and principal axes after translation'], d => ellipse(d, d.center)],
    'constraint-overlay': [['三条直线的公共点', 'A common point of three lines'], constraintOverlay],
    'block-product-inspector': [['分块乘积', 'Block multiplication'], blockProduct],
    'oriented-parallelogram': [['平行四边形的有向面积', 'Signed areas'], parallelograms],
    'cofactor-grid': [['沿第二行展开', 'Cofactor expansion along row 2'], cofactor],
    'span-parameters': [['平面上的线性组合', 'A linear combination in the plane'], span],
    'basis-coordinates': [['同一点，两组坐标', 'One point in two bases'], basis],
    'projection-foot': [['垂足和残差', 'Projection and residual'], projection],
    'line-position': [['从两个方向看直线', 'Two views of the lines'], linePair],
    'distance-to-plane': [['点到平面的垂线', 'The perpendicular to a plane'], distancePlane],
    'map-fibres': [['同一输出的原像', 'Preimages of one output'], fibres],
    'basis-image-columns': [['导数映射的矩阵', 'Matrix of the derivative map'], derivativeColumns],
    'projection-steps': [['正交分解', 'Orthogonal decomposition'], gramSchmidt],
    'eigendirections': [['向量与它的像', 'Vectors and their images'], eigenpairs],
    'eigenvector-order': [['特征向量与特征值的顺序', 'Matching eigenvectors with eigenvalues'], eigenvectorOrder],
    'principal-axis-ellipse': [['椭圆的主轴', 'Principal axes of an ellipse'], (d) => ellipse(d, [0, 0])],
    'conic-degeneracy': [['相同判别式下的三种曲线', 'Three conics with the same discriminant'], conicTypes],
    'quadric-slices': [['不同高度的水平截面', 'Horizontal cross sections'], slices],
  };

  const subscript = (n) => String(n).replace(/\d/gu, (c) => '₀₁₂₃₄₅₆₇₈₉'[Number(c)]);

  function readOperation(step) {
    const swap = /^swap\((\d+),(\d+)\)$/u.exec(step);
    if (swap) {
      const rows = [Number(swap[1]), Number(swap[2])];
      return { kind: 'swap', rows, formula: `R${subscript(rows[0])} ↔ R${subscript(rows[1])}` };
    }
    const change = /^R(\d+)\s*=\s*R\1\s*([+-])\s*(\d+)?\s*R(\d+)$/u.exec(step);
    if (!change) return { kind: 'other', rows: [], formula: step };
    const [target, source] = [Number(change[1]), Number(change[4])];
    const factor = Number(change[3] ?? 1) * (change[2] === '-' ? -1 : 1);
    return { kind: 'replace', rows: [target, source], factor,
      formula: `R${subscript(target)} ← R${subscript(target)} ${factor < 0 ? '−' : '+'} ${change[3] || ''}R${subscript(source)}` };
  }

  function rowEquation(row, names) {
    let lhs = '';
    names.forEach((name, i) => {
      const coefficient = row[i];
      if (!coefficient) return;
      const sign = lhs ? (coefficient < 0 ? ' − ' : ' + ') : (coefficient < 0 ? '−' : '');
      const magnitude = Math.abs(coefficient);
      lhs += sign + (magnitude === 1 ? '' : number(magnitude)) + name;
    });
    return (lhs || '0') + ' = ' + number(row.at(-1));
  }

  function entryCalculation(old, source, factor) {
    const term = source < 0 ? '(' + number(source) + ')' : number(source);
    return number(old) + (factor < 0 ? ' − ' : ' + ') +
      (Math.abs(factor) === 1 ? '' : number(Math.abs(factor)) + ' × ') + term;
  }

  const rowName = (index) => 'R' + subscript(index + 1);
  const workTitle = (zh, en) => `<p class="la-work-title">${bil(zh, en)}</p>`;
  function backSubstitution(data, echelon) {
    const variables = data.columnNames.slice(0, -1);
    if (echelon.length !== variables.length || echelon.some((row, i) =>
      row[i] === 0 || row.slice(0, i).some(v => v !== 0))) return '';
    const items = echelon.map((row, i) => {
      let rhs = number(row.at(-1));
      const contributions = row.slice(i + 1, -1).map((v, j) => v * data.solution[i + j + 1]).filter(v => v !== 0);
      for (const value of contributions) rhs += (value < 0 ? ' + ' : ' − ') + number(Math.abs(value));
      if (row[i] !== 1) rhs = (contributions.length ? '(' + rhs + ')' : rhs) + ' / ' + number(row[i]);
      const answer = number(data.solution[i]);
      const line = variables[i] + ' = ' + rhs + (rhs === answer ? '' : ' = ' + answer);
      return `<li>${expression(rowEquation(row, variables) + '  ⇒  ' + line)}</li>`;
    });
    return workTitle('由末行回代', 'Back substitution') + '<ol class="la-row-equations">' + items.reverse().join('') + '</ol>';
  }

  function gaussianWork(d, states, operations, step) {
    const variables = d.columnNames.slice(0, -1);
    const current = states[step];
    const equations = (indices) => '<ul class="la-row-equations">' + indices.map((i) =>
      `<li><span class="la-row-id">${rowName(i)}</span> ${expression(rowEquation(current[i], variables))}</li>`).join('') + '</ul>';
    if (step === 0) {
      return workTitle('每行对应一个方程', 'One equation per row') + equations(current.map((_, i) => i)) +
        '<p class="la-work-note">' + bil('竖线左边是各未知量的系数，右边是方程的常数项。',
          'The entries to the left of the bar are coefficients. The entry to its right is the right-hand side.') + '</p>';
    }
    const op = operations[step - 1], before = states[step - 1];
    if (op.kind === 'other') return workTitle('变换后的方程', 'Equations after the operation') + equations(current.map((_, i) => i));
    const [target, source] = op.rows.map(n => n - 1);
    if (op.kind === 'swap') {
      return workTitle('换行后的方程', 'Equations after the interchange') + equations([target, source]) +
        '<p class="la-work-note">' + bil('两个方程交换位置，常数项跟随各自的系数行。',
          'The equations exchange places. Each right-hand side moves with its own coefficients.') + '</p>';
    }
    const entries = d.columnNames.map((label, j) => {
      const rhs = j === variables.length;
      const calculation = entryCalculation(before[target][j], before[source][j], op.factor);
      return `<div${rhs ? ' class="la-rhs-check"' : ''}><dt>${rhs ? bil('右端项', 'RHS') : escape(label)}</dt>
        <dd>${expression(calculation + ' = ' + number(current[target][j]))}</dd></div>`;
    });
    return workTitle('用上一步的两行逐列计算', 'Compute each entry from the two previous rows') +
      '<dl class="la-entry-checks">' + entries.join('') + '</dl>' + equations([target]) +
      (step === operations.length ? backSubstitution(d, current) : '');
  }

  const gaussianTitle = ['行变换', 'Elementary row operations'];
  function gaussian(spec) {
    const d = spec.data, states = [d.initial, ...d.states], operations = d.steps.map(readOperation);
    const figure = interactiveFigure(spec, gaussianTitle,
      '<div class="la-controls">' +
      `<button type="button" data-la-action="back">${bil('上一步', 'Back')}</button><button type="button" data-la-action="next">${bil('下一步', 'Next')}</button><button type="button" data-la-action="reset">${bil('复位', 'Reset')}</button></div>
       <div class="la-stage"></div><div class="la-step-work"></div><div class="la-next"></div>
       <p class="la-sr" role="status" aria-atomic="true"></p>`);
    const stage = figure.querySelector('.la-stage');
    const work = figure.querySelector('.la-step-work'), announcement = figure.querySelector('[role="status"]');
    const buttons = Object.fromEntries([...figure.querySelectorAll('button')].map((button) => [button.dataset.laAction, button]));
    let step = 0;
    const paint = () => {
      const upcoming = operations[step], completed = operations[step - 1];
      const header = '<th scope="col"><span class="la-sr">Row / 行</span></th>' + d.columnNames.map((x) => `<th scope="col">${escape(x)}</th>`).join('');
      const rows = states[step].map((row, i) => {
        const operation = completed ?? upcoming;
        let style = '', role = '';
        if (operation?.rows.includes(i + 1)) {
          if (operation.kind === 'replace' && operation.rows[0] === i + 1) {
            style = 'la-target-row'; role = '目标行 / Target row';
          } else if (operation.kind === 'replace') {
            style = 'la-source-row'; role = '参照行 / Source row';
          } else {
            style = 'la-swap-row'; role = '交换行 / Row in the interchange';
          }
        }
        return `<tr class="${style}"><th scope="row" aria-label="${escape([rowName(i), role].filter(Boolean).join(' · '))}">${rowName(i)}</th>${row.map((v, j) => `<td class="${step > 0 && v !== states[step - 1][i][j] ? 'la-updated-cell' : ''}">${number(v)}</td>`).join('')}</tr>`;
      }).join('');
      const status = step === 0 ? bil('初始增广矩阵', 'Initial augmented matrix') : bil('已执行', 'Applied') + expression(completed.formula);
      const next = upcoming ? bil('下一次行变换', 'Next row operation') + expression(upcoming.formula) : bil('方程组的解', 'Solution') + expression(`(${d.columnNames.slice(0, -1).join(', ')}) = ${tuple(d.solution)}`);
      stage.innerHTML = `<div class="la-step-heading"><span>${status}</span><span class="la-step-count">${step} / ${operations.length}</span></div>` +
        `<div class="la-operation-matrix"><table aria-label="增广矩阵 / Augmented matrix"><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>`;
      work.innerHTML = gaussianWork(d, states, operations, step);
      figure.querySelector('.la-next').innerHTML = next;
      const active = document.activeElement;
      buttons.back.disabled = buttons.reset.disabled = step === 0;
      buttons.next.disabled = step === states.length - 1;
      if (active === buttons.next && buttons.next.disabled) buttons.back.focus({ preventScroll: true });
      if ((active === buttons.back || active === buttons.reset) && step === 0) buttons.next.focus({ preventScroll: true });
      if (completed) {
        const row = states[step][completed.rows[0] - 1];
        const equation = row ? rowEquation(row, d.columnNames.slice(0, -1)) : '';
        announcement.textContent = `第 ${step} 步 / Step ${step}. ${completed.formula}. ${equation}`;
      } else {
        announcement.textContent = '初始增广矩阵 / Initial augmented matrix';
      }
      figure.dataset.laStep = String(step);
      notebookLanguages.sync(figure);
    };
    buttons.back.addEventListener('click', () => { step = Math.max(step - 1, 0); paint(); });
    buttons.next.addEventListener('click', () => { step = Math.min(step + 1, states.length - 1); paint(); });
    buttons.reset.addEventListener('click', () => { step = 0; paint(); });
    paint();
    return figure;
  }

  const models = new Map();
  function register(kind, model) {
    if (models.has(kind)) throw new Error('Duplicate linear algebra visualization: ' + kind);
    models.set(kind, model);
  }

  const choice = (key, label, options, initial = 0) => ({ type: 'choice', key, label, options, initial });
  const stepper = (key, label, options, initial = 0) => ({ type: 'stepper', key, label, options, initial });
  const range = (key, label, min, max, step, initial) => ({ type: 'range', key, label, min, max, step, initial });
  const grid = (key, rows, cols, initial) => ({ type: 'grid', key, rows, cols, initial });
  const optionText = (label) => Array.isArray(label) ? label.join(' / ') : String(label);

  function controlMarkup(control) {
    const { key, label, type, options } = control;
    if (type === 'grid') return '';
    const name = bil(...label);
    if (type === 'stepper') {
      return `<div class="la-step-control" role="group" aria-label="${escape(optionText(label))}">
        <span>${name}</span><div class="la-controls">
          <button type="button" data-la-step-key="${key}" data-delta="-1">${bil('上一步', 'Back')}</button>
          <button type="button" data-la-step-key="${key}" data-delta="1">${bil('下一步', 'Next')}</button>
        </div><span class="la-control-value" data-la-value="${key}"></span></div>`;
    }
    if (type === 'range') {
      return `<label class="la-field"><span>${name} <span class="la-control-value" data-la-value="${key}" aria-hidden="true"></span></span>
        <input type="range" data-la-setting="${key}" min="${control.min}" max="${control.max}" step="${control.step}"></label>`;
    }
    return `<label class="la-field"><span>${name}</span><select data-la-setting="${key}">
      ${options.map((label, i) => notebookLanguages.option(i, label, escape)).join('')}
      </select></label>`;
  }

  function gridDestination(event, control, index) {
    const row = Math.floor(index / control.cols), col = index % control.cols;
    switch (event.key) {
      case 'ArrowLeft': return row * control.cols + Math.max(0, col - 1);
      case 'ArrowRight': return row * control.cols + Math.min(control.cols - 1, col + 1);
      case 'ArrowUp': return Math.max(0, row - 1) * control.cols + col;
      case 'ArrowDown': return Math.min(control.rows - 1, row + 1) * control.cols + col;
      case 'Home': return event.ctrlKey ? 0 : row * control.cols;
      case 'End': return (event.ctrlKey ? control.rows : row + 1) * control.cols - 1;
      default: return undefined;
    }
  }

  function explorer(spec, model) {
    const controls = model.controls(spec.data);
    const initial = Object.fromEntries(controls.map((c) => [c.key, c.initial]));
    const state = { ...initial };
    const figure = interactiveFigure(spec, model.title,
      `<div class="la-fields">${controls.map(controlMarkup).join('')}</div>
       <div class="la-scene"></div><div class="la-readout" role="status" aria-atomic="true"></div>
       <div class="la-controls la-reset"><button type="button" data-la-action="reset">${bil('复位', 'Reset')}</button></div>`);
    const scene = figure.querySelector('.la-scene'), readout = figure.querySelector('.la-readout');
    const reset = figure.querySelector('[data-la-action="reset"]');
    function paint() {
      const view = model.draw(spec.data, state);
      scene.innerHTML = view.html;
      readout.innerHTML = view.status;
      for (const control of controls) {
        const { key, type, options } = control, value = state[key];
        const input = figure.querySelector('[data-la-setting="' + key + '"]');
        if (input) input.value = String(value);
        const display = figure.querySelector('[data-la-value="' + key + '"]');
        if (display && type === 'stepper') {
          const label = options[value];
          display.innerHTML = `${value + 1} / ${options.length} · ${Array.isArray(label) ? bil(...label) : escape(label)}`;
        } else if (display) display.textContent = number(value);
        if (type === 'stepper') for (const button of figure.querySelectorAll('[data-la-step-key="' + key + '"]')) {
          const next = value + Number(button.dataset.delta);
          button.disabled = next < 0 || next >= options.length;
        }
      }
      reset.disabled = controls.every(({ key, initial: start }) => state[key] === start);
      notebookLanguages.sync(figure);
    }
    function update(key, value) {
      if (value === state[key]) return;
      state[key] = value;
      paint();
    }
    function selectCell(key, index) {
      update(key, index);
      scene.querySelector('[data-la-cell="' + key + '"][data-index="' + index + '"]').focus({ preventScroll: true });
    }
    const change = ({ target }) => {
      if (target.hasAttribute('data-la-setting')) update(target.dataset.laSetting, Number(target.value));
    };
    figure.addEventListener('input', change);
    figure.addEventListener('change', change);
    figure.addEventListener('click', ({ target }) => {
      const button = target.closest('button');
      if (!button || button.disabled) return;
      if (button === reset) {
        Object.assign(state, initial);
        paint();
        figure.querySelector('select, input, [data-la-step-key]:enabled, [data-la-cell][tabindex="0"]')?.focus({ preventScroll: true });
      } else if (button.hasAttribute('data-la-cell')) {
        selectCell(button.dataset.laCell, Number(button.dataset.index));
      } else if (button.hasAttribute('data-la-step-key')) {
        const key = button.dataset.laStepKey;
        update(key, state[key] + Number(button.dataset.delta));
      }
    });
    figure.addEventListener('keydown', (event) => {
      const key = event.target.dataset.laCell;
      if (!key) return;
      const control = controls.find((c) => c.key === key);
      const index = gridDestination(event, control, Number(event.target.dataset.index));
      if (index === undefined) return;
      event.preventDefault();
      selectCell(key, index);
    });
    paint();
    return figure;
  }

  function gaussianReference(d) {
    const states = [d.initial, ...d.states], operations = d.steps.map(readOperation);
    const tiles = states.map((state, i) => {
      const label = i ? escape(operations[i - 1].formula) : bil('初始矩阵', 'Initial matrix');
      return tile(matrix(state, { cutCol: state[0].length - 1, label: '增广矩阵 / Augmented matrix' }), label);
    });
    const checks = operations.flatMap((op, i) => {
      if (op.kind !== 'replace') return [];
      const [target, source] = op.rows.map(n => n - 1);
      const arithmetic = entryCalculation(states[i][target].at(-1), states[i][source].at(-1), op.factor);
      return `<li>${expression(op.formula)} · ${expression(arithmetic + ' = ' + number(states[i + 1][target].at(-1)))}</li>`;
    });
    return '<div class="la-tiles">' + tiles.join('') + '</div>' +
      '<div class="la-step-work">' + workTitle('核对右端项', 'Check the right-hand side') +
      '<ul class="la-row-equations">' + checks.join('') + '</ul>' + backSubstitution(d, states.at(-1)) + '</div>';
  }

  function staticFigure(spec) {
    const [title, draw] = spec.kind === 'row-operation-player' ? [gaussianTitle, gaussianReference]
      : (staticViews[spec.kind] ?? [['读图', 'Reading the figure'], () => '']);
    const reading = spec.staticText;
    return `<figure class="la-visual" data-visual-id="${escape(spec.id)}" data-visual-mode="static">
      <figcaption>${bil(...title)}</figcaption><div data-la-reference>${draw(spec.data)}
      <p class="${spec.supplemental ? 'la-sr' : 'la-reference-reading'}">${bil(reading.zh, reading.en)}</p></div></figure>`;
  }

  function render(container, spec) {
    if (!container.firstElementChild) container.innerHTML = staticFigure(spec);
    const current = container.firstElementChild;
    if (current.dataset.visualMode === 'interactive' && current.dataset.visualId === spec.id) return current;
    const model = models.get(spec.kind);
    if (!model && spec.kind !== 'row-operation-player') return current;
    const figure = model ? explorer(spec, model) : gaussian(spec);
    const reference = container.querySelector('[data-la-reference]');
    if (reference) {
      const details = document.createElement('details');
      details.className = 'la-reference';
      details.innerHTML = '<summary>' + bil('静态读图', 'Static reference') + '</summary>';
      details.append(reference);
      figure.append(details);
    }
    container.replaceChildren(figure);
    return figure;
  }

  globalThis.linearAlgebraVisuals = { render, staticFigure, register, choice, range, grid, stepper,
    cellMatrix, plot, matrix, table, bil, expression, note, tile, number, tuple, add, times, dot, oblique, subscript, escape };
})();
