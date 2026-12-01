## 2. 知识点清单 / Learning Tasks

「所属目录」使用课程章节编号。前置列的「—」表示暂无对应的前置任务。

本次建立的知识点 ID 作为站内固定标识。后续复现同一任务时引用原 ID。每位学习者以知识点 ID 保存一份学完状态 `completed`、待复习状态 `needsReview` 和个人笔记 `notes`，中英文页面共同读写这份记录。两种状态可同时勾选。

### 第 1 章 Foundations of Calculus / 微积分基础知识

#### 1.1 Sets and Functions / 集合与函数

| 知识点 ID | 所属目录 | English title | 中文标题 | Learning objective | 中文学完标准 | 前置知识点 ID |
| --- | --- | --- | --- | --- | --- | --- |
| `set-notation` | 1.1.1 | Set notation and membership | 集合表示与元素归属 | Convert a finite set from set-builder to roster form and decide whether a given element belongs to it. | 能把有限集合从描述法改写成列举法，并判断给定元素是否属于该集合。 | — |
| `set-inclusion` | 1.1.1 | Subsets and set equality | 子集与集合相等 | Compare two given sets by inclusion and use mutual inclusion to decide whether they are equal. | 能判断两个给定集合的包含关系，并用双向包含判定是否相等。 | `set-notation` |
| `set-operations` | 1.1.1 | Set operations | 集合运算 | Compute unions, intersections, differences, and complements relative to a specified universal set. | 能计算并集、交集和差集，并在给定全集下求补集。 | `set-notation` |
| `set-identities` | 1.1.1 | Set identities | 集合恒等式 | Prove a set identity by showing that an arbitrary element belongs to one side if and only if it belongs to the other. | 能从任意元素的归属出发，用两侧归属的等价性证明集合恒等式。 | `set-inclusion`, `set-operations` |
| `set-cartesian-product` | 1.1.1 | Cartesian products | 笛卡儿积 | Form the ordered pairs in the Cartesian product of two sets and sketch the product for two subsets of the real line. | 能写出两个集合的笛卡儿积所含的有序对，并画出两个实数子集的笛卡儿积。 | `set-notation` |
| `real-intervals` | 1.1.1 | Interval notation | 区间表示法 | Solve a real inequality and express its solution set in interval notation with the correct endpoints. | 能求解实数不等式，并用端点开闭正确的区间表示解集。 | `set-operations` |
| `real-neighborhoods` | 1.1.1 | Neighborhoods and punctured neighborhoods | 邻域与去心邻域 | Express a neighborhood and its punctured version as intervals and distinguish membership of the center. | 能用区间表示邻域和去心邻域，并判断中心点在两者中的归属。 | `real-intervals` |
| `function-domain-range` | 1.1.2 | Domain and range | 定义域与值域 | For a given real-valued function, write its set of admissible inputs and its set of attained outputs. | 能写出给定实值函数的允许输入集合和实际取得的输出集合。 | `real-intervals` |
| `function-equality` | 1.1.2 | Equality of functions | 函数相等 | Decide whether two formulas define the same function by comparing their domains and values at each common input. | 能比较两个函数的定义域及对应输入处的函数值，判断它们是否相等。 | `function-domain-range` |
| `function-piecewise` | 1.1.2 | Piecewise-defined functions | 分段函数 | Select the correct branch at each specified input, including breakpoints, and sketch the graph with the correct endpoint markers. | 能在给定输入处选对分支，包括分界点，并画出端点标注正确的图像。 | `function-domain-range` |
| `function-boundedness` | 1.1.3 | Boundedness | 函数的有界性 | Decide whether a function on a specified set is bounded above or below by exhibiting bounds or values that violate every proposed bound. | 能判断函数在指定集合上是否有上界或下界，通过给出界或说明任意候选界都会被突破来论证。 | `function-domain-range` |
| `function-monotonicity` | 1.1.3 | Monotonicity | 函数的单调性 | Test monotonicity on a specified interval by comparing function values at arbitrary ordered inputs. | 能比较指定区间内任意两个有序输入处的函数值，判断单调性。 | `function-domain-range` |
| `function-parity` | 1.1.3 | Even and odd functions | 函数的奇偶性 | Check domain symmetry and compare $f(-x)$ with $f(x)$ and $-f(x)$ to classify a function as even, odd, both, or neither. | 能先检查定义域的对称性，再比较 $f(-x)$ 与 $f(x)$、$-f(x)$，判断函数是偶、奇、兼具两者还是两者皆非。 | `function-domain-range` |
| `function-periodicity` | 1.1.3 | Periodicity | 函数的周期性 | Verify that a proposed $T>0$ is a period of a function on $\mathbb R$ by showing $f(x+T)=f(x)$ for every $x$. | 能对定义在 $\mathbb R$ 上的函数证明任意 $x$ 均满足 $f(x+T)=f(x)$，从而验证给定的 $T>0$ 是周期。 | `function-equality` |
| `function-composition` | 1.1.4 | Composition of functions | 函数复合 | Form $f\circ g$ and identify which inputs lie in the domain of $g$ and map into the domain of $f$. | 能写出 $f\circ g$，并求出属于 $g$ 的定义域且经 $g$ 映入 $f$ 的定义域的输入集合。 | `function-domain-range` |
| `function-inverse` | 1.1.4 | Inverse functions | 反函数 | Find the inverse of a one-to-one function on its given domain and state the inverse’s domain and range. | 能在给定定义域上求一一对应函数的反函数，并给出该反函数的定义域和值域。 | `function-monotonicity`, `function-composition` |
| `function-basic-elementary` | 1.1.5 | Basic elementary functions | 基本初等函数 | Given a formula from one of the six basic families, identify its family and state its real domain. | 能将给定的基本初等函数公式归入六类之一，并写出其实数定义域。 | `function-domain-range`, `function-inverse` |
| `function-elementary-construction` | 1.1.5 | Construction of elementary functions | 初等函数的构造 | Decompose a formula into finitely many arithmetic operations and compositions of basic elementary functions, and give its domain. | 能把给定公式拆为基本初等函数的有限次四则运算和复合，并给出定义域。 | `function-composition`, `function-basic-elementary` |
| `function-hyperbolic-identities` | 1.1.5 | Hyperbolic identities | 双曲函数恒等式 | Derive a specified hyperbolic identity from the exponential definitions of the functions involved. | 能从有关双曲函数的指数定义推导指定的双曲函数恒等式。 | `function-basic-elementary` |
| `function-inverse-hyperbolic` | 1.1.5 | Inverse hyperbolic functions | 反双曲函数 | Derive a logarithmic expression for an inverse hyperbolic function on the specified invertible branch and give its domain. | 能在指定的可逆分支上推导反双曲函数的对数表达式，并写出其定义域。 | `function-inverse`, `function-hyperbolic-identities` |

