import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import '../src/linear-visuals.js';

const chapters = new URL('../content/linear-algebra/chapters/', import.meta.url);
const specs = new Map();
for (const file of await readdir(chapters)) {
  const text = await readFile(new URL(file, chapters), 'utf8');
  for (const match of text.matchAll(/<!-- site:visual\s+([\s\S]*?)-->/gu)) {
    const spec = JSON.parse(match[1]);
    assert(!specs.has(spec.kind));
    specs.set(spec.kind, spec);
  }
}

// Use the browser registration entry point without installing a browser to run the mathematics tests.
const models = new Map();
const toolkit = { ...globalThis.linearAlgebraVisuals, register(kind, model) {
  assert(!models.has(kind));
  models.set(kind, model);
} };
for (const group of ['matrix', 'space', 'spectral']) {
  const source = await readFile(new URL('../src/linear-' + group + '-visuals.js', import.meta.url), 'utf8');
  runInNewContext(source, { linearAlgebraVisuals: toolkit });
}

function values(c) {
  if (c.type === 'range') return Array.from({ length: 1 + (c.max - c.min) / c.step }, (_, i) => c.min + i * c.step);
  if (c.type === 'grid') return Array.from({ length: c.rows * c.cols }, (_, i) => i);
  return c.options.map((_, i) => i);
}

function states(controls) {
  return controls.reduce((previous, c) => previous.flatMap(state =>
    values(c).map(value => ({ ...state, [c.key]: value }))), [{}]);
}

const text = (markup) => markup.replace(/<[^>]*>/gu, ' ').replaceAll('−', '-').replace(/\s+/gu, ' ').trim();

test('Gaussian elimination checks the previous rows and substitutes the correct right-hand sides', () => {
  const spec = structuredClone(specs.get('row-operation-player'));
  const d = spec.data;
  const reference = () => text(toolkit.staticFigure(spec));
  assert.match(reference(), /5 - 2 × 2 = 1/u);
  assert.match(reference(), /1 \+ 3 = 4/u);
  assert.match(reference(), /y \+ z = 3 ⇒ y = 3 - 2 = 1/u);

  // Keep the coefficient matrices and select a different consistent right-hand side.
  d.solution = [2, 1, 3];
  for (const matrix of [d.initial, ...d.states]) {
    for (const row of matrix) row[row.length - 1] = d.solution.reduce((sum, x, i) => sum + row[i] * x, 0);
  }
  assert.match(reference(), /8 - 2 × 3 = 2/u);
  assert.match(reference(), /2 \+ 4 = 6/u);
  assert.match(reference(), /2z = 6 ⇒ z = 6 \/ 2 = 3/u);
});

function draw(kind, state) {
  const view = models.get(kind).draw(specs.get(kind).data, state);
  return { html: view.html, scene: text(view.html), status: text(view.status) };
}

test('all 17 new models render the full input space with accessible results and static references', (t) => {
  assert.equal(specs.size, 18);
  assert.deepEqual(new Set(models.keys()), new Set([...specs.keys()].filter(k => k !== 'row-operation-player')));
  let combinations = 0;
  for (const [kind, spec] of specs) {
    const fallback = toolkit.staticFigure(spec);
    assert(fallback.includes('data-visual-mode="static"'));
    assert(fallback.includes(spec.staticText.zh) && fallback.includes(spec.staticText.en));
    const model = models.get(kind);
    if (!model) continue;
    const controls = model.controls(spec.data);
    for (const c of controls) assert(values(c).includes(c.initial), kind + '/' + c.key);
    for (const state of states(controls)) {
      combinations++;
      const view = model.draw(spec.data, state);
      assert.match(view.html, /<svg|<table/u, kind);
      assert.doesNotMatch(view.html + view.status, /NaN|Infinity|undefined/u, kind);
      assert.match(view.status, /lang="zh-CN"/u, kind);
      assert.match(view.status, /lang="en"/u, kind);
    }
  }
  t.diagnostic(combinations + ' control combinations across ' + models.size + ' diagrams');
});

test('matrix choices recompute the selected entry, sign, basis or eigencolumn', () => {
  assert.match(draw('constraint-overlay', { rhs: 0 }).status, /unique solution/u);
  assert.match(draw('constraint-overlay', { rhs: 1 }).status, /no solution/u);
  for (const [entry, contributions] of ['1 + 3 = 4', '0 + 0 = 0', '0 + 6 = 6', '1 + 0 = 1'].entries()) {
    assert(draw('block-product-inspector', { entry }).status.includes(contributions));
  }
  for (const endpoint of [0, 1, 2]) for (const order of [0, 1]) {
    const area = endpoint === 2 ? 0 : order ? -3 : 3;
    const result = draw('oriented-parallelogram', { endpoint, order });
    assert(result.scene.endsWith('= ' + area));
    assert(result.status.includes(area === 0 ? 'collinear' : area > 0 ? 'counterclockwise' : 'clockwise'));
  }
  const minors = [[-4, -8, 0], [-2, -4, -5], [12, 4, 0]];
  for (let entry = 0; entry < 9; entry++) {
    const result = draw('cofactor-grid', { entry });
    const row = Math.floor(entry / 3), col = entry % 3;
    const index = toolkit.subscript(row + 1) + toolkit.subscript(col + 1);
    assert(result.status.includes('M' + index + ' = ' + minors[row][col]));
    assert(result.scene.endsWith('= 20'));
  }
  for (const [input, coordinates] of [[0, ['(0, 0)', '(0, 0)']], [1, ['(1, 0)', '(0, 1)']], [2, ['(0, 2)', '(2, 0)']]]) {
    for (const order of [0, 1]) assert(draw('basis-image-columns', { input, order }).status.includes(coordinates[order]));
  }
  for (const vectors of [0, 1]) for (const values of [0, 1]) {
    const view = draw('eigenvector-order', { vectors, values });
    assert(view.status.includes(vectors === values ? 'AP = PD' : 'AP ≠ PD'));
    if (vectors === 0 && values === 1) assert(view.scene.includes('(2, 0) (3, 0)'));
  }
});

