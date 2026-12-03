(() => {
  'use strict';

  const escape = (value) => String(value).replace(/[&<>"']/gu, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const fmt = (value, digits = 5) => Number.isFinite(value) ? String(Number(value.toFixed(digits))) : String(value);
  const pair = ([x, y]) => '(' + fmt(x) + ', ' + fmt(y) + ')';
  const signed = (value) => (value > 0 ? '+' : '') + fmt(value);
  const sides = { left: 'Left / 左', right: 'Right / 右', midpoint: 'Midpoint / 中点' };
  const plots = {};

  function table(headers, rows, caption = '') {
    return `<div class="component-table"><table>${caption ? `<caption>${escape(caption)}</caption>` : ''}
      <thead><tr>${headers.map((header) => `<th scope="col">${escape(header)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((cell, i) =>
        i ? `<td>${escape(cell)}</td>` : `<th scope="row">${escape(cell)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function graph(xRange, yRange, options = {}) {
    const width = 570;
    const height = 280;
    const [x0, x1] = xRange;
    const [y0, y1] = yRange;
    let left = 53, top = 26, w = 488, h = 209;
    if (options.equal) {
      const scale = Math.min(w / (x1 - x0), h / (y1 - y0));
      const squareW = scale * (x1 - x0), squareH = scale * (y1 - y0);
      left += (w - squareW) / 2;
      top += (h - squareH) / 2;
      w = squareW;
      h = squareH;
    }
    const px = (x) => left + w * (x - x0) / (x1 - x0);
    const py = (y) => top + h * (y1 - y) / (y1 - y0);
    const xy = ([x, y]) => px(x).toFixed(2) + ',' + py(y).toFixed(2);
    const data = [];
    const labels = [];
    const line = (a, b, style = 'guide') => {
      data.push(`<line x1="${px(a[0])}" y1="${py(a[1])}" x2="${px(b[0])}" y2="${py(b[1])}" class="graph-${style}"/>`);
    };
    const text = (point, value, dx = 0, dy = -9, anchor = 'middle') => {
      labels.push(`<text x="${px(point[0]) + dx}" y="${py(point[1]) + dy}" text-anchor="${anchor}">${escape(value)}</text>`);
    };
    const path = (points, style) => {
      data.push(`<polyline points="${points.map(xy).join(' ')}" class="graph-${style}"/>`);
    };
    const sample = (fn, from, to, count = 100) =>
      Array.from({ length: count + 1 }, (_, index) => fn(from + (to - from) * index / count));
    const curve = (fn, from = x0, to = x1, style = 'curve', count) =>
      path(sample((x) => [x, fn(x)], from, to, count), style);
    const polygon = (points, style = 'area') => {
      data.push(`<polygon points="${points.map(xy).join(' ')}" class="graph-${style}"/>`);
    };
    const rect = (a, b, style = 'area') => {
      polygon([a, [a[0], b[1]], b, [b[0], a[1]]], style);
    };
    const mark = (point, style = 'filled', label = '', dx, dy, anchor) => {
      const [x, y] = point;
      if (style === 'square') {
        data.push(`<rect x="${px(x) - 5}" y="${py(y) - 5}" width="10" height="10" class="graph-square"/>`);
      } else {
        const radius = style === 'sample-ring' ? 9 : (style === 'sample' ? 5.5 : 4.6);
        data.push(`<circle cx="${px(x)}" cy="${py(y)}" r="${radius}" class="graph-${style}"/>`);
      }
      if (label) text(point, label, dx, dy, anchor);
    };
    const arrow = (a, b, style = 'strip') => {
      line(a, b, style);
      const angle = Math.atan2(py(b[1]) - py(a[1]), px(b[0]) - px(a[0]));
      const bx = px(b[0]), by = py(b[1]);
      const tip = (offset) => (bx - 8 * Math.cos(angle + offset)) + ',' + (by - 8 * Math.sin(angle + offset));
      data.push(`<polyline points="${tip(-0.5)} ${bx},${by} ${tip(0.5)}" class="graph-${style}"/>`);
    };
    const zeroX = Math.max(x0, Math.min(0, x1)), zeroY = Math.max(y0, Math.min(0, y1));
    for (const tick of options.xTicks ?? [x0, (x0 + x1) / 2, x1]) {
      line([tick, y0], [tick, y1], 'grid');
      text([tick, y0], fmt(tick), 0, 20);
    }
    for (const tick of options.yTicks ?? [y0, (y0 + y1) / 2, y1]) {
      line([x0, tick], [x1, tick], 'grid');
      text([x0, tick], fmt(tick), -8, 4, 'end');
    }
    line([x0, zeroY], [x1, zeroY], 'axis');
    line([zeroX, y0], [zeroX, y1], 'axis');
    text([x1, y0], options.xLabel ?? 'x', 1, 41, 'end');
    text([x0, y1], options.yLabel ?? 'y', 0, -13);
    const svg = () => `<svg class="component-plot" viewBox="0 0 ${width} ${height}" aria-hidden="true"
      data-x-min="${x0}" data-x-max="${x1}" data-plot-left="${left}" data-plot-width="${w}" data-view-width="${width}">
      <svg x="${left - 3}" y="${top - 3}" width="${w + 6}" height="${h + 6}"
        viewBox="${left - 3} ${top - 3} ${w + 6} ${h + 6}" overflow="hidden">${data.join('')}</svg>${labels.join('')}</svg>`;
    return { line, text, path, sample, curve, polygon, rect, mark, arrow, svg };
  }

  const choice = (key, label, values, initial, options = {}) => ({ key, label, values, initial, ...options });
  const range = (key, label, min, max, step, initial) => ({ key, label, min, max, step, initial });
  const view = (markup, status = '') => ({ markup, status });
  const chart = (plot, status = '') => view(plot.svg(), status);
  const comparison = (a, b) => (a < b ? '<' : a > b ? '>' : '=');

  plots['set-operations-membership'] = (d) => {
    const labels = ['A ∪ B', 'A ∩ B', 'A ∖ B', 'B ∖ A', 'Aᶜ'];
    const yes = (include) => include ? '✓ In / 属于' : '— Outside / 不属于';
    const places = (x) => {
      const inA = d.A.includes(x), inB = d.B.includes(x);
      if (inA && inB) return 'A ∩ B';
      if (inA) return 'A ∖ B';
      if (inB) return 'B ∖ A';
      return 'U ∖ (A ∪ B)';
    };
    return {
      controls: [choice('operation', 'Operation / 运算', d.options, d.initialOperation, { labels })],
      draw({ operation }) {
        const index = d.options.indexOf(operation), result = d.expected[index];
        return view(table(['Element / 元素', 'Region in U / 所在区域', labels[index]],
          d.universe.map((x) => [x, places(x), yes(result.includes(x))])),
        labels[index] + ' = {' + result.join(', ') + '}');
      },
      fallback: () => table(['Element / 元素', 'Region in U / 所在区域', ...labels], d.universe.map((x) =>
        [x, places(x), ...d.expected.map((result) => yes(result.includes(x)))])),
    };
  };

  plots['cartesian-product-rectangle'] = (d) => ({
    draw() {
      const [x0, x1] = d.horizontal, [y0, y1] = d.vertical;
      const plot = graph([x0 - 0.45, x1 + 0.45], [0, y1 + 0.55],
        { equal: true, xTicks: d.horizontal, yTicks: [0, ...d.vertical] });
      plot.rect([x0, y0], [x1, y1], 'closed-area');
      d.corners.forEach((point, i) => plot.mark(point, 'filled', pair(point), 0, i % 2 ? -10 : 17));
      return chart(plot, '[0, 2] × [1, 3] · All four edges included / 四条边都包含');
    },
  });

  plots['punctured-number-line'] = (d) => {
    function draw({ radius, punctured }) {
      const lo = d.center - radius, hi = d.center + radius;
      const plot = graph([1, 5], [-0.55, 0.55], { xTicks: [1, 2, 3, 4, 5], yTicks: [], yLabel: '' });
      plot.line([lo, 0], [hi, 0], 'strip');
      plot.mark([lo, 0], 'open', fmt(lo), 0, 23);
      plot.mark([hi, 0], 'open', fmt(hi), 0, 23);
      plot.mark([d.center, 0], punctured ? 'open' : 'filled', String(d.center), 0, 23);
      for (const point of d.testPoints.filter((point) => point !== d.center)) {
        plot.line([point, -0.17], [point, -0.06], 'guide');
        plot.text([point, -0.17], String(point), 0, 16);
      }
      const interval = '(' + fmt(lo) + ', ' + fmt(hi) + ')' + (punctured ? ' ∖ {' + d.center + '}' : '');
      const tests = d.testPoints.map((x) => x + (lo < x && x < hi && (!punctured || x !== d.center)
        ? ' ∈ ' : ' ∉ ') + interval);
      return chart(plot, 'Interval / 区间 ' + interval + ' · ' + tests.join(' · '));
    }
    return {
      controls: [choice('radius', 'Radius / 半径', d.radiusOptions, d.initialRadius),
        choice('punctured', 'Neighborhood / 邻域', [false, true], d.initialPunctured,
          { labels: ['Ordinary / 普通', 'Punctured / 去心'] })],
      draw,
      fallback: () => [false, true].map((punctured) => combinedView(draw({ radius: 1, punctured }))).join(''),
    };
  };

  plots['piecewise-breakpoint-ownership'] = (d) => {
    function draw({ right }) {
      const a = d.breakpoint, c = Number(right.split('-')[0]), actual = c - a;
      const plot = graph([-0.2, 2.65], [0, 3.8], { xTicks: d.samples, yTicks: [0, 1, 2, 3] });
      plot.curve((x) => x + 1, -0.2, a);
      plot.curve((x) => c - x, a, 2.65, 'secondary');
      plot.mark([a, a + 1], 'open', actual === a + 1 ? '' : 'Left / 左 ' + pair([a, a + 1]), -12, 20, 'end');
      plot.mark([a, actual], 'filled', 'f(1) = ' + actual, 11, -10, 'start');
      return chart(plot, 'x = 1 uses / 使用 ' + right + ' (x ≥ 1) · f(1) = ' + actual);
    }
    return {
      controls: [choice('right', 'Right branch / 右分支', d.rightOptions, d.initialRight)],
      draw, fallback: () => d.rightOptions.map((right) => combinedView(draw({ right }))).join(''),
    };
  };

  plots['composition-input-flow'] = (d) => {
    const rule = (order, x) => {
      const afterG = order === 'f-after-g';
      const first = afterG ? (v) => 2 - v : Math.sqrt;
      const second = afterG ? Math.sqrt : (v) => 2 - v;
      const unmet = '√ input must be ≥ 0 / 根号输入须 ≥ 0';
      if (!afterG && x < 0) return [unmet, 'Stopped at f / 在 f 停止'];
      const mid = first(x);
      return [fmt(mid), afterG && mid < 0 ? unmet : fmt(second(mid))];
    };
    return {
      controls: [choice('order', 'Order / 顺序', d.orders, d.initialOrder, { labels: ['f ∘ g', 'g ∘ f'] }),
        choice('input', 'Input / 输入 x', d.inputs, d.initialInput)],
      draw({ order, input }) {
        const [mid, result] = rule(order, input);
        return view(table(['Input / 输入 x', (order === d.orders[0] ? 'g(x)' : 'f(x)') + ' · Intermediate / 中间值',
          'Output / 输出'], [[input, mid, result]]),
        'x = ' + input + ' → ' + mid + ' → ' + result);
      },
      fallback: () => table(['Input / 输入 x', 'g(x)', 'f(g(x))', 'f(x)', 'g(f(x))'],
        d.inputs.map((x) => [x, ...rule(d.orders[0], x), ...rule(d.orders[1], x)])),
    };
  };

  plots['sequence-tail-distance'] = (d) => {
    const formulas = [(n) => 1 + 1 / n, (n) => 1 + (-1) ** n / n, (n) => (-1) ** n];
    return {
      draw() {
        return view(table(['n', ...d.sequences.map((name, i) => name + ' · value / 值 · |aₙ−' + d.comparisonTargets[i] + '|')],
          d.indices.map((n) => [n, ...formulas.map((fn, i) => {
            const target = d.comparisonTargets[i], value = fn(n);
            return fmt(value) + ' (' + comparison(value, target) + ' ' + target + ') · ' + fmt(Math.abs(value - target));
          })]), 'Value, side and distance / 数值、所在侧与距离'));
      },
    };
  };

  plots['recurrence-toward-two'] = (d) => {
    const terms = (start, n) => d.referenceValue + (start - d.referenceValue) / 2 ** (n - 1);
    return {
      controls: [choice('start', 'Start / 初值 a₁', d.starts, d.initialStart)],
      draw({ start }) {
        return view(table(['n', 'aₙ', '|aₙ − 2|'], d.indices.map((n) => [n, fmt(terms(start, n)),
          fmt(Math.abs(terms(start, n) - d.referenceValue))])),
        start < d.referenceValue ? 'Increasing, below 2 / 递增，始终低于 2' : 'Decreasing, above 2 / 递减，始终高于 2');
      },
      fallback: () => table(['n', 'a₁ = 0: aₙ · |aₙ − 2|', 'a₁ = 3: aₙ · |aₙ − 2|'],
        d.indices.map((n) => [n, ...d.starts.map((start) => fmt(terms(start, n)) + ' · ' +
          fmt(Math.abs(terms(start, n) - d.referenceValue)))])),
    };
  };

  plots['infinity-error-band'] = (d) => ({
    controls: [choice('epsilon', 'Tolerance / 容许误差 ε', d.epsilonOptions, d.initialEpsilon)],
    draw({ epsilon }) {
      const M = 1 / epsilon, bound = 1.5 * M, target = d.target;
      const plot = graph([-bound, bound], [0.4, 3.6], { xTicks: [-M, 0, M], yTicks: [1, 2, 3] });
      plot.rect([-bound, target - epsilon], [bound, target + epsilon]);
      for (const y of [target - epsilon, target + epsilon]) plot.line([-bound, y], [bound, y], 'guide');
      for (const sign of [-1, 1]) {
        plot.line([sign * M, 0.4], [sign * M, 3.6], 'guide');
        plot.mark([sign * M, target + sign * epsilon], 'open');
      }
      plot.curve((x) => target + 1 / x, -bound, -0.3);
      plot.curve((x) => target + 1 / x, 0.3, bound, 'secondary');
      plot.text([0, target + epsilon], 'y = 2 + ε', 10, -6, 'start');
      plot.text([0, target - epsilon], 'y = 2 − ε', 10, 15, 'start');
      return chart(plot, 'ε = ' + epsilon + ', M = ' + M + ' · x < −' + M + ' 或 / or x > ' + M +
        ' ⇒ ' + fmt(target - epsilon) + ' < y < ' + fmt(target + epsilon));
    },
    fallback: () => table(['ε', 'M = 1/ε'], d.epsilonOptions.map((x) => [x, 1 / x])),
  });

  plots['epsilon-delta-window'] = (d) => ({
    controls: [choice('epsilon', 'Tolerance / 容许误差 ε', d.epsilonOptions, d.initialEpsilon)],
    draw({ epsilon }) {
      const { a, L } = d, delta = epsilon / 3;
      const xRange = [a - 0.6, a + 0.6], yRange = [L - 2, L + 2];
      const plot = graph(xRange, yRange, { xTicks: [a - 0.5, a, a + 0.5], yTicks: [5, 7, 9] });
      plot.rect([a - delta, yRange[0]], [a + delta, yRange[1]], 'secondary-area');
      plot.rect([xRange[0], L - epsilon], [xRange[1], L + epsilon]);
      for (const sign of [-1, 1]) {
        plot.line([a + sign * delta, yRange[0]], [a + sign * delta, yRange[1]], 'secondary');
        plot.line([xRange[0], L + sign * epsilon], [xRange[1], L + sign * epsilon], 'guide');
      }
      plot.curve((x) => 3 * x + 1);
      plot.mark([a, L], 'open', 'Excluded in test / 检验排除', 8, -11, 'start');
      return chart(plot, 'ε = ' + fmt(epsilon) + ', δ = ' + fmt(delta) + ' · 0 < |x − 2| < δ ⇒ |y − 7| < ε');
    },
    fallback: () => table(['ε', 'δ = ε/3'], d.epsilonOptions.map((x) => [x, fmt(x / 3)])),
  });

  plots['one-sided-branch-approach'] = (d) => {
    const a = d.breakpoint, values = d.distanceOptions;
    const sample = (side, distance) => {
      const x = a + (side === 'left' ? -distance : distance);
      return [x, x + (side === 'left' ? 2 : 1)];
    };
    return {
      controls: [choice('side', '取样侧 / Sample side', ['left', 'right'], d.initialSide, { labels: ['左侧 / Left', '右侧 / Right'] }),
        choice('distance', '到 3 的距离 h / Distance from 3', values, d.initialDistance, { slider: true })],
      pick(x, state) {
        const distance = Math.abs(x - a);
        const side = distance < 1e-12 ? state.side : (x < a ? 'left' : 'right');
        return { side, distance: values.reduce((best, value) => Math.abs(value - distance) < Math.abs(best - distance) ? value : best) };
      },
      draw({ side, distance }) {
        const left = side === 'left', intercept = left ? 2 : 1;
        const limit = a + intercept, sign = left ? '−' : '+';
        const point = sample(side, distance);
        const plot = graph([a - 0.28, a + 0.28], [3.3, 8.65], { xTicks: [2.8, 3, 3.2], yTicks: [4, 5, 8] });
        plot.line([a, 3.3], [a, 8.65], 'guide');
        plot.line([a - 0.28, limit], [a + 0.28, limit], 'limit-level');
        plot.curve((x) => x + 2, a - 0.28, a);
        plot.curve((x) => x + 1, a, a + 0.28, 'secondary');
        plot.line([point[0], 3.3], point, 'sample-line');
        plot.mark(point, 'sample');
        plot.mark([a, a + 2], 'open', 'L₋ = ' + fmt(a + 2), -14, -12, 'end');
        plot.mark([a, a + 1], 'open', 'L₊ = ' + fmt(a + 1), 14, 22, 'start');
        plot.mark([a, d.pointValue], 'square', 'f(3) = ' + d.pointValue, 12, 4, 'start');
        plot.mark(point, 'sample-ring');
        return {
          ...chart(plot, [`x = ${a} ${sign} ${fmt(distance)} = ${fmt(point[0])}`, `f(x) = x + ${intercept} = ${fmt(point[1])}`]),
          explanation: {
            zh: `从${left ? '左' : '右'}侧取样，函数值比 ${limit} ${left ? '小' : '大'} h = ${fmt(distance)}。在这一支上，误差恰好等于 h，因此 h 趋于 0 时，f(x) 趋于 ${limit}。`,
            en: `On the ${left ? 'left' : 'right'} branch the sample is h = ${fmt(distance)} ${left ? 'below' : 'above'} ${limit}. Its distance from ${limit} equals h, so f(x) tends to ${limit} as h tends to zero.`,
          },
        };
      },
      fallback: () => table(['取样侧 / Side', 'h', 'x', 'f(x)'], [
        ...['left', 'right'].flatMap((side) => values.map((distance) =>
          [sides[side], fmt(distance), ...sample(side, distance).map((number) => fmt(number))])),
        ['点值 / At the point', '—', a, d.pointValue],
      ]) + '<p class="component-static-status">' +
        readingMarkup({status: [`L₋ = ${a + 2}`, `L₊ = ${a + 1}`, `f(${a}) = ${d.pointValue}`], explanation: {
          zh: '两支趋近不同高度，因此双侧极限不存在。单独改变点值不会改变任何一侧的极限。',
          en: 'The branches approach different heights, so the two-sided limit does not exist. Changing the value at the point alone leaves both one-sided limits unchanged.',
        }}) + '</p>',
    };
  };

  plots['function-squeeze-sine-envelope'] = (d) => ({
    draw() {
      const [lo, hi] = d.window;
      const plot = graph(d.window, [lo - 0.025, hi + 0.025], { xTicks: [lo, 0, hi], yTicks: [lo, 0, hi] });
      plot.curve((x) => Math.abs(x), lo, hi, 'secondary');
      plot.curve((x) => -Math.abs(x), lo, hi, 'guide');
      plot.curve((x) => x * Math.sin(1 / x), lo, -0.014, 'curve', 360);
      plot.curve((x) => x * Math.sin(1 / x), 0.014, hi, 'curve', 360);
      plot.mark(d.target, 'open', 'Undefined / 无定义', 0, -14);
      plot.text([hi * 0.75, hi * 0.75], '+|x|', 0, -9);
      plot.text([lo * 0.75, lo * 0.75], '−|x|', 0, 18);
      return chart(plot, '−|x| ≤ x sin(1/x) ≤ |x| (x ≠ 0) · Inner oscillations omitted near 0 / 省略近零处过密的振荡');
    },
    fallback: () => '<p>−|x| ≤ x sin(1/x) ≤ |x| for x ≠ 0. At 0 the middle expression is undefined. / 两个包络都趋于 0，中间式在 0 无定义。</p>',
  });

  plots['unit-circle-sine-sector'] = (d) => {
    function draw({ angle }) {
      const r = d.radius, O = [0, 0], A = [r, 0], B = [r * Math.cos(angle), r * Math.sin(angle)], C = [r, r * Math.tan(angle)];
      const plot = graph([-0.1, 1.24], [-0.12, 1.21], { equal: true, xTicks: [0, 1], yTicks: [0, 1] });
      const arc = plot.sample((t) => [r * Math.cos(t), r * Math.sin(t)], 0, angle, 48);
      plot.polygon([O, A, C], 'tertiary-area');
      plot.polygon([O, ...arc], 'secondary-area');
      plot.polygon([O, A, B], 'closed-area');
      plot.path(arc, 'secondary');
      plot.line(O, C, 'curve');
      plot.line(A, C, 'guide');
      plot.line(A, B, 'strip');
      for (const [label, point] of Object.entries({ O, A, B, C })) {
        plot.mark(point, 'filled', label, label === 'A' ? 12 : 0, label === 'O' ? 17 : -10);
      }
      plot.text([0.47, 0.04], 't');
      const areas = [Math.sin(angle) / 2, angle / 2, Math.tan(angle) / 2];
      return chart(plot, 't = ' + angle + ' rad · sin(t)/2 = ' + fmt(areas[0]) + ' < t/2 = ' + fmt(areas[1]) +
        ' < tan(t)/2 = ' + fmt(areas[2]) + ' · Triangle / 三角形 → Sector / 扇形 → Outer triangle / 外三角形');
    }
    return {
      controls: [choice('angle', 'Angle t (rad) / 角 t（弧度）', d.angleOptions, d.initialAngle)],
      draw, fallback: () => combinedView(draw({ angle: d.initialAngle })),
    };
  };

  plots['signed-infinite-thresholds'] = (d) => {
    const radius = (fn, M) => fn === '1/x' ? 1 / M : 1 / Math.sqrt(M);
    return {
      controls: [choice('fn', 'Function / 函数', d.functions, d.initialFunction),
        choice('M', 'Threshold / 阈值 M', d.thresholds, d.initialThreshold)],
      draw({ fn, M }) {
        const inverse = fn === '1/x', r = radius(fn, M), limit = 1.5 * M;
        const plot = graph([-1.15, 1.15], [-limit, limit], { xTicks: [-1, 0, 1], yTicks: [-M, 0, M] });
        const f = (x) => inverse ? 1 / x : 1 / x ** 2;
        plot.curve(f, -1.15, -0.04);
        plot.curve(f, 0.04, 1.15, 'secondary');
        for (const sign of [-1, 1]) {
          plot.line([-1.15, sign * M], [1.15, sign * M], 'guide');
          plot.line([sign * r, -limit], [sign * r, limit], 'guide');
          plot.mark([sign * r, f(sign * r)], 'open', sign < 0 ? '−r' : 'r', 0, sign < 0 ? 18 : -10);
        }
        return chart(plot, '0 < |x| < ' + fmt(r) + ' · Left / 左 ' + (inverse ? 'f(x) < −M' : 'f(x) > M') +
          ' · Right / 右 f(x) > M · Branches continue beyond plot / 分支延伸至图外');
      },
      fallback: () => table(['f(x)', 'M', 'r', 'Left / 左', 'Right / 右'],
        d.functions.map((fn) => [fn, d.initialThreshold, fmt(radius(fn, d.initialThreshold)),
          fn === '1/x' ? '< −4' : '> 4', '> 4'])),
    };
  };

  plots['interval-continuity-one-sided'] = (d) => ({
    draw() {
      const [lo, hi] = d.domain;
      const plot = graph([lo - 0.1, hi + 0.1], [-0.25, 1.16], { xTicks: d.locations, yTicks: [0, 0.5, 1] });
      plot.curve(Math.sqrt, lo, hi);
      d.locations.forEach((x, i) => {
        plot.mark([x, Math.sqrt(x)], 'filled', fmt(x), 0, -10);
        d.allowedDirections[i].forEach((side) => {
          const step = side === 'left' ? -0.15 : 0.15;
          plot.arrow([x + step, -0.15], [x + step / 7, -0.15]);
        });
      });
      return chart(plot, d.locations.map((x, i) => 'x = ' + x + ' ← ' +
        d.allowedDirections[i].map((side) => sides[side]).join(' + ')).join(' · '));
    },
  });

  plots['discontinuity-examples-compare'] = (d) => {
    const rows = [
      ['Removable / 可去', '1', '1', '5', 'Equal one-sided limits / 左右极限相等'],
      ['Jump / 跳跃', '0', '1', '1', 'Unequal one-sided limits / 左右极限不等'],
      ['Infinite / 无穷', '−∞', '+∞', 'Undefined / 无定义', 'Opposite signs / 两侧异号'],
      ['Oscillatory / 振荡', 'No limit / 无极限', 'No limit / 无极限', 'Undefined / 无定义', 'Range / 范围 [−1, 1]'],
    ];
    return {
      controls: [choice('example', 'Type of discontinuity / 间断点类型', d.cases.map((item) => item.kind), d.cases[0].kind,
        { labels: rows.map((row) => row[0]) })],
      draw({ example }) {
        const index = d.cases.findIndex((item) => item.kind === example);
        const selected = d.cases[index], a = d.center;
        const plotsByKind = [
          { range: [-0.5, 5.8], f: (x) => x + 1, g: (x) => x + 1, limits: [1, 1] },
          { range: [-0.55, 1.55], f: () => selected.left, g: () => selected.right, limits: [selected.left, selected.right] },
          { range: [-5, 5], f: (x) => 1 / x, g: (x) => 1 / x, gap: 0.04 },
          { range: [-1.4, 1.4], f: (x) => Math.sin(1 / x), g: (x) => Math.sin(1 / x), gap: 0.065 },
        ];
        const shape = plotsByKind[index], gap = shape.gap ?? 0;
        const plot = graph([-1, 1], shape.range, { xTicks: [-1, 0, 1],
          yTicks: index === 0 ? [0, 1, 5] : index === 1 ? [0, 1] : index === 2 ? [-4, 0, 4] : [-1, 0, 1] });
        plot.curve(shape.f, -1, -gap, 'curve', 330);
        plot.curve(shape.g, gap, 1, 'secondary', 330);
        if (index === 3) for (const y of [-1, 1]) plot.line([-gap, y], [gap, y], 'guide');
        if (shape.limits) for (const y of new Set(shape.limits)) plot.mark([a, y], 'open');
        if (selected.point !== null) plot.mark([a, selected.point], 'filled', 'f(0) = ' + selected.point, 9, -10, 'start');
        return chart(plot, rows[index].join(' · ') + (index === 3 ? ' · Inner oscillations omitted / 省略近零处过密振荡' : ''));
      },
      fallback: () => table(['Type / 类型', 'Left-hand limit / 左极限', 'Right-hand limit / 右极限', 'f(0)', 'Behavior / 特征'], rows),
    };
  };

  plots['intermediate-value-bisection'] = (d) => {
    const f = (x) => x ** 3 + x - 1;
    const row = ([a, b]) => ['[' + fmt(a, 8) + ', ' + fmt(b, 8) + ']', signed(f(a)), signed(f(b)), fmt(b - a, 8)];
    const solve = (steps) => {
      let [lo, hi] = d.initialInterval;
      let midpoint;
      for (let i = 0; i < steps && lo < hi; i++) {
        midpoint = (lo + hi) / 2;
        if (f(midpoint) === 0) lo = hi = midpoint;
        else if (Math.sign(f(lo)) === Math.sign(f(midpoint))) lo = midpoint;
        else hi = midpoint;
      }
      return { lo, hi, midpoint };
    };
    return {
      controls: [{ key: 'steps', initial: 0, stepLimit: d.stepLimit }],
      draw({ steps }) {
        const { lo, hi, midpoint } = solve(steps);
        const plot = graph([-0.08, 1.08], [-1.2, 1.25], { xTicks: [0, 0.5, 1], yTicks: [-1, 0, 1] });
        plot.rect([lo, -1.2], [hi, 1.25], 'secondary-area');
        plot.curve(f, 0, 1);
        plot.line([lo, 0], [hi, 0], 'strip');
        for (const [index, x] of [lo, hi].entries()) {
          plot.line([x, 0], [x, f(x)], 'guide');
          if (lo !== hi) plot.mark([x, f(x)], 'filled', f(x) < 0 ? '−' : '+', index ? 11 : -11, index ? -8 : 19);
        }
        if (midpoint !== undefined) plot.mark([midpoint, f(midpoint)], 'sample');
        const [interval, left, right, width] = row([lo, hi]);
        const midpointNote = midpoint === undefined ? '' :
          ' · Midpoint tested / 已检查中点 ' + fmt(midpoint, 8) + ', f = ' + signed(f(midpoint));
        return { ...chart(plot, 'Step / 步 ' + steps + ' · ' + interval + ' · f(a) = ' + left + ', f(b) = ' + right +
          ' · Width / 宽度 ' + width + midpointNote + (lo === hi ? ' · Exact zero / 精确零点' : '')), finished: steps >= d.stepLimit || lo === hi };
      },
      fallback: () => table(['Bracket / 区间', 'f(a)', 'f(b)', 'Width / 宽度'],
        [d.initialInterval, [d.firstMidpoints[0], 1], d.firstMidpoints].map(row)),
    };
  };

  function slopeLine(plot, [lo, hi], [x, y], slope, style) {
    plot.line([lo, y + slope * (lo - x)], [hi, y + slope * (hi - x)], style);
  }

  plots['motion-secant-to-instantaneous'] = (d) => {
    const base = d.baseTime, f = (t) => t * t;
    return {
      controls: [choice('h', 'Time increment / 时间增量 h', d.hOptions, d.initialH)],
      draw({ h }) {
        const x = base + h, anchor = [base, f(base)], point = [x, f(x)];
        const xRange = [1.38, 2.6];
        const plot = graph(xRange, [1.8, 6.8], { xTicks: [1.5, 2, 2.5], yTicks: [2, 4, 6], xLabel: 't', yLabel: 's' });
        plot.curve(f);
        slopeLine(plot, xRange, anchor, d.limitSlope, 'tangent');
        slopeLine(plot, xRange, anchor, d.limitSlope + h, 'secondary');
        plot.mark(anchor, 'filled', '(2, 4)', -12, -11, 'end');
        plot.mark(point, 'sample');
        return chart(plot, 'Δt = ' + signed(h) + ' · Δs = ' + signed(f(x) - f(base)) +
          ' · Secant slope / 割线斜率 ' + fmt(d.limitSlope + h) + ' · Tangent slope / 切线斜率 ' + d.limitSlope);
      },
      fallback: () => table(['h', 'Side / 侧', 'Secant slope 4 + h / 割线斜率'],
        d.hOptions.map((h) => [signed(h), h < 0 ? sides.left : sides.right, fmt(d.limitSlope + h)])),
    };
  };

  plots['corner-one-sided-secants'] = (d) => ({
    draw() {
      const plot = graph([-1.3, 1.3], [-0.15, 1.45], { xTicks: [-1, 0, 1], yTicks: [0, 0.5, 1] });
      plot.curve(Math.abs, -1.25, d.base[0]);
      plot.curve(Math.abs, d.base[0], 1.25, 'secondary');
      plot.mark(d.base, 'filled');
      d.testInputs.forEach((x) => plot.mark([x, Math.abs(x)], 'sample', fmt(x), x < 0 ? -11 : 11, -12, x < 0 ? 'end' : 'start'));
      plot.text([-0.71, 0.71], 'Left / 左 −1', -6, 20, 'end');
      plot.text([0.71, 0.71], 'Right / 右 +1', 7, 20, 'start');
      return chart(plot, 'Left-hand derivative / 左导数 −1 · Right-hand derivative / 右导数 +1 · Two-sided derivative does not exist / 双侧导数不存在');
    },
    fallback: () => table(['Side / 侧', 'x', 'Secant slope / 割线斜率'],
      d.testInputs.map((x, i) => [x < 0 ? sides.left : sides.right, x, signed(d.slopes[i])])),
  });

  plots['implicit-circle-branches'] = (d) => ({
    draw() {
      const plot = graph([-1.4, 1.4], [-1.25, 1.25], { equal: true, xTicks: [-1, 0, 1], yTicks: [-1, 0, 1] });
      plot.path(plot.sample((t) => [Math.cos(t), Math.sin(t)], 0, 2 * Math.PI), 'curve');
      d.points.forEach((point, i) => {
        const label = (i === 0 ? '−3/4' : '3/4') + ' · ' + pair(point);
        slopeLine(plot, [0.13, 1.07], point, d.slopes[i], i === 0 ? 'secondary' : 'tangent');
        plot.mark(point, i === 0 ? 'filled' : 'square', label, 11, i === 0 ? -10 : 17, 'start');
      });
      plot.line([d.edge[0], -0.62], [d.edge[0], 0.62], 'guide');
      plot.mark(d.edge, 'open');
      return chart(plot, '(0.6, 0.8): −3/4 · (0.6, −0.8): 3/4 · (1, 0): Vertical tangent / 竖直切线');
    },
  });

  plots['parametric-secant-at-two'] = (d) => ({
    draw() {
      const [a, b] = [d.basePoint, d.nearbyPoint];
      const xRange = [3.38, 4.85];
      const plot = graph(xRange, [5.8, 10.5], { xTicks: [3.5, 4, 4.5], yTicks: [6, 8, 10] });
      plot.path(plot.sample((t) => [t ** 2, t ** 3], 1.8, 2.24), 'curve');
      slopeLine(plot, xRange, a, d.tangentSlope, 'tangent');
      plot.line(a, b, 'secondary');
      plot.line(a, [b[0], a[1]], 'guide');
      plot.line([b[0], a[1]], b, 'guide');
      plot.mark(a, 'filled', 't = ' + d.baseParameter, -12, 17, 'end');
      plot.mark(b, 'square', 't = ' + d.nearbyParameter, 11, -8, 'start');
      plot.text([(a[0] + b[0]) / 2, a[1]], 'Δx = 0.41', 0, 19);
      plot.text([b[0], (a[1] + b[1]) / 2], 'Δy = 1.261', 8, 0, 'start');
      return chart(plot, pair(a) + ' → ' + pair(b) + ' · Δx = 0.41, Δy = 1.261 · Tangent slope / 切线斜率 3');
    },
    fallback: () => table(['t', '(x, y)', 'Δx', 'Δy', 'Tangent slope / 切线斜率'],
      [[d.baseParameter, pair(d.basePoint), '—', '—', d.tangentSlope],
        [d.nearbyParameter, pair(d.nearbyPoint), 0.41, 1.261, '—']]),
  });

  plots['parametric-second-rate-comparison'] = (d) => ({
    draw() {
      return view(table(['h', 'Δx', 'Δ slope / 斜率增量', 'Δ slope / Δx'],
        d.h.map((h) => [signed(h), signed(4 * h + h ** 2), signed(1.5 * h), (1.5 / (4 + h)).toFixed(4)])),
      'Limit / 极限 3/8 = ' + d.target);
    },
  });

  plots['polar-circle-tangent'] = (d) => {
    const angles = [0, Math.PI / 4, Math.PI / 2], labels = ['0', 'π/4', 'π/2'];
    const points = ['(2, 0)', '(√2, √2)', '(0, 2)'];
    return {
      controls: [choice('angle', 'Angle θ (rad) / 角 θ（弧度）', d.anglePresets, d.initial, { labels })],
      draw({ angle }) {
        const index = d.anglePresets.indexOf(angle), t = angles[index], r = d.radius;
        const point = [r * Math.cos(t), r * Math.sin(t)];
        const plot = graph([-2.7, 2.7], [-2.6, 2.7], { equal: true, xTicks: [-2, 0, 2], yTicks: [-2, 0, 2] });
        plot.path(plot.sample((theta) => [r * Math.cos(theta), r * Math.sin(theta)], 0, 2 * Math.PI), 'curve');
        plot.line([0, 0], point, 'secondary');
        if (index === 0) plot.line([r, -1.25], [r, 1.25], 'tangent');
        else slopeLine(plot, index === 1 ? [0.2, 2.55] : [-1.25, 1.25], point, Number(d.tangentSlopes[index]), 'tangent');
        plot.mark(point, 'square', points[index], index === 2 ? 0 : 13, -11, index === 2 ? 'middle' : 'start');
        return chart(plot, 'θ = ' + labels[index] + ' rad · Point / 点 ' + points[index] + ' · ' +
          (index === 0 ? 'Vertical tangent / 竖直切线' : 'Tangent slope / 切线斜率 ' + d.tangentSlopes[index]));
      },
      fallback() {
        return table(['θ (rad)', 'Point / 点', 'Tangent / 切线'],
          labels.map((label, i) => [label, points[i], i === 0 ? 'Vertical / 竖直' : d.tangentSlopes[i]])) +
          combinedView(this.draw({ angle: d.initial }));
      },
    };
  };

  plots['parabola-differential-gap'] = (d) => {
    const [a, y] = d.base;
    function draw({ h }) {
      const x = a + h, actual = x * x, tangent = y + 2 * h;
      const xRange = [0.47, 1.53];
      const plot = graph(xRange, [-0.02, 2.46], { xTicks: [0.5, 1, 1.5], yTicks: [0, 1, 2] });
      plot.curve((value) => value ** 2);
      slopeLine(plot, xRange, d.base, 2, 'tangent');
      plot.line([xRange[0], y], [xRange[1], y], 'guide');
      plot.line([x, y], [x, actual], 'secondary');
      plot.line([x - 0.035, y], [x - 0.035, tangent], 'guide');
      plot.line([x + 0.035, tangent], [x + 0.035, actual], 'strip');
      plot.mark(d.base);
      plot.mark([x, tangent], 'square');
      plot.mark([x, actual], 'sample');
      return chart(plot, 'h = ' + signed(h) + ' · Δy = ' + signed(2 * h + h ** 2) + ' · dy = ' + signed(2 * h) +
        ' · Gap / 差值 Δy − dy = ' + fmt(h ** 2));
    }
    return { controls: [choice('h', 'Increment / 增量 h', d.hOptions, d.initialH)], draw,
      fallback: () => combinedView(draw({ h: d.initialH })) };
  };

  plots['rolle-return-to-height'] = (d) => ({
    draw() {
      const [a, b] = d.domain;
      const plot = graph([-0.15, 2.15], [-0.22, 1.28], { xTicks: [0, 1, 2], yTicks: [0, 0.5, 1] });
      plot.curve((x) => x * (2 - x), a, b);
      plot.line([a + 0.32, 1], [b - 0.32, 1], 'tangent');
      d.endpoints.forEach((point) => plot.mark(point, 'filled', pair(point), 0, -12));
      plot.mark(d.horizontalTangentAt, 'square', 'c = 1, slope / 斜率 0', 0, -14);
      return chart(plot, 'f(0) = f(2) = 0 · c = 1 ∈ (0, 2) · f′(1) = 0');
    },
  });

  plots['mvt-secant-flatten'] = (d) => {
    const pos = d.tangentPosition;
    const [a, b] = d.domain, secantSlope = (b * b - a * a) / (b - a);
    function draw({ position, flattened }) {
      const shift = flattened ? secantSlope : 0;
      const f = (x) => x * x - (flattened ? a * a + shift * (x - a) : 0);
      const slope = 2 * position - shift;
      const chord = secantSlope - shift, gap = slope - chord;
      const plot = graph([-0.1, 2.1], [-1.3, 4.5], { xTicks: [0, 1, 2], yTicks: [-1, 0, 2, 4] });
      plot.curve(f, a, b);
      plot.line([a, f(a)], [b, f(b)], 'secondary');
      slopeLine(plot, d.domain, [position, f(position)], slope, 'tangent');
      for (const x of d.domain) plot.mark([x, f(x)], 'filled', pair([x, f(x)]), 0, x === a ? -12 : 18);
      plot.mark([position, f(position)], 'square');
      const symbol = flattened ? 'h' : 'f';
      const signedNumber = (value) => fmt(value).replace('-', '−');
      const key = `<div class="slope-key"><span class="key-secant">割线 / Secant　${signedNumber(chord)}</span>
        <span class="key-tangent">切线 / Tangent　${signedNumber(slope)}</span></div>`;
      let zh, en;
      if (Math.abs(gap) < 1e-8) {
        zh = flattened ? '差函数在此处有水平切线。加回割线的斜率，原函数在同一横坐标处的导数就是 2。'
          : '切线与端点割线平行。切换到差函数，同一横坐标处的切线将变为水平。';
        en = flattened ? 'The tangent to the difference function is horizontal here. Adding the secant slope back gives a derivative of 2 at the same abscissa on the original curve.'
          : 'The tangent is parallel to the endpoint secant. Switch to the difference function to see a horizontal tangent at the same abscissa.';
      } else {
        const right = gap < 0;
        zh = (flattened ? '减去割线后，两条直线的斜率都减去 2，斜率差不变。' : '本例中，切线斜率随切点横坐标增大而增大。') +
          (right ? '当前切线斜率较小，向右移动切点可使两者相等。' : '当前切线斜率较大，向左移动切点可使两者相等。');
        en = (flattened ? 'Subtracting the secant line lowers both slopes by 2, preserving their difference. ' : 'On this parabola the tangent slope increases with the abscissa. ') +
          (right ? 'The tangent slope is smaller. Move the point right to find equal slopes.' : 'The tangent slope is larger. Move the point left to find equal slopes.');
      }
      return { markup: plot.svg() + key,
        status: [`${symbol}′(${fmt(position)}) = ${signedNumber(slope)}`, `Δm = ${signedNumber(slope)} − ${signedNumber(chord)} = ${signedNumber(gap)}`],
        explanation: { zh, en } };
    }
    return {
      controls: [choice('flattened', '曲线 / Curve', [false, true], false,
        { labels: [['原函数 · f(x) = x²', 'Original · f(x) = x²'], ['差函数 · h(x) = x² − 2x', 'Difference · h(x) = x² − 2x']] }),
      range('position', '切点横坐标 t / Tangency point t', pos.min, pos.max, pos.step, pos.initial)],
      pick(x) {
        const bounded = Math.max(pos.min, Math.min(pos.max, x));
        return { position: Number(fmt(pos.min + Math.round((bounded - pos.min) / pos.step) * pos.step)) };
      },
      draw,
      fallback: () => [false, true].map((flattened) => {
        const result = draw({ position: 1, flattened });
        const title = flattened ? '差函数 / Difference function　h(x) = x² − 2x' : '原函数 / Original function　f(x) = x²';
        return `<p><strong>${title}</strong></p>` + combinedView({ ...result, explanation: flattened ? {
          zh: '差函数的端点等高。t = 1 处的切线水平，与割线的斜率同为 0。',
          en: 'The difference function has equal endpoint values. At t = 1 its tangent and secant both have slope zero.',
        } : {
          zh: '在 t = 1 处，切线与经过两端点的割线都具有斜率 2。',
          en: 'At t = 1 both the tangent and the secant through the endpoints have slope 2.',
        } });
      }).join(''),
    };
  };

  plots['cauchy-two-quantities'] = (d) => ({
    draw() {
      const t = d.parameterAtTangent, point = [t ** 3, t ** 2];
      const plot = graph([-0.55, 8.5], [-0.45, 4.8], { xTicks: [0, 4, 8], yTicks: [0, 2, 4],
        xLabel: d.horizontal, yLabel: d.vertical });
      plot.path(plot.sample((x) => [x ** 3, x ** 2], 0, 2), 'curve');
      plot.line(...d.endpoints, 'secondary');
      slopeLine(plot, [0.25, 6.9], point, d.slope, 'tangent');
      d.endpoints.forEach((end) => plot.mark(end, 'filled', pair(end), 0, -11));
      plot.mark(point, 'square', '(64/27, 16/9), parameter / 参数 4/3', 10, -15, 'start');
      return chart(plot, 'g(x) horizontal / 横轴 · f(x) vertical / 纵轴 · Endpoint secant and tangent both have slope 1/2 / 割线与切线斜率均为 1/2');
    },
  });

  function signStrip(plot, bounds, signs, y) {
    signs.forEach((sign, index) => {
      const left = bounds[index], right = bounds[index + 1], mid = (right + left) / 2;
      const ends = [left + (right - left) * 0.23, right - (right - left) * 0.23];
      const direction = sign === '+' ? ends : ends.reverse();
      plot.arrow([direction[0], y], [direction[1], y]);
      plot.text([mid, y], sign === '+' ? '+ ↗' : '− ↘', 0, -6);
    });
  }

  plots['first-derivative-sign-line'] = (d) => ({
    draw() {
      const plot = graph([-2.25, 2.25], [-5.3, 4.2], { xTicks: [-2, -1, 0, 1, 2], yTicks: [-4, -2, 0, 2, 4] });
      plot.curve((x) => x ** 3 - 3 * x);
      d.criticalInputs.forEach((x, i) => {
        plot.line([x, -4.7], [x, d.criticalValues[i]], 'guide');
        plot.mark([x, d.criticalValues[i]], 'square', pair([x, d.criticalValues[i]]), 0, i ? 20 : -12);
      });
      signStrip(plot, [-2.25, ...d.criticalInputs, 2.25], d.derivativeSigns, -4.7);
      return chart(plot, 'f′ sign / 导数符号: + on (−∞,−1), − on (−1,1), + on (1,∞) · (−1,2) local max / 极大 · (1,−2) local min / 极小');
    },
    fallback: () => table(['Interval / 区间', '(−∞,−1)', '(−1,1)', '(1,∞)'],
      [['f′', ...d.derivativeSigns], ['f', '↗', '↘', '↗']]) +
      '<p>(−1, 2): local max / 极大; (1, −2): local min / 极小.</p>',
  });

  plots['sketch-domain-separated-branches'] = (d) => ({
    draw() {
      const plot = graph([-4.25, 4.25], [-6.55, 5.15], { xTicks: [-4, -1, 0, 1, 4], yTicks: [-4, -2, 0, 2, 4] });
      const f = (x) => x + 1 / x;
      plot.line([0, -6.55], [0, 5.15], 'guide');
      plot.line([-4.25, -4.25], [4.25, 4.25], 'tangent');
      plot.curve(f, -4.25, -0.1);
      plot.curve(f, 0.1, 4.25, 'secondary');
      d.extrema.forEach((point) => plot.mark(point, 'square', pair(point), 8, -11, 'start'));
      plot.text([0, 4.5], 'x = 0', 9, 0, 'start');
      plot.text([3.6, 3.6], 'y = x', 0, 21);
      signStrip(plot, [-4.25, -1, 0, 1, 4.25], d.derivativeSigns, -5.8);
      return chart(plot, 'Domain / 定义域 x ≠ 0 · Asymptotes / 渐近线 x = 0, y = x · f′ signs / 导数符号 +, − | −, +');
    },
  });

  plots['trig-substitution-branch'] = (d) => {
    const max = Math.floor(d.angleDomain[1] * 100) / 100;
    function draw({ angle }) {
      const a = d.a, x = a * Math.sin(angle), y = a * Math.cos(angle);
      const plot = graph([-2.45, 2.45], [-0.42, 2.42], { equal: true, xTicks: [-2, 0, 2], yTicks: [0, 1, 2] });
      plot.path(plot.sample((t) => [a * Math.sin(t), a * Math.cos(t)], ...d.angleDomain), 'curve');
      plot.line([0, 0], [x, y], 'secondary');
      if (x !== 0) plot.arrow([0, 0], [x, 0], 'strip');
      plot.line([x, 0], [x, y], 'guide');
      plot.mark([x, y], 'square');
      return chart(plot, '−π/2 < t = ' + fmt(angle) + ' < π/2 · x = a sin t = ' + signed(x) +
        ' · Vertical projection / 竖直投影 a cos t = ' + fmt(y) + ' > 0 · a = ' + a);
    }
    return { controls: [range('angle', 'Angle t (rad) / 角 t（弧度）', -max, max, 0.01, d.initialAngle)], draw,
      fallback: () => [-d.initialAngle, 0, d.initialAngle].map((angle) => combinedView(draw({ angle }))).join('') };
  };

  plots['riemann-partition-lab'] = (d) => {
    const offsets = { left: 0, midpoint: 0.5, right: 1 };
    const estimate = (n, sample) => 0.5 + (offsets[sample] - 0.5) / n;
    return {
      controls: [choice('n', 'Number of subintervals / 子区间个数', d.partitionCounts, d.initialN),
        choice('sample', 'Sample point / 取样点', d.sample, d.initialSample, { labels: d.sample.map((side) => sides[side]) })],
      draw({ n, sample }) {
        const plot = graph([-0.07, 1.09], [-0.06, 1.14], { xTicks: [0, 0.5, 1], yTicks: [0, 0.5, 1] });
        for (let i = 0; i < n; i++) {
          const point = (i + offsets[sample]) / n;
          if (point > 0) plot.rect([i / n, 0], [(i + 1) / n, point], 'closed-area');
          plot.mark([point, point], 'sample');
        }
        plot.curve((x) => x, ...d.xDomain);
        const total = estimate(n, sample);
        return chart(plot, sides[sample] + ' · n = ' + n + ' · Estimate / 估计值 ' + fmt(total) +
          ' · Estimate − 0.5 / 有符号误差 ' + signed(total - d.limit));
      },
      fallback: () => table(['n', 'Left-endpoint sum / 左端点和', 'Midpoint sum / 中点和', 'Right-endpoint sum / 右端点和'],
        d.partitionCounts.slice(0, 3).map((n) => [n, fmt(estimate(n,'left')), fmt(estimate(n,'midpoint')), fmt(estimate(n,'right'))])),
    };
  };

  plots['ftc-short-window-average'] = (d) => ({
    controls: [choice('h', 'Signed increment / 有符号增量 h', d.hOptions, d.initialH)],
    draw({ h }) {
      const a = d.base, b = a + h, lo = Math.min(a, b), hi = Math.max(a, b);
      const f = (t) => 2 + t, average = 3 + h / 2;
      const plot = graph([0, 2.1], [-0.5, 4.5], { xLabel: 't', xTicks: [0, 1, 2], yTicks: [0, 2, 3, 4] });
      plot.polygon([[lo, 0], [lo, f(lo)], [hi, f(hi)], [hi, 0]], 'closed-area');
      plot.curve(f);
      plot.line([lo, average], [hi, average], 'tangent');
      plot.arrow([a, -0.25], [b, -0.25]);
      plot.mark([a, f(a)], 'filled');
      plot.mark([b, f(b)], 'square');
      return chart(plot, 'Orientation / 方向 1 → ' + fmt(b) + ' · h = ' + signed(h) + ' · Width / 宽度 ' +
        fmt(Math.abs(h)) + ' · Average / 平均高度 ' + fmt(average) + ' · Average − 3 = ' + signed(average - d.limit));
    },
    fallback: () => table(['h', 'Orientation / 方向', 'Average / 平均高度'],
      [-0.4, 0.4].map((h) => [signed(h), '1 → ' + fmt(d.base + h), fmt(3 + h / 2)])),
  });

  plots['area-slice-direction'] = (d) => {
    function draw({ direction, coordinate }) {
      const p = coordinate, [a, b] = d.intersection.map(([x]) => x);
      const plot = graph([-0.08, 1.13], [-0.08, 1.16], { equal: true, xTicks: [0, 0.5, 1], yTicks: [0, 0.5, 1] });
      plot.polygon([...plot.sample((x) => [x, x], a, b), ...plot.sample((x) => [x, x * x], b, a)]);
      plot.curve((x) => x, a, b);
      plot.curve((x) => x * x, a, b, 'secondary');
      const vertical = direction === 'vertical', length = vertical ? p - p * p : Math.sqrt(p) - p;
      const points = vertical ? [[p, p * p], [p, p]] : [[p, p], [Math.sqrt(p), p]];
      plot.line(...points, 'strip');
      plot.mark(points[0], 'filled');
      plot.mark(points[1], 'square');
      const label = vertical ? 'Bottom → top / 下 → 上' : 'Left → right / 左 → 右';
      return chart(plot, (vertical ? 'x' : 'y') + ' = ' + fmt(p) + ' · ' + label + ' ' + points.map(pair).join(' → ') +
        ' · Length / 长度 ' + (vertical ? 'x − x²' : '√y − y') + ' = ' + fmt(length) +
        ' · Area / 面积 1/6 ≈ ' + fmt(d.area));
    }
    return {
      controls: [choice('direction', 'Slice direction / 切片方向', d.directions, d.directions[0],
        { labels: ['Vertical / 竖直', 'Horizontal / 水平'] }),
      range('coordinate', 'Slice position / 切片位置', 0, 1, 0.01, d.initialCoordinate)],
      draw, fallback: () => d.directions.map((direction) => combinedView(draw({ direction, coordinate: d.initialCoordinate }))).join(''),
    };
  };

  plots['disk-versus-shell-slices'] = (d) => ({
    draw() {
      const [lo, hi] = d.region.x, x = d.diskAt, y = d.shellAt;
      const diagrams = [true, false].map((disk) => {
        const plot = graph([-0.1, 1.18], [-0.16, 1.22], { equal: true, xTicks: [0, 0.5, 1], yTicks: [0, 0.5, 1] });
        plot.polygon([[lo, 0], [hi, 0], [hi, hi]], 'closed-area');
        plot.line([lo, 0], [hi, hi], 'curve');
        plot.text([0.04, 0], 'y = 0', 0, 19);
        const [a,b] = disk ? [[x,0], [x,x]] : [[y,y], [hi,y]];
        plot.line(a, b, 'strip');
        plot.mark(a, 'filled');
        plot.mark(b, 'square');
        plot.text(disk ? [x, x / 2] : [(y + hi) / 2, y], disk ? 'radius / 半径 x' : 'height / 高 1 − y',
          disk ? 12 : 0, disk ? 0 : -12, disk ? 'start' : 'middle');
        if (disk) plot.arrow([x - 0.11, 0.11], [x + 0.11, 0.11], 'guide');
        else plot.arrow([0.86, y - 0.1], [0.86, y + 0.1], 'guide');
        plot.text(disk ? [x, 0.1] : [0.88, y], disk ? 'dx' : 'dy', 0, 18);
        return (disk ? '<p>Disk / 圆盘 · dV = πx² dx</p>' : '<p>Shell / 圆柱壳 · dV = 2πy(1 − y) dy</p>') + plot.svg();
      });
      return view('<div class="component-pair">' + diagrams.map((diagram) => '<div>' + diagram + '</div>').join('') +
        '</div>', 'Rotation axis / 旋转轴 ' + d.axis + ' · V = π/3');
    },
  });

  plots['mixing-tank-equilibrium'] = (d) => {
    const [a, b] = d.timeDomain, equilibrium = d.equilibriumMass, timeConstant = d.volume / d.flow;
    const trajectory = (mass) => (t) => equilibrium + (mass - equilibrium) * Math.exp(-t / timeConstant);
    const make = () => graph([-4, b + 2], [-12, 325], { xTicks: [a, 20, 60, b], yTicks: [0, 100, 200, 300],
      xLabel: 't (min)', yLabel: 'S (g)' });
    const guide = (plot) => {
      plot.line([a, equilibrium], [b, equilibrium], 'tangent');
      plot.text([b, equilibrium], 'S = ' + equilibrium, -11, -10, 'end');
    };
    return {
      controls: [choice('mass', 'Initial mass / 初始质量 S₀ (g)', d.initialMassChoices, d.initialMass)],
      draw({ mass }) {
        const plot = make();
        guide(plot);
        plot.curve(trajectory(mass), a, b);
        plot.mark([a, mass], 'square', 'S₀ = ' + mass, 9, -12, 'start');
        const trend = mass < equilibrium ? 'Rises / 上升' : mass > equilibrium ? 'Falls / 下降' : 'Constant / 保持不变';
        return chart(plot, trend + ' · S₀ = ' + mass + ' g · Equilibrium / 平衡质量 ' + equilibrium + ' g');
      },
      fallback() {
        const plot = make();
        guide(plot);
        [0, equilibrium, 300].forEach((mass, i) => {
          plot.curve(trajectory(mass), a, b, ['curve', 'tangent', 'secondary'][i]);
          plot.mark([a, mass], 'filled', 'S₀ = ' + mass, 8, -10, 'start');
        });
        return combinedView(chart(plot, 'S₀ = 0, 200, 300 g · Equilibrium / 平衡质量 200 g'));
      },
    };
  };

  plots['oscillation-resonant-response'] = (d) => {
    const [a, b] = d.timeDomain;
    const max = b / 2 + 0.9, frequencies = d.options.map((option) => option.frequency);
    function draw({ frequency }) {
      const resonant = frequency === d.initialFrequency;
      const envelope = (t) => resonant ? t / 2 : 1 / 3;
      const f = (t) => resonant ? t * Math.sin(t) / 2 : -Math.cos(2 * t) / 3;
      const plot = graph(d.timeDomain, [-max, max], { xTicks: [0, 6, 12, 18, 24],
        yTicks: [-12, -6, 0, 6, 12], xLabel: 't', yLabel: 'xₚ' });
      plot.curve(envelope, a, b, 'secondary');
      plot.curve((t) => -envelope(t), a, b, 'secondary');
      plot.curve(f, a, b, 'curve', 480);
      const descriptor = resonant ? 't sin(t)/2 · Envelopes / 包络 ±t/2' : '−cos(2t)/3 · Envelopes / 包络 ±1/3';
      return chart(plot, 'ω = ' + frequency + ' · Particular solution / 非齐次方程的一个特解 ' + descriptor);
    }
    return {
      controls: [choice('frequency', 'Forcing angular frequency / 外力角频率 ω', frequencies, d.initialFrequency)],
      draw, fallback: () => frequencies.map((frequency) => combinedView(draw({ frequency }))).join(''),
    };
  };

  function model(spec) {
    const make = plots[spec.id];
    if (!make) throw new Error('Unknown course component: ' + spec.id);
    return make(spec.data);
  }

  function initControls(component) {
    return Object.fromEntries((component.controls ?? []).map((control) => [control.key, control.initial]));
  }

  function readingMarkup(result) {
    if (!result.explanation) return escape(result.status);
    return `<span class="component-calculation">${result.status.map(term => `<span>${escape(term)}</span>`).join(' ')}</span>
      <span class="component-reading" lang="zh-CN">${escape(result.explanation.zh)}</span>
      <span class="component-reading" lang="en">${escape(result.explanation.en)}</span>`;
  }

  function combinedView(result) {
    return result.markup + (result.status ? `<p class="component-static-status">${readingMarkup(result)}</p>` : '');
  }

  function staticFigure(spec) {
    const component = model(spec);
    const initial = initControls(component);
    const fallback = component.fallback ? component.fallback() : combinedView(component.draw(initial));
    return `<figure class="course-component" data-component="${escape(spec.id)}">
      <figcaption><span lang="zh-CN">${escape(spec.a11y.zh)}</span><span lang="en">${escape(spec.a11y.en)}</span></figcaption>
      <div class="component-live" hidden></div>
      <details class="component-fallback" open><summary>${notebookLanguages.title('静态参考', 'Static reference')}</summary>${fallback}</details></figure>`;
  }

  function controlLabel(label) {
    // Older diagram specs store each bilingual control label as a single
    // string. Parse only those labels, leaving formulas and values intact.
    if (typeof label !== 'string') return label;
    const parts = label.split(' / ');
    if (parts.length !== 2) return label;
    const [left, right] = parts;
    const han = /\p{Script=Han}/u;
    if (han.test(left) === han.test(right)) return label;
    return han.test(left) ? [left, right] : [right, left];
  }

  function controlMarkup(control) {
    if (control.stepLimit) {
      return `<div class="component-steps">
        <button class="button small" type="button" data-component-step="next">${notebookLanguages.title('下一步', 'Next step')}</button>
        <button class="button small" type="button" data-component-step="reset">${notebookLanguages.title('重置', 'Reset')}</button>
      </div>`;
    }
    const names = controlLabel(control.label);
    const label = Array.isArray(names) ? notebookLanguages.title(...names.map(escape)) : escape(names);
    if (control.slider || !control.values) {
      const min = control.values ? 0 : control.min;
      const max = control.values ? control.values.length - 1 : control.max;
      const step = control.values ? 1 : control.step;
      const value = control.values ? control.values.indexOf(control.initial) : control.initial;
      return `<label class="component-control">${label}<span class="component-control-value" data-control-value="${control.key}"></span>
        <input data-setting="${control.key}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
    }
    return `<label class="component-control">${label}<select data-setting="${control.key}">
      ${control.values.map((value, index) => notebookLanguages.option(index, controlLabel(control.labels?.[index] ?? value), escape, value === control.initial)).join('')}</select></label>`;
  }

  function mount(figure, spec) {
    const component = model(spec);
    const controls = component.controls ?? [];
    const state = initControls(component);
    const live = figure.querySelector('.component-live');
    live.innerHTML = `${controls.length ? `<div class="component-controls">${controls.map(controlMarkup).join('')}</div>` : ''}
      <div class="component-visual"></div><p class="component-status" role="status" aria-atomic="true"></p>`;
    const visual = live.querySelector('.component-visual');
    const status = live.querySelector('.component-status');
    const next = live.querySelector('[data-component-step="next"]');
    const inputs = new Map([...live.querySelectorAll('[data-setting]')].map((input) => [input.dataset.setting, input]));
    const settings = new Map(controls.map((control) => [control.key, control]));
    const refresh = () => {
      const result = component.draw(state);
      visual.innerHTML = result.markup;
      status.innerHTML = readingMarkup(result);
      notebookLanguages.sync(figure);
      status.hidden = !result.status;
      if (next) next.disabled = Boolean(result.finished);
      for (const [key, input] of inputs) {
        const control = settings.get(key);
        const current = state[key];
        input.value = control.values ? control.values.indexOf(current) : current;
        if (input.type === 'range') {
          input.setAttribute('aria-valuetext', String(current));
          live.querySelector('[data-control-value="' + key + '"]').textContent = String(current);
        }
      }
    };
    const update = (event) => {
      const control = settings.get(event.target.dataset.setting);
      if (!control) return;
      const index = Number(event.target.value);
      const value = control.values ? control.values[index] : index;
      if (value === state[control.key]) return;
      state[control.key] = value;
      refresh();
    };
    live.addEventListener('input', update);
    live.addEventListener('change', update);
    if (next) {
      next.addEventListener('click', () => { state.steps++; refresh(); });
      live.querySelector('[data-component-step="reset"]').addEventListener('click', () => {
        state.steps = 0;
        refresh();
      });
    }
    if (component.pick) {
      visual.classList.add('component-draggable');
      let pointer;
      const pick = (event) => {
        const plot = visual.querySelector('.component-plot');
        const bounds = plot.getBoundingClientRect();
        const position = (event.clientX - bounds.left) / bounds.width * Number(plot.dataset.viewWidth);
        const fraction = (position - Number(plot.dataset.plotLeft)) / Number(plot.dataset.plotWidth);
        const min = Number(plot.dataset.xMin), max = Number(plot.dataset.xMax);
        const changes = component.pick(min + (max - min) * fraction, state);
        if (Object.entries(changes).every(([key, value]) => state[key] === value)) return;
        Object.assign(state, changes);
        refresh();
      };
      visual.addEventListener('pointerdown', (event) => {
        if (pointer !== undefined || event.button !== 0 || !event.target.closest('.component-plot')) return;
        pointer = event.pointerId;
        visual.setPointerCapture(pointer);
        pick(event);
      });
      visual.addEventListener('pointermove', (event) => { if (event.pointerId === pointer) pick(event); });
      for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        visual.addEventListener(name, (event) => { if (event.pointerId === pointer) pointer = undefined; });
      }
    }
    refresh();
    live.hidden = false;
    figure.querySelector('.component-fallback').open = false;
  }

  globalThis.notebookComponents = { staticFigure, mount };
})();