#### 1.2 Limits of Sequences / 数列的极限

| 知识点 ID | 所属目录 | English title | 中文标题 | Learning objective | 中文学完标准 | 前置知识点 ID |
| --- | --- | --- | --- | --- | --- | --- |
| `sequence-read-terms` | 1.2.2 | Terms of a sequence | 数列的项 | Write the first five terms from an explicit formula or a recurrence with an initial value. | 能根据通项公式，或根据初值和递推公式，写出数列的前五项。 | — |
| `sequence-limit-intuition` | 1.2.1 | Intuition for sequence limits | 数列极限的直观判断 | Use a formula or plot to conjecture a finite limit or identify a pattern suggesting divergence. | 能根据通项或图像猜测有限极限，或指出提示发散的变化规律。 | `sequence-read-terms` |
| `sequence-limit-definition` | 1.2.2 | The $\varepsilon$–$N$ definition of a sequence limit | 数列极限的 $\varepsilon$–$N$ 定义 | Given a candidate limit $L$, choose $N$ for an arbitrary $\varepsilon>0$ and prove that $n>N$ implies $\lvert a_n-L\rvert<\varepsilon$. | 能对给定的候选极限 $L$ 和任意 $\varepsilon>0$ 选取 $N$，并证明 $n>N$ 时 $\lvert a_n-L\rvert<\varepsilon$。 | `sequence-limit-intuition` |
| `sequence-limit-uniqueness` | 1.2.3 | Uniqueness of the limit of a sequence | 数列极限的唯一性 | Use the epsilon–N definition to rule out two distinct limits for a sequence. | 能用 $\varepsilon$–$N$ 定义证明同一数列无法有两个不同的极限。 | `sequence-limit-definition` |
| `sequence-limit-boundedness` | 1.2.3 | Boundedness of convergent sequences | 收敛数列的有界性 | Apply the boundedness of convergent sequences to prove that a specified unbounded sequence diverges. | 能用收敛数列有界这一性质，证明给定的无界数列发散。 | `sequence-limit-definition` |
| `sequence-limit-order` | 1.2.3 | Preservation of sign and order for convergent sequences | 数列极限的保号性与保序性 | Use finite limits to infer an eventual sign when a limit is nonzero or an eventual order when two limits are unequal. | 能在极限非零时推出数列最终的符号，或在两个极限不等时推出两数列最终的大小关系。 | `sequence-limit-definition` |
| `sequence-subsequence` | 1.2.3 | Subsequences and divergence | 子列与发散判别 | Exhibit two subsequences with different limits to prove that a sequence diverges. | 能构造两个极限不同的子列，证明原数列发散。 | `sequence-limit-uniqueness` |
| `sequence-limit-arithmetic` | 1.2.4 | Arithmetic of sequence limits | 数列极限的四则运算 | Evaluate a sequence limit using limit laws and verify that the denominator limit is nonzero when using the quotient law. | 能用极限运算法则求数列极限，使用商法则时能核对分母极限非零。 | `sequence-limit-definition` |
| `sequence-squeeze` | 1.2.5 | Squeeze theorem for sequences | 数列的夹逼准则 | Bound a sequence eventually above and below by sequences with a common limit, then deduce its limit. | 能给出最终夹住该数列且极限相同的上下界数列，并据此求出其极限。 | `sequence-limit-arithmetic` |
| `sequence-monotone-convergence` | 1.2.5 | The monotone convergence theorem for sequences | 数列的单调有界收敛准则 | Prove a recursive sequence is monotone and bounded, then use the limiting recurrence and the bounds to determine the limit. | 能证明递推数列单调且有界，再通过递推式的极限方程和界确定极限。 | `sequence-limit-boundedness`, `sequence-limit-arithmetic` |
| `sequence-cauchy` | 1.2.5 | Cauchy convergence criterion | 柯西收敛准则 | Prove convergence by bounding $\lvert a_m-a_n\rvert$ uniformly for all $m,n>N$ for any given $\varepsilon>0$. | 能对任意 $\varepsilon>0$ 选定同一个 $N$，控制所有 $m,n>N$ 时的 $\lvert a_m-a_n\rvert$ 小于 $\varepsilon$，从而证明收敛。 | `sequence-limit-definition` |