test('coordinates, projections and distances refer to the same geometric objects', () => {
  for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) {
    const view = draw('span-parameters', { a, b });
    assert(view.scene.includes('(' + [a, b, a + b].join(', ') + ')'));
    assert(view.status.includes('H = (' + [a, b, 0].join(', ') + ')'));
  }
  const marker = html => /<circle cx="([^"]+)" cy="([^"]+)"[^>]*class="la-point"/u.exec(html).slice(1);
  for (const [point, coordinates] of ['(2, 1)', '(1, 0)', '(0, 1)'].entries()) {
    const standard = draw('basis-coordinates', { point, basis: 0 }), other = draw('basis-coordinates', { point, basis: 1 });
    assert.deepEqual(marker(standard.html), marker(other.html));
    assert(other.status.includes(coordinates));
  }
  for (const [scale, coefficient] of ['1', '1/3', '-1'].entries()) {
    const result = draw('projection-foot', { scale });
    assert(result.status.includes('α = ' + coefficient));
    assert(result.scene.includes('αw = (1, 1)') && result.status.includes('r · w = 0'));
  }
  const top = height => draw('line-position', { view: 0, height }).html.split('</svg>')[0];
  assert.equal(top(0), top(1));
  for (const view of [0, 1]) {
    assert.match(draw('line-position', { view, height: 0 }).status, /skew/u);
    assert.match(draw('line-position', { view, height: 1 }).status, /intersect at the origin/u);
  }
  for (const normalOffset of [-1, 0, 1]) for (const tangentOffset of [-1, 0, 1]) {
    const foot = draw('distance-to-plane', { normalOffset, tangentOffset });
    const plane = normalOffset ? 'n · Q = ' + 3 * normalOffset + ' ≠ c = 0' : 'n · Q = c = 0';
    assert(foot.scene.includes(plane));
    assert(foot.scene.includes(tangentOffset ? '× n =' : 'P - Q = ' + (2 - normalOffset) + 'n'));
    if (!normalOffset && !tangentOffset) assert(foot.status.includes('² = 12'));
  }
  for (const t of [-1, 0, 1]) {
    const result = draw('map-fibres', { t });
    assert(result.status.includes('(' + [2 - t, t, 3 - t].join(', ') + ')'));
    assert(result.status.includes('maps to (2, 3)'));
  }
});

test('orthogonalization and quadratic forms distinguish zero, degenerate and regular cases', () => {
  assert(draw('projection-steps', { input: 0, step: 2 }).status.includes('(1, -1, 2)/√6'));
  assert(draw('projection-steps', { input: 1, step: 2 }).status.includes('zero residual'));
  assert(draw('projection-steps', { input: 1, step: 2 }).status.includes('(0, 0, 0)'));
  for (const [vector, det] of [0, 0, -1].entries()) {
    const view = draw('eigendirections', { vector });
    assert(view.status.includes('det[v Av] = ' + det));
    assert(view.status.includes(det ? 'not an eigendirection' : 'an eigenvector'));
  }
  for (const [axis, length] of ['1', '√5'].entries()) {
    const view = draw('principal-axis-ellipse', { axis });
    assert(view.status.endsWith('= ' + length));
    assert(view.scene.includes('P₊') && view.scene.includes('P₋'));
  }
  for (const [equation, locus] of ['parabola', 'two parallel lines', 'double line'].entries()) {
    const view = draw('conic-degeneracy', { equation });
    assert(view.status.includes(locus) && view.status.includes('= 0'));
    assert(view.scene.includes('Real locus'));
  }
  for (const [level, k] of [1, 0, -1].entries()) for (const height of [-2, -1, 0, 1, 2]) {
    const r2 = k + height * height;
    const view = draw('quadric-slices', { level, height });
    assert(view.status.includes('= ' + r2));
    const radius = Number.isInteger(Math.sqrt(r2)) ? String(Math.sqrt(r2)) : '√' + r2;
    assert(view.status.includes(r2 < 0 ? 'Empty real trace' : r2 === 0 ? 'trace is a point' : 'r = ' + radius));
    assert.equal(view.html.match(/<svg /gu).length, 2);
  }
});
