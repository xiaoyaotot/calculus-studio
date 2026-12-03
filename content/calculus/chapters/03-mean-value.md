# Chapter 3 The Mean Value Theorem and Applications of Derivatives / 微分中值定理与导数的应用

[Course index / 课程总目录](../outline.md)

How much can a function change between two points if its derivative is known? The mean value theorems relate the net change on an interval to a derivative at an interior point. Their applications include limits of indeterminate forms, Taylor approximations with error estimates, and derivative tests for monotonicity, extrema, and the shape of a graph.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

已知导数，怎样判断函数在两点之间的变化？微分中值定理把区间上的函数增量与某个内点处的导数联系起来。在此基础上，可以用洛必达法则求未定式的极限，用泰勒公式估计近似误差，也可以通过导数的符号判断单调性、极值和曲线的凹凸性。

</details>

## Topics / 本章知识点

- **3.1 The Mean Value Theorem / 微分中值定理**
  - [Rolle’s theorem and its proof / 罗尔中值定理及证明](#mvt-rolle)
  - [Lagrange’s mean value theorem and its proof / 拉格朗日中值定理及证明](#mvt-lagrange)
  - [Cauchy’s mean value theorem and its proof / 柯西中值定理及证明](#mvt-cauchy)
- **3.2 L’Hôpital’s Rule / 洛必达法则**
  - [L’Hôpital’s rule for the $0/0$ indeterminate form / $0/0$ 型未定式的洛必达法则](#lhospital-zero-over-zero)
  - [L’Hôpital’s rule for the $\infty/\infty$ indeterminate form / $\infty/\infty$ 型未定式的洛必达法则](#lhospital-infinity-over-infinity)
  - [Rewriting other indeterminate forms / 其他未定式的转化](#lhospital-rewrite)
- **3.3 Taylor’s Theorem and Its Applications / 泰勒公式及其应用**
  - [Taylor polynomials and the Peano form of the remainder / 泰勒多项式与佩亚诺余项](#taylor-peano)
  - [Taylor’s theorem with the Lagrange form of the remainder / 带拉格朗日余项的泰勒定理](#taylor-lagrange-remainder)
  - [Maclaurin expansions for evaluating limits / 常用麦克劳林展开及其在极限计算中的应用](#taylor-common-expansions)
  - [Bounding the Taylor approximation error / 估计泰勒近似误差](#taylor-error-bound)
- **3.4 Monotonicity, Local Extrema, and Absolute Extrema / 函数的单调性、局部极值与最值**
  - [Monotonicity from the derivative / 用导数判断单调性](#derivative-monotonicity-test)
  - [Critical points and the first derivative test for local extrema / 临界点与局部极值的一阶导数判别法](#extrema-first-derivative)
  - [Second and higher derivative tests for local extrema / 局部极值的二阶与高阶导数判别法](#extrema-higher-derivative)
  - [Global maxima and minima / 全局最大值与最小值](#extrema-global)
- **3.5 Concavity and Inflection Points / 曲线的凹凸性与拐点**
  - [Convexity and concavity of a function / 函数的凹凸性](#curve-convexity)
  - [Inflection points / 拐点](#curve-inflection)
- **3.6 Asymptotes and Graphing Functions / 曲线的渐近线与函数作图**
  - [Vertical, horizontal, and oblique asymptotes / 竖直、水平与斜渐近线](#curve-asymptotes)
  - [Sketching a graph with derivatives / 用导数描绘函数图像](#curve-graph-sketch)

<a id="section-3-1"></a>

## 3.1 The Mean Value Theorem / 微分中值定理


<a id="section-3-1-1"></a>

### 3.1.1 Rolle’s Theorem / 罗尔中值定理

<a id="mvt-rolle"></a>

#### Rolle’s theorem and its proof / 罗尔中值定理及证明

<!-- site:lesson {"id":"mvt-rolle","status":"deep","phase":1,"prerequisites":["derivative-definition","continuity-extreme-value"]} -->

<!-- site:block why -->

##### Motivation

**Explain why a continuous function with equal endpoint values and a derivative at every interior point must have a horizontal tangent somewhere in the interior.**

Consider $f(x)=x(2-x)$ on $[0,2]$. The graph starts and ends at height $0$. It rises between the endpoints, then falls. What should its slope be at the top? Even before differentiating, imagine standing at that point and looking at nearby points on each side. Neither side is higher.

The slope of a secant from $c$ to $c+h$ is $[f(c+h)-f(c)]/h$. The derivative is its common limit from both sides as $h\to0$. The proof uses this definition of the derivative together with the extreme value theorem.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**解释为什么在闭区间上连续、在开区间内处处可导且两端函数值相等的函数，必在某个内点有水平切线。**

看 $[0,2]$ 上的 $f(x)=x(2-x)$。图形从高度 $0$ 出发，最后回到原来的高度。它先升后降。最高点的斜率应该是多少？先不求导，想象你站在最高点向两边看。附近两侧的点都不比你高。

从 $c$ 到 $c+h$ 的割线斜率为 $[f(c+h)-f(c)]/h$。导数就是当 $h\to0$ 时该差商在两侧的共同极限。下面的证明用到这个导数定义以及闭区间上的最值定理。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

**Rolle’s theorem.** Let $a<b$. If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then
$$
\exists\,c\in(a,b)\quad\text{such that}\quad f'(c)=0.
$$
Continuity includes the endpoints. Differentiability is needed at the interior points, where the theorem looks for a horizontal tangent. Together these hypotheses guarantee at least one such point $c$. A constant function is one case where every interior point works.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

**罗尔中值定理。** 设 $a<b$。若 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $f(a)=f(b)$，则
$$
\exists\,c\in(a,b)\quad\text{使得}\quad f'(c)=0.
$$
连续性包括端点。可导性要求在内部各点成立，因为定理要在内部寻找水平切线。结论保证至少有一个 $c$。常函数就是每个内点都满足结论的情形。

</details>

<!-- site:block steps -->

##### Worked example

Return to $f(x)=x(2-x)$. Check the three conditions before you look for $c$. As a polynomial it is continuous on $[0,2]$ and differentiable on $(0,2)$. Substitution gives $f(0)=f(2)=0$. Now differentiate and solve $f'(x)=2-2x=0$, giving $c=1$. Finally check that $1\in(0,2)$. The theorem guarantees a point exists, while solving the derivative equation locates it for this function.

<!-- site:component
{"id":"rolle-return-to-height","kind":"annotated-plot","mount":"after-current-paragraph","data":{"function":"x*(2-x)","domain":[0,2],"endpoints":[[0,0],[2,0]],"horizontalTangentAt":[1,1]},"behavior":["Label the equal endpoint heights and show the tangent only after the worked result.","Use the same geometry, axis scales and point coordinates in both languages."],"a11y":{"en":"The parabola has endpoints at height zero and a horizontal tangent at its interior maximum (1,1).","zh":"抛物线两端高度为零，在内部最高点 (1,1) 有水平切线。"},"fallback":"A static labeled plot of the parabola, the equal endpoints and the horizontal tangent."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

回到 $f(x)=x(2-x)$。寻找 $c$ 前，先核对三个条件。它是多项式，因此在 $[0,2]$ 上连续，在 $(0,2)$ 内可导。代入得 $f(0)=f(2)=0$。现在才求导并解 $f'(x)=2-2x=0$，得到 $c=1$。最后核对 $1\in(0,2)$。定理保证有这样一个点，解导数方程则在本例中找出了它的位置。

</details>

<!-- site:block proof -->

##### Justification

**First find an interior extremum.** By the extreme value theorem, continuity on $[a,b]$ guarantees that the maximum and minimum are attained. If $f$ is constant, any interior point works. Otherwise some value differs from the common endpoint height. A value above that height forces an interior maximum. A value below it forces an interior minimum.

**Then compare the signs of the two difference quotients.** At an interior maximum $c$, the numerator $f(c+h)-f(c)$ is nonpositive for sufficiently small $h$. Dividing by $h>0$ gives a nonpositive quotient. Dividing by $h<0$ gives a nonnegative quotient. Because $f$ is differentiable at $c$, the two limits must agree. The only number satisfying both sign restrictions is $0$. At an interior minimum the signs reverse and the same conclusion follows.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

**先找内部的最值点。** 由最值定理，在 $[a,b]$ 上连续就能保证最大值、最小值都取得。若 $f$ 是常函数，任意内点都可以。否则，总有某个值不同于两端的共同高度。有值更高，就必有内部最大值点。有值更低，就必有内部最小值点。

**再比较左右差商的符号。** 在内部最大值点 $c$，只要 $h$ 足够小，分子 $f(c+h)-f(c)$ 就非正。除以 $h>0$，差商非正。除以 $h<0$，差商非负。由于 $f$ 在 $c$ 可导，左右极限必须相等。同时满足两个符号限制的数只有 $0$。在内部最小值点，符号相反，但结论相同。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Each hypothesis has a job. Try removing them individually.

- Remove **continuity at an endpoint**. On $[0,1]$, take $f(x)=x$ for $x<1$ and define $f(1)=0$. Both endpoint values are $0$, and the derivative inside is always $1$. The values approach their upper bound before the jump and never attain it.
- Remove **interior differentiability**. On $[-1,1]$, $f(x)=|x|$ is continuous and the endpoints match. The derivative is $-1$ on the left and $1$ on the right. The minimum at $0$ is a corner where the derivative does not exist.
- Remove **equality of the endpoint values**. On $[0,1]$, $f(x)=x$ is continuous and differentiable with constant slope $1$. Its endpoint heights differ.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

每个条件都在起作用。可以分别拿掉一个看看。

- 拿掉**一个端点处的连续性**。在 $[0,1]$ 上，令 $x<1$ 时 $f(x)=x$，并定义 $f(1)=0$。两端都等于 $0$，内部导数却恒为 $1$。跳变前的高度不断接近上界，但从未取得这个上界。
- 拿掉**内部可导性**。在 $[-1,1]$ 上，$f(x)=|x|$ 连续且两端等高。左边导数为 $-1$，右边为 $1$。最小值点 $0$ 是尖角，该点导数不存在。
- 拿掉**两端函数值相等**。在 $[0,1]$ 上，$f(x)=x$ 连续可导，斜率恒为 $1$，两端高度不同。

</details>

<!-- site:block check -->

##### Self-check

Suppose $f$ is continuous on $[0,2]$, differentiable on $(0,2)$, and $f'(x)>0$ for every $x\in(0,2)$. Could $f(0)=f(2)$ hold? Use Rolle’s theorem to explain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $f$ 在 $[0,2]$ 上连续，在 $(0,2)$ 内可导，且每个 $x\in(0,2)$ 都满足 $f'(x)>0$。可能有 $f(0)=f(2)$ 吗？用罗尔定理解释。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Assume equal endpoint values and compare the interior derivative supplied by Rolle’s theorem with its prescribed sign.

**Solution**

$f(2)-f(0)=0\ \Longrightarrow\ \exists c\in(0,2): f'(c)=0.$

No. If $f(0)=f(2)$, Rolle’s theorem would give an interior point with $f'(c)=0$. That contradicts the strict inequality $f'(x)>0$ throughout the interior.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

假设两端同高，再把定理保证的内点与导数的严格符号比较。

**解答**

$f(2)-f(0)=0\ \Longrightarrow\ \exists c\in(0,2): f'(c)=0.$

不可能。若 $f(0)=f(2)$，罗尔定理就会给出一个满足 $f'(c)=0$ 的内点。这与内部恒有 $f'(x)>0$ 矛盾。

</details>

</details>


<a id="section-3-1-2"></a>

### 3.1.2 Lagrange’s Mean Value Theorem / 拉格朗日中值定理

<a id="mvt-lagrange"></a>

#### Lagrange’s mean value theorem and its proof / 拉格朗日中值定理及证明

<!-- site:lesson {"id":"mvt-lagrange","status":"deep","phase":1,"prerequisites":["mvt-rolle","derivative-tangent"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to explain why the secant line appears in the proof, construct the auxiliary function, and check the scope of the conclusion.**

Look at $f(x)=x^2$ on $[0,2]$. The endpoint heights are $0$ and $4$, so their average slope is $(4-0)/(2-0)=2$. Imagine moving a tangent along the curve. Is there an interior point where its slope is exactly $2$?

A tangent slope comes from the derivative at one point. The secant slope comes from the total change divided by the full width between the endpoints. The theorem compares these two rates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能解释证明中为何会出现割线，构造辅助函数，并核对结论说到了哪里。**

看 $[0,2]$ 上的 $f(x)=x^2$。端点高度分别为 $0$ 和 $4$，所以平均斜率为 $(4-0)/(2-0)=2$。想象切点沿曲线移动，是否有一个内点的切线斜率恰好也是 $2$？

切线斜率来自一个点处的导数。割线斜率来自总变化量除以两端点之间的横向距离。定理比较的就是这两个变化率。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

**Lagrange’s mean value theorem.** Let $a<b$. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, there is at least one $c\in(a,b)$ such that
$$
f'(c)=\frac{f(b)-f(a)}{b-a}.
$$
The right-hand side is the slope of the secant line through the two endpoints of the graph. The theorem says that some tangent is parallel to it. It does not specify that $c$ is the midpoint. When $f(a)=f(b)$, the right side is zero and you recover Rolle’s theorem.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

**拉格朗日中值定理。** 设 $a<b$。若 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，则至少存在一个 $c\in(a,b)$，使得
$$
f'(c)=\frac{f(b)-f(a)}{b-a}.
$$
右侧是连接端点的那条直线的斜率。定理说某条切线与它平行，但没有规定 $c$ 是中点。若 $f(a)=f(b)$，右侧为零，就得到罗尔定理。

</details>

<!-- site:block steps -->

##### Constructing the auxiliary function for a parabola

For $f(x)=x^2$ on $[0,2]$, find an interior point where the tangent is parallel to the secant through the endpoints. The secant slope is $(4-0)/(2-0)=2$. Since $f(2)\ne f(0)$, Rolle’s theorem cannot be applied directly to $f$.

The secant has equation $\ell(x)=2x$. Form the vertical difference $h(x)=f(x)-\ell(x)=x^2-2x$. The two graphs meet at both endpoints, so $h(0)=h(2)=0$. The polynomial $h$ is continuous on $[0,2]$ and differentiable on $(0,2)$, so Rolle’s theorem gives $h'(c)=0$ at some interior point.

Solving $h'(c)=2c-2=0$ gives $c=1$. In terms of the original function, $h'(1)=0$ says $f'(1)=\ell'(1)=2$. The tangent passes through $(1,1)$ and has equation $y-1=2(x-1)$, which verifies the claimed parallelism.

Drag the point of tangency, or use the arrow keys on the slider. At $t=0.6$, subtract the secant slope from the tangent slope to obtain $\Delta m$. Keep $t$ fixed and switch to the difference function. Which slopes change, and what happens to $\Delta m$?

<!-- site:component
{"id":"mvt-secant-flatten","kind":"interactive-plot","mount":"after-current-paragraph","prototype":"work/mean-value-theorem.html","data":{"domain":[0,2],"original":"x*x","secant":"2*x","difference":"x*x-2*x","tangentPosition":{"min":0.05,"max":1.95,"step":0.05,"initial":0.6}},"behavior":["Use one keyboard-accessible slider for the tangent point and one original/difference toggle. Toggling preserves the chosen x value.","Original view reads out secant slope 2 and tangent slope 2*x. Difference view reads out 0 and 2*x-2.","At x=1 both slopes agree in either view. Endpoints in difference view are (0,0) and (2,0). Draw curve, secant and tangent with different line patterns as well as color."],"a11y":{"en":"Switching views subtracts the same slope from the secant and tangent. Their match at x=1 persists.","zh":"切换视图会从割线和切线的斜率上减去同一个数。在 x=1 处，斜率相等的关系依然成立。"},"fallback":"Two shared labeled plots, f(x)=x^2 with secant y=2x and tangent at x=1, and h(x)=x^2-2x with horizontal secant and tangent at x=1."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**抛物线上的辅助函数构造**

考察 $[0,2]$ 上的 $f(x)=x^2$，求一处与两端点割线平行的切线。割线斜率为 $(4-0)/(2-0)=2$。由于 $f(2)\ne f(0)$，不能直接对 $f$ 应用罗尔定理。

割线的方程为 $\ell(x)=2x$。令 $h(x)=f(x)-\ell(x)=x^2-2x$，表示曲线与割线的纵坐标之差。两条图线在两端重合，故 $h(0)=h(2)=0$。多项式 $h$ 在 $[0,2]$ 上连续，在 $(0,2)$ 内可导，依罗尔定理存在内点 $c$ 使 $h'(c)=0$。

由 $h'(c)=2c-2=0$ 得 $c=1$。回到原函数，$h'(1)=0$ 即 $f'(1)=\ell'(1)=2$。过 $(1,1)$ 的切线为 $y-1=2(x-1)$，与割线 $y=2x$ 的斜率相同。

可以直接拖动图中的切点，也可以在滑块上按方向键。在 $t=0.6$ 处，用切线斜率减去割线斜率，记所得的差为 $\Delta m$。保持横坐标切换到差函数，两条斜率各改变了多少？$\Delta m$ 是否改变？

</details>

<!-- site:block proof -->

##### Justification

The same construction works for any function satisfying the hypotheses. Set $m=(f(b)-f(a))/(b-a)$, let $\ell(x)=f(a)+m(x-a)$ be the secant line, and define $h(x)=f(x)-\ell(x)$. Subtracting a line preserves continuity and differentiability. Since $\ell(a)=f(a)$ and $\ell(b)=f(b)$, we have $h(a)=h(b)=0$. Rolle’s theorem gives $h'(c)=0$. Now $h'(c)=f'(c)-m$, so $f'(c)=m$.

One consequence is that a differentiable function with $f'=0$ throughout an interval is constant there. Apply the theorem between any two points of the interval. Their difference in function values is the width times some derivative, which is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

同样的构造适用于任何满足条件的函数。设 $m=(f(b)-f(a))/(b-a)$，令 $\ell(x)=f(a)+m(x-a)$ 为割线，并定义 $h(x)=f(x)-\ell(x)$。减去直线会保留连续性和可导性。因为 $\ell(a)=f(a)$ 且 $\ell(b)=f(b)$，所以 $h(a)=h(b)=0$。罗尔定理给出 $h'(c)=0$。又因为 $h'(c)=f'(c)-m$，于是 $f'(c)=m$。

一个推论是，若可导函数在某个区间内恒有 $f'=0$，则它在该区间上为常数。对区间上任取的两点应用中值定理，两点的函数值差等于区间宽度乘以某个导数，而该导数为零。

</details>

<!-- site:block check -->

##### Self-check

Let $f(x)=x^3$ on $[0,2]$. Find the slope of the secant line through the endpoints. Does $x=1$ satisfy the conclusion of the mean value theorem?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $f(x)=x^3$，$x\in[0,2]$。求过两端点的割线斜率，并判断中点 $x=1$ 是否满足拉格朗日中值定理的结论。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the average rate on the full interval with the instantaneous rate at its midpoint.

**Solution**

$f(2)=8,\quad f(0)=0,\quad f'(x)=3x^2.$

The secant slope is $(8-0)/(2-0)=4$. The midpoint has derivative $f'(1)=3$, so it does not work. The equation $3c^2=4$ gives $c=2/\sqrt3$ in $(0,2)$. The midpoint worked for the preceding parabola because of that particular function.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别计算全区间的平均变化率和中点的瞬时变化率。

**解答**

$f(2)=8,\quad f(0)=0,\quad f'(x)=3x^2.$

割线斜率是 $(8-0)/(2-0)=4$。中点的导数为 $f'(1)=3$，因此中点不符合要求。解 $3c^2=4$，在 $(0,2)$ 内得到 $c=2/\sqrt3$。前面抛物线的中点刚好成立，是那个具体函数的特点。

</details>

</details>


<a id="section-3-1-3"></a>

### 3.1.3 Cauchy’s Mean Value Theorem / 柯西中值定理

<a id="mvt-cauchy"></a>

#### Cauchy’s mean value theorem and its proof / 柯西中值定理及证明

<!-- site:lesson {"id":"mvt-cauchy","status":"deep","phase":1,"prerequisites":["mvt-lagrange","derivative-parametric"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compare two changing quantities, build the auxiliary function, and decide when a ratio is legitimate.**

Think of $x$ as a parameter that changes two readings, $g(x)$ and $f(x)$. Plot $(g(x),f(x))$, with $g$ on the horizontal axis and $f$ on the vertical axis. From one endpoint to the other, the average vertical change per unit of horizontal change is $\Delta f/\Delta g$ if $\Delta g\ne0$. At points where $g'(x)\ne0$, the instantaneous slope is $f'(x)/g'(x)$. Does some point have the average slope?

When $g(x)=x$, this is exactly the question answered by Lagrange’s mean value theorem. With a general $g$, horizontal speed can vary and can even vanish, so division needs attention.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能比较两个变化量，构造辅助函数，并判断什么时候可以写成比值。**

把 $x$ 看成使两个读数 $g(x)$、$f(x)$ 一起变化的参数。描出 $(g(x),f(x))$，以 $g$ 为横坐标，以 $f$ 为纵坐标。从一个端点走到另一个端点，若 $\Delta g\ne0$，每单位横向变化对应的平均纵向变化是 $\Delta f/\Delta g$。在 $g'(x)\ne0$ 的点，瞬时斜率为 $f'(x)/g'(x)$。会不会有一个点恰好具有这个平均斜率？

当 $g(x)=x$，这正是拉格朗日中值定理回答的问题。换成一般的 $g$ 后，横向速度可能变化，甚至可能为零，所以要注意什么时候能除。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

**Cauchy’s mean value theorem.** Let $a<b$. If $f,g$ are continuous on $[a,b]$ and differentiable on $(a,b)$, write $\Delta f=f(b)-f(a)$ and $\Delta g=g(b)-g(a)$. Some $c\in(a,b)$ satisfies
$$
\Delta g\, f'(c)=\Delta f\, g'(c).
$$
This form requires no division. If $g'(x)\ne0$ throughout $(a,b)$, then $\Delta g\ne0$ by Rolle’s theorem, and at the guaranteed $c$ you may write
$$
\frac{f'(c)}{g'(c)}=\frac{\Delta f}{\Delta g}.
$$
The nonzero derivative assumption is a convenient sufficient condition for the ratio form.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

**柯西中值定理。** 设 $a<b$。若 $f,g$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，记 $\Delta f=f(b)-f(a)$、$\Delta g=g(b)-g(a)$。则存在 $c\in(a,b)$，使
$$
\Delta g\, f'(c)=\Delta f\, g'(c).
$$
这个形式无需除法。若在 $(a,b)$ 内处处有 $g'(x)\ne0$，则由罗尔定理知 $\Delta g\ne0$，在定理保证的 $c$ 处可以写成
$$
\frac{f'(c)}{g'(c)}=\frac{\Delta f}{\Delta g}.
$$
导数非零的假设是使用比值形式的一个方便的充分条件。

</details>

<!-- site:block steps -->

##### Worked example

Take $f(x)=x^2$ and $g(x)=x^3$ on $[0,2]$. The functions meet the continuity and differentiability hypotheses. Although $g'$ vanishes at the endpoint $0$, it is positive throughout the interior, which is the interval required for the ratio form.

The vertical displacement is $\Delta f=4$ and the horizontal displacement is $\Delta g=8$. Their ratio is $1/2$. The local slope is $2c/(3c^2)=2/(3c)$. Solving $2/(3c)=1/2$ gives $c=4/3$, which lies in $(0,2)$. On the plotted curve, the endpoints are $(0,0)$ and $(8,4)$. The number $4/3$ labels a **parameter**, so its point on that curve is $(64/27,16/9)$.

<!-- site:component
{"id":"cauchy-two-quantities","kind":"annotated-plot","mount":"after-current-paragraph","data":{"curve":"(x^3,x^2) for x in [0,2]","horizontal":"g(x)","vertical":"f(x)","endpoints":[[0,0],[8,4]],"parameterAtTangent":1.3333333333333333,"tangentCoordinates":["64/27","16/9"],"slope":0.5},"behavior":["Put g(x) on the horizontal axis, not the parameter x.","Draw a secant through the two endpoints and a parallel tangent at the indicated curve point.","Label 4/3 as the parameter of that point. Use the exact rational numbers in learner-facing labels."],"a11y":{"en":"The parametric curve (x³, x²), for 0 ≤ x ≤ 2, has an endpoint secant of slope 1/2. Its tangent at parameter x = 4/3 is parallel to this secant.","zh":"参数曲线 (x³, x²) 在 0 ≤ x ≤ 2 上的两端点割线斜率为 1/2。在参数 x = 4/3 处，切线与这条割线平行。"},"fallback":"A static labeled plot with endpoints (0,0), (8,4) and tangent point (64/27,16/9)."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $[0,2]$ 上的 $f(x)=x^2$、$g(x)=x^3$。两者都满足连续与可导的条件。虽然端点 $0$ 处的 $g'$ 为零，但它在内部处处为正，而比值形式要求的正是内部区间。

纵向位移为 $\Delta f=4$，横向位移为 $\Delta g=8$，比值为 $1/2$。局部斜率为 $2c/(3c^2)=2/(3c)$。解 $2/(3c)=1/2$ 得 $c=4/3$，属于 $(0,2)$。画出的曲线上，端点是 $(0,0)$ 和 $(8,4)$。$4/3$ 是**参数**，它对应的曲线上的点是 $(64/27,16/9)$。

</details>

<!-- site:block proof -->

##### Justification

With Lagrange’s mean value theorem we removed the contribution of the horizontal input by subtracting a multiple of $x-a$. Here the horizontal coordinate is $g(x)$, so start with its change $g(x)-g(a)$ instead. We want an auxiliary function whose total change is zero. The two endpoint changes $\Delta f$ and $\Delta g$ cancel when you cross-multiply:
$$
H(x)=\Delta g\,[f(x)-f(a)]-\Delta f\,[g(x)-g(a)].
$$
At $a$ both bracketed changes vanish. At $b$ the two terms are equal, so $H(a)=H(b)=0$. The linear combination retains the required continuity and differentiability. Apply Rolle’s theorem to get $H'(c)=0$. Expanding this derivative gives the cross-multiplied identity in the statement, without ever dividing by $\Delta g$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

证明拉格朗日中值定理时，我们减去 $x-a$ 的一个倍数，以消去横向变化对端点高度差的影响。这里的横坐标是 $g(x)$，所以从它的变化量 $g(x)-g(a)$ 出发。我们想让辅助函数的总变化量为零。用端点变化量 $\Delta f$ 和 $\Delta g$ 交叉相乘，就能让两项抵消：
$$
H(x)=\Delta g\,[f(x)-f(a)]-\Delta f\,[g(x)-g(a)].
$$
在 $a$，两个括号内的变化量都为零。在 $b$，两项相等，所以 $H(a)=H(b)=0$。线性组合保留了所需的连续性和可导性。由罗尔定理得 $H'(c)=0$。展开这个导数就是定理陈述中的交叉相乘形式，整个过程都没有除以 $\Delta g$。

</details>

<!-- site:block check -->

##### Self-check

Let $f(x)=x$ and $g(x)=(x-1)^2$ on $[0,2]$. Does the conclusion of Cauchy’s mean value theorem hold in product form? Can it also be written as an equality of quotients in this example?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $[0,2]$ 上取 $f(x)=x$、$g(x)=(x-1)^2$。还能使用交叉相乘形式吗？能否相除，得到比值形式？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Start with the identity without division and then test both proposed denominators.

**Solution**

$f'(c)[g(2)-g(0)]=g'(c)[f(2)-f(0)]\ \Longleftrightarrow\ 0=4(c-1).$

The identity applies because both functions are polynomials. Here $\Delta g=0$ and $\Delta f=2$, so it becomes $0=2g'(c)$ and holds at $c=1$. The ratio statement cannot be formed because $\Delta g=0$, and $g'(1)=0$ at the identified point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先保留无除法的等式，再检查两个拟作分母的量。

**解答**

$f'(c)[g(2)-g(0)]=g'(c)[f(2)-f(0)]\ \Longleftrightarrow\ 0=4(c-1).$

两个函数都是多项式，因此可使用交叉相乘形式。此时 $\Delta g=0$、$\Delta f=2$，等式化为 $0=2g'(c)$，在 $c=1$ 成立。因为 $\Delta g=0$，且所找到的点满足 $g'(1)=0$，所以不能写成比值形式。

</details>

</details>


<a id="section-3-2"></a>

## 3.2 L’Hôpital’s Rule / 洛必达法则


<a id="section-3-2-1"></a>

### 3.2.1 L’Hôpital’s Rule for the $0/0$ Indeterminate Form / 洛必达法则与 $0/0$ 型未定式

<a id="lhospital-zero-over-zero"></a>

#### L’Hôpital’s rule for the $0/0$ indeterminate form / $0/0$ 型未定式的洛必达法则

<!-- site:lesson {"id":"lhospital-zero-over-zero","status":"deep","phase":3,"prerequisites":["mvt-cauchy","limit-function-arithmetic"],"aliases":["L’Hôpital’s rule for the $0/0$ indeterminate form","洛必达法则的零比零型"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize a zero-over-zero form and check the hypotheses before differentiating.**

For $\ln(1+x)/x$ near zero, the numerator and denominator both vanish. Their values at the endpoint do not say how fast they vanish. Comparing their derivatives can reveal that rate relationship, but it works under specific limit conditions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别零比零型，并在求导前核对适用条件。**

对零附近的 $\ln(1+x)/x$，分子和分母都趋于零。仅凭它们在端点的值，看不出各自消失得多快。比较导数可以揭示这个速度关系，但要满足相应的极限条件。

</details>

<!-- site:block rule -->

##### Method and conditions

Let $x$ approach an endpoint $a$ from within an open interval $I$, allowing $a=+\infty$ or $a=-\infty$. Suppose $f$ and $g$ are differentiable there, $g'(x)\ne0$, and both $f(x)$ and $g(x)$ tend to zero. If $f'(x)/g'(x)$ tends to $L$, where $L$ is real, $+\infty$, or $-\infty$, then along the same approach
$$
\lim_{\substack{x\to a\\x\in I}}\frac{f(x)}{g(x)}=L.
$$
For a two-sided limit, check the corresponding hypotheses and results on both sides. In applying the rule, form the quotient of the two derivatives, $f'(x)/g'(x)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

设 $x$ 从开区间 $I$ 内趋于其端点 $a$，其中允许 $a=+\infty$ 或 $a=-\infty$。设 $f,g$ 在该区间内可导，$g'(x)\ne0$，且 $f(x),g(x)$ 均趋于零。若 $f'(x)/g'(x)$ 趋于 $L$（$L$ 为实数、$+\infty$ 或 $-\infty$），则沿同一趋近方向有
$$
\lim_{\substack{x\to a\\x\in I}}\frac{f(x)}{g(x)}=L.
$$
求双侧极限时，要分别核对两侧的条件和结果。这里比较的是导数的商，而非商的导数。

</details>

<!-- site:block steps -->

##### Worked example

For $\ln(1+x)/x$ near zero, both pieces tend to zero and the derivative of the denominator is $1$. The quotient of the derivatives is $1/(1+x)$, which tends to $1$. These checks give the original limit $1$.

For a finite endpoint $a$, extend both functions by $f(a)=g(a)=0$. Their limits make these extensions continuous at $a$. On the segment between $a$ and a nearby $x$, the functions now satisfy Cauchy’s mean value theorem. If $g(x)=0$, Rolle’s theorem on that same segment would give an interior zero of $g'$, contrary to the hypothesis. We may therefore divide to obtain
$$
\frac{f(x)}{g(x)}=\frac{f'(c_x)}{g'(c_x)},\qquad 0<|c_x-a|<|x-a|.
$$
The last inequality ensures that $c_x$ tends to $a$ from the same side as $x$. The assumed limit of the derivative quotient gives the asserted limit of $f/g$. At infinity, the change of variable $t=1/x$ reduces the argument to a one-sided limit at zero.

What if the quotient of the derivatives oscillates? Take $f(x)=x+x^2\sin(1/x)$ and $g(x)=x$ as $x\to0$. Then $f'(x)/g'(x)=1+2x\sin(1/x)-\cos(1/x)$. This equals $0$ for $1/x=2n\pi$ and $2$ for $1/x=(2n+1)\pi$. Both sequences of inputs approach zero. The original quotient simplifies to $f(x)/g(x)=1+x\sin(1/x)$. Its limit is $1$ because $|x\sin(1/x)|\le|x|$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对零附近的 $\ln(1+x)/x$，两部分都趋于零，且分母导数为 $1$。导数的商为 $1/(1+x)$，趋于 $1$。核对这些条件后，得到原极限为 $1$。

当 $a$ 为有限端点时，补定义 $f(a)=g(a)=0$。由两函数在 $a$ 处的极限知，延拓后的函数均在该端点连续。在 $a$ 与邻近点 $x$ 之间的闭区间上，两函数满足柯西中值定理的条件。若 $g(x)=0$，则由罗尔定理，区间内将有一点满足 $g'=0$，与假设矛盾。因此可以相除，得到
$$
\frac{f(x)}{g(x)}=\frac{f'(c_x)}{g'(c_x)},\qquad 0<|c_x-a|<|x-a|.
$$
后一个不等式及 $c_x$ 的位置表明，$c_x$ 与 $x$ 从同一侧趋于 $a$。取导数之商的极限即得原商的极限。若趋近点为无穷远，可用 $t=1/x$ 化为零点处的单侧极限。

导数之比振荡时怎么办？取 $f(x)=x+x^2\sin(1/x)$、$g(x)=x$，让 $x\to0$。此时 $f'(x)/g'(x)=1+2x\sin(1/x)-\cos(1/x)$。当 $1/x=2n\pi$ 时它等于 $0$，当 $1/x=(2n+1)\pi$ 时它等于 $2$，两列输入都趋于零。回到原来的商，$f(x)/g(x)=1+x\sin(1/x)$。由 $|x\sin(1/x)|\le |x|$，原商的极限仍是 $1$。

</details>

<!-- site:block check -->

##### Self-check

For $(2+x)/(1+3x)$ at zero, differentiating numerator and denominator would give $1/3$. Is that justified?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对零处的 $(2+x)/(1+3x)$，对分子和分母分别求导会得到 $1/3$。这一步有依据吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Evaluate the two limits before differentiating either term.

**Solution**

$\displaystyle\lim_{x\to0}(2+x)=2,\quad\lim_{x\to0}(1+3x)=1\ne0.$

No. The denominator tends to $1$, so the quotient law already gives the limit $2$. The zero-over-zero condition fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在分别求导之前直接检查分子和分母的极限。

**解答**

$\displaystyle\lim_{x\to0}(2+x)=2,\quad\lim_{x\to0}(1+3x)=1\ne0.$

没有。分母趋于 $1$，商的极限法则直接给出极限 $2$，零比零条件并不成立。

</details>

</details>


<a id="section-3-2-2"></a>

### 3.2.2 L’Hôpital’s Rule for the $\infty/\infty$ Indeterminate Form / 洛必达法则与 $\infty/\infty$ 型未定式

<a id="lhospital-infinity-over-infinity"></a>

#### L’Hôpital’s rule for the $\infty/\infty$ indeterminate form / $\infty/\infty$ 型未定式的洛必达法则

<!-- site:lesson {"id":"lhospital-infinity-over-infinity","status":"deep","phase":3,"prerequisites":["mvt-cauchy","limit-infinite-quantity"],"aliases":["L’Hôpital’s rule for the $\\infty/\\infty$ indeterminate form","洛必达法则的无穷比无穷型"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compare two unbounded magnitudes through their rates of growth.**

The logarithm and the identity function both grow at positive infinity. Asking which has the bigger value at one input is weaker than asking whether one eventually becomes negligible relative to the other. Their rates of change can settle that comparison.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能利用变化率比较两个无界增长的量。**

对数函数和恒等函数在正无穷处都增长。只比较某个输入下谁较大，回答不了一个量相对于另一个是否最终可以忽略。两者的变化率能帮助解决这个问题。

</details>

<!-- site:block rule -->

##### Method and conditions

Suppose $|f|,|g|\to\infty$ along the given approach, both functions are differentiable on the relevant punctured interval or tail, and $g'\ne0$ there. If $f'/g'\to L$, where $L$ is a finite number or a signed infinity, then $f/g\to L$. Each repeated use requires checking the form and the hypotheses again.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

设沿给定趋近方式有 $|f|,|g|\to\infty$，两函数在相应的去心区间或尾部可导，且 $g'\ne0$。若 $f'/g'\to L$，其中 $L$ 有限或为带符号的无穷，则 $f/g\to L$。若要继续使用一次，需要重新核对形式与条件。

</details>

<!-- site:block steps -->

##### Worked example

For $\ln x/x$ as $x\to+\infty$, both magnitudes grow without bound, the derivative of the denominator is $1$, and the quotient of the derivatives $1/x$ tends to zero. Thus $\ln x/x\to0$.

For the reasoning, fix $x_0$ sufficiently far along the approach. Cauchy’s mean value theorem writes $Q(x)=[f(x)-f(x_0)]/[g(x)-g(x_0)]$ as a derivative quotient somewhere between $x_0$ and $x$. All these derivative quotients are close to the target when the fixed point is far enough along. To recover the actual quotient, use
$$
\frac{f(x)}{g(x)}=Q(x)\bigl(1-g(x_0)/g(x)\bigr)+f(x_0)/g(x).
$$
The multiplier tends to one and the last term to zero. If the quotient of the derivatives diverges with a fixed sign, the same argument uses a signed threshold instead of a finite error band.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $x\to+\infty$，$\ln x/x$ 的两部分都无界增大，分母导数为 $1$，导数之商 $1/x$ 趋于零。因此 $\ln x/x\to0$。

要明白其中的原因，先在趋近方向上固定充分靠后的 $x_0$。由柯西中值定理，$Q(x)=[f(x)-f(x_0)]/[g(x)-g(x_0)]$ 等于 $x_0$ 与 $x$ 之间某点的导数之商。只要固定点足够靠后，这些导数之商就都接近目标。再用下式恢复真正要算的商：
$$
\frac{f(x)}{g(x)}=Q(x)\bigl(1-g(x_0)/g(x)\bigr)+f(x_0)/g(x).
$$
乘数趋于一，最后一项趋于零。若导数之商趋于带符号的无穷，则在同一论证中用带符号的阈值取代有限误差带。

</details>

<!-- site:block check -->

##### Self-check

For $x^2/e^x$ as $x\to+\infty$, after one application you see $2x/e^x$. What do you check before applying the rule again?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x\to+\infty$ 时的 $x^2/e^x$，用一次法则后得到 $2x/e^x$。再用一次前，需要检查什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check the form and denominator derivative afresh at each application of l’Hôpital’s rule.

**Solution**

$$
\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}=\lim_{x\to\infty}\frac{2}{e^x}
$$

The new numerator and denominator still tend to $+\infty$. Both are differentiable, and the derivative of the denominator is $e^x\ne0$. A second application gives $2/e^x\to0$, so the original limit is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每次应用洛必达法则前都检查新商的类型和分母导数。

**解答**

$$
\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}=\lim_{x\to\infty}\frac{2}{e^x}
$$

新分子分母仍无界增长，均可导，新分母的导数为 $e^x\ne0$。再求一次导数之商得到 $2/e^x\to0$，所以原极限为零。

</details>

</details>


<a id="section-3-2-3"></a>

### 3.2.3 Other Indeterminate Forms / 其他未定式

<a id="lhospital-rewrite"></a>

#### Rewriting other indeterminate forms / 其他未定式的转化

<!-- site:lesson {"id":"lhospital-rewrite","status":"deep","phase":3,"prerequisites":["lhospital-zero-over-zero","lhospital-infinity-over-infinity","limit-composition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to change an indeterminate form into a useful quotient, checking whether the new expression qualifies.**

A factor tending to zero can be written as the reciprocal of a large factor. A difference can sometimes be put over a common denominator. The form you initially see guides how to rewrite, rather than deciding the final result by itself.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能将未定式转化成便于处理的商，并检查转化后是否可用法则。**

趋零的因子有时能写成一个大量的倒数。两个量的差也可能通过通分变成商。最初看到的形式用来帮助选择变形方向，本身不决定最终结果。

</details>

<!-- site:block rule -->

##### Method and conditions

For $0\cdot\infty$, try moving a factor to the denominator as its reciprocal. For $\infty-\infty$, try combining fractions or rationalizing. For positive-base powers of type $0^0$, $1^\infty$, or $\infty^0$, write the logarithm as exponent times log of base, find its limit, and exponentiate if the log limit exists in the extended sense. Apply L’Hôpital’s rule only after the transformed quotient meets its hypotheses.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

遇到 $0\cdot\infty$，可尝试把一个因子的倒数移到分母。遇到 $\infty-\infty$，可尝试通分或有理化。对底数为正的 $0^0$、$1^\infty$、$\infty^0$，先取对数，写成指数乘底数的对数；若这一步得到有限或带符号无穷的极限，再取指数。只有变形后的商满足条件，才用洛必达法则。

</details>

<!-- site:block steps -->

##### Worked example

For $x\to0^+$, $x\ln x$ has the first form. Rewrite it as $\ln x/(1/x)$. The magnitudes of both pieces now tend to infinity. The quotient of the derivatives is $(1/x)/(-1/x^2)=-x\to0$, so the product tends to zero. This also settles $x^x$ near the same endpoint, because $\ln(x^x)=x\ln x$ and hence $x^x\to e^0=1$.

For $x\to+\infty$, rationalizing $\sqrt{x^2+x}-x$ gives $1/(\sqrt{1+1/x}+1)$. Direct substitution in the simplified expression gives $1/2$. Rewriting can remove the need for the rule entirely.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $x\to0^+$，$x\ln x$ 是第一种形式。改写为 $\ln x/(1/x)$，两部分绝对值都趋于无穷。导数的商是 $(1/x)/(-1/x^2)=-x\to0$，所以原乘积趋于零。这同样解决了该端点附近的 $x^x$：因为 $\ln(x^x)=x\ln x$，所以 $x^x\to e^0=1$。

当 $x\to+\infty$，有理化 $\sqrt{x^2+x}-x$ 得 $1/(\sqrt{1+1/x}+1)$。化简后直接代入得到 $1/2$。有时变形已经足以解决问题。

</details>

<!-- site:block check -->

##### Self-check

Before differentiating anything, how would you rewrite $x\sin(1/x)$ as $x\to+\infty$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

当 $x\to+\infty$，对 $x\sin(1/x)$，在求导之前你会怎样改写？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the reciprocal as the small parameter and identify the standard radian limit.

**Solution**

$\displaystyle x\sin(1/x)=\frac{\sin(1/x)}{1/x},\qquad x>0.$

Set $u=1/x$. The product becomes $\sin u/u$ with $u\to0^+$. The important sine ratio limit then gives $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将无穷大变量的倒数作为小量，识别弧度制下的标准极限。

**解答**

$\displaystyle x\sin(1/x)=\frac{\sin(1/x)}{1/x},\qquad x>0.$

令 $u=1/x$，乘积变为 $\sin u/u$，且 $u\to0^+$。用正弦比值的重要极限直接得到 $1$。

</details>

</details>


<a id="section-3-3"></a>

## 3.3 Taylor’s Theorem and Its Applications / 泰勒公式及其应用


<a id="section-3-3-1"></a>

### 3.3.1 Taylor’s Theorem / 泰勒公式

<a id="taylor-peano"></a>

#### Taylor polynomials and the Peano form of the remainder / 泰勒多项式与佩亚诺余项

<!-- site:lesson {"id":"taylor-peano","status":"deep","phase":3,"prerequisites":["derivative-higher-order","differential-definition","limit-infinitesimal-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to decide how many local derivative values a polynomial should match.**

A tangent line matches the value and slope of a curve at one point. To reproduce more of the curve’s nearby shape, make a polynomial also match its second, third, and later derivatives. The error notation tells you which order has been preserved.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断近似多项式需要匹配到第几阶导数。**

切线在一点与曲线有相同的函数值和斜率。要在附近再保留更多形状，就让多项式进一步匹配二阶、三阶及以后各阶导数。误差记号会告诉你已经保留到什么阶。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

If $f$ has derivatives through order $n$ in a neighborhood of $a$, with integer $n\ge1$, then as $h\to0$,
$$
f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n).
$$
The remainder divided by $h^n$ tends to zero. The constant term matches the value. Differentiating the term of degree $k$ exactly $k$ times at the center multiplies its coefficient by $k!$, which is why the coefficient has that denominator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

设 $n\ge1$ 为整数，且 $f$ 在 $a$ 的邻域内有直到 $n$ 阶的导数。当 $h\to0$，
$$
f(a+h)=\sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}h^k+o(h^n).
$$
余项除以 $h^n$ 后趋于零。常数项匹配函数值。对 $k$ 次项求恰好 $k$ 次导数并在中心代值，系数会乘上 $k!$，因此原系数要除以这个数。

</details>

<!-- site:block steps -->

##### Worked example

For $\sin h$ at center zero, the value and the first three derivatives at zero are $0,1,0,-1$. Hence $\sin h=h-h^3/6+o(h^3)$. The zero second derivative explains the missing quadratic term. At first order, the same construction is the differential approximation, with remainder $o(h)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

以零为中心展开 $\sin h$。函数值和前三阶导数在零处依次为 $0,1,0,-1$，所以 $\sin h=h-h^3/6+o(h^3)$。二阶导数为零，解释了为什么没有二次项。只取一阶时，同样的构造就是微分近似，余项为 $o(h)$。

</details>

<!-- site:block check -->

##### Self-check

Is the approximation $\sin h=h+o(h)$ enough to determine $\lim_{h\to0}(\sin h-h)/h^3$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

只知道 $\sin h=h+o(h)$，能确定 $\lim_{h\to0}(\sin h-h)/h^3$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the known remainder order with the denominator and test sufficiency by varying a cubic coefficient.

**Solution**

$h+kh^3=h+o(h),\qquad \dfrac{(h+kh^3)-h}{h^3}=k.$

No. It only controls the remainder relative to $h$. The cubic expansion gives a remainder $o(h^3)$ after its cubic term, so the requested quotient tends to $-1/6$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

比较已知余项的阶与分母的阶；用一个可调三次项测试信息是否足够。

**解答**

$h+kh^3=h+o(h),\qquad \dfrac{(h+kh^3)-h}{h^3}=k.$

不能。它只保证余项相对于 $h$ 趋于零。展开到三次项后，剩余量为 $o(h^3)$，才能读出所求极限为 $-1/6$。

</details>

</details>


<a id="taylor-lagrange-remainder"></a>

#### Taylor’s theorem with the Lagrange form of the remainder / 带拉格朗日余项的泰勒定理

<!-- site:lesson {"id":"taylor-lagrange-remainder","status":"deep","phase":3,"prerequisites":["taylor-peano","mvt-rolle"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to interpret the remainder as one higher derivative evaluated at an intermediate point.**

The polynomial gives the local prediction. To bound the error at a particular input, you want a link between that error and a derivative you can estimate on the entire interval. The Lagrange remainder gives precisely that link.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把余项理解为在中间某点计算的高一阶导数。**

多项式给出局部预测。要控制某个具体输入的误差，需要把误差与整个区间上容易估计的导数联系起来。拉格朗日余项正提供了这层联系。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

Suppose $f$ has derivatives through order $n+1$ on an open interval containing $a$ and $x$. If $P_n$ is the Taylor polynomial at $a$ and $x\ne a$, then
$$
f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}
$$
for some $\xi$ strictly between $a$ and $x$. The theorem guarantees a point but does not identify it. Bound the higher derivative over the full interval when estimating the error.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

设 $f$ 在包含 $a$ 与 $x$ 的开区间上有直到 $n+1$ 阶的导数。若 $P_n$ 是以 $a$ 为中心的泰勒多项式且 $x\ne a$，则
$$
f(x)-P_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}
$$
其中 $\xi$ 严格位于 $a$ 与 $x$ 之间。定理保证有这个点，并不指定位置。估计误差时，应在整个区间内控制高阶导数。

</details>

<!-- site:block steps -->

##### Worked example

Let $R(t)=f(t)-P_n(t)$. At $a$, $R$ and its derivatives through order $n$ vanish. To force another zero at $x$, set $K=R(x)/(x-a)^{n+1}$ and $H(t)=R(t)-K(t-a)^{n+1}$. This gives $H(a)=H(x)=0$ while preserving the zero derivatives through order $n$ at $a$. Apply Rolle’s theorem between the endpoints to find a zero of $H'$ inside. Repeat between that new zero and $a$, using the corresponding derivative zero at $a$ on each step. After $n+1$ applications, $H^{(n+1)}(\xi)=0$, which gives $f^{(n+1)}(\xi)=K(n+1)!$. Solving for $R(x)$ gives the formula.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $R(t)=f(t)-P_n(t)$。在 $a$，$R$ 和直到 $n$ 阶的导数都为零。为了让 $x$ 处也出现一个零点，令 $K=R(x)/(x-a)^{n+1}$，再构造 $H(t)=R(t)-K(t-a)^{n+1}$。于是 $H(a)=H(x)=0$，而 $a$ 处直到 $n$ 阶的导数仍为零。先在两端之间用罗尔定理，得到内部一个 $H'$ 的零点。再在这个新零点与 $a$ 之间反复应用，每一步都用到 $a$ 处对应阶导数为零。用 $n+1$ 次后，得到 $H^{(n+1)}(\xi)=0$，即 $f^{(n+1)}(\xi)=K(n+1)!$。解回 $R(x)$ 就是余项公式。

</details>

<!-- site:block check -->

##### Self-check

If $n=0$, what does the remainder identity say?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $n=0$，余项公式表达的是哪一条结论？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the constant polynomial and its first-order Lagrange remainder, locating the intermediate point.

**Solution**

$$
R_0(x)=\dfrac{f^{(1)}(\xi)}{1!}(x-a),\qquad \min(a,x)<\xi<\max(a,x)\quad(x\ne a)
$$

Now $P_0(x)=f(a)$. The identity gives $f(x)-f(a)=f'(\xi)(x-a)$, the usual mean value theorem written as a total change.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

写出零次多项式和一阶拉格朗日余项，并指出中间点的位置。

**解答**

$$
R_0(x)=\dfrac{f^{(1)}(\xi)}{1!}(x-a),\qquad \min(a,x)<\xi<\max(a,x)\quad(x\ne a)
$$

此时 $P_0(x)=f(a)$。公式变为 $f(x)-f(a)=f'(\xi)(x-a)$，就是写成总变化量形式的拉格朗日中值定理。

</details>

</details>


<a id="section-3-3-2"></a>

### 3.3.2 Applications of Taylor’s Theorem / 泰勒公式的应用

<a id="taylor-common-expansions"></a>

#### Maclaurin expansions for evaluating limits / 常用麦克劳林展开及其在极限计算中的应用

<!-- site:lesson {"id":"taylor-common-expansions","status":"deep","phase":3,"prerequisites":["taylor-peano","limit-function-arithmetic"],"aliases":["Maclaurin expansions and cancellation","常用麦克劳林展开与消去"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose an expansion order that survives cancellation.**

In a difference of two near-equal functions, the first terms can cancel. Read the denominator first to see the scale at which you need information. Then retain enough terms to identify the first nonzero contribution at that scale.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在有抵消的表达式中选对展开阶数。**

两个接近的函数做差时，前几项可能抵消。先看分母在哪个尺度上变化，再保留足够多的项，找到在该尺度上第一个不为零的贡献。

</details>

<!-- site:block rule -->

##### Concepts and results

As $x\to0$, useful Maclaurin expansions are
$$
\begin{aligned}
e^x&=1+x+x^2/2+x^3/6+o(x^3),\\
\sin x&=x-x^3/6+o(x^3),\qquad
\cos x=1-x^2/2+x^4/24+o(x^4),\\
\ln(1+x)&=x-x^2/2+x^3/3+o(x^3),\\
(1+x)^\alpha&=1+\alpha x+\alpha(\alpha-1)x^2/2+o(x^2).
\end{aligned}
$$
Use radians for the trigonometric functions. The logarithm and real power expansions near zero use $1+x>0$. Each displayed remainder belongs to its stated order.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

当 $x\to0$，常用的麦克劳林展开有
$$
\begin{aligned}
e^x&=1+x+x^2/2+x^3/6+o(x^3),\\
\sin x&=x-x^3/6+o(x^3),\qquad
\cos x=1-x^2/2+x^4/24+o(x^4),\\
\ln(1+x)&=x-x^2/2+x^3/3+o(x^3),\\
(1+x)^\alpha&=1+\alpha x+\alpha(\alpha-1)x^2/2+o(x^2).
\end{aligned}
$$
三角函数用弧度。零附近的对数与实数幂展开采用 $1+x>0$。每个余项都有各自标明的阶数。

</details>

<!-- site:block steps -->

##### Worked example

To evaluate $(\cos x-1+x^2/2)/x^4$, look at the denominator $x^4$ and predict that the constant and quadratic terms in the numerator cancel. Keep cosine through order four. The numerator becomes $x^4/24+o(x^4)$, so division gives $1/24+o(1)$. Thus the limit is $1/24$. Stopping after the quadratic term would leave an error too large to control after division.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $(\cos x-1+x^2/2)/x^4$ 时，先看分母 $x^4$，并预见分子中的常数项和二次项会抵消。余弦保留到四次项，分子成为 $x^4/24+o(x^4)$，相除得到 $1/24+o(1)$，故极限为 $1/24$。若只展开到二次项，剩余量相除后就无法判定。

</details>

<!-- site:block check -->

##### Self-check

What is the limit of $(e^x-1-x)/x^2$? Which is the first surviving term?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$(e^x-1-x)/x^2$ 的极限是多少？第一个保留下来的项是哪一项？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Expand the exponential to the order of the denominator before canceling.

**Solution**

$\displaystyle\frac{1+x+x^2/2+o(x^2)-1-x}{x^2}=\frac12+o(1).$

The constant and linear terms cancel. The first surviving term is $x^2/2$, so the limit is $1/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把指数函数展开到分母的阶数，观察相减后哪些项仍存在。

**解答**

$\displaystyle\frac{1+x+x^2/2+o(x^2)-1-x}{x^2}=\frac12+o(1).$

常数项和一次项抵消。首个保留项为 $x^2/2$，所以极限为 $1/2$。

</details>

</details>


<a id="taylor-error-bound"></a>

#### Bounding the Taylor approximation error / 估计泰勒近似误差

<!-- site:lesson {"id":"taylor-error-bound","status":"deep","phase":3,"prerequisites":["taylor-lagrange-remainder","differential-linear-approximation"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to give a numerical guarantee for a Taylor approximation.**

Writing that an error has a smaller order describes what happens near the center. For a specific input, a usable accuracy claim needs a numerical upper bound. The first unused derivative often supplies that bound.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能为泰勒近似给出具体的误差保证。**

写出误差是更小阶，只说明靠近中心时的行为。对某个具体输入，要给出有用的精度保证，需要一个数值上界。首个未纳入多项式的高阶导数通常可以提供这个界。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

If $|f^{(n+1)}|\le M$ between $a$ and $x$, the Lagrange remainder yields
$$
|f(x)-P_n(x)|\le \frac{M|x-a|^{n+1}}{(n+1)!}.
$$
Use a bound valid on the whole interval because the intermediate point is unknown. If the resulting bound is too large, a higher order or a sharper derivative bound may help.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

若 $a$ 与 $x$ 之间满足 $|f^{(n+1)}|\le M$，拉格朗日余项给出
$$
|f(x)-P_n(x)|\le \frac{M|x-a|^{n+1}}{(n+1)!}.
$$
因为中间点未知，所用的界必须覆盖整个区间。若所得误差界过大，可以提高展开阶数或改用更紧的导数上界。

</details>

<!-- site:block steps -->

##### Certifying the error in a sine approximation

Approximate $\sin(0.2)$ with absolute error less than $10^{-5}$. At $a=0$ the cubic Taylor polynomial is $P_3(x)=x-x^3/6$. Since $f^{(4)}(t)=\sin t$ has magnitude at most $1$ on $[0,0.2]$, the order-three remainder bound is $0.2^4/24=1/15000$. This bound alone exceeds the prescribed tolerance.

The fourth Taylor coefficient is zero, so the order-four Taylor polynomial $P_4$ is the same cubic. Applying the remainder theorem at order four uses $f^{(5)}(t)=\cos t$, again bounded in magnitude by $1$. Hence
$$
\left|\sin(0.2)-\left(0.2-\frac{0.2^3}{6}\right)\right|
\le \frac{0.2^5}{120}=\frac{1}{375000}<10^{-5}.
$$
The additional zero coefficient improves the error guarantee without changing the approximation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**正弦近似值的误差估计**

用泰勒多项式近似计算 $\sin(0.2)$，要求绝对误差小于 $10^{-5}$。在 $a=0$ 处，三阶泰勒多项式为 $P_3(x)=x-x^3/6$。四阶导数 $f^{(4)}(t)=\sin t$ 在 $[0,0.2]$ 上的绝对值不超过 $1$，故由三阶公式得到的误差上界为 $0.2^4/24=1/15000$，尚不足以保证所需精度。

四次项系数为零，所以四阶泰勒多项式 $P_4$ 与 $P_3$ 是同一个三次多项式。按四阶公式估计余项时，要用五阶导数 $f^{(5)}(t)=\cos t$，其绝对值也不超过 $1$。于是
$$
\left|\sin(0.2)-\left(0.2-\frac{0.2^3}{6}\right)\right|
\le \frac{0.2^5}{120}=\frac{1}{375000}<10^{-5}.
$$
利用四次项系数为零这一信息，无需改变近似值便可给出满足要求的误差上界。

</details>

<!-- site:block check -->

##### Self-check

Why does replacing the unknown intermediate point by the center usually fail to give a valid bound?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为何通常不能直接用展开中心代替未知的中间点来给误差设界？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Bound the higher derivative on the entire segment to cover the unknown intermediate point.

**Solution**

$$
\displaystyle |f^{(n+1)}(t)|\le M\quad(\min(a,x)<t<\max(a,x))\ \Longrightarrow\ |R_n(x)|\le\frac{M|x-a|^{n+1}}{(n+1)!}
$$

The absolute value of the relevant derivative can be larger elsewhere in the interval than at the center. The formula only places the intermediate point somewhere in that interval, so the bound must cover all its possible locations.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

误差估计必须约束整段上的高阶导数，以覆盖未知的中间点。

**解答**

$$
\displaystyle |f^{(n+1)}(t)|\le M\quad(\min(a,x)<t<\max(a,x))\ \Longrightarrow\ |R_n(x)|\le\frac{M|x-a|^{n+1}}{(n+1)!}
$$

相关高阶导数的绝对值在区间其他位置可能比在展开中心处更大。余项公式只说明中间点在哪个区间，所以界必须覆盖它的所有可能位置。

</details>

</details>


<a id="section-3-4"></a>

## 3.4 Monotonicity, Local Extrema, and Absolute Extrema / 函数的单调性、局部极值与最值


<a id="section-3-4-1"></a>

### 3.4.1 Monotonicity of Functions / 函数的单调性

<a id="derivative-monotonicity-test"></a>

#### Monotonicity from the derivative / 用导数判断单调性

<!-- site:lesson {"id":"derivative-monotonicity-test","status":"deep","phase":3,"prerequisites":["mvt-lagrange","function-monotonicity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to justify the direction of an entire interval from the signs of its derivatives.**

A positive derivative describes a local slope. Monotonicity asks a different question: when two inputs are ordered, are their outputs ordered too? The mean value theorem lets a slope at an intermediate point control the difference between those two outputs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用导数符号论证整个区间上的单调方向。**

正导数描述局部斜率。单调性则问：两个输入有先后顺序，输出是否也按那个顺序排列？中值定理让两点之间某处的斜率决定这两个输出之差。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

Suppose $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$. If $f'\ge0$ on the interior, $f$ is nondecreasing. If $f'>0$ throughout the interior, $f$ is strictly increasing. Reverse the signs for decrease. For any $x_1<x_2$ within the interval, the mean value theorem gives
$$
f(x_2)-f(x_1)=f'(c)(x_2-x_1)
$$
for some $c$ strictly between the inputs, so the sign on the right determines the conclusion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

设 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导。若内部 $f'\ge0$，则 $f$ 单调不减。若内部恒有 $f'>0$，则 $f$ 严格递增。反转符号得到递减结论。对区间内任意 $x_1<x_2$，中值定理给出
$$
f(x_2)-f(x_1)=f'(c)(x_2-x_1)
$$
其中 $c$ 严格介于两输入之间，因此右边的符号决定结论。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2$, the derivative $2x$ changes sign at zero. Apply the criterion on intervals contained in either side. On the positive side the function increases, and on the negative side it decreases. Continuity includes the endpoint $0$ when reporting the increasing interval $[0,+\infty)$ or the decreasing interval $(-\infty,0]$. A single derivative sign cannot describe the entire real line in this example.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^2$，导数 $2x$ 在零处变号。分别在两侧的区间上使用准则，正侧递增，负侧递减。报告递增区间 $[0,+\infty)$ 与递减区间 $(-\infty,0]$ 时，由于连续，可以包含端点 $0$。本例无法用一个导数符号描述整个实轴。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x^3$, we have $f'(0)=0$. Does this single zero prevent strict increase?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $f(x)=x^3$，有 $f'(0)=0$。这一个零点会妨碍严格递增吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Factor the difference in values for two arbitrary ordered inputs.

**Solution**

$v^3-u^3=(v-u)\left[(u+v/2)^2+3v^2/4\right]>0\quad(u<v).$

No. The derivative is positive on each open half, so the function strictly increases up to zero and away from zero. For a pair crossing zero, its negative-input value is negative and its positive-input value is positive. Together these give strict increase across all inputs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

取任意两个不同自变量，把函数值之差因式分解。

**解答**

$v^3-u^3=(v-u)\left[(u+v/2)^2+3v^2/4\right]>0\quad(u<v).$

不会。导数在每个开半轴上为正，所以函数严格递增地走向零，也严格递增地离开零。若两个输入跨越零，负输入的值为负、正输入的值为正。结合起来，函数在全体输入上严格递增。

</details>

</details>


<a id="section-3-4-2"></a>

### 3.4.2 Local Extrema / 函数的极值

<a id="extrema-first-derivative"></a>

#### Critical points and the first derivative test for local extrema / 临界点与局部极值的一阶导数判别法

<!-- site:lesson {"id":"extrema-first-derivative","status":"deep","phase":3,"prerequisites":["derivative-monotonicity-test","derivative-one-sided"],"aliases":["Stationary points and the first derivative test for local extrema","驻点与极值的第一判别法"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish an extremum from a stationary point by inspecting both sides.**

An interior point where the derivative is zero is a candidate for a local extremum. To decide whether the graph actually turns, ask how it moves toward the point and away from it. Moving upward on both sides is different from moving upward and then downward.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能通过两侧走势区分极值点与仅仅斜率为零的驻点。**

导数为零只是转向点的候选。要判断图形确实是否转向，应问靠近该点和离开该点时各怎样走。两侧都向上，与先向上再向下，是两种不同情况。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

By Fermat’s theorem, a differentiable function has derivative zero at any interior point where it attains a local extremum. An interior critical point can be a stationary point or a point in the domain where the derivative does not exist. If $f$ is continuous at $c$, differentiable on both nearby sides, and $f'$ changes from positive to negative, there is a strict local maximum at $c$. A negative-to-positive change gives a strict local minimum. This conclusion follows from monotonicity on both sides.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

由费马定理，若函数在内点取得局部极值且在该点可导，则该点的导数为零。内点处的临界点既包括驻点，也包括属于定义域但导数不存在的点。若 $f$ 在 $c$ 连续、在两侧邻近处可导，且 $f'$ 由正变负，则 $c$ 是严格局部极大值点。由负变正得到严格局部极小值点。结论来自两侧的单调性。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^3-3x$, factor $f'(x)=3(x-1)(x+1)$. The derivative is positive on $(-\infty,-1)$, negative on $(-1,1)$, and positive on $(1,+\infty)$. Thus the graph goes up, down, and up. At $x=-1$ it has a local maximum of $2$, and at $x=1$ a local minimum of $-2$. The change of sign makes the decision. The equation $f'=0$ only supplied the candidates.

<!-- site:component
{"id":"first-derivative-sign-line","kind":"annotated-plot","mount":"after-current-paragraph","data":{"function":"x^3-3*x","criticalInputs":[-1,1],"criticalValues":[2,-2],"derivativeSigns":["+","-","+"]},"behavior":["Place a derivative sign strip directly below the aligned x-axis. Pair sign symbols with arrows showing increase or decrease.","Label the two extremum values correctly, keeping the input and output distinct."],"a11y":{"en":"The first derivative changes from positive to negative at x = −1 and from negative to positive at x = 1, giving a local maximum and a local minimum, respectively.","zh":"导数正、负、正，在 -1 处产生局部极大值，在 1 处产生局部极小值。"},"fallback":"A shared sign table with the three intervals and two labeled critical points."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^3-3x$，分解得 $f'(x)=3(x-1)(x+1)$。导数在 $(-\infty,-1)$ 上为正，在 $(-1,1)$ 上为负，在 $(1,+\infty)$ 上为正，所以图形上升、下降、再上升。在 $x=-1$ 取局部极大值 $2$，在 $x=1$ 取局部极小值 $-2$。真正作出判断的是符号变化，而方程 $f'=0$ 只提供了候选。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x^3$, why is the stationary point at zero neither type of local extremum?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $f(x)=x^3$，零处虽是驻点，为什么既不是局部极大值点也不是局部极小值点？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the stationary value with values arbitrarily close on either side.

**Solution**

$f(-h)=-h^3<f(0)=0<h^3=f(h)\quad(h>0).$

The sign of $3x^2$ is positive on both open sides of zero. The graph increases through the point instead of changing direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

直接以驻点为中心，取任意近的左右各一点与之比较。

**解答**

$f(-h)=-h^3<f(0)=0<h^3=f(h)\quad(h>0).$

零的两个开侧上，$3x^2$ 都为正。图形递增地通过该点，没有改变方向。

</details>

</details>


<a id="extrema-higher-derivative"></a>

#### Second and higher derivative tests for local extrema / 局部极值的二阶与高阶导数判别法

<!-- site:lesson {"id":"extrema-higher-derivative","status":"deep","phase":3,"prerequisites":["extrema-first-derivative","taylor-peano"],"aliases":["Second and higher derivative tests","极值的二阶与高阶判别法"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to interpret the first nonzero term near a stationary point.**

At a stationary point, the linear term disappears. The next surviving term tells you whether values on the two sides go up together, down together, or move in opposite directions. The parity of its exponent is crucial.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能读懂驻点附近第一个非零项所表达的走势。**

在驻点，一次项消失。下一个保留下来的项决定两侧的函数值一起升高、一起降低，还是朝相反方向变化。它的指数是奇数还是偶数至关重要。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

Suppose the Peano expansion applies through order $k$ at an interior point $c$, and $f^{(k)}(c)$ is the first nonzero derivative of positive order at $c$. Then
$$
f(c+h)-f(c)=\frac{f^{(k)}(c)}{k!}h^k+o(h^k).
$$
For even $k$, a positive coefficient gives a strict local minimum and a negative coefficient gives a strict local maximum. For odd $k$, the leading sign differs on the two sides, so there is no local extremum. The second-derivative test is the case $k=2$ at a stationary point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

设内点 $c$ 可用直到 $k$ 阶的佩亚诺展开，且各正阶导数中第一个非零的为 $f^{(k)}(c)$。则
$$
f(c+h)-f(c)=\frac{f^{(k)}(c)}{k!}h^k+o(h^k).
$$
若 $k$ 为偶数，正系数给出严格局部极小值，负系数给出严格局部极大值。若 $k$ 为奇数，主项在两侧异号，故无局部极值。驻点的二阶导数判别正是 $k=2$ 的情形。

</details>

<!-- site:block steps -->

##### Worked example

At $0$, the functions $x^4$, $-x^4$ and $x^3$ all have zero first and second derivatives. Their increments from $0$ are $h^4$, $-h^4$ and $h^3$. For $h\ne0$ the first is positive on both sides and the second is negative on both sides, giving a strict local minimum and maximum respectively. The third changes sign, so $x^3$ has neither extremum at $0$.

For a general Taylor expansion write $A=f^{(k)}(c)/k!\ne0$ and factor the increment as $h^k(A+\eta(h))$ with $\eta(h)\to0$. For sufficiently small nonzero $h$, $|\eta(h)|<|A|/2$, so $A+\eta(h)$ has the sign of $A$. The parity of $k$ now determines whether the factor $h^k$ changes sign across $c$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $0$ 处，$x^4$、$-x^4$ 与 $x^3$ 的一阶和二阶导数均为零。它们从 $0$ 出发的增量依次为 $h^4$、$-h^4$、$h^3$。当 $h\ne0$ 时，第一式在两侧皆正，第二式在两侧皆负，因而分别给出严格局部极小值与严格局部极大值。第三式在两侧异号，故 $x^3$ 在 $0$ 处无极值。

对一般的泰勒展开，记 $A=f^{(k)}(c)/k!\ne0$，则函数增量可写成 $h^k(A+\eta(h))$，其中 $\eta(h)\to0$。当非零的 $h$ 足够小时，有 $|\eta(h)|<|A|/2$，从而 $A+\eta(h)$ 与 $A$ 同号。此时增量在 $c$ 两侧是否变号，就由 $h^k$ 的奇偶次幂决定。

</details>

<!-- site:block check -->

##### Self-check

What should you conclude from $f'(c)=f''(c)=0$ alone?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

单凭 $f'(c)=f''(c)=0$，能得出什么结论？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test functions with the same first two derivatives but different local behavior.

**Solution**

At zero, $x^4$ has a strict minimum, $-x^4$ a strict maximum, and $x^3$ neither.

The second-derivative test is inconclusive. Look for a higher-order nonzero term under valid Taylor hypotheses, or inspect the sign of the first derivative on each side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

寻找满足相同导数条件、但局部行为不同的简单函数。

**解答**

在零处，$x^4$ 取严格极小值，$-x^4$ 取严格极大值，$x^3$ 两者都不取。

二阶导数判别无法定论。若满足泰勒展开条件，可以找更高阶的首个非零项，也可以检查两侧的一阶导数符号。

</details>

</details>


<a id="section-3-4-3"></a>

### 3.4.3 Absolute Maxima and Minima / 函数的最值

<a id="extrema-global"></a>

#### Global maxima and minima / 全局最大值与最小值

<!-- site:lesson {"id":"extrema-global","status":"deep","phase":3,"prerequisites":["continuity-extreme-value","extrema-first-derivative"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish the winner on an entire interval from a local turning point.**

A local peak compares only with nearby points. A global maximum must compete with every point in the allowed set, including the boundaries. Start by asking which inputs are feasible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能区分整个区间上的最值与局部转向点。**

局部峰顶只和附近的点比。全局最大值要和允许范围中的所有点比，包括边界。先问哪些输入是可行的。

</details>

<!-- site:block rule -->

##### Concepts and results

For $f$ continuous on a closed bounded interval, both global extrema are attained. Evaluate both endpoints and all interior critical points, where the derivative is zero or absent. A differentiable interior extremum necessarily has zero derivative, so these candidates cover the possibilities. In an application, derive the feasible interval before comparing values.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$f$ 在有界闭区间上连续时，全局最大值和最小值都会取得。计算左右端点及所有内部临界点的函数值，临界点包括导数为零或不存在的点。可导内点若为极值，导数必为零，所以这些候选覆盖所有可能。在实际问题中，先从约束得到可行区间，再计算比较。

</details>

<!-- site:block steps -->

##### Worked example

Take $f(x)=x^3-3x$ on $[-2,2]$. The endpoints give $f(-2)=-2$ and $f(2)=2$. The derivative vanishes at $x=-1$ and $x=1$, with values $2$ and $-2$. Comparing all four, the maximum is $2$ and the minimum is $-2$, each attained at two inputs. The local maximum at $-1$ ties an endpoint.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $[-2,2]$ 上的 $f(x)=x^3-3x$。端点值为 $f(-2)=-2$、$f(2)=2$。导数在 $x=-1$ 和 $x=1$ 为零，函数值分别为 $2$、$-2$。比较四个候选，最大值为 $2$，最小值为 $-2$，两者各由两个输入取得。$-1$ 处的局部极大值与一个端点并列。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x^3-3x$, extend the interval from $[-2,2]$ to $[-2,3]$. Does $f$ still attain an absolute maximum at $x=-1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将 $f(x)=x^3-3x$ 的考察区间由 $[-2,2]$ 延伸为 $[-2,3]$。函数还在 $x=-1$ 处取得全局最大值吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

On a closed interval compare both endpoints with every interior critical point.

**Solution**

$f'(x)=3(x^2-1),\quad f(-2)=-2,\ f(-1)=2,\ f(1)=-2,\ f(3)=18.$

No. The new endpoint gives $f(3)=18$, greater than the earlier peak value $2$. Changing the feasible interval can change the global result without changing the local peak.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

闭区间比较两个端点和所有内部临界点。

**解答**

$f'(x)=3(x^2-1),\quad f(-2)=-2,\ f(-1)=2,\ f(1)=-2,\ f(3)=18.$

不是。新端点有 $f(3)=18$，大于原来的峰值 $2$。改动可行区间可以改变全局结论，而局部峰顶本身没有改变。

</details>

</details>


<a id="section-3-5"></a>

## 3.5 Concavity and Inflection Points / 曲线的凹凸性与拐点


<a id="section-3-5-1"></a>

### 3.5.1 Convexity and Concavity / 函数的凹凸性

<a id="curve-convexity"></a>

#### Convexity and concavity of a function / 函数的凹凸性

<!-- site:lesson {"id":"curve-convexity","status":"deep","phase":3,"prerequisites":["derivative-monotonicity-test","derivative-higher-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish bending from simply moving up or down.**

On the left half of $y=x^2$, move from $x=-2$ to $x=-1$. The height falls from $4$ to $1$. The slopes at the two points are $-4$ and $-2$. The curve is descending and getting less steep. Its convexity describes how the slope changes as you move right.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把曲线的弯曲方向与单纯的升降方向分开。**

沿 $y=x^2$ 的左半边，从 $x=-2$ 走到 $x=-1$。高度由 $4$ 降到 $1$，两端的斜率分别是 $-4$ 和 $-2$。曲线向右走时一路下降，坡度却越来越平缓。观察斜率怎样变化，就能理解曲线朝哪个方向弯。

</details>

<!-- site:block rule -->

##### Concepts and results

A function is convex on an interval if for every $x_1,x_2$ in it and $0\le\lambda\le1$,
$$
f(\lambda x_1+(1-\lambda)x_2)\le\lambda f(x_1)+(1-\lambda)f(x_2).
$$
Its graph lies on or below every chord and is called **concave up**. Reversing the inequality defines a concave function, whose graph is **concave down**. Strict convexity uses strict inequality for distinct inputs and $0<\lambda<1$. For a continuous function twice differentiable on the interior, $f''\ge0$ implies convexity and $f''\le0$ implies concavity. Strict positivity of the second derivative implies strict convexity, and strict negativity implies strict concavity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若对区间内任意 $x_1,x_2$ 及 $0\le\lambda\le1$，
$$
f(\lambda x_1+(1-\lambda)x_2)\le\lambda f(x_1)+(1-\lambda)f(x_2),
$$
函数就为凸函数（下凸），两点之间的图像不高于连接它们的弦，英文称图像为 *concave up*。将不等号反向就得到凹函数（上凸），两点之间的图像不低于弦，英文称为 *concave down*。不同输入且 $0<\lambda<1$ 时若不等式严格，就是严格凸。对连续且在区间内部二阶可导的函数，$f''\ge0$ 推出凸性，$f''\le0$ 推出凹性。二阶导数处处为正推出严格凸，处处为负推出严格凹。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2$, $f''=2$ everywhere, so the graph is strictly convex, including on its decreasing half. For intuition behind the general test, when $f''\ge0$ the first derivative is nondecreasing. Cut a chord at any interior input. Apply the mean value theorem to its left and right subintervals. The left chord slope is no greater than the right chord slope because the two intermediate derivative points occur in order. Rearranging this slope comparison places the chosen graph point at or below the original chord.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^2$，处处有 $f''=2$，所以图形严格下凸，即使在下降的那一半也是如此。要理解一般准则，先看 $f''\ge0$ 时一阶导数单调不减。在弦所对应区间任选一个内点，分成左右两段，各用一次中值定理。因为两个中间求导点有先后顺序，左段弦斜率不大于右段。整理这项斜率比较，就知道所选图点在原弦上或弦下。

</details>

<!-- site:block check -->

##### Self-check

Suppose $f'(x)<0$ and $f''(x)>0$ throughout an interval. As $x$ increases, how do the function values and the slopes of the tangents change?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若区间上 $f'(x)<0$ 且 $f''(x)>0$，高度和斜率分别怎样变化？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the mean value theorem first on the function and then on its derivative.

**Solution**

$$
u<v:\qquad f(v)-f(u)=f'(s)(v-u)<0,\quad f'(v)-f'(u)=f''(t)(v-u)>0,\quad s,t\in(u,v)
$$

The function values decrease. The tangent slopes increase while remaining negative. The function is strictly convex and its graph is concave up.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别对函数与其一阶导数应用中值定理判断变化方向。

**解答**

$$
u<v:\qquad f(v)-f(u)=f'(s)(v-u)<0,\quad f'(v)-f'(u)=f''(t)(v-u)>0,\quad s,t\in(u,v)
$$

高度下降，但斜率增大，变得没有原来那么负。图形严格下凸。

</details>

</details>


<a id="section-3-5-2"></a>

### 3.5.2 Inflection Points / 拐点

<a id="curve-inflection"></a>

#### Inflection points / 拐点

<!-- site:lesson {"id":"curve-inflection","status":"deep","phase":3,"prerequisites":["curve-convexity","derivative-higher-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to check whether a point actually changes the direction of bending.**

A zero second derivative can tell you where to look. A change of bending is a comparison between two neighborhoods. Look on both sides before deciding whether the point is an inflection.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断一个点是否真的改变了弯曲方向。**

二阶导数为零可以提示到哪里找，但曲线是否改变弯曲方向，需要比较两侧邻域。先看左右，再判断该点是不是拐点。

</details>

<!-- site:block rule -->

##### Concepts and results

For a continuous graph, $(c,f(c))$ is an inflection point if it changes between strictly convex and strictly concave across $c$. A convenient sufficient test is that $f''$ exists and has opposite strict signs on the two neighboring open intervals. The value $f''(c)=0$ alone does not settle the result, and $f''(c)$ need not exist.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对连续图形，若跨过 $c$ 时曲线在严格凸与严格凹之间转换，$(c,f(c))$ 就是拐点。一个方便的充分条件是 $f''$ 在两侧开邻域分别存在且严格异号。单有 $f''(c)=0$ 不能定论，$f''(c)$ 也不一定存在。

</details>

<!-- site:block steps -->

##### Worked example

For $x^3$, the second derivative $6x$ changes from negative to positive at zero. The point $(0,0)$ is an inflection. For $x^4$, the second derivative $12x^2$ is positive on both open sides of zero, so the same equation $f''(0)=0$ gives no inflection. For $x|x|$, the left expression is $-x^2$ and the right is $x^2$. The second derivatives on the sides are $-2$ and $2$. The graph changes bending at zero even though the second derivative there does not exist.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x^3$，二阶导数 $6x$ 在零处由负变正，$(0,0)$ 是拐点。对 $x^4$，二阶导数 $12x^2$ 在两个开侧都为正，虽然同样满足 $f''(0)=0$，却不是拐点。对 $x|x|$，左式为 $-x^2$，右式为 $x^2$，两侧二阶导数分别是 $-2$、$2$。因此零处虽然没有二阶导数，图形仍然改变了弯曲方向。

</details>

<!-- site:block check -->

##### Self-check

Suppose $f$ is undefined at $c$ and the graph has opposite concavities on the two sides of $c$. Can the original graph have an inflection point at $x=c$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $f$ 在 $c$ 处没有定义，图像在 $c$ 的两侧凹凸性相反。原函数的图像能在 $x=c$ 处有拐点吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check membership in the graph before testing the change of concavity.

**Solution**

For example, $1/(x-c)$ has second derivative $2/(x-c)^3$ of opposite signs on the two sides, but no point of its graph over $c$.

No. The definition refers to an actual point of a continuous graph. You would first need to establish a continuous extension, if one is possible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先核对拐点必须属于原函数图像，再检查凹凸性。

**解答**

以 $1/(x-c)$ 为例，二阶导数 $2/(x-c)^3$ 换号，两支之间却没有图点。

不能。定义要求连续图形上的实际点。若能够延拓，需要先证明连续延拓成立。

</details>

</details>


<a id="section-3-6"></a>

## 3.6 Asymptotes and Graphing Functions / 曲线的渐近线与函数作图

<a id="curve-asymptotes"></a>

### Vertical, horizontal, and oblique asymptotes / 竖直、水平与斜渐近线

<!-- site:lesson {"id":"curve-asymptotes","status":"deep","phase":3,"prerequisites":["limit-infinite-quantity","limit-at-infinity","limit-function-arithmetic"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to test whether a line describes the limiting position of a branch.**

Near a vertical asymptote the input approaches a finite line while the height becomes unbounded. At a distant end of a graph, the height may itself grow but its vertical difference from a slanted line can still shrink to zero. These are checked by different limits.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用相应极限检验一条直线是否描述某段图线的趋近位置。**

靠近竖直渐近线时，输入趋近一个有限位置，高度却无界变化。在图形的远端，高度本身也可能增长，但它与斜线的竖直差仍可趋于零。这两种情形要用不同极限检查。

</details>

<!-- site:block rule -->

#### Concepts and results

The line $x=a$ is a vertical asymptote if at least one one-sided limit at $a$ is a signed infinity. For a tail $x\to+\infty$ or $x\to-\infty$, $y=mx+b$ is an asymptote if $f(x)-(mx+b)\to0$. That forces $f(x)/x\to m$ and then $f(x)-mx\to b$. Conversely, these two finite limits give the line. A slope of $m=0$ gives a horizontal asymptote. Examine the two tails separately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $a$ 处至少一个单侧极限为带符号无穷，则 $x=a$ 是竖直渐近线。对 $x\to+\infty$ 或 $x\to-\infty$ 的一端，若 $f(x)-(mx+b)\to0$，则 $y=mx+b$ 是渐近线。这会推出 $f(x)/x\to m$，再推出 $f(x)-mx\to b$。反过来，两个有限极限也给出这条线。$m=0$ 对应水平渐近线。两端分别检查。

</details>

<!-- site:block steps -->

#### Worked example

For $f(x)=x+1+1/(x-1)$, start with the denominator zero at $1$. The last term diverges with opposite signs on the two sides, while the other terms stay finite. Thus $x=1$ is vertical. At either infinite end, subtract $x+1$ to obtain $1/(x-1)\to0$. The line $y=x+1$ is the oblique asymptote on both tails. The sign of the small difference also tells which side of the line a distant branch lies on.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x+1+1/(x-1)$，先看分母在 $1$ 为零。末项从两侧趋于异号无穷，其他各项保持有限，所以 $x=1$ 是竖直渐近线。两端无穷远处减去 $x+1$，得到 $1/(x-1)\to0$，因此两端都有斜渐近线 $y=x+1$。这个小差的符号还会告诉你远端图线位于斜线的哪一侧。

</details>

<!-- site:block check -->

#### Self-check

The quotient $(x^2-1)/(x-1)$ is undefined at $1$. Does this force a vertical asymptote?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$(x^2-1)/(x-1)$ 在 $1$ 处无定义。这一事实会迫使它有竖直渐近线吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A vertical asymptote requires an infinite one-sided limit, so simplify away from the missing point.

**Solution**

$$
\displaystyle\frac{(x-1)(x+1)}{x-1}=x+1\ (x\ne1),\qquad \lim_{x\to1^\pm}(x+1)=2
$$

No. For $x\ne1$, it reduces to $x+1$, whose limit at $1$ is the finite value $2$. There is a hole rather than infinite divergence.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

竖直渐近线需要至少一个单侧极限无界，在去心邻域化简即可检验。

**解答**

$$
\displaystyle\frac{(x-1)(x+1)}{x-1}=x+1\ (x\ne1),\qquad \lim_{x\to1^\pm}(x+1)=2
$$

不会。对 $x\ne1$，约分后为 $x+1$，在 $1$ 处的极限是有限值 $2$。这里是缺口，没有无穷发散。

</details>

</details>


<a id="curve-graph-sketch"></a>

### Sketching a graph with derivatives / 用导数描绘函数图像

<!-- site:lesson {"id":"curve-graph-sketch","status":"deep","phase":3,"prerequisites":["curve-asymptotes","extrema-first-derivative","curve-convexity"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to assemble a graph from constraints that must agree with one another.**

A sketch is a record of where a graph can exist, how it moves, and how it bends. Start with the domain to keep separate branches separate. Then attach the information from limits and derivatives where it belongs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从相互一致的限制出发拼出一张函数图像。**

草图记录图形可以出现在哪里、怎样升降、怎样弯曲。先从定义域入手，让彼此分开的分支保持分开，再把极限和导数提供的信息放到相应位置。

</details>

<!-- site:block rule -->

#### Concepts and results

Find the domain and any symmetry first. Mark intercepts, limits and asymptotes. Use the sign of $f'$ to determine intervals of increase and decrease, and the sign of $f''$ to determine concavity. Check each candidate for a local extremum or an inflection point. Connecting two parts across an excluded input is not justified by a sign change alone.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

先找定义域和可能的对称性，再确定截距、极限与渐近线。用 $f'$ 的符号判断升降，用 $f''$ 的符号判断凹凸，并分别核对极值与拐点候选。仅有符号变化，不能把图形跨过一个排除的输入连起来。

</details>

<!-- site:block steps -->

#### Worked example

For $f(x)=x+1/x$, exclude zero and use odd symmetry. There are no intercepts because $x+1/x=0$ would give $x^2+1=0$. The asymptotes are $x=0$ and $y=x$. The derivative $f'=1-1/x^2$ is positive for $|x|>1$ and negative for $0<|x|<1$. Thus the local maximum value is $f(-1)=-2$ and the local minimum value is $f(1)=2$. The second derivative $f''=2/x^3$ gives concavity on the negative branch and convexity on the positive branch. Draw them separately, with the left branch tending to negative infinity and the right branch tending to positive infinity near zero.

<!-- site:component
{"id":"sketch-domain-separated-branches","kind":"annotated-plot","mount":"after-current-paragraph","data":{"function":"x+1/x for x!=0","asymptotes":["x=0","y=x"],"extrema":[[-1,-2],[1,2]],"excluded":[0],"derivativeSigns":["+","-","-","+"]},"behavior":["Plot the branches separately across zero. Label the local extremum coordinates and both line styles for asymptotes.","Align the derivative sign strip with the split intervals. Mark no point at zero and do not infer an inflection there."],"a11y":{"en":"Two separate branches with asymptotes x=0 and y=x turn at (-1,-2) and (1,2).","zh":"两个分开的分支具有渐近线 x=0、y=x，并在 (-1,-2)、(1,2) 处转向。"},"fallback":"A shared static graph with the two separate branches and labeled turning points and asymptotes."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x+1/x$，排除零并利用奇对称。因为 $x+1/x=0$ 会给出 $x^2+1=0$，图形没有截距。渐近线是 $x=0$ 与 $y=x$。导数 $f'=1-1/x^2$ 在 $|x|>1$ 为正，在 $0<|x|<1$ 为负，因此 $(-1,-2)$ 是局部极大值点，$(1,2)$ 是局部极小值点。二阶导 $f''=2/x^3$ 表明负分支上凸、正分支下凸。分别画两段，在零附近左分支趋于负无穷，右分支趋于正无穷。

</details>

<!-- site:block check -->

#### Self-check

For $f(x)=x+1/x$, why does the change in concavity across $x=0$ fail to give an inflection point?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $f(x)=x+1/x$，为什么图像在 $x=0$ 的两侧凹凸性不同，仍不能得到一个拐点？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate twice on the two domain intervals and inspect the boundary point.

**Solution**

$$
f''(x)=2/x^3,\qquad \lim_{x\to0^-}f(x)=-\infty,\quad\lim_{x\to0^+}f(x)=+\infty
$$

There is no graph point at zero. The branches are separated by a vertical asymptote, so the change occurs across a break rather than through a continuous point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在各自的定义区间内求二阶导数，然后核对分界处是否有图点。

**解答**

$$
f''(x)=2/x^3,\qquad \lim_{x\to0^-}f(x)=-\infty,\quad\lim_{x\to0^+}f(x)=+\infty
$$

零处没有图点。两个分支被竖直渐近线分开，变化发生在断开处，没有经过一个连续的图点。

</details>

</details>