#### 1.3 Limits of Functions / 函数的极限

| 知识点 ID | 所属目录 | English title | 中文标题 | Learning objective | 中文学完标准 | 前置知识点 ID |
| --- | --- | --- | --- | --- | --- | --- |
| `limit-at-infinity` | 1.3.1 | Finite limits at infinity | 无穷远处的有限极限 | For the specified approach $x\to+\infty$, $x\to-\infty$, or $\lvert x\rvert\to\infty$, choose a threshold that proves a given finite limit. | 能针对 $x\to+\infty$、$x\to-\infty$ 或 $\lvert x\rvert\to\infty$ 的指定情形，选择阈值并证明给定的有限极限。 | `sequence-limit-definition` |
| `limit-at-point-definition` | 1.3.1 | The $\varepsilon$–$\delta$ definition of a limit at a point | 函数在一点的 $\varepsilon$–$\delta$ 定义 | Choose $\delta$ for arbitrary $\varepsilon>0$ and use the punctured-neighborhood implication to prove a finite limit at a point. | 能对任意 $\varepsilon>0$ 选取 $\delta$，用去心邻域上的蕴含条件证明函数在某点的有限极限。 | `real-neighborhoods`, `sequence-limit-definition` |
| `limit-one-sided` | 1.3.1 | One-sided limits | 单侧极限 | Evaluate the finite left- and right-hand limits of a piecewise function at a breakpoint and decide whether its finite two-sided limit exists. | 能求出分段函数在分界点的有限左极限和右极限，并判断该点的有限双侧极限是否存在。 | `function-piecewise`, `limit-at-point-definition` |
| `limit-function-local` | 1.3.2 | Local consequences of a finite function limit | 有限函数极限的局部性质 | Determine which bounds, sign, or order must hold on a punctured neighborhood from the given finite function limits. | 能由给定的有限函数极限，判断去心邻域上可推出的界、符号或大小关系。 | `limit-at-point-definition`, `sequence-limit-order` |
| `limit-function-squeeze` | 1.3.2 | Squeeze theorem for functions | 函数极限的夹逼准则 | Find lower and upper bounding functions on a punctured neighborhood and use their common limit to evaluate the middle limit. | 能找出在去心邻域上夹住目标函数的上下界函数，并用两者的共同极限求出目标极限。 | `limit-at-point-definition`, `sequence-squeeze` |
| `limit-function-monotone` | 1.3.2 | One-sided limits of bounded monotone functions | 单侧函数极限的单调有界准则 | Verify monotonicity and boundedness on a specified one-sided interval to establish a finite one-sided limit. | 能验证函数在指定单侧区间上单调且有界，由此证明有限单侧极限存在。 | `function-monotonicity`, `function-boundedness`, `limit-one-sided` |
| `limit-sequential-criterion` | 1.3.2 | Sequential criterion for function limits | 函数极限的海涅定理 | Construct two sequences approaching $a$ with all terms distinct from $a$ and different limiting function values to disprove a finite limit at $a$. | 能构造两个趋于 $a$ 且各项均不等于 $a$ 的数列，使对应函数值趋于不同极限，从而否定 $a$ 处的有限极限。 | `sequence-limit-definition`, `limit-at-point-definition` |
| `limit-function-arithmetic` | 1.3.2 | Arithmetic of function limits | 函数极限的四则运算 | Evaluate a limit of an algebraic combination, simplifying on a punctured neighborhood when necessary, and check the quotient law’s nonzero denominator condition. | 能计算函数四则组合的极限，必要时在去心邻域上化简，并核对商法则所需的分母极限非零条件。 | `limit-at-point-definition`, `sequence-limit-arithmetic` |
| `limit-composition` | 1.3.2 | Limits of composite functions and change of variable | 复合函数的极限与换元 | For $u=g(x)\to b$, check that $u$ lies in the outer limit’s domain and approaches $b$ without reaching it near the approach point, then use substitution to evaluate the limit. | 能在 $u=g(x)\to b$ 时核对 $u$ 落在外层极限的定义范围内，且在趋近过程中足够靠近时有 $u\ne b$，再用换元求极限。 | `function-composition`, `limit-at-point-definition` |
| `limit-trig-inequalities` | 1.3.3 | Sine and tangent inequalities | 正弦与正切的不等式 | Use unit-circle geometry for $0<t<\pi/2$ to derive $\sin t\le t\le\tan t$ and extend the bounds by symmetry. | 能在 $0<t<\pi/2$ 时用单位圆推导 $\sin t\le t\le\tan t$，再用对称性推广不等式。 | `function-basic-elementary` |
| `limit-sine-ratio` | 1.3.3 | The limit of $\sin t/t$ as $t$ tends to zero | 正弦比值的重要极限 | Rewrite a trigonometric limit using $\lim_{t\to0}\sin t/t=1$ with angles measured in radians, then evaluate it. | 能用弧度制下的重要极限 $\lim_{t\to0}\sin t/t=1$ 改写并求出给定的三角函数极限。 | `limit-trig-inequalities`, `limit-function-squeeze`, `limit-composition` |
| `limit-exponential-e` | 1.3.3 | The exponential limit defining $e$ | 定义 $e$ 的指数型极限 | Reduce an exponential limit to $(1+t)^{1/t}\to e$ as $t\to0$ or $(1+1/t)^t\to e$ as $\lvert t\rvert\to\infty$, and evaluate it. | 能把指数型极限化为 $t\to0$ 时的 $(1+t)^{1/t}\to e$ 或 $\lvert t\rvert\to\infty$ 时的 $(1+1/t)^t\to e$，并求出结果。 | `sequence-monotone-convergence`, `limit-at-infinity`, `limit-composition` |

