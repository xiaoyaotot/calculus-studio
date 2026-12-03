# Chapter 5 Definite Integrals / 定积分

[Course index / 课程总目录](../outline.md)

An accumulated quantity can be defined by summing contributions over subintervals and taking a limit as the mesh tends to zero. The fundamental theorem of calculus connects this limit to antiderivatives. The same construction underlies formulas for area, volume, arc length, and work. Unbounded intervals and singular integrands require a further limit, whose convergence must be checked separately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

把区间分割，在每个小区间内估计贡献量，再令最大区间长度趋于零，就得到定积分所描述的累积量。微积分基本定理把这一极限和原函数联系起来。面积、体积、弧长与功的积分表达式都从局部贡献出发。当区间无界或被积函数在某处无界时，还要另行判断相应反常积分是否收敛。

</details>

## Topics / 本章知识点

- **5.1 The Definite Integral and Its Properties / 定积分的概念和性质**
  - [The definite integral as accumulation of a rate / 变化率的累积与定积分](#definite-integral-accumulation)
  - [Riemann sums and the definite integral / 黎曼和与定积分的定义](#definite-integral-riemann)
  - [Signed area and total geometric area / 有向面积与总几何面积](#definite-integral-signed-area)
  - [Sufficient conditions for Riemann integrability / 黎曼可积的充分条件](#definite-integral-integrability)
  - [Linearity, interval additivity, and orientation / 线性、区间可加性与积分方向](#definite-integral-laws)
  - [Comparison and bounds for integrals / 定积分的比较与估计](#definite-integral-bounds)
  - [The mean value theorem for integrals and the average value of a function / 积分中值定理与平均值](#definite-integral-average)
- **5.2 The Fundamental Theorem of Calculus / 微积分基本定理**
  - [The derivative of an accumulation function (fundamental theorem of calculus, part I) / 变上限积分的导数（微积分基本定理第一部分）](#ftc-accumulation)
  - [Differentiating integrals with variable endpoints / 变限积分求导](#ftc-variable-endpoints)
  - [The Newton–Leibniz formula (fundamental theorem of calculus, part II) / 牛顿–莱布尼茨公式（微积分基本定理第二部分）](#ftc-evaluation)
- **5.3 Substitution and Integration by Parts for Definite Integrals / 定积分的换元法与分部积分法**
  - [Substitution and change of limits in definite integrals / 定积分换元法与积分限的变换](#definite-integral-substitution)
  - [Integration by parts with endpoint terms / 定积分分部积分与边界项](#definite-integral-parts)
- **5.4 Applications of Definite Integrals / 定积分的应用**
  - [Setting up a definite integral using a differential element / 用微元建立积分](#integral-element-method)
  - [Area between Cartesian curves / 直角坐标下的曲线间面积](#area-between-curves)
  - [Area in polar coordinates / 极坐标下的面积](#area-polar)
  - [Arc length in Cartesian, parametric, and polar forms / 直角坐标、参数方程与极坐标的弧长](#arc-length)
  - [Volumes by cross-sections, washers, and cylindrical shells / 截面法、圆环法与壳层法求体积](#volume-cross-sections)
  - [Work done by a variable force / 变力做功](#integral-work)
  - [Hydrostatic pressure and force on a vertical plate / 静水压强与竖直平板所受的静水压力](#integral-hydrostatic-force)
- **5.5 Improper Integrals / 反常积分**
  - [Improper integrals on infinite intervals / 无穷区间上的反常积分](#improper-integral-infinite-interval)
  - [Improper integrals with unbounded integrands / 无界函数的反常积分](#improper-integral-singularity)
  - [Comparison tests for nonnegative improper integrals / 非负反常积分的比较判别](#improper-integral-comparison)
  - [The Gamma function and its recurrence / 伽马函数及递推公式](#gamma-function)

<a id="section-5-1"></a>

## 5.1 The Definite Integral and Its Properties / 定积分的概念和性质


<a id="section-5-1-1"></a>

### 5.1.1 An Introductory Example / 引例

<a id="definite-integral-accumulation"></a>

#### The definite integral as accumulation of a rate / 变化率的累积与定积分

<!-- site:lesson {"id":"definite-integral-accumulation","status":"deep","phase":4,"prerequisites":["derivative-rate","sequence-limit-definition"],"aliases":["From local contributions to an integral","从局部贡献到定积分"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a changing rate into a sum of small contributions and explain what its limit measures.**

A tap fills a tank at a changing rate. If one reading is in liters per minute, how could many such readings tell you how many liters arrived?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把变化率化成许多小贡献的和，并说明这个和的极限在度量什么。**

水龙头以变化的速率向水箱注水。若一次读数的单位是升每分钟，怎样利用一系列这样的读数算出流入了多少升？

</details>

<!-- site:block rule -->

##### Concepts and results

Over a short interval of duration $\Delta t$, approximate the rate by a sample $q(t_*)$. The corresponding volume is approximately $q(t_*)\Delta t$. Add these products for all intervals. If $q$ is continuous, the sum approaches a unique total as the longest interval shrinks to zero. Rate times time has units of volume, which is the quantity we add.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在长为 $\Delta t$ 的短时段内，用样本值 $q(t_*)$ 近似该段流量，流入体积约为 $q(t_*)\Delta t$。将各段的乘积相加。若 $q$ 连续，当最长一段的长度趋于零时，和趋于唯一的总量。速率乘时间的单位是体积，这才是要相加的量。

</details>

<!-- site:block steps -->

##### Worked example

For $q(t)=2+t$ liters per minute on $0\le t\le2$, two one-minute pieces give a left estimate of $2+3=5$ liters and a right estimate of $3+4=7$ liters. The increasing rate puts the true volume between them.

For $n$ equal pieces of width $2/n$, the left sample on piece $i$ occurs at $2(i-1)/n$. Using $0+1+\cdots+(n-1)=n(n-1)/2$ gives
$$
L_n=\frac{2}{n}\sum_{i=1}^{n}\left(2+\frac{2(i-1)}{n}\right)=6-\frac{2}{n}.
$$
Moving each sample to the right end raises its rate by $2/n$, so $R_n-L_n=n(2/n)^2=4/n$. Thus $R_n=6+2/n$. The two bounds squeeze the volume to $6$ liters.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $0\le t\le2$ 时，流量为 $q(t)=2+t$ 升每分钟。分成两个一分钟的时段，用左端读数估得 $2+3=5$ 升，用右端读数估得 $3+4=7$ 升。因为流量递增，真实体积被这两个数夹住。

若分成 $n$ 个等长时段，每段宽 $2/n$，第 $i$ 段的左端时刻为 $2(i-1)/n$。用 $0+1+\cdots+(n-1)=n(n-1)/2$ 得
$$
L_n=\frac{2}{n}\sum_{i=1}^{n}\left(2+\frac{2(i-1)}{n}\right)=6-\frac{2}{n}.
$$
把取样点移到各段右端，流量读数都增加 $2/n$，所以 $R_n-L_n=n(2/n)^2=4/n$，即 $R_n=6+2/n$。左右两种估计都趋于 $6$，由夹逼可知实际流入了 $6$ 升。

</details>

<!-- site:block check -->

##### Self-check

A machine produces $3$ items per minute for the first $2$ minutes and $5$ items per minute for the next $4$. What total does the sum of rate times duration give?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一台机器前 $2$ 分钟每分钟生产 $3$ 件，接下来 $4$ 分钟每分钟生产 $5$ 件。用速率乘各段时长再求和，共生产多少件？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Split at the change in rate and add the quantities produced on the two intervals.

**Solution**

$\displaystyle \int_0^2 3\,dt+\int_2^6 5\,dt=6+20.$

The rates are constant within the two pieces. The exact total is $3\cdot2+5\cdot4=26$ items.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按速率改变的时刻划分区间，把每段的生产量相加。

**解答**

$\displaystyle \int_0^2 3\,dt+\int_2^6 5\,dt=6+20.$

两段内各自的速率恒定，所以精确总量为 $3\cdot2+5\cdot4=26$ 件。

</details>

</details>


<a id="section-5-1-2"></a>

### 5.1.2 Definition of the Definite Integral / 定积分的定义

<a id="definite-integral-riemann"></a>

#### Riemann sums and the definite integral / 黎曼和与定积分的定义

<!-- site:lesson {"id":"definite-integral-riemann","status":"deep","phase":4,"prerequisites":["definite-integral-accumulation","sequence-limit-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to form a tagged Riemann sum and distinguish the integral from a single approximation.**

Equal widths are convenient when computing. A definition also needs to handle uneven widths and different sample positions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能写出带取样点的黎曼和，并区分定积分与某一次近似。**

等宽小段便于计算。定义还要能处理宽度不一的小段和不同的取样位置。

</details>

<!-- site:block rule -->

##### Concepts and results

Let $P$ be a partition $a=x_0<x_1<\cdots<x_n=b$. Write $\Delta x_i=x_i-x_{i-1}$ and let $\|P\|=\max_i\Delta x_i$ be the **mesh** of the partition. For each subinterval choose a **tag** $\xi_i\in[x_{i-1},x_i]$.

A bounded function $f$ on $[a,b]$ is **Riemann integrable** if there is a real number $J$ with the following property. For each $\varepsilon>0$ there is a $\delta>0$ such that every partition with $\|P\|<\delta$ and every choice of its tags satisfy
$$
\left|\sum_{i=1}^{n}f(\xi_i)\Delta x_i-J\right|<\varepsilon.
$$
This common limit is the definite integral
$
\int_a^b f(x)\,dx=\lim_{\|P\|\to0}\sum_{i=1}^{n} f(\xi_i)\Delta x_i=J.
$
For a given $\varepsilon$, the same $\delta$ must work for all partitions and tags. Increasing the number of subintervals alone can leave one of them too wide.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

取区间分割 $P\colon a=x_0<x_1<\cdots<x_n=b$。记 $\Delta x_i=x_i-x_{i-1}$，称 $\|P\|=\max_i\Delta x_i$ 为**分割的细度**。在每个小区间内任取一点 $\xi_i\in[x_{i-1},x_i]$ 作为**取样点**。

若存在实数 $J$，使对任意 $\varepsilon>0$，都存在 $\delta>0$，且对每个满足 $\|P\|<\delta$ 的分割及其取样点的任意选法都有
$$
\left|\sum_{i=1}^{n}f(\xi_i)\Delta x_i-J\right|<\varepsilon,
$$
则称 $[a,b]$ 上的有界函数 $f$ **黎曼可积**，并将这个共同极限记作
$
\int_a^b f(x)\,dx=\lim_{\|P\|\to0}\sum_{i=1}^{n} f(\xi_i)\Delta x_i=J.
$
给定 $\varepsilon$ 后，同一个 $\delta$ 必须对所有这些分割及取样点有效。仅增大小区间的个数，可能仍留有一个过宽的小区间。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x$ on $[0,1]$, choose right ends $i/n$, widths $1/n$, and use $1+2+\cdots+n=n(n+1)/2$:
$$
S_n=\frac{1}{n^2}\sum_{i=1}^n i=\frac{n+1}{2n}\longrightarrow\frac12.
$$
For any partition, every tagged sum is bracketed by the left- and right-endpoint sums. The difference of those sums is $\sum_i(\Delta x_i)^2\le\max_i\Delta x_i$ because the widths total $1$. The midpoint sum is always the area of the triangle, $1/2$, since each midpoint height is the average of the endpoint heights. Thus every tagged sum tends to $1/2$.
<!-- site:component
{"id":"riemann-partition-lab","kind":"interactive-plot","mount":"after-current-paragraph","data":{"function":"f(x)=x","xDomain":[0,1],"partitionCounts":[2,4,8,16,32],"initialN":4,"sample":["left","midpoint","right"],"initialSample":"right","limit":0.5},"behavior":["Provide keyboard-operable controls and draw each rectangle at the chosen sample.","Read out the estimate and the signed estimate minus 0.5, including zero. Keep axis units and scales fixed."],"a11y":{"en":"As the uniform partition is refined, the right-endpoint sums decrease to 1/2 and the left-endpoint sums increase to 1/2. Each midpoint sum equals 1/2.","zh":"右端和从二分之一上方逼近，左端和从下方逼近，中点矩形的和恰为二分之一。"},"fallback":{"en":"Show left and right estimates for 2, 4, and 8 pieces and the midpoint value one half.","zh":"列出分成 2、4、8 段时的左右端估计，以及中点值二分之一。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $[0,1]$ 上的 $f(x)=x$，取右端点 $i/n$、宽 $1/n$，并用 $1+2+\cdots+n=n(n+1)/2$：
$$
S_n=\frac{1}{n^2}\sum_{i=1}^n i=\frac{n+1}{2n}\longrightarrow\frac12.
$$
任取一个分割，任意取样的和都夹在左、右端和之间。两端和相差 $\sum_i(\Delta x_i)^2\le\max_i\Delta x_i$，因为总宽为 $1$。每段中点高度都是两端高度的平均，中点和恰等于三角形的面积 $1/2$。所以任意取样所得的和都趋于 $1/2$。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x$ on $[0,1]$, use the partition with interior point $1/4$. Give the two subinterval widths and compute the right-endpoint Riemann sum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $[0,1]$ 上的 $f(x)=x$，在 $1/4$ 处分割。写出两段的宽度及右端和。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Pair each right endpoint value with the width of its own subinterval.

**Solution**

$\displaystyle S_R=f(1/4)(1/4-0)+f(1)(1-1/4)=1/16+12/16.$

The subinterval widths are $1/4$ and $3/4$, so the right-endpoint sum is $(1/4)(1/4)+1(3/4)=13/16$. It is a finite approximation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对子区间分别做“右端函数值乘本段宽度”，保留两种不同的宽度。

**解答**

$\displaystyle S_R=f(1/4)(1/4-0)+f(1)(1-1/4)=1/16+12/16.$

两段宽分别为 $1/4$ 和 $3/4$，右端和为 $(1/4)(1/4)+1(3/4)=13/16$。这是一次有限分割所得的近似值。

</details>

</details>


<a id="section-5-1-3"></a>

### 5.1.3 Geometric Interpretation of the Definite Integral / 定积分的几何意义

<a id="definite-integral-signed-area"></a>

#### Signed area and total geometric area / 有向面积与总几何面积

<!-- site:lesson {"id":"definite-integral-signed-area","status":"deep","phase":4,"prerequisites":["definite-integral-riemann"],"aliases":["Geometric interpretation as signed area","定积分的几何意义是带符号面积"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish net accumulation from total area or total distance.**

Walking one kilometer forward and one back yields zero displacement and two kilometers of travel. The sign of the quantity you add determines which total you obtain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能区分净累积量与总面积或总路程。**

往前走一公里再往回走一公里，位移是零，路程是两公里。相加的量是否带符号，决定了算出哪一种总量。

</details>

<!-- site:block rule -->

##### Concepts and results

For a continuous function on $[a,b]$ with $a<b$, $\int_a^b f(x)\,dx$ counts areas above the axis positively and those below negatively. The total geometric area between the graph and the axis is $\int_a^b|f(x)|\,dx$. When the sign changes, split at the sign-change points before evaluating the absolute value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $[a,b]$ 上的连续函数，若 $a<b$，$\int_a^b f(x)\,dx$ 将横轴上方的面积计为正、下方计为负。图像与横轴之间的总几何面积是 $\int_a^b|f(x)|\,dx$。若函数变号，先在变号点分段，再去掉绝对值计算。

</details>

<!-- site:block steps -->

##### Worked example

Take $f(x)=x-1$ on $[0,2]$. It crosses the axis at $x=1$. On each side the graph and the axis enclose a triangle whose base and height both equal $1$. The signed contributions are $-1/2$ and $1/2$, giving integral $0$. Their magnitudes add to $1$. If the graph represents velocity, the former is displacement and the latter is distance.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $[0,2]$ 上的 $f(x)=x-1$。图像在 $x=1$ 处穿过横轴，两侧各围出一个底和高都为 $1$ 的三角形。带符号贡献为 $-1/2$ 和 $1/2$，积分为 $0$。两者的大小相加为 $1$。若图像表示速度，前者是位移，后者是路程。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=-2$ on $[1,4]$, give the signed integral and geometric area.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $[1,4]$ 上的 $f(x)=-2$，分别求带符号的积分和几何面积。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use nonnegative heights for area and the signed function values for the integral.

**Solution**

$$
\displaystyle \int_1^4 (-2)\,dx=(-2)(4-1),\qquad \int_1^4|-2|\,dx=2(4-1)
$$

The rectangle has width $3$ and height $2$, so the integral is $-6$ and the geometric area is $6$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

面积用非负高度，带符号的积分直接使用函数值。

**解答**

$$
\displaystyle \int_1^4 (-2)\,dx=(-2)(4-1),\qquad \int_1^4|-2|\,dx=2(4-1)
$$

矩形宽 $3$、高 $2$，所以积分为 $-6$，几何面积为 $6$。

</details>

</details>


<a id="section-5-1-4"></a>

### 5.1.4 Conditions for Riemann Integrability / 黎曼可积的条件

<a id="definite-integral-integrability"></a>

#### Sufficient conditions for Riemann integrability / 黎曼可积的充分条件

<!-- site:lesson {"id":"definite-integral-integrability","status":"deep","phase":4,"prerequisites":["definite-integral-riemann","continuity-on-interval"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to apply sufficient integrability conditions and explain why a single jump is allowed.**

A signal may change abruptly at noon, yet its total over the day can be well defined. What matters is whether refining the partition resolves the uncertainty in the sum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用充分条件判断可积性，并解释为什么单个跳跃间断点并不妨碍可积。**

信号可能在中午突然跳变，但一天的总量仍可确定。要看的是细化分割后，求和的不确定性是否消失。

</details>

<!-- site:block rule -->

##### Concepts and results

A continuous function on a closed bounded interval is Riemann integrable. A bounded monotone function, or a bounded function continuous except at finitely many points, is also integrable. For a bounded function, the upper Darboux sum uses the supremum on each subinterval and the lower Darboux sum uses the infimum, each multiplied by the width of that subinterval. The function is Riemann integrable if and only if, for every $\varepsilon>0$, there is a partition for which the upper sum minus the lower sum is less than $\varepsilon$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

闭有界区间上的连续函数黎曼可积。有界单调函数，以及仅在有限个点不连续的有界函数，也都可积。对有界函数，达布上和取每个子区间上的上确界乘该段的宽度，再求和；达布下和用下确界。函数黎曼可积当且仅当对任意 $\varepsilon>0$，都存在一个分割使上和减下和小于 $\varepsilon$。

</details>

<!-- site:block steps -->

##### Worked example

On $[0,1]$, let $f(x)=0$ for $x<1/2$ and $f(x)=1$ for $x\ge1/2$. Choose $0<d<1/2$ and partition at $1/2-d$ and $1/2$. Only the middle subinterval contains both function values. Its width is $d$. The final subinterval has constant value $1$ and contributes $1/2$ to both sums. Thus the lower and upper sums are
$$
L(P,f)=\frac12,\qquad U(P,f)=\frac12+d.
$$
Their difference can be made arbitrarily small. This proves integrability, and the bounds on the integral force its value to be $1/2$.

Now let $g(x)=1$ for rational $x$ and $g(x)=0$ for irrational $x$. Every nontrivial interval contains numbers of both kinds, so for any partition of $[0,1]$ the lower sum equals $0$ and the upper sum equals $1$. Their difference cannot tend to zero. The bounded function $g$ is therefore not Riemann integrable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $[0,1]$ 上，设 $x<1/2$ 时 $f(x)=0$，$x\ge1/2$ 时 $f(x)=1$。取 $0<d<1/2$，在 $1/2-d$ 与 $1/2$ 两点作分割。只有中间长为 $d$ 的小区间同时含有两个函数值。最后一个小区间长为 $1/2$，函数值恒为 $1$，对上下和的贡献均为 $1/2$。因此
$$
L(P,f)=\frac12,\qquad U(P,f)=\frac12+d.
$$
上下和之差可以任意小，故函数可积。积分介于两和之间，令 $d\downarrow0$ 即知积分为 $1/2$。

再考察有理点取 $1$、无理点取 $0$ 的函数 $g$。每个非退化区间内都有有理数和无理数，所以对 $[0,1]$ 的任何分割，下和恒为 $0$，上和恒为 $1$。两和之差不可能趋于零，因此有界函数 $g$ 不黎曼可积。

</details>

<!-- site:block check -->

##### Self-check

If the value of the step function at $x=1/2$ is changed to $100$, does its integral change? Justify your answer by bounding the contribution of the affected subintervals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若只把阶跃函数在 $x=1/2$ 处的值改成 $100$，积分会变吗？估计受影响的子区间对黎曼和的贡献，说明理由。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the same partition and tags for both sums and bound just the terms tagged at the modified point.

**Solution**

$$
\displaystyle |S_{\rm new}-S_{\rm old}|\le\sum_{\xi_i=1/2}100\Delta x_i\le2\cdot100\delta
$$

Let $\delta$ be the mesh of the partition. Changing the value at $1/2$ affects at most two terms of a tagged Riemann sum, even if $1/2$ is a shared endpoint. Each affected term changes by at most $100\delta$. The total change is at most $200\delta\to0$, so the integral remains $1/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

比较同一组分割和样点下的两个和，只估计样点恰好取修改点的项。

**解答**

$$
\displaystyle |S_{\rm new}-S_{\rm old}|\le\sum_{\xi_i=1/2}100\Delta x_i\le2\cdot100\delta
$$

设分割的网格宽度为 $\delta$。改变 $1/2$ 处的函数值，黎曼和中至多有两项受影响，包括 $1/2$ 恰好为两段公共端点的情形。每项的变化量至多为 $100\delta$，总变化量至多为 $200\delta\to0$，所以积分仍为 $1/2$。

</details>

</details>


<a id="section-5-1-5"></a>

### 5.1.5 Properties of Definite Integrals / 定积分的基本性质

<a id="definite-integral-laws"></a>

#### Linearity, interval additivity, and orientation / 线性、区间可加性与积分方向

<!-- site:lesson {"id":"definite-integral-laws","status":"deep","phase":4,"prerequisites":["definite-integral-riemann","integral-linearity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to rearrange integrals by splitting intervals, reversing endpoints, and combining sums.**

An accumulated change along a trip can be split at a stop. Returning along the same interval changes the orientation of the accumulation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能通过分段、倒置积分限和合并被积函数来重组定积分。**

一次行程的累积变化可以从中途停靠点分开算。沿同一区间折返时，累积的方向随之反转。

</details>

<!-- site:block rule -->

##### Algebraic properties

For integrable functions on an interval containing the endpoints, define zero and reversed integrals by $\int_a^a f=0$ and $\int_b^a f=-\int_a^b f$. Then additivity and linearity give
$$
\int_a^c f+\int_c^b f=\int_a^b f,\qquad
\int_a^b(\alpha f+\beta g)=\alpha\int_a^b f+\beta\int_a^b g.
$$
The variable of integration is implicit in these formulas. The first law follows by concatenating partitions when the endpoints are in order. The reversal convention extends it to other orders. The second follows by distributing the sum term by term for constants $\alpha,\beta$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

若函数在包含这些端点的区间上可积，规定 $\int_a^a f=0$、$\int_b^a f=-\int_a^b f$。于是区间可加性和线性分别给出
$$
\int_a^c f+\int_c^b f=\int_a^b f,\qquad
\int_a^b(\alpha f+\beta g)=\alpha\int_a^b f+\beta\int_a^b g.
$$
这里省略积分变量。端点顺序正常时，拼接分割就得到第一条，倒置积分限的约定将它推广到其他顺序。第二条来自对常数 $\alpha,\beta$ 按求和逐项分配。

</details>

<!-- site:block steps -->

##### Worked example

Suppose $\int_0^3 f=7$ and $\int_0^1 f=2$. Splitting at $1$ gives $\int_1^3 f=7-2=5$. If the requested limits are $3$ to $1$, reverse them to get $\int_3^1 f=-5$. If the question asks for $\int_1^3(2f+1)$, use linearity and the interval length to get $2(5)+2=12$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $\int_0^3 f=7$、$\int_0^1 f=2$。在 $1$ 处分段，得 $\int_1^3 f=7-2=5$。若题目要求从 $3$ 积到 $1$，反向后 $\int_3^1 f=-5$。若要求 $\int_1^3(2f+1)$，用线性及区间长度得到 $2(5)+2=12$。

</details>

<!-- site:block check -->

##### Self-check

Why is $\int_{-2}^2 x^3\,dx=0$? Give a reason using symmetry rather than an antiderivative.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么 $\int_{-2}^2 x^3\,dx=0$？请用对称性解释。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Reflect the negative interval onto the positive one and track the integration limits.

**Solution**

$$
\displaystyle \int_{-2}^{0}x^3\,dx=\int_0^2(-u)^3\,du=-\int_0^2u^3\,du
$$

Split at $0$. The intervals are reflections and $(-x)^3=-x^3$, so the negative side cancels the positive side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把负半区间通过变量代换映到正半区间，注意积分限方向。

**解答**

$$
\displaystyle \int_{-2}^{0}x^3\,dx=\int_0^2(-u)^3\,du=-\int_0^2u^3\,du
$$

在 $0$ 处分段。两段互为镜像，且 $(-x)^3=-x^3$，所以负侧贡献与正侧贡献抵消。

</details>

</details>


<a id="definite-integral-bounds"></a>

#### Comparison and bounds for integrals / 定积分的比较与估计

<!-- site:lesson {"id":"definite-integral-bounds","status":"deep","phase":4,"prerequisites":["definite-integral-riemann","definite-integral-laws"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to bound an integral before calculating it and use a bound to catch an impossible result.**

If a positive height always lies between two constants, rectangles of those heights bracket the area.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能先给积分估计上下界，并用界发现不可能的计算结果。**

若正的高度始终夹在两个常数之间，以这两个常数为高的矩形就能夹住面积。

</details>

<!-- site:block rule -->

##### Concepts and results

For integrable $f,g$ and $a<b$, a pointwise inequality $f\le g$ on $[a,b]$ implies $\int_a^b f\le\int_a^b g$. Every sample contribution preserves the inequality because its width is positive. Thus if $m\le f(x)\le M$, then
$$
m(b-a)\le\int_a^b f(x)\,dx\le M(b-a),\qquad
\left|\int_a^b f(x)\,dx\right|\le\int_a^b|f(x)|\,dx.
$$
The second inequality follows by comparing $f$ with both $-|f|$ and $|f|$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $f,g$ 可积且 $a<b$，在 $[a,b]$ 上逐点有 $f\le g$，就有 $\int_a^b f\le\int_a^b g$。每段宽为正，所以各个取样贡献都保留不等号方向。若 $m\le f(x)\le M$，便有
$$
m(b-a)\le\int_a^b f(x)\,dx\le M(b-a),\qquad
\left|\int_a^b f(x)\,dx\right|\le\int_a^b|f(x)|\,dx.
$$
第二个不等式来自把 $f$ 同 $-|f|$ 和 $|f|$ 比较。

</details>

<!-- site:block steps -->

##### Worked example

For $\int_0^2 1/(1+x^2)\,dx$, the denominator is between $1$ and $5$, so the integrand is between $1/5$ and $1$. The integral is therefore between $2/5$ and $2$. For a tighter bound, split at $1$. On the first piece use bounds $1/2$ and $1$, and on the second use $1/5$ and $1/2$. Adding bounds gives the narrower interval $[7/10,3/2]$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $\int_0^2 1/(1+x^2)\,dx$，分母介于 $1$ 和 $5$，所以被积函数介于 $1/5$ 和 $1$，积分在 $2/5$ 与 $2$ 之间。若要给出更紧的界，在 $1$ 处分段。第一段用 $1/2$ 和 $1$，第二段用 $1/5$ 和 $1/2$。两段的界分别相加，得到更窄的区间 $[7/10,3/2]$。

</details>

<!-- site:block check -->

##### Self-check

Suppose $f$ is integrable on $[1,5]$ and $2\le f(x)\le3$ throughout that interval. Give lower and upper bounds for $\int_5^1 f(x)\,dx$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $f$ 在 $[1,5]$ 上可积，且对该区间上的每个 $x$ 都有 $2\le f(x)\le3$。给出 $\int_5^1 f(x)\,dx$ 的下界与上界。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Apply monotonicity of integration in the forward direction before negating.

**Solution**

$$
\displaystyle 2(5-1)\le \int_1^5 f(x)\,dx\le3(5-1),\qquad \int_5^1 f=-\int_1^5 f
$$

For the forward integral the bounds are $8$ and $12$. Reversing the limits negates the value, so the bounds are $-12$ and $-8$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先对正方向积分应用保序性，再整体取负。

**解答**

$$
\displaystyle 2(5-1)\le \int_1^5 f(x)\,dx\le3(5-1),\qquad \int_5^1 f=-\int_1^5 f
$$

正向积分的界为 $8$ 和 $12$。反向后积分取相反数，所以下界和上界为 $-12$ 和 $-8$。

</details>

</details>


<a id="definite-integral-average"></a>

#### The mean value theorem for integrals and the average value of a function / 积分中值定理与平均值

<!-- site:lesson {"id":"definite-integral-average","status":"deep","phase":4,"prerequisites":["definite-integral-bounds","continuity-intermediate-value"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compute the average value of a function and use the mean value theorem for integrals to locate a matching height.**

If you flattened a varying graph to a constant height while preserving its signed integral, the resulting height would be its average.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能求函数的平均值，并用积分中值定理找到取得这一高度的位置。**

把起伏的图像压平为恒定高度，同时保持带符号的积分不变，压平后的高度就是平均值。

</details>

<!-- site:block rule -->

##### Concepts and results

For $a<b$ and integrable $f$, define $f_{\mathrm{avg}}=\frac1{b-a}\int_a^b f(x)\,dx$. If $f$ is continuous on $[a,b]$, the mean value theorem for integrals gives a point $c\in[a,b]$ such that
$$
\int_a^b f(x)\,dx=f(c)(b-a).
$$
Continuity gives a minimum and maximum. The integral bounds put the average between them, and the intermediate value theorem supplies $c$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $a<b$ 且 $f$ 可积，定义 $f_{\mathrm{avg}}=\frac1{b-a}\int_a^b f(x)\,dx$。若 $f$ 在 $[a,b]$ 上连续，则积分中值定理给出一点 $c\in[a,b]$，使
$$
\int_a^b f(x)\,dx=f(c)(b-a).
$$
连续性保证能取得最小值和最大值。由积分的界，平均值介于两者之间，再由介值定理找到 $c$。

</details>

<!-- site:block steps -->

##### Worked example

On $[0,2]$, the height $f(x)=x$ gives a triangle whose base and height both equal $2$, so its integral is $2$. Divide by the interval length $2$ to get average value $1$. Solving $f(c)=1$ gives $c=1$. In a step function taking only $0$ and $2$ on equal halves, the average is also $1$, yet there is no point with that value. The continuity hypothesis explains the difference.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $[0,2]$ 上，$f(x)=x$ 与横轴围成底、高都为 $2$ 的三角形，积分为 $2$。除以区间长 $2$，平均值为 $1$。解 $f(c)=1$ 得 $c=1$。如果一个阶跃函数在等长的两半分别只取 $0$ 和 $2$，平均值也为 $1$，却没有一点取这个值。连续性条件解释了这个区别。

</details>

<!-- site:block check -->

##### Self-check

A continuous temperature ranges from $10$ to $18$ degrees. Could its average be $20$? If its average is $14$, must it reach $14$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一段时间内，连续变化的温度在 $10$ 到 $18$ 度之间。平均温度可能为 $20$ 度吗？若平均为 $14$ 度，是否有时刻达到 $14$ 度？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Bound the mean by constants and then invoke continuity in time.

**Solution**

$\displaystyle 10\le\frac1{b-a}\int_a^b T(t)\,dt\le18,\qquad b>a.$

The average cannot exceed $18$. If it equals $14$, the mean value theorem for integrals guarantees a time with temperature $14$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用常数界夹住平均值，再利用温度关于时间连续。

**解答**

$\displaystyle 10\le\frac1{b-a}\int_a^b T(t)\,dt\le18,\qquad b>a.$

平均值不能超过 $18$。若平均值为 $14$，积分中值定理保证有一个时刻的温度是 $14$。

</details>

</details>


<a id="section-5-2"></a>

## 5.2 The Fundamental Theorem of Calculus / 微积分基本定理


<a id="section-5-2-1"></a>

### 5.2.1 Fundamental Theorem of Calculus (Part I) / 微积分第一基本定理

<a id="ftc-accumulation"></a>

#### The derivative of an accumulation function (fundamental theorem of calculus, part I) / 变上限积分的导数（微积分基本定理第一部分）

<!-- site:lesson {"id":"ftc-accumulation","status":"deep","phase":4,"prerequisites":["definite-integral-bounds","derivative-definition"],"aliases":["Fundamental Theorem of Calculus, Part I","微积分第一基本定理"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to differentiate an accumulation function and explain why the derivative equals the current integrand.**

A running total changes by what is added in the newest time window. To find its instantaneous rate, shrink that window and inspect the average contribution per unit time.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能对累积函数求导，并说明为何导数等于当前点的被积函数值。**

累计总量的增量就是最近时段增加的量。要找瞬时变化率，就缩短这段时间，观察每单位时间平均增加多少。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $f$ is continuous on $[a,b]$, the accumulation function $A(x)=\int_a^x f(t)\,dt$ satisfies $A'(x)=f(x)$ at interior points. At included endpoints the analogous result is one-sided. The variable $t$ runs inside the integral. The endpoint $x$ determines how much is accumulated.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若 $f$ 在 $[a,b]$ 上连续，累积函数 $A(x)=\int_a^x f(t)\,dt$ 在内点满足 $A'(x)=f(x)$。在纳入区间的端点处，有对应的单侧结论。$t$ 是积分内部的变量，端点 $x$ 决定累计到哪里。

</details>

<!-- site:block proof -->

##### Justification

Additivity gives the difference quotient
$$
\frac{A(x+h)-A(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt.
$$
For either sign of $h$, this is the average over the interval between $x$ and $x+h$, because for negative $h$ both orientation and denominator change sign. It lies between the minimum and maximum of $f$ on the short interval. Continuity at $x$ forces both toward $f(x)$ as $h\to0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

由区间可加性，差商是
$$
\frac{A(x+h)-A(x)}{h}=\frac1h\int_x^{x+h}f(t)\,dt.
$$
无论 $h$ 正负，这都是 $x$ 和 $x+h$ 之间的平均值，因为 $h$ 为负时积分方向与分母同时变号。这个平均值夹在短区间上 $f$ 的最小值和最大值之间。在 $x$ 处的连续性使两者在 $h\to0$ 时都趋于 $f(x)$。

</details>

<!-- site:block steps -->

##### Worked example

Let $A(x)=\int_0^x(2+t)\,dt$ for $0\le x\le2$. To compute $A'(1)$, examine the change from $1$ to $1+h$, where $0<|h|<1$. The average of a linear function on an interval is the mean of its endpoint values. For $h<0$ the numerator and denominator both change sign. For either sign of $h$ we therefore have
$$
\frac{A(1+h)-A(1)}{h}
=\frac{1}{h}\int_1^{1+h}(2+t)\,dt
=\frac{3+(3+h)}{2}=3+\frac h2.
$$
The limit is $A'(1)=3$, which equals the integrand at $1$. The lower integration endpoint also fixes the initial value $A(0)=0$.
<!-- site:component
{"id":"ftc-short-window-average","kind":"interactive-plot","mount":"after-current-paragraph","data":{"function":"2+t","base":1,"hOptions":[-0.8,-0.4,-0.1,0.1,0.4,0.8],"initialH":0.8,"quotient":"3+h/2","limit":3},"behavior":["Shade the interval between 1 and 1+h and label its orientation, including negative h. Report the positive-width average 3+h/2 and compare it with 3.","Provide a keyboard-operated h selector and exclude zero."],"a11y":{"en":"The average on either short interval tends to 3 as h approaches zero.","zh":"无论从哪侧缩短区间，h 趋于零时平均高度都趋于 3。"},"fallback":{"en":"Show h=-0.4 and h=0.4 with average heights 2.8 and 3.2.","zh":"展示 h=-0.4 与 h=0.4 对应的平均高度 2.8 与 3.2。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $0\le x\le2$ 时 $A(x)=\int_0^x(2+t)\,dt$。为求 $A'(1)$，考察 $1$ 到 $1+h$ 的增量，其中 $0<|h|<1$。一次函数在区间上的平均值等于两端函数值的算术平均。对于 $h<0$，积分方向与分母同时改变符号，仍有
$$
\frac{A(1+h)-A(1)}{h}
=\frac{1}{h}\int_1^{1+h}(2+t)\,dt
=\frac{3+(3+h)}{2}=3+\frac h2.
$$
令 $h\to0$，得 $A'(1)=3$，恰为被积函数在 $1$ 处的值。积分下限还确定了初始值 $A(0)=0$。

</details>

<!-- site:block check -->

##### Self-check

Differentiate $B(x)=\int_0^x e^{-t^2}\,dt$ at $x=2$. Which value of the integrand is needed?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $B(x)=\int_0^x e^{-t^2}\,dt$ 在 $x=2$ 处的导数。需要被积函数在哪一点的值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the change as an integral over a short interval and take its average using continuity.

**Solution**

$$
\displaystyle\frac{B(2+h)-B(2)}{h}=\frac1h\int_2^{2+h}e^{-t^2}\,dt\longrightarrow e^{-2^2}
$$

Use the height at the current endpoint $t=2$, giving $B'(2)=e^{-4}$. The integral can stay in its original form.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把积分增量写成当前端点附近的短区间积分，并用连续性取极限。

**解答**

$$
\displaystyle\frac{B(2+h)-B(2)}{h}=\frac1h\int_2^{2+h}e^{-t^2}\,dt\longrightarrow e^{-2^2}
$$

取当前端点 $t=2$ 的高度，得 $B'(2)=e^{-4}$。积分本身可以保留原式。

</details>

</details>


<a id="ftc-variable-endpoints"></a>

#### Differentiating integrals with variable endpoints / 变限积分求导

<!-- site:lesson {"id":"ftc-variable-endpoints","status":"deep","phase":4,"prerequisites":["ftc-accumulation","derivative-chain-rule"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to differentiate an integral with two moving boundaries and get the sign of each boundary contribution right.**

As the right edge moves right, it adds a strip. As the left edge moves right, it removes a strip. The two edges can also move at different rates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能对两个积分限都在变化的积分求导，并正确判断每个边界贡献的符号。**

右边界右移时，积分区间增加一条薄带。左边界右移时，区间失去一条薄带。两边移动的速度也可能不同。

</details>

<!-- site:block rule -->

##### Concepts and results

If $f$ is continuous on an interval containing both endpoints and $u,v$ are differentiable, use a fixed anchor and write the integral as $A(v(x))-A(u(x))$. Part I of the fundamental theorem of calculus and the chain rule give
$$
\frac{d}{dx}\int_{u(x)}^{v(x)}f(t)\,dt
=f(v(x))v'(x)-f(u(x))u'(x).
$$
The integrand here depends on $t$ alone. If it also explicitly depends on $x$, there may be an additional contribution from the interior.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $f$ 在包含两端的区间上连续，且 $u,v$ 可导，先选定一个固定起点，把积分写成 $A(v(x))-A(u(x))$。微积分第一基本定理和链式法则给出
$$
\frac{d}{dx}\int_{u(x)}^{v(x)}f(t)\,dt
=f(v(x))v'(x)-f(u(x))u'(x).
$$
这里的被积函数只依赖 $t$。若它还显含 $x$，区间内部也可能产生额外贡献。

</details>

<!-- site:block steps -->

##### Worked example

Differentiate $\int_x^{x^2}(1+t)\,dt$. The upper height is $1+x^2$ and the upper speed is $2x$. The lower height is $1+x$ and the lower speed is $1$. Hence the derivative is $2x(1+x^2)-(1+x)$. At $x=1$ the integral itself is zero because the two endpoints coincide, but the derivative is $2$ because the endpoints have different speeds.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int_x^{x^2}(1+t)\,dt$ 的导数。上端高度为 $1+x^2$，端点速度为 $2x$。下端高度为 $1+x$，速度为 $1$。因此导数是 $2x(1+x^2)-(1+x)$。在 $x=1$ 处，两端重合，积分本身为零。但两个端点速度不同，因此导数为 $2$。

</details>

<!-- site:block check -->

##### Self-check

Differentiate $\int_{\sin x}^{2}e^t\,dt$. Which endpoint contributes zero to the derivative?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int_{\sin x}^{2}e^t\,dt$ 的导数。哪一项为零？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the integral as a difference of endpoint antiderivative values and apply the chain rule.

**Solution**

$\displaystyle\frac{d}{dx}(e^2-e^{\sin x})=0-e^{\sin x}\cos x.$

The upper endpoint is constant, so its term vanishes. The lower endpoint gives $-e^{\sin x}\cos x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

写作原函数在两端的值之差，再对两项用链式法则。

**解答**

$\displaystyle\frac{d}{dx}(e^2-e^{\sin x})=0-e^{\sin x}\cos x.$

上端固定，其贡献为零。下端项为 $-e^{\sin x}\cos x$。

</details>

</details>


<a id="section-5-2-2"></a>

### 5.2.2 Fundamental Theorem of Calculus (Part II) / 微积分第二基本定理

<a id="ftc-evaluation"></a>

#### The Newton–Leibniz formula (fundamental theorem of calculus, part II) / 牛顿–莱布尼茨公式（微积分基本定理第二部分）

<!-- site:lesson {"id":"ftc-evaluation","status":"deep","phase":4,"prerequisites":["ftc-accumulation","integral-antiderivative"],"aliases":["Fundamental Theorem of Calculus, Part II","微积分第二基本定理"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to evaluate a definite integral from any antiderivative and explain why the integration constant disappears.**

A starting reading and an ending reading are enough to determine the change when you know the function that records accumulation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用任一原函数计算定积分，并解释积分常数为何会消去。**

如果知道记录累积量的函数，就可以用起点和终点的读数求出变化量。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $f$ is continuous on $[a,b]$ and $F$ is an antiderivative there, the Newton–Leibniz formula is
$$
\int_a^b f(x)\,dx=F(b)-F(a)=\bigl[F(x)\bigr]_a^b.
$$
The accumulation function starting at $a$ has derivative $f$ and value zero at $a$. It differs from $F$ by the constant $-F(a)$. This proves the formula and shows why adding the same constant at both endpoints changes nothing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若 $f$ 在 $[a,b]$ 上连续，且 $F$ 是这个区间上的一个原函数，牛顿–莱布尼茨公式为
$$
\int_a^b f(x)\,dx=F(b)-F(a)=\bigl[F(x)\bigr]_a^b.
$$
从 $a$ 开始的累积函数导数为 $f$，在 $a$ 的值为零。它与 $F$ 相差常数 $-F(a)$。这就证明了公式，也说明了为什么两端加同一个常数不会改变结果。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int_1^3(2x-1)\,dx$. An antiderivative is $F(x)=x^2-x$. At the two endpoints it gives $F(3)=6$ and $F(1)=0$, so the integral is $6$. The average height is $3$, and the width is $2$, which confirms the result. When a denominator vanishes inside an interval, check for an improper integral before using endpoint subtraction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int_1^3(2x-1)\,dx$。一个原函数为 $F(x)=x^2-x$。代入两端得到 $F(3)=6$、$F(1)=0$，所以积分为 $6$。平均高度为 $3$，区间宽度为 $2$，与结果相符。若分母在区间内部为零，要先判断是否涉及反常积分，再考虑端点相减。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int_2^1 3x^2\,dx$ and explain the sign.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int_2^1 3x^2\,dx$，并说明结果的符号。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Evaluate an antiderivative in the endpoint order given in the problem.

**Solution**

$\displaystyle \left[x^3\right]_2^1=1^3-2^3=-(2^3-1^3).$

An antiderivative is $x^3$, so $1^3-2^3=-7$. The original integrand is positive on the interval and the limits are reversed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按题中给定的上下限顺序代入原函数。

**解答**

$\displaystyle \left[x^3\right]_2^1=1^3-2^3=-(2^3-1^3).$

原函数可取 $x^3$，所以 $1^3-2^3=-7$。被积函数在区间上为正，但积分限方向反了。

</details>

</details>


<a id="section-5-3"></a>

## 5.3 Substitution and Integration by Parts for Definite Integrals / 定积分的换元法与分部积分法


<a id="section-5-3-1"></a>

### 5.3.1 Substitution in Definite Integrals / 定积分的换元法

<a id="definite-integral-substitution"></a>

#### Substitution and change of limits in definite integrals / 定积分换元法与积分限的变换

<!-- site:lesson {"id":"definite-integral-substitution","status":"deep","phase":4,"prerequisites":["integral-first-substitution","ftc-evaluation"],"aliases":["Substitution with transformed limits","定积分换元与换上下限"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to change the integrand and the limits together, including when the new limits reverse direction.**

After replacing $x$ by a new coordinate, the old limit values belong to the old coordinate system. Translate both ends before evaluating.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能同时换掉被积函数和积分限，包括新积分限方向反转的情形。**

把 $x$ 换成新坐标后，原来的端点数值仍属于旧坐标系。计算前要将两个端点一并换算。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

Let $g$ be continuously differentiable on $[a,b]$ and $f$ continuous on an interval containing the range of $g$. Then
$$
\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)} f(u)\,du.
$$
If $F$ is an antiderivative of $f$, both sides equal $F(g(b))-F(g(a))$. This version does not require $g$ to be one-to-one. If you instead use an inverse to make the substitution, check the chosen branch.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

设 $g$ 在 $[a,b]$ 上连续可导，$f$ 在包含 $g$ 值域的区间上连续。则
$$
\int_a^b f(g(x))g'(x)\,dx=\int_{g(a)}^{g(b)} f(u)\,du.
$$
若 $F$ 为 $f$ 的一个原函数，两边都等于 $F(g(b))-F(g(a))$。这一形式不要求 $g$ 一一对应。若改用反函数换元，则要核对所选分支。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int_0^1 2x(1-x^2)^2\,dx$. Set $u=1-x^2$, so $2x\,dx=-du$. The new endpoints are $1$ to $0$. Therefore
$$
-\int_1^0 u^2\,du=\int_0^1u^2\,du=\frac13.
$$
The two minus signs arise from different facts: the differential and the reversed orientation. The original integrand is nonnegative, so the final sign is plausible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int_0^1 2x(1-x^2)^2\,dx$。令 $u=1-x^2$，则 $2x\,dx=-du$。新积分限从 $1$ 到 $0$。因此
$$
-\int_1^0 u^2\,du=\int_0^1u^2\,du=\frac13.
$$
两个负号来自两件不同的事：微分换算和积分方向反转。原被积函数非负，因此结果的符号合理。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int_0^2 2x e^{x^2}\,dx$ with $u=x^2$. What are the transformed limits of integration?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用 $u=x^2$ 求 $\int_0^2 2x e^{x^2}\,dx$。新端点是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Map both endpoints into the new variable and evaluate entirely in that variable.

**Solution**

$$
x=0\Rightarrow u=0,\quad x=2\Rightarrow u=4,\qquad [e^u]_0^4=e^4-e^0
$$

They are $0$ and $4$, and $du=2x\,dx$. The answer is $\int_0^4e^u\,du=e^4-1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

根据两个旧端点计算新变量的取值，积分全程使用同一变量。

**解答**

$$
x=0\Rightarrow u=0,\quad x=2\Rightarrow u=4,\qquad [e^u]_0^4=e^4-e^0
$$

新端点为 $0$ 和 $4$，且 $du=2x\,dx$。结果为 $\int_0^4e^u\,du=e^4-1$。

</details>

</details>


<a id="section-5-3-2"></a>

### 5.3.2 Integration by Parts in Definite Integrals / 定积分的分部积分法

<a id="definite-integral-parts"></a>

#### Integration by parts with endpoint terms / 定积分分部积分与边界项

<!-- site:lesson {"id":"definite-integral-parts","status":"deep","phase":4,"prerequisites":["integral-by-parts","ftc-evaluation"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose an integration-by-parts split and evaluate the boundary term at both endpoints.**

The same choice that simplifies an indefinite integral helps for a definite one. Now the product term also makes a measurable contribution from the two ends.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选择分部积分的拆法，并计算乘积在两端的边界贡献。**

用在不定积分上的简化选择，在定积分中仍然有效。现在还要算清乘积项在两端带来的贡献。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

For continuously differentiable $u,v$ on $[a,b]$, integrate the product derivative and apply endpoint evaluation:
$$
\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^b v(x)u'(x)\,dx.
$$
Choose $v'$ so you can find $v$, and choose $u$ so the new integrand simplifies. Only the boundary term is evaluated with the bracket.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

若 $u,v$ 在 $[a,b]$ 上连续可导，对乘积求导式积分，再用端点相减：
$$
\int_a^b u(x)v'(x)\,dx=[u(x)v(x)]_a^b-\int_a^b v(x)u'(x)\,dx.
$$
选 $v'$ 时要便于求 $v$，选 $u$ 时要使新被积函数变简单。方括号只用于求边界项。

</details>

<!-- site:block steps -->

##### Worked example

For $\int_0^1 xe^x\,dx$, use $u=x$ and $v'=e^x$. Then $v=e^x$ and $u'=1$. The boundary product gives $e-0=e$ and the remaining integral is $e-1$. Hence the difference is $1$. The lower product happens to vanish because of its factor $x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int_0^1 xe^x\,dx$，取 $u=x$、$v'=e^x$。则 $v=e^x$、$u'=1$。边界乘积为 $e-0=e$，剩余积分为 $e-1$，相减得 $1$。下端乘积由于含有因子 $x$，恰好为零。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int_1^e\ln x\,dx$ using integration by parts. What remains after the split?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用分部积分求 $\int_1^e\ln x\,dx$。拆开后剩下哪个积分？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate the logarithm and integrate the constant factor.

**Solution**

$$
\displaystyle u=\ln x,\quad du=\frac{dx}{x},\quad dv=dx,\quad v=x,\quad [x\ln x]_1^e=e-0
$$

Take $u=\ln x$ and $v'=1$. Then $vu'=1$, and the result is $[x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)=1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把难以直接积分的对数留给微分，把常数函数留给积分。

**解答**

$$
\displaystyle u=\ln x,\quad du=\frac{dx}{x},\quad dv=dx,\quad v=x,\quad [x\ln x]_1^e=e-0
$$

取 $u=\ln x$、$v'=1$。则 $vu'=1$，结果为 $[x\ln x]_1^e-\int_1^e1\,dx=e-(e-1)=1$。

</details>

</details>


<a id="section-5-4"></a>

## 5.4 Applications of Definite Integrals / 定积分的应用


<a id="section-5-4-1"></a>

### 5.4.1 Setting Up Definite Integrals Using Differential Elements / 建立积分表达式的微元法

<a id="integral-element-method"></a>

#### Setting up a definite integral using a differential element / 用微元建立积分

<!-- site:lesson {"id":"integral-element-method","status":"deep","phase":4,"prerequisites":["definite-integral-accumulation","definite-integral-riemann"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to build an integral from a local contribution, its width, and the range of the coordinate.**

When a wire is thicker at one end, the mass of a short piece depends on where it is cut. Begin by asking what one piece contributes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据局部贡献、小段宽度和坐标范围建立积分。**

如果一根细杆的一端更粗，短段的质量就取决于截在哪里。先想清楚一小段贡献多少。

</details>

<!-- site:block rule -->

##### Concepts and results

Choose a coordinate $x$ that indexes the pieces once and determine its bounds. For each short piece, identify a contribution per unit $x$, say $q(x)$. Its approximate contribution is $q(x)\Delta x$. If $q$ is integrable and the sum of approximation errors tends to zero as the mesh shrinks, the total is $\int_a^b q(x)\,dx$. Check units by multiplying the density of contribution by the unit of the coordinate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

选择使每块恰好计入一次的坐标 $x$，确定它的上下限。对每个小段，找出每单位 $x$ 的贡献 $q(x)$，于是这一段近似贡献 $q(x)\Delta x$。若 $q$ 可积且网格细化时近似误差之和趋于零，总量就是 $\int_a^b q(x)\,dx$。将单位坐标的贡献乘以坐标单位，核对所得单位是否正确。

</details>

<!-- site:block steps -->

##### Worked example

Measure $x$ in meters from the left end of a $2$-meter wire. Its linear density is $\lambda(x)=1+x$ kilograms per meter, with the coefficients chosen in these units. A piece near $x$ contributes mass $dm=(1+x)\,dx$. This gives $\int_0^2(1+x)\,dx=4$ kilograms. Each piece is indexed once, and the density and width combine to give kilograms.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

从一根长 $2$ 米细杆的左端量起，以米为单位取坐标 $x$。线密度为 $\lambda(x)=1+x$ 千克每米，其中系数按该单位选定。$x$ 附近的小段质量为 $dm=(1+x)\,dx$，所以总质量为 $\int_0^2(1+x)\,dx=4$ 千克。每段计入一次，线密度乘宽的单位是千克。

</details>

<!-- site:block check -->

##### Self-check

For a wire on $[0,3]$ with constant linear density $2$ kilograms per meter, write the element and calculate the mass.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $[0,3]$ 上线密度恒为 $2$ 千克每米的细杆，写出质量微元并求总质量。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Multiply mass per unit length by a length element and sum along the rod.

**Solution**

$$
\displaystyle [\mathrm{kg/m}]\,[\mathrm m]=[\mathrm{kg}],\qquad m=\int_0^3dm=\left[2x\right]_0^3
$$

The element is $dm=2\,dx$ and the mass is $\int_0^3 2\,dx=6$ kilograms.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把单位长度的质量乘长度微元，再沿全杆累加。

**解答**

$$
\displaystyle [\mathrm{kg/m}]\,[\mathrm m]=[\mathrm{kg}],\qquad m=\int_0^3dm=\left[2x\right]_0^3
$$

质量微元为 $dm=2\,dx$，总质量为 $\int_0^3 2\,dx=6$ 千克。

</details>

</details>


<a id="section-5-4-2"></a>

### 5.4.2 Area of a Plane Region / 平面图形的面积

<a id="area-between-curves"></a>

#### Area between Cartesian curves / 直角坐标下的曲线间面积

<!-- site:lesson {"id":"area-between-curves","status":"deep","phase":4,"prerequisites":["integral-element-method","definite-integral-signed-area"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to find the limits and choose slice boundaries for the area between two graphs.**

The height of a vertical strip is the distance between the graphs at that input. The only time a single subtraction works across the whole region is when the same curve stays on top.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能确定积分限，并为两条曲线之间的区域选出薄条边界。**

竖直薄条的高度是在这个横坐标处两条曲线之间的距离。只有同一条曲线始终在上方时，才能在整个区域内使用同一个减法。

</details>

<!-- site:block rule -->

##### Concepts and results

At each $x$, vertical strips give $\int_a^b(\text{top}-\text{bottom})\,dx$. Horizontal strips use $\int_c^d(\text{right}-\text{left})\,dy$. Find intersections to identify the bounds or possible boundary changes. Check the order on each piece before writing the integrand.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对每个 $x$ 取竖直薄条，面积为 $\int_a^b(\text{上边界}-\text{下边界})\,dx$，即上减下。若取水平薄条，面积为 $\int_c^d(\text{右边界}-\text{左边界})\,dy$，即右减左。求交点确定边界或发现哪里可能换边，并在每段核对次序后再写被积函数。

</details>

<!-- site:block steps -->

##### Worked example

For the region enclosed by $y=x$ and $y=x^2$, solve $x=x^2$ to get $0$ and $1$. Testing $x=1/2$ and using $x(1-x)\ge0$ on the interval identify the line as the upper curve. Hence
$$
A=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16.
$$
For horizontal strips, the line gives the left edge $x=y$ and the parabola gives the right edge $x=\sqrt y$. Thus $\int_0^1(\sqrt y-y)\,dy$ also yields $1/6$.
<!-- site:component
{"id":"area-slice-direction","kind":"interactive-plot","mount":"after-current-paragraph","data":{"curves":["y=x","y=x^2"],"intersection":[[0,0],[1,1]],"directions":["vertical","horizontal"],"initialCoordinate":0.5,"area":0.16666666666666666},"behavior":["Shade the same region for both directions. Show strip endpoints, order, and chosen variable with a keyboard-operable switch and slider.","Show vertical length x-x^2 or horizontal length sqrt(y)-y without changing the shaded region."],"a11y":{"en":"The vertical strip runs from parabola to line. The horizontal strip runs from line to parabola.","zh":"竖直薄条从抛物线到直线，水平薄条从直线到抛物线。"},"fallback":{"en":"Place one labeled vertical strip and one labeled horizontal strip in two versions of the same plot.","zh":"用同一区域的两幅图分别标出一条竖直薄条和一条水平薄条。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $y=x$ 和 $y=x^2$ 围成的区域面积。由 $x=x^2$ 得交点横坐标 $0$ 和 $1$。代入 $x=1/2$，再由该区间上 $x(1-x)\ge0$，可判断直线在上。故
$$
A=\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16.
$$
若用水平薄条，直线给左边界 $x=y$，抛物线给右边界 $x=\sqrt y$，所以 $\int_0^1(\sqrt y-y)\,dy$ 也得到 $1/6$。

</details>

<!-- site:block check -->

##### Self-check

Use vertical strips to express the area between $y=x$ and the $x$-axis on $[-1,2]$ as the sum of two integrals. Why is the split necessary?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $[-1,2]$ 上 $y=x$ 与 $y=0$ 之间的面积，把竖直薄条积分写成两段。为什么要分段？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Locate the crossing and subtract the lower graph from the upper on each piece.

**Solution**

$$
\displaystyle \left[-x^2/2\right]_{-1}^0+\left[x^2/2\right]_0^2=\frac12+2
$$

The top curve changes at $0$. The area is $\int_{-1}^0(-x)\,dx+\int_0^2x\,dx=5/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先找两条曲线的交点，再分别写出各段的上界减下界。

**解答**

$$
\displaystyle \left[-x^2/2\right]_{-1}^0+\left[x^2/2\right]_0^2=\frac12+2
$$

在 $0$ 处，上方曲线发生变化。面积为 $\int_{-1}^0(-x)\,dx+\int_0^2x\,dx=5/2$。

</details>

</details>


<a id="area-polar"></a>

#### Area in polar coordinates / 极坐标下的面积

<!-- site:lesson {"id":"area-polar","status":"deep","phase":4,"prerequisites":["integral-element-method","area-between-curves"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose an angular interval and integrate the area swept between two polar boundaries.**

For a region organized around a point, thin sectors may describe its shape more simply than vertical strips.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选择角度范围，并对两条极坐标边界之间扫出的面积积分。**

如果区域的形状围绕某个中心组织，用薄扇形描述它可能比用竖直薄条更简单。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

Use radians. If each ray between $\alpha$ and $\beta$ meets the region along radii from $r_{\mathrm{in}}$ to $r_{\mathrm{out}}$, where $0\le r_{\mathrm{in}}\le r_{\mathrm{out}}$, and the region is covered once, then
$$
A=\frac12\int_\alpha^\beta(r_{\mathrm{out}}^2-r_{\mathrm{in}}^2)\,d\theta.
$$
A sector of radius $r$ and small angle $\Delta\theta$ has area $r^2\Delta\theta/2$. Subtract the inner sector. If a polar equation uses a negative radius, identify the actual ray before choosing limits.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

角度用弧度。若从 $\alpha$ 到 $\beta$ 的各条射线与区域相交于 $r_{\mathrm{in}}$ 到 $r_{\mathrm{out}}$，其中 $0\le r_{\mathrm{in}}\le r_{\mathrm{out}}$，而且区域只被扫过一次，则
$$
A=\frac12\int_\alpha^\beta(r_{\mathrm{out}}^2-r_{\mathrm{in}}^2)\,d\theta.
$$
半径为 $r$、小角度为 $\Delta\theta$ 的扇形面积为 $r^2\Delta\theta/2$，再减去内扇形。若极坐标方程允许负半径，要先确认它实际画在哪条射线上，再选积分限。

</details>

<!-- site:block steps -->

##### Worked example

Find the area of a quarter annulus with radii $1$ and $2$. Between $\theta=0$ and $\theta=\pi/2$, each ray runs through the annulus from $1$ to $2$. The area is $\frac12\int_0^{\pi/2}(4-1)\,d\theta=3\pi/4$. It agrees with one quarter of the difference of the two disk areas. Squaring the difference of radii would describe a sector of radius $1$ and would give a different answer.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求内外半径为 $1$、$2$ 的四分之一圆环面积。从 $\theta=0$ 到 $\theta=\pi/2$，每条射线在圆环内的半径从 $1$ 到 $2$。面积为 $\frac12\int_0^{\pi/2}(4-1)\,d\theta=3\pi/4$，与两个圆盘面积之差的四分之一一致。如果先减半径再平方，算的将是半径为 $1$ 的扇形，结果会不同。

</details>

<!-- site:block check -->

##### Self-check

Find the area between $r=0$ and $r=3$ over an angular span $\pi/3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在角度跨度为 $\pi/3$ 的范围内，求 $r=0$ 与 $r=3$ 之间的面积。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Subtract the inner sector from the outer sector, measuring the angle in radians.

**Solution**

$$
\displaystyle A=\int_\alpha^{\alpha+\pi/3}\frac{3^2-0^2}{2}\,d\theta
$$

The squared outer and inner radii are $9$ and $0$, respectively. The result is $\frac12\cdot9\cdot\pi/3=3\pi/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将区域当作外扇形减去内扇形，以弧度衡量开角。

**解答**

$$
\displaystyle A=\int_\alpha^{\alpha+\pi/3}\frac{3^2-0^2}{2}\,d\theta
$$

外半径平方是 $9$，内半径平方是 $0$，所以结果为 $\frac12\cdot9\cdot\pi/3=3\pi/2$。

</details>

</details>


<a id="section-5-4-3"></a>

### 5.4.3 Arc Length of a Plane Curve / 曲线的弧长

<a id="arc-length"></a>

#### Arc length in Cartesian, parametric, and polar forms / 直角坐标、参数方程与极坐标的弧长

<!-- site:lesson {"id":"arc-length","status":"deep","phase":4,"prerequisites":["integral-element-method","derivative-parametric","derivative-polar"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a Cartesian, parametric, or polar length formula from the way a curve is described.**

Approximate a curve by straight chords. The Pythagorean theorem gives each chord length from its two coordinate changes. As the chords shrink, the length element uses the two coordinate derivatives.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据曲线的表示方式选择直角坐标、参数方程或极坐标弧长公式。**

用一串短弦近似曲线。每条弦的长度可由两个坐标增量通过勾股定理求得。弦不断缩短时，弧长微元可由两个坐标导数表示。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

For a continuously differentiable parametrization $(x(t),y(t))$, integrate its speed $\sqrt{x'(t)^2+y'(t)^2}$ over an increasing parameter interval. For $y=f(x)$ take $x$ itself as parameter. For polar $r=r(\theta)$ differentiate $x=r\cos\theta$ and $y=r\sin\theta$. On adding the two squares, cross terms cancel. The length elements are
$$
ds=\sqrt{1+f'(x)^2}\,dx,\qquad ds=\sqrt{x'(t)^2+y'(t)^2}\,dt,\qquad
ds=\sqrt{r^2+r'^2}\,d\theta .
$$
Take a range that traces the desired arc once when finding the geometric length. Repeated tracing contributes length on each traversal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

对连续可导的参数曲线 $(x(t),y(t))$，在参数递增的区间上累加速率 $\sqrt{x'(t)^2+y'(t)^2}$。对 $y=f(x)$，直接把 $x$ 当参数。对极坐标式 $r=r(\theta)$，分别对 $x=r\cos\theta$、$y=r\sin\theta$ 求导，两平方相加时交叉项抵消。弧长微元分别为
$$
ds=\sqrt{1+f'(x)^2}\,dx,\qquad ds=\sqrt{x'(t)^2+y'(t)^2}\,dt,\qquad
ds=\sqrt{r^2+r'^2}\,d\theta .
$$
求几何弧长时，应选恰好遍历目标弧段一次的参数范围。若重复遍历，每次都会计入长度。

</details>

<!-- site:block steps -->

##### Worked example

For the path $(3\cos t,3\sin t)$ with $0\le t\le\pi/2$, the speed simplifies to $\sqrt{9\sin^2t+9\cos^2t}=3$. Thus the length is $3\pi/2$. In polar form, the same curve has $r=3$ and $r'=0$, which also gives rate $3$ per radian.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $0\le t\le\pi/2$ 的路径 $(3\cos t,3\sin t)$，速率化为 $\sqrt{9\sin^2t+9\cos^2t}=3$，所以弧长为 $3\pi/2$。用极坐标表示同一曲线，有 $r=3$、$r'=0$，同样得到每弧度长度为 $3$。

</details>

<!-- site:block check -->

##### Self-check

Find the length of $y=2x$ on $0\le x\le3$ and compare it with the straight-line distance between its endpoints.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $0\le x\le3$ 上 $y=2x$ 的长度，并同端点间直线距离比较。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compute the arc length element and cross-check against the displacement vector.

**Solution**

$$
\displaystyle (0,0)\longrightarrow(3,6),\qquad L=\int_0^3\sqrt{1+(2)^2}\,dx
$$

The element is $\sqrt{1+2^2}\,dx=\sqrt5\,dx$, giving $3\sqrt5$. The straight-line distance is $\sqrt{3^2+6^2}=3\sqrt5$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

求导以确定弧长微元，再由位移向量独立校验。

**解答**

$$
\displaystyle (0,0)\longrightarrow(3,6),\qquad L=\int_0^3\sqrt{1+(2)^2}\,dx
$$

弧长微元为 $\sqrt{1+2^2}\,dx=\sqrt5\,dx$，积分得 $3\sqrt5$。端点直线距离为 $\sqrt{3^2+6^2}=3\sqrt5$。

</details>

</details>


<a id="section-5-4-4"></a>

### 5.4.4 Volume of a Solid / 立体的体积

<a id="volume-cross-sections"></a>

#### Volumes by cross-sections, washers, and cylindrical shells / 截面法、圆环法与壳层法求体积

<!-- site:lesson {"id":"volume-cross-sections","status":"deep","phase":4,"prerequisites":["integral-element-method","area-between-curves"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose cross sections, washers, or shells, and explain the geometric dimensions in your volume integral.**

A thin slice of a solid has approximately its cross-sectional area times its thickness. Rotating a region lets you describe the same solid by different slices.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选择截面法、圆环法或壳层法，并说明体积积分里每个长度的几何含义。**

立体的薄片体积近似等于截面积乘厚度。由平面区域旋转所得的立体，可以用不同方向的薄片来描述。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

For a solid with integrable perpendicular cross-sectional area $A(x)$, use $V=\int_a^b A(x)\,dx$. For a washer, the area is $\pi(R^2-r^2)$, where $R,r$ are distances to the axis and $r=0$ gives a disk. A cylindrical shell of radius $\rho$ and height $H$ contributes $2\pi\rho H\,d\rho$ when radial layers cover the solid once. Compute height from the length of the slice parallel to the axis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

若立体垂直于横轴的截面积 $A(x)$ 可积，用 $V=\int_a^b A(x)\,dx$。圆环面积为 $\pi(R^2-r^2)$，其中 $R,r$ 是到轴的距离，$r=0$ 时为圆盘。若各径向层将立体覆盖一次，半径为 $\rho$、高为 $H$ 的圆柱壳贡献 $2\pi\rho H\,d\rho$。壳高取平行于旋转轴的薄条长度。

</details>

<!-- site:block steps -->

##### Worked example

Rotate the region under $y=x$ on $0\le x\le1$ around the $x$-axis. A perpendicular disk has radius $x$, giving $\int_0^1\pi x^2\,dx=\pi/3$. A horizontal strip at $y=\rho$ runs from $x=\rho$ to $x=1$, giving shell height $1-\rho$. The shell integral agrees:
$$
2\pi\int_0^1\rho(1-\rho)\,d\rho=\frac{\pi}{3}.
$$
If the axis is shifted, redraw the slice and measure both radii from the new axis before squaring.
<!-- site:component
{"id":"disk-versus-shell-slices","kind":"annotated-plot","mount":"after-current-paragraph","data":{"region":{"x":[0,1],"yMin":0,"yMax":"x"},"axis":"y=0","diskAt":0.65,"shellAt":0.35,"volume":"pi/3"},"behavior":["Use two diagrams at the same scale: a vertical segment for the disk radius and a horizontal segment for the shell height. Mark the axis, the radius, and the direction of thickness.","If showing a rotated solid, pair it with these two planar diagrams."],"a11y":{"en":"A vertical strip gives a disk of radius x. A horizontal strip at radius rho has height one minus rho.","zh":"竖直薄条形成半径为 x 的圆盘。半径 rho 处的水平薄条形成高为 1−rho 的圆柱壳。"},"fallback":{"en":"Use the two labeled planar slices plus their volume elements.","zh":"使用两种带标记的平面薄条，并列出各自的体积微元。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

将 $0\le x\le1$ 上 $y=x$ 下方的区域绕 $x$ 轴旋转。垂直截面的圆盘半径为 $x$，算得 $\int_0^1\pi x^2\,dx=\pi/3$。在 $y=\rho$ 处的水平薄条从 $x=\rho$ 到 $x=1$，壳高为 $1-\rho$。壳层积分也给出同一结果：
$$
2\pi\int_0^1\rho(1-\rho)\,d\rho=\frac{\pi}{3}.
$$
若旋转轴平移了，重新画出薄条，从新轴量出两个半径再平方。

</details>

<!-- site:block check -->

##### Self-check

Revolve the rectangular region $0\le x\le3$, $1\le y\le2$ about the $x$-axis. Find the cross-sectional area of a washer and the volume of the solid.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将 $0\le x\le3$ 内的区域 $1\le y\le2$ 绕 $x$ 轴旋转，求圆环截面积和体积。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Slice perpendicular to the rotation axis and identify the washer’s inner and outer radii.

**Solution**

$$
\displaystyle dV=\pi(R^2-r^2)\,dx,\quad R=2,\ r=1,\quad V=\int_0^3 3\pi\,dx
$$

The washer area is $\pi(2^2-1^2)=3\pi$ at every $x$. Multiplying by length $3$ gives volume $9\pi$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在垂直于旋转轴的平面切出圆环，分别确定内外半径。

**解答**

$$
\displaystyle dV=\pi(R^2-r^2)\,dx,\quad R=2,\ r=1,\quad V=\int_0^3 3\pi\,dx
$$

每个 $x$ 的圆环面积为 $\pi(2^2-1^2)=3\pi$。乘以长度 $3$，体积为 $9\pi$。

</details>

</details>


<a id="section-5-4-5"></a>

### 5.4.5 Applications of Definite Integrals in Physics / 定积分在物理中的应用

<a id="integral-work"></a>

#### Work done by a variable force / 变力做功

<!-- site:lesson {"id":"integral-work","status":"deep","phase":4,"prerequisites":["integral-element-method","ftc-evaluation"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to integrate a varying force along a line and identify force and distance in a lifting model.**

A stretched spring pulls harder as you move it farther. Multiplying the final force by the entire distance counts that final force at every point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能沿直线对变力积分求功，并能在提升模型里识别力和距离。**

弹簧越拉越长时，拉力通常越大。若用末端的力乘全程距离，就等于把每个位置的力都当成了末端的力。

</details>

<!-- site:block rule -->

##### Concepts and results

For motion from $a$ to $b$ along a coordinate axis, let $F(x)$ be the signed component of force in the positive coordinate direction. Then the work is $W=\int_a^b F(x)\,dx$. For pumping, index water slices by height and multiply each slice's weight by its own vertical lifting distance before integrating. In SI units, one newton-meter of work is one joule.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

沿坐标轴从 $a$ 到 $b$ 运动时，令 $F(x)$ 为沿坐标正方向的带符号力分量，则功为 $W=\int_a^b F(x)\,dx$。抽水时，按高度给水层编号，在积分前用各层重量乘各自需要提升的竖直距离。在国际单位制中，力乘距离的单位是焦耳。

</details>

<!-- site:block steps -->

##### Worked example

For a spring with force constant $k>0$, a slow external pull balancing its restoring force has $F(x)=kx$ for extension $x\ge0$. Stretching from $0$ to $d$ takes $\int_0^d kx\,dx=kd^2/2$ units of external work. The spring itself exerts $-kx$ and does $-kd^2/2$ work over the same displacement. Self-check the first number as the area under a force–extension line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对劲度系数 $k>0$ 的弹簧，从零缓慢拉长时，平衡回复力的外力为 $F(x)=kx$，其中伸长量 $x\ge0$。从 $0$ 拉到 $d$，外力做功 $\int_0^d kx\,dx=kd^2/2$。弹簧自身的力为 $-kx$，在同一位移上做功 $-kd^2/2$。第一个结果还可用力与伸长量图像下的面积核对。

</details>

<!-- site:block check -->

##### Self-check

A water slice at height $y$ must reach an outlet at height $3$. If its weight element is $20\,dy$ newtons for $0\le y\le2$, give the work integral and value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

高度 $y$ 的水层要提升到高度 $3$ 的出口。若 $0\le y\le2$ 上水层的重量微元为 $20\,dy$ 牛顿，写出功的积分并计算。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Multiply each layer’s weight by its own lifting distance before integrating.

**Solution**

$$
\displaystyle W=20\left[3y-\frac{y^2}{2}\right]_0^2=20(6-2)\ {\rm J}
$$

The distance is $3-y$ meters, so $W=\int_0^2 20(3-y)\,dy=80$ joules.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每层重量乘该层到出口的距离，再沿水深积分。

**解答**

$$
\displaystyle W=20\left[3y-\frac{y^2}{2}\right]_0^2=20(6-2)\ {\rm J}
$$

提升距离为 $3-y$ 米，所以 $W=\int_0^2 20(3-y)\,dy=80$ 焦耳。

</details>

</details>


<a id="integral-hydrostatic-force"></a>

#### Hydrostatic pressure and force on a vertical plate / 静水压强与竖直平板所受的静水压力

<!-- site:lesson {"id":"integral-hydrostatic-force","status":"deep","phase":4,"prerequisites":["integral-element-method","area-between-curves"],"aliases":["Hydrostatic pressure and force","静水压强与压力"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to calculate the total force on a vertical plate by combining depth-dependent pressure with strip area.**

Two equally large strips at different depths feel different forces. A strip deeper in the liquid has more liquid above it and therefore greater pressure.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把随深度变化的压强和薄条面积相乘，算出竖直薄板所受的总压力。**

面积相同的两条薄片位于不同深度，所受压力也不同。较深处上方的液柱更高，所以压强更大。

</details>

<!-- site:block rule -->

##### Concepts and results

For a liquid at rest with constant density $\rho$ and gravitational acceleration $g$, gauge pressure at depth $h$ below the surface is $p=\rho gh$. On a **vertical** plate, let $w(h)$ be its horizontal width at depth $h$. A narrow strip of thickness $dh$ then has area element $dA=w(h)\,dh$. Multiplying pressure by this area and adding the strips gives the fluid force due to gauge pressure on one side of the plate,
$$
F=\int_{h_1}^{h_2}\rho gh\,w(h)\,dh.
$$
Depth is measured downward from the liquid surface. Pressure is force per area. When there is equal atmospheric pressure on both sides it cancels in the net force.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若液体静止，密度 $\rho$ 与重力加速度 $g$ 恒定，液面下深度 $h$ 处的表压为 $p=\rho gh$。对一块**竖直**薄板，记 $w(h)$ 为板在深度 $h$ 处的水平宽度。取厚度 $dh$ 的水平薄条，面积微元为 $dA=w(h)\,dh$。将压强乘以薄条面积，再沿深度累加，得到液体表压在板一侧产生的总压力
$$
F=\int_{h_1}^{h_2}\rho gh\,w(h)\,dh.
$$
深度从液面向下量。压强是单位面积上的力。若两侧大气压相等，在求合力时会抵消。

</details>

<!-- site:block steps -->

##### Worked example

For a rectangle $2$ meters wide with top at depth $1$ meter and bottom at depth $3$ meters, use $w(h)=2$. The setup gives $\int_1^3 2\rho gh\,dh=8\rho g$ in SI units. Here the width is constant, so the result is also the pressure at mean depth $2$ times the plate's area $4$. With variable width, the strip areas weight the contributions differently.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

一块宽 $2$ 米的矩形板，上缘在深度 $1$ 米处，下缘在 $3$ 米处，故 $w(h)=2$。在国际单位制下，计算为 $\int_1^3 2\rho gh\,dh=8\rho g$。由于宽度恒定，也可用平均深度 $2$ 处的压强乘板面积 $4$ 核对。宽度变化时，各条面积对贡献的权重不同。

</details>

<!-- site:block check -->

##### Self-check

A vertical triangular plate has one vertex at the liquid surface and a horizontal base of width $2$ at depth $4$. Set up the integral for the hydrostatic force on one side of the plate due to gauge pressure.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一块竖直的三角形板有一个顶点在液面，水平底边在深度 $4$ 处，宽为 $2$。列出按表压计算的板单侧所受静水压力的积分。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use a horizontal strip: both its pressure and its width depend on its depth.

**Solution**

$$
\begin{gathered}
\displaystyle \frac{w(h)}{h}=\frac24,\quad dF=(\rho gh)w(h)\,dh,\\
F=\frac{\rho g}{2}\left[\frac{h^3}{3}\right]_0^4
\end{gathered}
$$

By similar triangles, $w(h)=h/2$ for $0\le h\le4$. Thus $F=\rho g\int_0^4 h^2/2\,dh=32\rho g/3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

取水平薄条，其压力和宽度都取决于深度。

**解答**

$$
\begin{gathered}
\displaystyle \frac{w(h)}{h}=\frac24,\quad dF=(\rho gh)w(h)\,dh,\\
F=\frac{\rho g}{2}\left[\frac{h^3}{3}\right]_0^4
\end{gathered}
$$

由相似三角形，$0\le h\le4$ 上 $w(h)=h/2$。因此 $F=\rho g\int_0^4 h^2/2\,dh=32\rho g/3$。

</details>

</details>


<a id="section-5-5"></a>

## 5.5 Improper Integrals / 反常积分


<a id="section-5-5-1"></a>

### 5.5.1 Improper Integrals over Infinite Intervals / 无穷区间上的积分

<a id="improper-integral-infinite-interval"></a>

#### Improper integrals on infinite intervals / 无穷区间上的反常积分

<!-- site:lesson {"id":"improper-integral-infinite-interval","status":"deep","phase":4,"prerequisites":["ftc-evaluation","limit-at-infinity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to replace an infinite integration limit by a finite cutoff and test convergence.**

An interval can be infinitely long while its accumulated area remains finite. The question is how the finite totals behave as the cutoff moves away.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把无穷积分限改成有限截断，并检验截断积分是否收敛。**

区间可以无限长，累计面积却仍可能有限。要看的是截断点不断向远处移动时，有限区间上的总量如何变化。

</details>

<!-- site:block rule -->

##### Concepts and results

If $f$ is integrable on each finite piece $[a,R]$, define $\int_a^\infty f(x)\,dx$ by $\lim_{R\to\infty}\int_a^R f(x)\,dx$ when that limit exists and is finite. Define the left tail by sending its lower cutoff to negative infinity. On the whole real line, split at a finite point and require each tail to converge independently.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $f$ 在各有限区间 $[a,R]$ 上可积，当 $\lim_{R\to\infty}\int_a^R f(x)\,dx$ 存在且有限时，用它定义 $\int_a^\infty f(x)\,dx$。左尾通过把下端截断点送向负无穷来定义。全实轴上的积分要在某个有限点分开，要求左右两端分别收敛。

</details>

<!-- site:block steps -->

##### Worked example

For $p\ne1$, the truncated integral of $x^{-p}$ is
$$
\int_1^R x^{-p}\,dx=\frac{R^{1-p}-1}{1-p}.
$$
If $p>1$, the power tends to zero, giving $1/(p-1)$. If $p<1$, the power grows without bound. At $p=1$, the truncated result is $\ln R$, also divergent. For example, the odd function $f(x)=x$ integrates to zero on every $[-R,R]$, but neither tail converges. The symmetric cutoff is a separate principal value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $p\ne1$ 时，$x^{-p}$ 的截断积分为
$$
\int_1^R x^{-p}\,dx=\frac{R^{1-p}-1}{1-p}.
$$
若 $p>1$，幂项趋于零，积分值为 $1/(p-1)$。若 $p<1$，幂项无限增长。在 $p=1$ 时，截断积分为 $\ln R$，也发散。例如奇函数 $f(x)=x$ 在每个 $[-R,R]$ 上积分为零，但两端都不收敛。对称截断所得的这个极限称为柯西主值。

</details>

<!-- site:block check -->

##### Self-check

Does $\int_2^\infty x^{-2}\,dx$ converge? Evaluate it by first integrating over a finite interval and then taking the limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\int_2^\infty x^{-2}\,dx$ 是否收敛？用有限截断算出结果。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Replace the infinite endpoint by a finite cutoff and only then take its limit.

**Solution**

$$
\displaystyle \int_2^R x^{-2}\,dx=[-1/x]_2^R=\tfrac12-\tfrac1R,\quad R>2
$$

The cutoff integral is $1/2-1/R$. As $R\to\infty$ this tends to $1/2$, so it converges.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先截断上限，求出有限积分后再取极限。

**解答**

$$
\displaystyle \int_2^R x^{-2}\,dx=[-1/x]_2^R=\tfrac12-\tfrac1R,\quad R>2
$$

截断积分是 $1/2-1/R$。当 $R\to\infty$ 时趋于 $1/2$，所以收敛。

</details>

</details>


<a id="section-5-5-2"></a>

### 5.5.2 Improper Integrals of Unbounded Functions / 无界函数的反常积分

<a id="improper-integral-singularity"></a>

#### Improper integrals with unbounded integrands / 无界函数的反常积分

<!-- site:lesson {"id":"improper-integral-singularity","status":"deep","phase":4,"prerequisites":["ftc-evaluation","limit-one-sided"],"aliases":["Improper integrals at infinite discontinuities","无穷间断点处的反常积分"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to locate an unbounded point, use one-sided cutoffs there, and reject cancellation across a singularity.**

Even a finite interval can require a limit when the function becomes unbounded near a point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能定位函数无界的点，使用单侧截断，并识别不能用瑕点两侧相消的情形。**

即使区间有限，只要函数在某点附近无界，也必须通过极限来求积分。

</details>

<!-- site:block rule -->

##### Concepts and results

Suppose $f$ is integrable on $[a+\varepsilon,b]$ for every $0<\varepsilon<b-a$ but is unbounded near $a$. The improper integral at this left endpoint is defined by the following limit when it exists and is finite.
$$
\int_a^b f(x)\,dx=\lim_{\varepsilon\downarrow0}\int_{a+\varepsilon}^{b}f(x)\,dx.
$$
At a singular right endpoint $b$, truncate the upper limit to $b-\eta$ and let $\eta\downarrow0$. For a single interior singularity $c$, define the integral as the sum of two independent one-sided limits,
$$
\lim_{\varepsilon\downarrow0}\int_a^{c-\varepsilon} f(x)\,dx
+\lim_{\eta\downarrow0}\int_{c+\eta}^b f(x)\,dx.
$$
Each truncated integral must be proper and both limits must be finite. Apply this criterion at every singularity if there is more than one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设 $f$ 在 $a$ 附近无界，但对每个 $0<\varepsilon<b-a$，都在 $[a+\varepsilon,b]$ 上可积。若下列极限存在且有限，则称左端点 $a$ 处的反常积分收敛，并定义
$$
\int_a^b f(x)\,dx=\lim_{\varepsilon\downarrow0}\int_{a+\varepsilon}^{b}f(x)\,dx.
$$
若奇点为右端点 $b$，则将上限截为 $b-\eta$，令 $\eta\downarrow0$。若区间内部只有一个奇点 $c$，其反常积分由下列两个独立的单侧极限之和给出。
$$
\lim_{\varepsilon\downarrow0}\int_a^{c-\varepsilon} f(x)\,dx
+\lim_{\eta\downarrow0}\int_{c+\eta}^b f(x)\,dx.
$$
每个截断积分都应为通常意义下的定积分，且两个单侧极限必须分别存在且有限。有多个奇点时，应逐一检验。

</details>

<!-- site:block steps -->

##### Worked example

For $\int_0^1 x^{-p}\,dx$ with $p\ne1$, integrate from $\epsilon$ to $1$ to obtain $(1-\epsilon^{1-p})/(1-p)$. It converges precisely when $p<1$, giving $1/(1-p)$. At $p=1$ the result is $-\ln\epsilon$, which diverges. Compare the infinite-tail test: at zero a negative exponent of $\epsilon$ grows, whereas at infinity a negative exponent of the cutoff shrinks.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $p\ne1$ 的 $\int_0^1 x^{-p}\,dx$，从 $\epsilon$ 积到 $1$ 得 $(1-\epsilon^{1-p})/(1-p)$。恰在 $p<1$ 时收敛，结果是 $1/(1-p)$。在 $p=1$ 时得 $-\ln\epsilon$，故发散。对照无穷尾部的检验：趋于零的 $\epsilon$ 取负幂会增长，趋于无穷的截断点取负幂会缩小。

</details>

<!-- site:block check -->

##### Self-check

Can $\int_{-1}^1 1/x\,dx$ be assigned zero as an improper integral because the function is odd?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

能否因为函数为奇函数，就把 $\int_{-1}^1 1/x\,dx$ 的反常积分值定为零？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Split at the singularity and test the two sides with independent cutoffs.

**Solution**

$$
\displaystyle \int_{-1}^{-a}\frac{dx}{x}=\ln a,\qquad\int_b^1\frac{dx}{x}=-\ln b,\quad a,b\downarrow0
$$

Split at $0$. The integral on the right diverges to $+\infty$, and the integral on the left diverges to $-\infty$. The improper integral therefore diverges. Taking symmetric cutoffs instead gives a Cauchy principal value of zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在奇点处分开，以两个独立的截断参数检查收敛。

**解答**

$$
\displaystyle \int_{-1}^{-a}\frac{dx}{x}=\ln a,\qquad\int_b^1\frac{dx}{x}=-\ln b,\quad a,b\downarrow0
$$

在 $0$ 处分开，右侧反常积分发散到 $+\infty$，左侧反常积分发散到 $-\infty$。因此反常积分发散。若改取对称截断，所得的零是柯西主值。

</details>

</details>


<a id="improper-integral-comparison"></a>

#### Comparison tests for nonnegative improper integrals / 非负反常积分的比较判别

<!-- site:lesson {"id":"improper-integral-comparison","status":"deep","phase":4,"prerequisites":["improper-integral-infinite-interval","improper-integral-singularity","definite-integral-bounds"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a benchmark integrand and infer convergence or divergence in the correct direction.**

Some antiderivatives are hard to calculate. A simpler integrand can still tell whether the accumulated total stays bounded.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选取基准被积函数，并按正确的不等号方向判断敛散。**

有些原函数很难求。一个更简单的被积函数仍可告诉我们，累计总量是否有界。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

Near the improper endpoint, suppose $0\le f\le g$ and both are locally integrable elsewhere. Convergence of $\int g$ implies convergence of $\int f$. Divergence of $\int f$ implies divergence of $\int g$. The nonnegative truncated totals are monotone as their domains expand, so a finite upper bound forces a finite limit. For positive $f,g$, if $f/g\to L$ with $0<L<\infty$, the ratio is eventually bounded above and below by positive constants. The two integrals therefore converge or diverge together.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

在反常端附近设 $0\le f\le g$，且离开该端点的正常小段上可积。若 $\int g$ 收敛，$\int f$ 也收敛。若 $\int f$ 发散，$\int g$ 也发散。随着区间扩大，非负截断积分单调不减，有有限上界就有有限极限。若 $f,g$ 为正且 $f/g\to L$，其中 $0<L<\infty$，则比值最终夹在两个正常数之间，因此两个积分同敛散。

</details>

<!-- site:block steps -->

##### An upper bound for convergence and a lower bound for divergence

Consider the two tails on $[1,\infty)$. For $R>1$,
$$
0\le\int_1^R\frac{dx}{x^2+1}\le\int_1^R\frac{dx}{x^2}=1-\frac1R<1.
$$
The left-hand integral is nondecreasing in $R$ and bounded above, so it has a finite limit. For the second tail, the ratio of $x/(x^2+1)$ to $1/x$ equals $x^2/(x^2+1)\to1$. In fact $x^2/(x^2+1)\ge1/2$ for $x\ge1$, which gives
$$
\int_1^R\frac{x}{x^2+1}\,dx\ge\frac12\int_1^R\frac{dx}{x}=\frac12\ln R.
$$
The lower bound tends to infinity, so this integral diverges.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**用上界证明收敛，用下界证明发散**

考察 $[1,\infty)$ 上的两个反常积分。对 $R>1$，有
$$
0\le\int_1^R\frac{dx}{x^2+1}\le\int_1^R\frac{dx}{x^2}=1-\frac1R<1.
$$
左边的积分随 $R$ 单调不减且有上界，故存在有限极限。再看第二个积分，$x/(x^2+1)$ 与 $1/x$ 的比为 $x^2/(x^2+1)\to1$。实际上对 $x\ge1$，这个比值至少为 $1/2$，因而
$$
\int_1^R\frac{x}{x^2+1}\,dx\ge\frac12\int_1^R\frac{dx}{x}=\frac12\ln R.
$$
下界随 $R\to\infty$ 趋于正无穷，故第二个反常积分发散。

</details>

<!-- site:block check -->

##### Self-check

For $x\ge1$, a nonnegative $f(x)$ is at most $1/x$. Does this upper bound determine whether $\int_1^\infty f(x)\,dx$ converges? Give two examples that justify your answer.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x\ge1$，非负函数 $f(x)$ 不超过 $1/x$。单凭这个上界能判断收敛吗？给出两个符合上界的例子。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Look for both convergence and divergence beneath the same divergent upper bound.

**Solution**

$$
\displaystyle \int_1^R\frac{dx}{x}=\ln R,\qquad \int_1^R\frac{dx}{x^2}=1-\frac1R
$$

The benchmark $\int_1^\infty dx/x$ diverges. Both $f(x)=1/x$ and $f(x)=1/x^2$ satisfy the bound. The improper integral of the first function diverges, whereas that of the second converges.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检验同一发散上界之下能否同时出现两种结果。

**解答**

$$
\displaystyle \int_1^R\frac{dx}{x}=\ln R,\qquad \int_1^R\frac{dx}{x^2}=1-\frac1R
$$

基准 $\int_1^\infty dx/x$ 发散。同一个上界容许发散的 $f(x)=1/x$，也容许收敛的 $f(x)=1/x^2$。

</details>

</details>


<a id="section-5-5-3"></a>

### 5.5.3 The Gamma Function / $\Gamma$ 函数

<a id="gamma-function"></a>

#### The Gamma function and its recurrence / 伽马函数及递推公式

<!-- site:lesson {"id":"gamma-function","status":"deep","phase":4,"prerequisites":["improper-integral-comparison","definite-integral-parts"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to establish the Gamma recurrence and evaluate integer and simple related Gamma values.**

The factorial multiplies successive integers. An integral gives a function with the same multiplication pattern at integer inputs and a value between them.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能推出伽马函数的递推式，求整数输入以及与已知值相邻的简单函数值。**

阶乘把连续的整数依次相乘。可以用一个积分定义函数，使它在整数处遵守同样的乘法规律，还能在整数之间取值。

</details>

<!-- site:block rule -->

##### Concepts and results

For $s>0$ define
$$
\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,dt.
$$
Near zero compare with $t^{s-1}$, integrable because $s>0$. For sufficiently large $t$, we have $t^{s+1}\le e^t$, since $(s+1)\ln t-t\to-\infty$. Thus the integrand is at most $1/t^2$ there and the integral converges by comparison.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $s>0$ 定义
$$
\Gamma(s)=\int_0^\infty t^{s-1}e^{-t}\,dt.
$$
零点附近和 $t^{s-1}$ 比较，由于 $s>0$，它可积。当 $t$ 足够大时，$(s+1)\ln t-t\to-\infty$，所以 $t^{s+1}\le e^t$。因此尾端被积函数不超过 $1/t^2$，由比较判别收敛。

</details>

<!-- site:block steps -->

##### Worked example

For $\Gamma(s+1)$, integrate by parts from $\epsilon$ to $R$ with $u=t^s$ and $dv=e^{-t}\,dt$. This gives
$$
\int_\epsilon^R t^s e^{-t}\,dt=[-t^s e^{-t}]_\epsilon^R+s\int_\epsilon^R t^{s-1}e^{-t}\,dt .
$$
The boundary term tends to zero at both ends, giving $\Gamma(s+1)=s\Gamma(s)$. Also $\Gamma(1)=\int_0^\infty e^{-t}\,dt=1$. So $\Gamma(4)=3\cdot2\cdot1=6$, and in general $\Gamma(n+1)=n!$ for nonnegative integers $n$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对于 $\Gamma(s+1)$，在 $\epsilon$ 到 $R$ 上用 $u=t^s$、$dv=e^{-t}\,dt$ 分部积分，得到
$$
\int_\epsilon^R t^s e^{-t}\,dt=[-t^s e^{-t}]_\epsilon^R+s\int_\epsilon^R t^{s-1}e^{-t}\,dt .
$$
两端的边界项均趋于零，得到 $\Gamma(s+1)=s\Gamma(s)$。另外 $\Gamma(1)=\int_0^\infty e^{-t}\,dt=1$。所以 $\Gamma(4)=3\cdot2\cdot1=6$，一般地，对非负整数 $n$ 有 $\Gamma(n+1)=n!$。

</details>

<!-- site:block check -->

##### Self-check

Express $\Gamma(5/2)$ in terms of $\Gamma(1/2)$ without evaluating the latter.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用 $\Gamma(1/2)$ 表示 $\Gamma(5/2)$，无需计算前者。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the recurrence to lower the argument one unit at a time until it reaches the specified half-integer.

**Solution**

$\Gamma(s+1)=s\Gamma(s)\ (s>0),\qquad s=\tfrac32,\ \tfrac12.$

Apply the recurrence twice: $\Gamma(5/2)=(3/2)\Gamma(3/2)=(3/2)(1/2)\Gamma(1/2)=3\Gamma(1/2)/4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每次用递推式把自变量降低一，直到所给的半整数。

**解答**

$\Gamma(s+1)=s\Gamma(s)\ (s>0),\qquad s=\tfrac32,\ \tfrac12.$

使用两次递推：$\Gamma(5/2)=(3/2)\Gamma(3/2)=(3/2)(1/2)\Gamma(1/2)=3\Gamma(1/2)/4$。

</details>

</details>

