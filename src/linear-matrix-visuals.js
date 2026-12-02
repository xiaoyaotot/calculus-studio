(() => {
  'use strict';

  const {
    register, choice, grid, cellMatrix, plot, matrix, table, bil, expression, note,
    tile, number, tuple, add, times, dot, subscript,
  } = globalThis.linearAlgebraVisuals;

  const mathLine = (...items) => `<div class="la-math-line">${items.join('')}</div>`;
  const labelledMatrix = (label, markup) => `<div class="la-labelled-matrix">${label}${markup}</div>`;
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const factor = (value) => value < 0 ? `(${number(value)})` : number(value);
  const det2 = ([a, c], [b, d]) => a * d - c * b;
  const fromColumns = (columns) => columns[0].map((_, i) => columns.map((column) => column[i]));

  function linearCombination(coefficients, symbols) {
    const terms = [];
    coefficients.forEach((value, i) => {
      if (value === 0) return;
      const symbol = symbols[i] === '1' ? '' : symbols[i];
      const magnitude = Math.abs(value);
      const term = (symbol && magnitude === 1 ? '' : number(magnitude)) + symbol;
      const sign = terms.length ? (value < 0 ? ' − ' : ' + ') : (value < 0 ? '−' : '');
      terms.push(sign + term);
    });
    return terms.join('') || '0';
  }

  function lineSegment([a, b, c], [xmin, xmax, ymin, ymax]) {
    if (b === 0) return [[c / a, ymin], [c / a, ymax]];
    if (a === 0) return [[xmin, c / b], [xmax, c / b]];
    const intersections = [
      [xmin, (c - a * xmin) / b], [xmax, (c - a * xmax) / b],
      [(c - b * ymin) / a, ymin], [(c - b * ymax) / a, ymax],
    ].filter(([x, y]) => x >= xmin && x <= xmax && y >= ymin && y <= ymax);
    intersections.sort((p, q) => p[0] - q[0]);
    return [intersections[0], intersections.at(-1)];
  }

  register('constraint-overlay', {
    title: ['三条直线的公共点', 'A common point of three lines'],
    controls: (d) => [
      choice('rhs', ['第三式右端', 'Right-hand side of the third equation'], d.thirdRhs.map(number)),
    ],
    draw(d, { rhs }) {
      const bounds = [-0.35, 3.7, -0.7, 3.7];
      const g = plot(bounds);
      const right = d.thirdRhs[rhs];
      const equations = [d.equations[0], d.equations[1], [...d.equations[2].slice(0, 2), right]];
      const styles = ['curve', 'dashed', 'dotted'];
      const labels = equations.map(([a, b, c]) => `${linearCombination([a, b], ['x', 'y'])} = ${number(c)}`);
      equations.forEach((eq, i) => g.line(...lineSegment(eq, bounds), styles[i]));
      g.text([0.2, 2.8], labels[0], 2, -9, 'start');
      g.text([3.4, 2.4], labels[1], 0, -9, 'end');
      g.text([right / equations[2][0], 3.5], labels[2], 5, 2, 'start');

      const value = dot(d.equations[2].slice(0, 2), d.candidate);
      const common = value === right;
      g.mark(d.candidate, common ? 'point' : 'hollow');
      g.text(d.candidate, tuple(d.candidate), -8, -8, 'end');
      const substitution = equations[2].slice(0, 2).flatMap((coefficient, i) =>
        coefficient ? [`${factor(coefficient)} × ${factor(d.candidate[i])}`] : []).join(' + ');
      const test = expression(`${substitution} = ${number(value)}${common ? '' : ' ≠ ' + number(right)}`);
      return {
        html: g.svg() + note(bil('将交点代入第三式', 'Evaluate the third equation at the intersection') + ' ' + test),
        status: common
          ? bil(`三条直线交于 ${tuple(d.candidate)}，方程组有唯一解。`, `All three lines pass through ${tuple(d.candidate)}, the unique solution.`)
          : bil(`前两条直线的交点 ${tuple(d.candidate)} 不满足第三式，方程组无解。`, `The intersection ${tuple(d.candidate)} of the first two lines fails the third equation. The system has no solution.`),
      };
    },
  });

  register('block-product-inspector', {
    title: ['选择乘积矩阵中的元素', 'Select an entry of the matrix product'],
    controls: (d) => [grid('entry', d.output.length, d.output[0].length, (d.output.length - 1) * d.output[0].length)],
    draw(d, { entry }) {
      const cols = d.output[0].length;
      const row = Math.floor(entry / cols), column = entry % cols;
      const cut = d.innerCuts[0];
      const blockClass = (k) => k < cut ? 'la-active-cell' : 'la-result-cell';
      const a = matrix(d.A, { label: 'A', cutCol: cut, cellClass: (i, k) => i === row ? blockClass(k) : '' });
      const b = matrix(d.B, { label: 'B', cutRow: cut, cellClass: (k, j) => j === column ? blockClass(k) : '' });
      const c = cellMatrix('entry', d.output, entry, '选择 AB 的元素 / Select an entry of AB');
      const partials = [[0, cut], [cut, d.A[row].length]].map(([start, end]) => {
        const left = d.A[row].slice(start, end);
        const right = d.B.slice(start, end).map((r) => r[column]);
        const value = dot(left, right);
        const formula = left.map((n, i) => `${factor(n)} × ${factor(right[i])}`).join(' + ');
        return { value, work: expression(`${formula} = ${number(value)}`) };
      });
      const index = subscript(row + 1) + subscript(column + 1);
      return {
        html: mathLine(labelledMatrix('A', a), '×', labelledMatrix('B', b), '=', labelledMatrix('AB', c)) +
          `<div class="la-tiles">${tile(mathLine(partials[0].work), bil('第一块的贡献', 'First block contribution'))}` +
          `${tile(mathLine(partials[1].work), bil('第二块的贡献', 'Second block contribution'))}</div>`,
        status: bil(`第 ${row + 1} 行，第 ${column + 1} 列`, `Row ${row + 1}, column ${column + 1}`) + ' ' +
          expression(`(AB)${index} = ${number(partials[0].value)} + ${factor(partials[1].value)} = ${number(d.output[row][column])}`),
      };
    },
  });

  register('oriented-parallelogram', {
    title: ['平行四边形的有向面积', 'Signed area of a parallelogram'],
    controls(d) {
      const controls = [choice('endpoint', ['向量 v 的终点', 'Endpoint of v'], d.secondEndpoints.map(tuple))];
      if (d.includeSwap) controls.push(choice('order', ['列的顺序', 'Column order'], ['[u  v]', '[v  u]']));
      return controls;
    },
    draw(d, { endpoint, order }) {
      const v = d.secondEndpoints[endpoint];
      const [first, second] = order ? [v, d.u] : [d.u, v];
      const [firstName, secondName] = order ? ['v', 'u'] : ['u', 'v'];
      const area = det2(first, second);
      const origin = [0, 0], corner = add(first, second);
      const corners = [origin, first, corner, second];
      const g = plot([-0.7, 6.8, -0.65, 4.9], { grid: true });
      if (area !== 0) {
        g.region(corners);
        corners.forEach((p, i) => {
          const edge = add(corners[(i + 1) % 4], times(p, -1));
          g.arrow(add(p, times(edge, 0.39)), add(p, times(edge, 0.61)), 'axis');
        });
      }
      // Draw a shorter collinear vector last so that both arrowheads are visible.
      const arrows = [[first, 'curve'], [second, 'warm']];
      arrows.sort(([p], [q]) => dot(q, q) - dot(p, p));
      arrows.forEach(([p, style]) => g.arrow(origin, p, style));
      g.text(first, firstName, 7, 12, 'start');
      g.text(second, secondName, -6, -8, 'end');
      g.text(origin, 'O', -6, 14);
      const formula = `det[${firstName}  ${secondName}] = ${factor(first[0])} × ${factor(second[1])} − ${factor(first[1])} × ${factor(second[0])} = ${number(area)}`;
      let status = bil('两列共线，平行四边形的面积为 0。', 'The columns are collinear. The parallelogram has area 0.');
      if (area !== 0) {
        const [zh, en] = area > 0 ? ['逆时针', 'counterclockwise'] : ['顺时针', 'clockwise'];
        status = bil(`沿第一列出发，边界按${zh}方向环绕。有向面积为 ${number(area)}，几何面积为 ${number(Math.abs(area))}。`,
          `Following the first column around the boundary gives a ${en} orientation. The signed area is ${number(area)} and the area is ${number(Math.abs(area))}.`);
      }
      return { html: g.svg() + note(expression(formula)), status };
    },
  });

  function submatrix(rows, row, column) {
    return rows.filter((_, i) => i !== row).map((values) => values.filter((_, j) => j !== column));
  }

  function determinant(rows) {
    if (rows.length === 0) return 1;
    if (rows.length === 1) return rows[0][0];
    return sum(rows[0].map((value, j) => value * (-1) ** j * determinant(submatrix(rows, 0, j))));
  }

  register('cofactor-grid', {
    title: ['按行展开行列式', 'Cofactor expansion along a row'],
    controls(d) {
      const [row, column] = d.initialEntry.map((n) => n - d.indexBase);
      return [grid('entry', d.matrix.length, d.matrix[0].length, row * d.matrix[0].length + column)];
    },
    draw(d, { entry }) {
      const cols = d.matrix[0].length;
      const row = Math.floor(entry / cols), column = entry % cols;
      const sign = (i, j) => (-1) ** (i + j);
      const cofactors = d.matrix[row].map((_, j) => sign(row, j) * determinant(submatrix(d.matrix, row, j)));
      const minorMatrix = submatrix(d.matrix, row, column);
      const minor = determinant(minorMatrix), cofactor = cofactors[column];
      const full = cellMatrix('entry', d.matrix, entry, '选择行列式展开的元素 / Select an entry for cofactor expansion', {
        cellClass: (i, j) => i === row && j === column ? 'la-result-cell' : (i === row || j === column ? 'la-removed-cell' : ''),
      });
      const signs = matrix(d.matrix.map((values, i) => values.map((_, j) => sign(i, j))), {
        label: '棋盘符号 / Cofactor signs', cellClass: (i, j) => i === row && j === column ? 'la-result-cell' : '',
      });
      const index = subscript(row + 1) + subscript(column + 1);
      const expansion = d.matrix[row].map((a, j) => {
        const product = expression(`${factor(a)} × ${factor(cofactors[j])}`);
        return j === column ? `<strong>${product}</strong>` : product;
      }).join(' + ');
      const value = d.matrix[row][column];
      const status = `M${index} = ${number(minor)},  C${index} = ${factor(sign(row, column))} × ${factor(minor)} = ${number(cofactor)},  a${index} C${index} = ${factor(value)} × ${factor(cofactor)} = ${number(value * cofactor)}`;
      return {
        html: mathLine(labelledMatrix('A', full), labelledMatrix(bil('留下的子阵', 'Remaining submatrix'), matrix(minorMatrix, { label: '子阵 / Submatrix' })),
          labelledMatrix(bil('棋盘符号', 'Cofactor signs'), signs)) +
          note(bil(`沿第 ${row + 1} 行展开`, `Expansion along row ${row + 1}`)) +
          mathLine(`<span>det A = ${expansion} = ${number(dot(d.matrix[row], cofactors))}</span>`),
        status: bil(`删去第 ${row + 1} 行和第 ${column + 1} 列`, `Delete row ${row + 1} and column ${column + 1}`) + ' ' + expression(status),
      };
    },
  });

  register('basis-image-columns', {
    title: ['求导映射的矩阵', 'Matrix of the derivative map'],
    controls: (d) => [
      choice('input', ['输入基元素', 'Input basis element'], d.domain, d.domain.length - 1),
      choice('order', ['输出基的顺序', 'Ordered basis of the codomain'], [
        `(${d.codomain.join(', ')})`, `(${[...d.codomain].reverse().join(', ')})`,
      ]),
    ],
    draw(d, { input, order }) {
      const rows = order ? [...d.matrix].reverse() : d.matrix;
      const outputBasis = order ? [...d.codomain].reverse() : d.codomain;
      const coordinates = rows.map((row) => row[input]);
      const image = linearCombination(d.matrix.map((row) => row[input]), d.codomain);
      const derivative = `D(${d.domain[input]}) = ${image}`;
      const sample = linearCombination(d.sample, d.domain);
      const sampleImage = linearCombination(d.output, d.codomain);
      const sampleCoordinates = rows.map((row) => dot(row, d.sample));
      return {
        html: mathLine(labelledMatrix(bil('求导矩阵', 'Derivative matrix'), matrix(rows, {
          label: 'D', cellClass: (_, j) => j === input ? 'la-active-cell' : '',
        })), labelledMatrix(expression(derivative), matrix(coordinates.map((n) => [n]), { label: '输出坐标 / Output coordinates' }))) +
          note(expression(`p(t) = ${sample},  D(p) = ${sampleImage}`) + '<br>' +
            bil('例题的输出坐标', 'Output coordinates in the worked example') + ' ' + expression(tuple(sampleCoordinates))),
        status: bil(`矩阵的第 ${input + 1} 列给出 ${image} 在基 (${outputBasis.join(', ')}) 下的坐标 ${tuple(coordinates)}。`,
          `Column ${input + 1} gives the coordinates ${tuple(coordinates)} of ${image} in the ordered basis (${outputBasis.join(', ')}).`),
      };
    },
  });

  register('eigenvector-order', {
    title: ['特征向量与特征值的顺序', 'Matching eigenvectors with eigenvalues'],
    controls: (d) => [
      choice('vectors', ['P 的列顺序', 'Column order in P'], d.orders.map((order) => order.map((i) => 'v' + subscript(i + 1)).join(', '))),
      choice('values', ['D 的对角元顺序', 'Diagonal order in D'], d.orders.map((order) => order.map((i) => number(d.values[i])).join(', '))),
    ],
    draw(d, { vectors, values }) {
      const columns = d.orders[vectors].map((i) => d.columns[i]);
      const diagonal = d.orders[values].map((i) => d.values[i]);
      const diagonalMatrix = diagonal.map((eigenvalue, i) => diagonal.map((_, j) => i === j ? eigenvalue : 0));
      const ap = columns.map((column) => d.matrix.map((row) => dot(row, column)));
      const pd = columns.map((column, j) => times(column, diagonal[j]));
      const equal = ap.map((column, j) => column.every((value, i) => value === pd[j][i]));
      const matches = equal.every(Boolean);
      const comparisons = columns.map((_, j) => [
        String(j + 1), expression(tuple(ap[j])), expression(tuple(pd[j])), equal[j] ? '=' : '≠',
      ]);
      return {
        html: mathLine(labelledMatrix('P', matrix(fromColumns(columns), { label: 'P' })),
          labelledMatrix('D', matrix(diagonalMatrix, { label: 'D' }))) +
          table([bil('列', 'Column'), 'AP', 'PD', bil('比较', 'Comparison')], comparisons),
        status: matches
          ? bil('对应列相等，AP = PD。', 'The corresponding columns agree, so AP = PD.')
          : bil('特征向量与对角元的顺序错开，AP ≠ PD。', 'The eigenvectors and diagonal entries are in different orders, so AP ≠ PD.'),
      };
    },
  });
})();