在 §1.2.5 首次遇到数列形式 $\lim_{n\to\infty}(1+1/n)^n=e$ 时，可从 `sequence-monotone-convergence` 跳转到 `limit-exponential-e`。证明 §1.3.2 的函数极限唯一性时，可沿用 `sequence-limit-uniqueness` 的反证思路，将检验范围换成两个条件共用的去心邻域。后续章节再次使用单侧极限时，引用 `limit-one-sided`。

#### 1.4 Infinitesimals and Quantities of Infinite Magnitude / 无穷小量与无穷大量

| 知识点 ID | 所属目录 | English title | 中文标题 | Learning objective | 中文学完标准 | 前置知识点 ID |
| --- | --- | --- | --- | --- | --- | --- |
| `limit-infinitesimal` | 1.4.1 | Infinitesimals and limit errors | 无穷小量与极限误差 | For a specified approach, rewrite $f(x)=L+\alpha(x)$ and show $\alpha(x)\to0$, using finite sums or products or a bounded factor when applicable. | 能针对指定趋向将 $f(x)$ 写成 $L+\alpha(x)$ 并证明 $\alpha(x)\to0$，适用时使用有限项的和、积或有界因子。 | `limit-function-arithmetic`, `limit-function-squeeze` |
| `limit-infinite-quantity` | 1.4.2 | Infinite limits | 无穷极限 | Apply the threshold definition to distinguish $f(x)\to+\infty$, $f(x)\to-\infty$, and unsigned divergence with $\lvert f(x)\rvert\to+\infty$. | 能用阈值定义区分 $f(x)\to+\infty$、$f(x)\to-\infty$ 和仅断言 $\lvert f(x)\rvert\to+\infty$ 的无穷情形。 | `limit-at-infinity`, `limit-one-sided` |
| `limit-infinite-reciprocal` | 1.4.2 | Reciprocals of infinitesimals and infinite quantities | 无穷小量与无穷大量的倒数关系 | Check that a quantity tending to zero is eventually nonzero, infer that its reciprocal has magnitude tending to infinity, and determine the sign of the infinite limit when possible. | 能核对趋零量最终非零，推出其倒数的绝对值趋于无穷，并在条件允许时确定无穷极限的符号。 | `limit-infinitesimal`, `limit-infinite-quantity` |
| `limit-infinite-arithmetic` | 1.4.2 | Arithmetic with infinite quantities | 无穷大量的运算 | Given an infinite quantity and information about another factor or term, decide whether the textbook’s sum or product rules guarantee an infinite result. | 能根据一个无穷大量及另一因子或加项的已知条件，判断教材的和、积法则能否保证运算结果为无穷大量。 | `limit-infinite-quantity`, `limit-function-local` |
| `limit-infinitesimal-order` | 1.4.3 | Orders of infinitesimals | 无穷小量的阶 | Evaluate the ratio of two infinitesimals for the same approach and identify higher order, lower order, or the same order, including equivalence when the ratio tends to $1$. | 能对同一趋向下的两个无穷小量求比值的极限，判断高阶、低阶或同阶，并在比值趋于 $1$ 时判定两者等价。 | `limit-infinitesimal`, `limit-infinite-quantity`, `limit-function-arithmetic` |
| `limit-equivalent-substitution` | 1.4.3 | Substitution of asymptotically equivalent infinitesimals | 等价无穷小量替换 | Factor a quotient when needed and compute its limit by replacing eligible factors with equivalent infinitesimals. | 能在必要时先把分式因式分解，再用等价无穷小量替换合适的因子来求极限。 | `limit-infinitesimal-order`, `limit-sine-ratio` |
| `limit-infinite-order` | 1.4.3 | Relative rates of growth at infinity | 无穷大量的增长阶比较 | Compare two quantities whose magnitudes grow without bound under the same approach by evaluating the limit of their ratio. | 能在同一趋向下计算两个绝对值趋于无穷的量的比值极限，比较它们的增长阶。 | `limit-infinite-quantity`, `limit-infinitesimal-order` |

