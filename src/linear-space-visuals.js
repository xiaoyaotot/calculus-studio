(() => {
  'use strict';

  const {
    register, choice, range, plot, bil, expression, note, tile,
    number, tuple, add, times, dot, oblique,
  } = globalThis.linearAlgebraVisuals;

  const origin = [0, 0];
  const minus = (a, b) => add(a, times(b, -1));
  const cross = ([x, y, z], [u, v, w]) => [y * w - z * v, z * u - x * w, x * v - y * u];
  const tiles = (...items) => '<div class="la-tiles">' + items.join('') + '</div>';
  const fact = (zh, en, formula) => tile('<div class="la-math-line">' + expression(formula) + '</div>', bil(zh, en));

  // Keep both coordinate systems in the same world window, clipping even diagonal grid lines to its edges.
  function lineInBox(point, direction, bounds) {
    let start = -Infinity;
    let end = Infinity;
    for (let axis = 0; axis < 2; axis++) {
      const low = bounds[axis * 2], high = bounds[axis * 2 + 1];
      if (direction[axis] === 0) {
        if (point[axis] < low || point[axis] > high) return null;
        continue;
      }
      const a = (low - point[axis]) / direction[axis];
      const b = (high - point[axis]) / direction[axis];
      start = Math.max(start, Math.min(a, b));
      end = Math.min(end, Math.max(a, b));
    }
    if (start >= end) return null;
    return [add(point, times(direction, start)), add(point, times(direction, end))];
  }

  function spanView([x, y, z]) {
    return [(x - y) * Math.sqrt(3) / 2, z - (x + y) / 2];
  }

  register('span-parameters', {
    title: ['平面上的线性组合', 'A linear combination in the plane'],
    controls: d => [
      range('a', ['第一向量系数 a', 'Coefficient a of the first vector'], ...d.coefficients.a, d.initial[0]),
      range('b', ['第二向量系数 b', 'Coefficient b of the second vector'], ...d.coefficients.b, d.initial[1]),
    ],
    draw(d, { a, b }) {
      const [u, v] = d.generators;
      const [amin, amax] = d.coefficients.a, [bmin, bmax] = d.coefficients.b;
      const combine = (i, j) => add(times(u, i), times(v, j));
      const at = (i, j) => spanView(combine(i, j));
      const end = combine(a, b), shadow = [end[0], end[1], 0];
      const p = spanView(end), h = spanView(shadow);
      const g = plot([-6.15, 6.15, -3.8, 3.8], { axes: false, grid: false });
      g.region([at(amin, bmin), at(amax, bmin), at(amax, bmax), at(amin, bmax)]);
      for (let i = amin; i <= amax; i++) g.line(at(i, bmin), at(i, bmax), 'grid');
      for (let j = bmin; j <= bmax; j++) g.line(at(amin, j), at(amax, j), 'grid');
      g.line(at(amin, 0), at(amax, 0), 'axis');
      g.line(at(0, bmin), at(0, bmax), 'axis');
      if (a) g.arrow(origin, at(a, 0));
      if (b) g.arrow(at(a, 0), p, 'warm');
      if (end[2] !== 0) {
        g.line(h, p, 'dashed');
        g.mark(h, 'hollow');
        g.text(h, 'H', 8, 11, 'start');
      }
      g.mark(p);
      g.text(p, end[2] === 0 ? 'P = H' : 'P', 7, -6, 'start');
      return {
        html: g.svg() + note(expression(`${number(a)}u ${b < 0 ? '−' : '+'} ${number(Math.abs(b))}v = ${tuple(end)}`)),
        status: bil(`终点 P 的 z = ${number(end[2])}，x + y = ${number(end[0] + end[1])}。水平投影 H = ${tuple(shadow)}。`,
          `At P, z = ${number(end[2])} and x + y = ${number(end[0] + end[1])}. Its projection onto the xy-plane is H = ${tuple(shadow)}.`),
      };
    },
  });

  function coordinates([u, v], [x, y]) {
    const det = u[0] * v[1] - u[1] * v[0];
    return [(x * v[1] - y * v[0]) / det, (u[0] * y - u[1] * x) / det];
  }

  function lattice(g, columns, bounds, names) {
    const [left, right, bottom, top] = bounds;
    const corners = [[left, bottom], [left, top], [right, bottom], [right, top]].map(p => coordinates(columns, p));
    for (const i of [0, 1]) {
      const axis = columns[i], other = columns[1 - i];
      const values = corners.map(p => p[i]);
      for (let k = Math.ceil(Math.min(...values)); k <= Math.floor(Math.max(...values)); k++) {
        const point = times(axis, k);
        const ends = lineInBox(point, other, bounds);
        if (ends) g.line(...ends, 'grid');
        if (!k || point[0] < left || point[0] > right || point[1] < bottom || point[1] > top) continue;
        const tick = times([-axis[1], axis[0]], 0.055 / Math.hypot(...axis));
        g.line(minus(point, tick), add(point, tick), 'axis');
        g.text(point, number(k), i ? -7 : 2, i ? -3 : 13, i ? 'end' : 'start');
      }
    }
    for (const i of [0, 1]) {
      const ends = lineInBox(origin, columns[i], bounds);
      g.arrow(...ends, 'axis');
      g.text(ends[1], names[i], 4, -5, 'start');
    }
  }

  register('basis-coordinates', {
    title: ['同一点，两组坐标', 'One point in two bases'],
    controls: d => [
      choice('point', ['目标点 P', 'Target point P'], d.alternatePoints.map(tuple),
        d.alternatePoints.findIndex(p => p.every((x, i) => x === d.standardPoint[i]))),
      choice('basis', ['坐标网格', 'Coordinate grid'], [['标准基 E', 'Standard basis E'], ['基 B', 'Basis B']]),
    ],
    draw(d, { point, basis }) {
      const p = d.alternatePoints[point];
      const columns = basis ? d.basisColumns : [[1, 0], [0, 1]];
      const coeff = coordinates(columns, p), elbow = times(columns[0], coeff[0]);
      const bounds = [-1.16, 3.8, -1.55, 2.53];
      const g = plot(bounds, { axes: false, grid: false });
      lattice(g, columns, bounds, basis ? ['b₁', 'b₂'] : ['x', 'y']);
      g.text(origin, 'O', -5, 13, 'end');
      if (coeff[0]) g.arrow(origin, elbow);
      if (coeff[1]) g.arrow(elbow, p, 'warm');
      g.mark(p);
      g.text(p, 'P', 8, -6, 'start');
      return {
        html: g.svg() + note(expression(`b₁ = ${tuple(d.basisColumns[0])}　 b₂ = ${tuple(d.basisColumns[1])}`)),
        status: bil(`当前网格中 P 的坐标是 ${tuple(coeff)}。`, `In the selected basis, P has coordinates ${tuple(coeff)}.`),
      };
    },
  });

  function fraction(n, d) {
    let a = Math.abs(n), b = d;
    while (b) [a, b] = [b, a % b];
    return d === a ? number(n / a) : number(n / a) + '/' + number(d / a);
  }

  register('projection-foot', {
    title: ['垂足与正交残差', 'The projection and its orthogonal residual'],
    controls: d => [choice('scale', ['方向向量倍数 k', 'Direction scale k'], d.directionScale.map(number))],
    draw(d, { scale }) {
      const w = times(d.direction, d.directionScale[scale]);
      const numerator = dot(d.point, w), denominator = dot(w, w);
      const coeff = fraction(numerator, denominator);
      const foot = times(w, numerator / denominator), residual = minus(d.point, foot);
      const bounds = [-1.48, 3.62, -1.48, 3.62];
      const g = plot(bounds);
      g.line(...lineInBox(origin, w, bounds), 'dashed');
      g.arrow(origin, d.point, 'faint');
      g.arrow(origin, w, 'faint');
      g.arrow(origin, foot);
      g.arrow(foot, d.point, 'warm');
      const nearOrigin = times(foot, -0.2 / Math.hypot(...foot));
      const nearPoint = times(residual, 0.2 / Math.hypot(...residual));
      g.path([add(foot, nearOrigin), add(add(foot, nearOrigin), nearPoint), add(foot, nearPoint)], 'axis');
      const same = w.every((v, i) => v === foot[i]);
      g.mark(foot);
      g.text(foot, same ? 'F = w' : 'F', -5, -8, 'end');
      g.text(d.point, 'v', 8, 1, 'start');
      if (!same) g.text(w, 'w', 7, -6, 'start');
      return {
        html: g.svg() + note(expression('w = ' + tuple(w))) + tiles(
          fact('向量投影', 'Vector projection', 'αw = ' + tuple(foot)), fact('残差', 'Residual', 'r = ' + tuple(residual))),
        status: bil(`投影系数 α = ${coeff}，残差满足 r · w = ${number(dot(residual, w))}。`,
          `The projection coefficient is α = ${coeff}. The residual satisfies r · w = ${number(dot(residual, w))}.`),
      };
    },
  });

  register('line-position', {
    title: ['从两个方向看直线', 'Two views of the lines'],
    controls: d => [
      choice('view', ['观察方向', 'View'], [['俯视 · xy', 'Top · xy'], ['侧视 · xz', 'Side · xz']]),
      choice('height', ['第二条直线的高度 h', 'Height h of the second line'], d.heights.map(number), d.heights.indexOf(d.initial)),
    ],
    draw(d, { view, height }) {
      const h = d.heights[height];
      const q = [d.second.point[0], d.second.point[1], h];
      const vertical = view ? 2 : 1;
      const project = p => [p[0], p[vertical]];
      const bounds = [-1.8, 1.8, -1.4, 1.64];
      const g = plot(bounds, { axes: ['x', view ? 'z' : 'y'] });
      g.line(...lineInBox(project(d.first.point), project(d.first.direction), bounds));
      const q2 = project(q), direction2 = project(d.second.direction);
      if (direction2.some(x => x !== 0)) {
        g.line(...lineInBox(q2, direction2, bounds), 'warm');
        g.text([0, 1.14], 'L₂', -8, -3, 'end');
      } else {
        g.mark(q2, 'point-warm');
        g.text(q2, 'L₂', 8, -6, 'start');
      }
      g.text([1.35, 0], 'L₁', 0, 15);
      const triple = dot(minus(q, d.first.point), cross(d.first.direction, d.second.direction));
      return {
        html: g.svg() + note(expression(`(Q − P) · (u × v) = ${number(triple)}`)),
        status: triple === 0
          ? bil('两条空间直线在原点相交。', 'The two lines intersect at the origin.')
          : bil(`第二条直线的高度为 ${number(h)}，两条空间直线异面。`, `The second line is at height ${number(h)}. The two lines are skew.`),
      };
    },
  });

  register('distance-to-plane', {
    title: ['检验垂足的两个条件', 'Two tests for the perpendicular foot'],
    controls: () => [
      range('normalOffset', ['沿法向移动 s', 'Normal offset s'], -1, 1, 1, 0),
      range('tangentOffset', ['沿平面方向移动 t', 'Tangential offset t'], -1, 1, 1, 0),
    ],
    draw(d, { normalOffset, tangentOffset }) {
      const n = d.normal, tangent = cross(n, [0, 0, 1]), across = cross(n, tangent);
      const onPlane = add(d.foot, times(tangent, tangentOffset));
      const q = add(onPlane, times(n, normalOffset));
      const pq = minus(d.point, q);
      const value = dot(n, q), orthogonality = cross(pq, n);
      const liesOnPlane = value === d.rhs, followsNormal = orthogonality.every(x => x === 0);
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) =>
        oblique(add(d.foot, add(times(tangent, 1.5 * i), times(across, 0.66 * j)))));
      const g = plot([-4.25, 2.25, -1.45, 4.6], { axes: false, grid: false });
      const f = oblique(d.foot), p = oblique(d.point), candidate = oblique(q);
      g.region(corners);
      g.line(f, p, 'dashed');
      if (normalOffset !== 0) g.line(candidate, oblique(onPlane), 'dotted');
      g.arrow(candidate, p, 'warm');
      g.mark(f, 'hollow');
      if (normalOffset || tangentOffset) g.text(f, 'F', -7, 12, 'end');
      g.mark(candidate);
      g.text(candidate, liesOnPlane && followsNormal ? 'Q = F' : 'Q', -5, -7, 'end');
      g.mark(p, 'point-warm');
      g.text(p, 'P', 7, -4, 'start');
      const planeCheck = liesOnPlane ? `n · Q = c = ${number(d.rhs)}` : `n · Q = ${number(value)} ≠ c = ${number(d.rhs)}`;
      const normalCheck = followsNormal ? `P − Q = ${number(dot(pq, n) / dot(n, n))}n` : `(P − Q) × n = ${tuple(orthogonality)} ≠ 0`;
      const checks = tiles(fact('检验平面方程', 'Plane equation', planeCheck), fact('检验法向', 'Normal direction', normalCheck));
      let status;
      if (liesOnPlane && followsNormal) {
        status = bil(`Q = ${tuple(q)} 是垂足，‖P − Q‖² = ${number(dot(pq, pq))}。`,
          `Q = ${tuple(q)} is the perpendicular foot and ‖P − Q‖² = ${number(dot(pq, pq))}.`);
      } else if (liesOnPlane) {
        status = bil('Q 在平面上，线段 PQ 与法向量不平行。', 'Q lies on the plane. The segment PQ is oblique to the normal.');
      } else if (followsNormal) {
        status = bil('线段 PQ 沿法向，Q 位于平面外。', 'The segment PQ follows the normal. Q lies off the plane.');
      } else {
        status = bil('Q 位于平面外，线段 PQ 与法向量不平行。', 'Q lies off the plane. The segment PQ is oblique to the normal.');
      }
      return {
        html: g.svg() + note(expression('P = ' + tuple(d.point)) + '　' + expression('n = ' + tuple(n)) + '<br>' +
          expression(`Q = F + sn + t${tuple(tangent)} = ${tuple(q)}`)) + checks,
        status,
      };
    },
  });

  register('map-fibres', {
    title: ['同一输出的原像', 'Preimages of one output'],
    controls: d => [range('t', ['核方向参数 t', 'Kernel parameter t'], d.parameters[0], d.parameters.at(-1), d.parameters[1] - d.parameters[0], 0)],
    draw(d, { t }) {
      const point = add(d.particular, times(d.kernelDirection, t));
      const output = d.matrix.map(row => dot(row, point));
      const bounds = [-1.2, 4.5, -0.45, 4.85];
      const domain = plot(bounds, { axes: false, grid: false, compact: true });
      const base = oblique(d.particular), direction = oblique(d.kernelDirection);
      domain.line(...lineInBox(base, direction, bounds), 'dashed');
      for (const parameter of d.parameters) {
        const location = add(base, times(direction, parameter));
        domain.mark(location, parameter === t ? 'point-warm' : 'hollow');
        domain.text(location, 't=' + number(parameter), 0, parameter === t ? -9 : 16);
      }
      const codomain = plot([-0.5, 3.05, -0.45, 3.85], { compact: true });
      codomain.arrow(origin, output);
      codomain.mark(output);
      codomain.text(output, 'T(q)', -6, -8, 'end');
      return {
        html: tiles(tile(domain.svg(), bil('定义域 ℝ³', 'Domain ℝ³') + '<br>' + expression('q = ' + tuple(point))),
          tile(codomain.svg(), bil('陪域 ℝ²', 'Codomain ℝ²') + '<br>' + expression('T(q) = ' + tuple(output)))),
        status: bil(`t = ${number(t)} 时，输入 ${tuple(point)} 映到 ${tuple(output)}。`,
          `At t = ${number(t)}, the input ${tuple(point)} maps to ${tuple(output)}.`),
      };
    },
  });
})();
