(() => {
  'use strict';

  const { register, choice, stepper, range, plot, matrix, table, bil, expression,
    note, tile, number, tuple, add, times, dot } = globalThis.linearAlgebraVisuals;

  const origin = [0, 0];
  const norm = (v) => Math.sqrt(dot(v, v));
  const root = (n) => Number.isInteger(Math.sqrt(n)) ? number(Math.sqrt(n)) : '√' + number(n);
  const fraction = (n) => !Number.isInteger(n) && Number.isInteger(2 * n) ? number(2 * n) + '/2' : number(n);
  const vectorText = (v) => '(' + v.map(fraction).join(', ') + ')';

  function gramSchmidt(d, state) {
    const [v1, originalV2] = d.inputs;
    const v2 = state.input === 0 ? originalV2 : times(v1, 2);
    const coefficient = dot(v2, v1) / dot(v1, v1);
    const projection = times(v1, coefficient);
    const residual = add(v2, times(projection, -1));
    const residualNorm = norm(residual);
    const dependent = residualNorm < 1e-10;
    // Orthogonal coordinates in the input span keep lengths and the right angle visible.
    const along = coefficient * norm(v1);
    const foot = [along, 0], end = [along, residualNorm];
    const g = plot([-0.6, 3.35, -0.4, 1.72], { grid: false, axes: false });
    g.line([-0.46, 0], [3.25, 0], 'dashed');
    g.text([3.25, 0], 'span(v₁)', 1, -8, 'end');
    g.arrow(origin, end, 'faint');
    g.arrow(origin, foot);
    g.mark(foot, 'hollow');
    g.text(origin, 'O', -6, 14);
    g.text(foot, dependent ? 'p = v₂' : 'p', 0, 15);
    if (!dependent) {
      g.text(end, 'v₂', 8, -6);
      if (state.step === 0) {
        g.line(end, foot, 'dashed');
      } else {
        g.arrow(foot, end, 'warm');
        g.text([along, residualNorm / 2], 'r', 9, 0);
        g.path([[along - 0.12, 0], [along - 0.12, 0.12], [along, 0.12]], 'axis');
      }
      if (state.step === 2) {
        g.arrow(origin, [0, 1]);
        g.text([0, 1], 'q₂', -9, -4);
      }
    } else if (state.step > 0) {
      g.mark(origin, 'point-warm');
      g.text(origin, state.step === 1 ? 'r = 0' : '‖r‖ = 0', 9, -7, 'start');
    }
    const inputs = expression('v₁ = ' + tuple(v1) + '， v₂ = ' + tuple(v2));
    let status;
    if (state.step === 0) {
      status = bil('投影到第一方向', 'Projection onto the first direction') +
        expression('p = ' + fraction(coefficient) + ' v₁ = ' + vectorText(projection));
    } else {
      const residualCheck = expression('r = v₂ − p = ' + vectorText(residual) + '， r · v₁ = ' + number(dot(residual, v1)));
      if (state.step === 1) {
        const conclusion = dependent
          ? bil('投影等于第二个输入，差为零向量。', 'The projection equals the second input, leaving the zero vector.')
          : bil('残差垂直于第一方向。', 'The residual is orthogonal to the first direction.');
        status = residualCheck + ' ' + conclusion;
      } else if (dependent) {
        status = residualCheck + ' ' + bil('两输入线性相关，零残差无法单位化。', 'The inputs are linearly dependent. The zero residual cannot be normalized.');
      } else {
        status = residualCheck + ' ' + expression('q₂ = r / ‖r‖ = ' + tuple(d.unitNumerator) + '/' + root(d.unitDenominatorSquared)) + ' ' +
          bil('第二个单位向量的长度为 1。', 'The second unit vector has length 1.');
      }
    }
    return { html: g.svg() + note(inputs), status };
  }

  register('projection-steps', {
    title: ['施密特正交化', 'Gram–Schmidt orthogonalization'],
    controls: (d) => [
      choice('input', ['第二个向量 v₂', 'Second vector v₂'], [tuple(d.inputs[1]), '2v₁ = ' + tuple(times(d.inputs[0], 2))]),
      stepper('step', ['正交化步骤', 'Orthogonalization step'], [
        ['投影', 'Project'], ['相减', 'Subtract'], ['归一化', 'Normalize'],
      ]),
    ],
    draw: gramSchmidt,
  });

  const nonzeroInputs = (d) => d.inputs.filter((v) => dot(v, v) > 0);

  function eigendirections(d, state) {
    const v = nonzeroInputs(d)[state.vector];
    const image = d.matrix.map((row) => dot(row, v));
    const determinant = v[0] * image[1] - v[1] * image[0];
    const g = plot([-0.56, 3.6, -0.55, 3.6]);
    const scale = 1 / Math.max(...v.map(Math.abs));
    g.line(times(v, -0.45 * scale), times(v, 3.35 * scale), 'dashed');
    g.arrow(origin, image, 'warm');
    g.arrow(origin, v);
    g.mark(v, 'hollow');
    g.text(v, 'v', -7, -7);
    g.text(image, 'Av', 5, -7, 'start');
    const legend = expression('v = ' + tuple(v) + '， Av = ' + tuple(image));
    const coefficient = dot(v, image) / dot(v, v);
    const result = determinant === 0
      ? bil('两向量共线，v 是特征向量。', 'The vectors are collinear. The input is an eigenvector.') + expression('Av = ' + number(coefficient) + 'v')
      : bil('像离开了 v 的直线，该方向不是特征方向。', 'The image lies outside the span of v. This is not an eigendirection.');
    return { html: g.svg() + note(legend) + '<div class="la-math-line"><span>A =</span>' + matrix(d.matrix, { label: 'A' }) + '</div>',
      status: expression('det[v　Av] = ' + number(determinant)) + ' ' + result };
  }

  register('eigendirections', {
    title: ['特征方向', 'Eigendirections'],
    controls: (d) => [choice('vector', ['输入向量 v', 'Input vector v'], nonzeroInputs(d).map(tuple))],
    draw: eigendirections,
  });

  function principalAxes(d, state) {
    const axes = d.axes.map((axis) => times(axis, 1 / norm(axis)));
    const lengths = d.eigenvalues.map((lambda) => Math.sqrt(d.level / lambda));
    const extent = Math.max(...lengths) * 1.24;
    const g = plot([-extent, extent, -extent, extent]);
    const outline = Array.from({ length: 97 }, (_, j) => {
      const angle = 2 * Math.PI * j / 96;
      return add(times(axes[0], lengths[0] * Math.cos(angle)), times(axes[1], lengths[1] * Math.sin(angle)));
    });
    g.region(outline);
    for (const [index, axis] of axes.entries()) {
      const other = index !== state.axis;
      g.line(times(axis, -extent), times(axis, extent), other ? 'dotted' : 'dashed');
      if (other) continue;
      const end = times(axis, lengths[index]);
      const opposite = times(end, -1);
      g.arrow(origin, end, 'warm'); g.arrow(origin, opposite, 'warm');
      g.mark(end, 'point-warm'); g.mark(opposite, 'hollow');
      g.text(end, 'P₊', 7, -6, 'start');
      g.text(opposite, 'P₋', 7, 12, 'start');
    }
    g.mark(origin); g.text(origin, 'O', -8, 13);
    const i = state.axis;
    const vector = d.axes[i], length = root(d.level / d.eigenvalues[i]);
    const direction = expression('q = ' + tuple(vector) + '/' + root(dot(vector, vector)) + '， λ = ' + number(d.eigenvalues[i]));
    const axesInfo = '<div class="la-math-line"><span>A =</span>' + matrix(d.matrix, { label: 'A' }) +
      expression('xᵀAx = ' + number(d.level)) + '</div>';
    return { html: g.svg() + axesInfo + note(direction), status: bil('沿主轴正、负两个方向的半轴长', 'Semiaxis length in each direction') +
      expression('OP₊ = OP₋ = √(' + number(d.level) + '/' + number(d.eigenvalues[i]) + ') = ' + length) };
  }

  register('principal-axis-ellipse', {
    title: ['椭圆的主轴', 'Principal axes of an ellipse'],
    controls: (d) => [choice('axis', ['主方向', 'Principal direction'], d.axes.map(tuple))],
    draw: principalAxes,
  });

  function conics(d, state) {
    const i = state.equation;
    const g = plot([-2.75, 2.75, -2.2, 2.2]);
    const chinese = ['抛物线', '两条平行直线', '二重直线'];
    const loci = ['y = x²/4', 'x ∈ {−2, 2}， y ∈ ℝ', 'y = −x'];
    const linear = ['−4y', '0', '0'];
    const rows = [[bil('一次项', 'Linear term'), expression(linear[i])]];
    if (i === 0) {
      g.path(Array.from({ length: 69 }, (_, j) => { const x = -2.68 + 5.36 * j / 68; return [x, x * x / 4]; }));
      g.mark(origin);
    } else if (i === 1) {
      g.line([-2, -2.17], [-2, 2.17]);
      g.line([2, -2.17], [2, 2.17], 'warm');
      g.text([-2, 1.75], 'x = −2', 4, -4, 'start');
      g.text([2, -1.75], 'x = 2', -4, -4, 'end');
      rows.push([bil('因式分解', 'Factorization'), expression('(x − 2)(x + 2) = 0')]);
    } else {
      g.line([-2.14, 2.14], [2.14, -2.14]);
      g.text([0.8, -0.8], 'x + y = 0', 8, -5, 'start');
      rows.push([bil('因式分解', 'Factorization'), expression('(x + y)(x + y) = 0')]);
    }
    rows.push([bil('实点集', 'Real locus'), expression(loci[i])]);
    return { html: g.svg() + table([bil('方程', 'Equation'), expression(d.presets[i])], rows),
      status: expression('Δ = b² − 4ac = ' + number(d.discriminants[i])) + ' ' + bil(chinese[i], d.loci[i]) };
  }

  register('conic-degeneracy', {
    title: ['圆锥曲线与退化情形', 'Conics and degeneracies'],
    controls: (d) => [choice('equation', ['方程', 'Equation'], d.presets)],
    draw: conics,
  });

  function circlePoints(radius, lift) {
    return Array.from({ length: 73 }, (_, i) => {
      const t = 2 * Math.PI * i / 72;
      return lift(radius * Math.cos(t), radius * Math.sin(t));
    });
  }

  // Orthographic projection with a 30° azimuth and a shallow elevation.
  function projectSurface(x, y, z) {
    const right = Math.sqrt(3) * x / 2 - y / 2;
    const depth = x / 2 + Math.sqrt(3) * y / 2;
    return [right, 0.28 * depth + 0.96 * z];
  }

  function quadricSurface(k, h, radiusSquared, extent) {
    const g = plot([-3.65, 3.65, -3.25, 3.25], { axes: false, grid: false, compact: true });
    const planeSize = 2.4;
    const plane = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => projectSurface(x * planeSize, y * planeSize, h));
    g.region(plane);
    g.line(projectSurface(0, 0, -extent - 0.25), projectSurface(0, 0, extent + 0.25), 'dashed');
    g.text(projectSurface(0, 0, extent + 0.25), 'z', 5, -4);
    // Separate the two sheets at their exact vertices. Splitting the cone at zero preserves its cusp.
    const gap = Math.sqrt(Math.max(0, -k));
    const domains = k > 0 ? [[-extent, extent]] : [[-extent, -gap], [gap, extent]];
    for (const [low, high] of domains) {
      const point = (z, angle) => {
        const r = Math.sqrt(Math.max(0, k + z * z));
        return projectSurface(r * Math.cos(angle), r * Math.sin(angle), z);
      };
      for (let m = 0; m < 8; m++) {
        const angle = 2 * Math.PI * m / 8;
        g.path(Array.from({ length: 41 }, (_, j) => point(low + (high - low) * j / 40, angle)), 'faint');
      }
      const rings = k > 0 ? 6 : 3;
      for (let m = 0; m <= rings; m++) {
        const z = low + (high - low) * m / rings;
        const r = Math.sqrt(Math.max(0, k + z * z));
        if (r > 0) g.path(circlePoints(r, (x, y) => projectSurface(x, y, z)), 'axis');
      }
    }
    if (radiusSquared > 0) {
      g.path(circlePoints(Math.sqrt(radiusSquared), (x, y) => projectSurface(x, y, h)), 'warm');
    } else if (radiusSquared === 0) {
      g.mark(projectSurface(0, 0, h), 'point-warm');
    }
    g.text(plane[1], 'z = ' + number(h), -1, 11, 'end');
    return g.svg();
  }

  function quadrics(d, state) {
    const k = d.k[state.level], h = state.height;
    const radiusSquared = k + h * h;
    const extent = Math.max(...d.heights.map(Math.abs)) + 0.4;
    const surface = quadricSurface(k, h, radiusSquared, extent);
    const trace = plot([-2.8, 2.8, -2.8, 2.8], { compact: true });
    let result;
    if (radiusSquared < 0) {
      trace.text([0.65, 0.65], '∅');
      result = bil('无实截线', 'Empty real trace');
    } else if (radiusSquared === 0) {
      trace.mark(origin, 'point-warm');
      result = bil('截面是一个点', 'The trace is a point') + expression(tuple([0, 0, h]));
    } else {
      const r = Math.sqrt(radiusSquared);
      trace.path(circlePoints(r, (x, y) => [x, y]), 'warm');
      trace.line(origin, [r, 0], 'curve'); trace.text([r / 2, 0], 'r', 0, -6);
      result = bil('圆的半径', 'Radius of the circular trace') + expression('r = ' + root(radiusSquared));
    }
    const kind = k > 0 ? ['单叶双曲面', 'Hyperboloid of one sheet'] :
      k === 0 ? ['双圆锥面', 'Double cone'] : ['双叶双曲面', 'Hyperboloid of two sheets'];
    const surfaceTile = tile(surface, bil(...kind));
    const traceTile = tile(trace.svg(), bil('水平截线的俯视图', 'Horizontal trace from above'));
    const calculation = expression('x² + y² = k + h² = ' + number(k) + ' + (' + number(h) + ')² = ' + number(radiusSquared));
    return { html: '<div class="la-tiles">' + surfaceTile + traceTile + '</div>' + note(expression(d.levelSet + '， z = ' + number(h))),
      status: calculation + ' ' + result };
  }

  register('quadric-slices', {
    title: ['曲面与水平截线', 'Quadric surfaces and horizontal traces'],
    controls: (d) => [
      choice('level', ['曲面参数 k', 'Surface parameter k'], d.k.map(number), d.k.indexOf(d.initial.k)),
      range('height', ['截面高度 h', 'Slice height h'], d.heights[0], d.heights.at(-1), d.heights[1] - d.heights[0], d.initial.h),
    ],
    draw: quadrics,
  });
})();