#### 1.5 Continuous Functions / 连续函数

| 知识点 ID | 所属目录 | English title | 中文标题 | Learning objective | 中文学完标准 | 前置知识点 ID |
| --- | --- | --- | --- | --- | --- | --- |
| `continuity-at-point` | 1.5.1 | Continuity at a point | 函数在一点的连续性 | At an interior point, compute the function value and the two-sided limit, and use their existence and equality to decide continuity. | 能在内点求函数值和双侧极限，并根据二者是否存在且相等来判断连续性。 | `limit-one-sided`, `limit-at-point-definition` |
| `continuity-on-interval` | 1.5.1 | One-sided continuity and continuity on intervals | 单侧连续与区间上的连续性 | Verify continuity at interior points and apply the correct one-sided continuity condition at each included endpoint. | 能验证内点处的连续性，并在区间所含的每个端点检验对应的单侧连续条件。 | `continuity-at-point`, `limit-one-sided` |
| `continuity-arithmetic` | 1.5.2 | Arithmetic of continuous functions | 连续函数的四则运算 | Find where an arithmetic combination of continuous functions is guaranteed continuous, excluding points where a denominator vanishes. | 能确定连续函数经四则运算后可保证连续的范围，并排除分母为零的点。 | `continuity-at-point`, `limit-function-arithmetic` |
| `continuity-inverse` | 1.5.2 | Continuity of inverse functions | 反函数的连续性 | Verify that a function is continuous and strictly monotone on an interval, then conclude its inverse is continuous on the image interval. | 能验证函数在区间上连续且严格单调，从而推出其反函数在对应值域区间上连续。 | `continuity-on-interval`, `function-inverse` |
| `continuity-composition` | 1.5.2 | Continuity of composite functions | 复合函数的连续性 | Verify continuity of $g$ at $a$ and of $f$ at $g(a)$ to justify continuity of $f\circ g$ at $a$. | 能验证 $g$ 在 $a$ 处连续且 $f$ 在 $g(a)$ 处连续，从而证明 $f\circ g$ 在 $a$ 处连续。 | `continuity-at-point`, `function-composition` |
| `continuity-elementary` | 1.5.3 | Continuity of elementary functions and direct substitution | 初等函数的连续性与直接代入 | Check that the target point lies in an interval of continuity of an elementary expression and evaluate the limit there by direct substitution. | 能核对趋近点位于初等表达式的连续区间上，并直接代入求该点的极限。 | `function-elementary-construction`, `continuity-arithmetic`, `continuity-composition` |
| `continuity-discontinuity-types` | 1.5.4 | Types of discontinuity | 间断点分类 | Compare the one-sided limits and function value to classify a discontinuity, distinguishing removable, jump, infinite, and oscillatory examples. | 能比较左右极限与函数值，给间断点分类，区分可去、跳跃、无穷和振荡间断的典型情形。 | `continuity-at-point`, `limit-infinite-quantity`, `limit-sequential-criterion` |
| `continuity-removable-extension` | 1.5.4 | Continuous extension at a removable discontinuity | 可去间断点的连续延拓 | Compute the finite limit at a removable discontinuity and assign that value at the point to make the function continuous there. | 能求出可去间断点处的有限极限，并将该极限设为该点函数值，使函数在此处连续。 | `continuity-discontinuity-types` |
| `continuity-extreme-value` | 1.5.5 | Boundedness and the extreme value theorem on a closed, bounded interval | 闭区间上的有界性与最值性 | Verify continuity on a closed bounded interval and conclude that the function is bounded and attains both an absolute minimum and an absolute maximum. | 能核对函数在有界闭区间上连续，并推出它在该区间有界且取得最大值和最小值。 | `continuity-on-interval`, `function-boundedness` |
| `continuity-intermediate-value` | 1.5.5 | The intermediate value theorem and the existence of zeros | 介值定理与零点存在定理 | Verify continuity on $[a,b]$ and that a target value lies strictly between $f(a)$ and $f(b)$, then prove it is attained in $(a,b)$, including the case of a zero. | 能验证函数在 $[a,b]$ 上连续且目标值严格介于 $f(a)$ 与 $f(b)$ 之间，并证明函数在 $(a,b)$ 内取得该值，包括目标值为零的情形。 | `continuity-on-interval` |

练习连续函数的局部保号性时，引用 `limit-function-local`，用 `continuity-at-point` 将该点的非零函数值识别为极限值。
