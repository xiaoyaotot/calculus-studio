# Chapter 2 Derivatives and Differentials / 导数与微分

[Course index / 课程总目录](../outline.md)

A secant line measures change over an interval. As the interval shrinks to a point, the limit of its slope, if finite, is the derivative. Differentiation rules extend this definition to compositions and to curves given by implicit or parametric equations. The differential uses the same derivative to approximate a small change in the function by a linear expression.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

割线的斜率给出函数在区间上的平均变化率。区间收缩到一点时，若割线斜率趋于有限值，就得到了该点的导数。由定义出发可以推导求导法则，也可以处理由隐式关系或参数方程给出的曲线。微分则用同一个导数构造函数增量的线性近似。

</details>

## Topics / 本章知识点

- **2.1 The Derivative / 导数的概念**
  - [Average and instantaneous rates of change / 平均变化率与瞬时变化率](#derivative-rate)
  - [Definition of the derivative / 导数的定义](#derivative-definition)
  - [One-sided derivatives / 单侧导数](#derivative-one-sided)
  - [Tangent and normal lines / 切线与法线](#derivative-tangent)
  - [Differentiability implies continuity / 可导必连续](#derivative-implies-continuity)
- **2.2 Differentiation Rules / 函数的求导法则**
  - [Sum, difference, product, and quotient rules / 导数的四则运算](#derivative-arithmetic)
  - [Derivative of an inverse function / 反函数的导数](#derivative-inverse)
  - [The chain rule / 链式法则](#derivative-chain-rule)
  - [Derivatives of elementary functions / 基本初等函数的导数公式](#derivative-basic-formulas)
- **2.3 Higher-Order Derivatives / 高阶导数**
  - [Higher-order derivatives / 高阶导数](#derivative-higher-order)
  - [Higher derivatives of exponential and trigonometric functions / 指数函数与三角函数的高阶导数](#derivative-higher-patterns)
  - [The general Leibniz rule for the derivative of a product / 乘积的高阶导数与莱布尼茨公式](#derivative-leibniz)
- **2.4 Implicit Differentiation, Parametric Differentiation, and Related Rates / 隐函数求导、参数方程求导与相关变化率**
  - [Implicit differentiation / 隐函数求导](#derivative-implicit)
  - [Second derivatives of implicit functions / 隐函数的二阶导数](#derivative-implicit-second)
  - [First derivatives of functions defined parametrically / 参数方程所确定函数的一阶导数](#derivative-parametric)
  - [Second derivatives of functions defined parametrically / 参数方程所确定函数的二阶导数](#derivative-parametric-second)
  - [Tangent slopes and second derivatives of polar curves / 极坐标曲线的切线斜率与二阶导数](#derivative-polar)
  - [Related rates / 相关变化率](#derivative-related-rates)
- **2.5 The Differential of a Function / 函数的微分**
  - [The differential as the linear part of an increment / 微分与函数增量的线性主部](#differential-definition)
  - [Geometric meaning of the differential / 微分的几何意义](#differential-geometry)
  - [Rules for differentials / 微分运算法则](#differential-rules)
  - [Linear approximation and error / 线性近似与误差](#differential-linear-approximation)

<a id="section-2-1"></a>

## 2.1 The Derivative / 导数的概念


<a id="section-2-1-1"></a>

### 2.1.1 Introductory Examples / 引例

<a id="derivative-rate"></a>

#### Average and instantaneous rates of change / 平均变化率与瞬时变化率

<!-- site:lesson {"id":"derivative-rate","status":"deep","phase":3,"prerequisites":["function-domain-range","limit-at-point-definition"],"aliases":["From average to instantaneous rate of change","从平均变化率到瞬时变化率"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read an average rate and explain what changes when the time interval shrinks.**

A position of $4$ meters at $t=2$ seconds locates the object. To estimate its velocity, take a second position reading and divide the signed displacement by the time interval. A negative result means motion in the direction of decreasing position. The magnitude of instantaneous velocity is the speed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能读懂平均变化率，并解释缩短时间间隔后发生了什么。**

在 $t=2$ 秒时读到位置为 $4$ 米，确定了物体此时的位置。要估计它的速度，再读一次附近时刻的位置，用带符号的位移除以时间间隔。所得速度为负时，表示物体向坐标减小的方向运动。瞬时速度的绝对值就是速率。

</details>

<!-- site:block rule -->

##### Concepts and results

For position $s(t)$, the average velocity from $t_0$ to $t_0+h$ with $h\ne0$ is
$$
\frac{s(t_0+h)-s(t_0)}h.
$$
On the graph of position against time, it is the slope of the secant line through the two data points. If these slopes approach a finite common value as $h\to0$, that value is the instantaneous velocity at $t_0$. Negative $h$ compares with an earlier reading and reverses both changes together.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设位置为 $s(t)$。当 $h\ne0$，从 $t_0$ 到 $t_0+h$ 的平均速度为
$$
\frac{s(t_0+h)-s(t_0)}h.
$$
在时刻—位置图上，它是穿过两个读数点的割线斜率。当 $h\to0$ 时，若斜率趋于同一有限值，这就是 $t_0$ 时的瞬时速度。$h$ 为负时在与更早的读数作比较，分子分母的变化方向同时反过来。

</details>

<!-- site:block steps -->

##### Worked example

Take $s(t)=t^2$ near $t_0=2$. Substituting gives $[(2+h)^2-4]/h=(4h+h^2)/h=4+h$ for $h\ne0$. Try $h=0.1$ and $h=-0.1$. The slopes are $4.1$ and $3.9$, approaching $4$ from different sides. The simplification exhibits the entire limit, so the instantaneous velocity is $4$ meters per second.

<!-- site:component
{"id":"motion-secant-to-instantaneous","kind":"interactive-plot","mount":"after-current-paragraph","data":{"curve":"s=t^2","baseTime":2,"hOptions":[-0.5,-0.1,-0.01,0.01,0.1,0.5],"initialH":0.5,"slope":"4+h","limitSlope":4},"behavior":["Fix the first point at (2,4). Move the other point to time 2+h, show Δt, Δs, and the secant slope.","Keep h=0 out of the controls. Label the limiting tangent as a separate line rather than computing the quotient at zero."],"a11y":{"en":"Moving the second time reading toward 2 from either side makes the secant slope approach 4.","zh":"第二次读数从任一侧靠近时刻 2 时，割线斜率都趋于 4。"},"fallback":"A shared table of h, sign of h, and average slope 4+h for the stated options."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $t_0=2$ 附近的 $s(t)=t^2$。对 $h\ne0$，代入得 $[(2+h)^2-4]/h=(4h+h^2)/h=4+h$。试取 $h=0.1$ 和 $h=-0.1$，斜率为 $4.1$ 和 $3.9$，分别从两侧靠近 $4$。化简式确定了整个极限，所以瞬时速度为每秒 $4$ 米。

</details>

<!-- site:block check -->

##### Self-check

If the readings at $2$ and $2.1$ seconds give average velocity $4.1$, why is that not already the instantaneous velocity at $2$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若用 $2$ 秒与 $2.1$ 秒的读数得到平均速度 $4.1$，为什么不能直接把它当成 $2$ 秒时的瞬时速度？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Keep the time increment visible when comparing a secant slope with its limit.

**Solution**

$\dfrac{(2+h)^2-2^2}{h}=4+h,\quad h\ne0.$

The average still uses a nonzero interval, $h=0.1$. For this motion the quotient is $4+h$, so the rate at the fixed time is the limit $4$ as the interval shrinks.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

比较割线斜率和差商的极限，保留时间增量。

**解答**

$\dfrac{(2+h)^2-2^2}{h}=4+h,\quad h\ne0.$

这个平均值仍使用非零的间隔 $h=0.1$。本例差商为 $4+h$，固定时刻的速度是间隔缩小时的极限 $4$。

</details>

</details>


<a id="section-2-1-2"></a>

### 2.1.2 Definition of the Derivative / 导数的定义

<a id="derivative-definition"></a>

#### Definition of the derivative / 导数的定义

<!-- site:lesson {"id":"derivative-definition","status":"deep","phase":3,"prerequisites":["derivative-rate","limit-at-point-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compute a derivative from the definition and distinguish a single slope from a derivative function.**

Given a point on a graph, a second nearby point gives a secant. Move the second point closer while keeping the first point fixed. If the secant slopes settle to a finite number, you have found the tangent slope at the fixed point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用定义求导，并区分一个点的斜率和整个导函数。**

给定图上的一个点，再取附近另一点，就得到一条割线。把第二点移近，同时固定第一点。若割线斜率趋于某个有限值，就找到了固定点处的切线斜率。

</details>

<!-- site:block rule -->

##### Definitions and notation

Suppose $f$ is defined in a neighborhood of $a$. Then $f$ is differentiable at $a$ when the following limit exists as a finite number:
$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h.
$$
Form the quotient with $h\ne0$, simplify, and then take the limit. Keeping $a$ as a variable lets the same calculation describe the derivative function on the points where it exists.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

设 $f$ 在 $a$ 的邻域内有定义。若下列极限存在且有限，就称 $f$ 在 $a$ 处可导：
$$
f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h.
$$
先在 $h\ne0$ 时写差商，化简后再取极限。若保留 $a$ 为变量，同一次计算就能给出可导点上的导函数。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^3$, expand around the fixed input:
$$
\frac{(a+h)^3-a^3}{h}=3a^2+3ah+h^2\qquad(h\ne0).
$$
Canceling the factor of $h$ is allowed before the limit. The last two terms then vanish, so $f'(a)=3a^2$. At $a=2$ the slope is $12$. The rule $f'(x)=3x^2$ collects that result and all the other slopes. Substituting $h=0$ into the original quotient would instead produce $0/0$ and solve nothing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^3$，围绕固定输入展开：
$$
\frac{(a+h)^3-a^3}{h}=3a^2+3ah+h^2\qquad(h\ne0).
$$
在取极限前可以约去因子 $h$。随后末两项趋于零，得到 $f'(a)=3a^2$。在 $a=2$ 处斜率为 $12$。规则 $f'(x)=3x^2$ 汇集了这个斜率和其他各点的斜率。若在原差商里直接代入 $h=0$，只会得到 $0/0$，不能回答问题。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x^3$, the difference quotient at $a=0$ is $h^3/h$. What is the derivative there, and how does that agree with the function rule?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $f(x)=x^3$，$a=0$ 处的差商为 $h^3/h$。该处的导数是多少？怎样与导函数公式核对？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Cancel on the punctured neighborhood and cross-check with the power rule.

**Solution**

$$
\displaystyle f'(0)=\lim_{h\to0}\frac{(0+h)^3-0^3}{h}=\lim_{h\to0}h^2
$$

For nonzero $h$ the quotient equals $h^2$, which tends to $0$. The power rule gives $f'(x)=3x^2$, which likewise yields $f'(0)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先在去心邻域约分，再用幂法则作独立检验。

**解答**

$$
\displaystyle f'(0)=\lim_{h\to0}\frac{(0+h)^3-0^3}{h}=\lim_{h\to0}h^2
$$

对非零 $h$，差商等于 $h^2$，趋于 $0$。由幂函数求导法则，$f'(x)=3x^2$，也得到 $f'(0)=0$。

</details>

</details>


<a id="derivative-one-sided"></a>

#### One-sided derivatives / 单侧导数

<!-- site:lesson {"id":"derivative-one-sided","status":"deep","phase":3,"prerequisites":["derivative-definition","limit-one-sided"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to check differentiability at a corner or a breakpoint.**

At a corner, secants from the right can line up with one branch while secants from the left line up with another. A single derivative at an interior point requires the two readings to agree. A graph can look continuous even when this agreement fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能检验尖角或分界点处是否可导。**

在尖角处，从右侧靠近的割线可能沿着一条分支，从左侧靠近的割线却沿着另一条。内点若有一个确定的导数，两侧读数必须一致。图形可以连续，但这两个读数仍然不同。

</details>

<!-- site:block rule -->

##### Concepts and results

Compute the same difference quotient with $h\to0^-$ and $h\to0^+$. At an interior point a finite derivative exists if and only if both one-sided derivatives exist as finite numbers and agree. An included endpoint can be tested from its available side. In either case the quotient uses the actual function value at its base point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对同一个差商分别取 $h\to0^-$ 和 $h\to0^+$。在内点，两个单侧导数都有限且相等，当且仅当存在有限双侧导数。在包含的端点，可以检验可用的那一侧。两种情况下，差商都要使用基点的实际函数值。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=|x|$ at $0$, $f(0)=0$, so the quotient is $|h|/h$. For $h<0$ this is $-1$, and for $h>0$ it is $1$. Each side settles, but the targets differ. Therefore no derivative exists at the corner. Restricting the domain to $[0,+\infty)$ leaves the right derivative $1$ at the endpoint.

<!-- site:component
{"id":"corner-one-sided-secants","kind":"annotated-plot","mount":"after-current-paragraph","data":{"curve":"abs(x)","base":[0,0],"testInputs":[-1,-0.1,0.1,1],"slopes":[-1,-1,1,1]},"behavior":["Keep the base point fixed and mark samples from both sides. Identify sides and slopes using text in addition to line color.","Never report a two-sided derivative by averaging the two slopes."],"a11y":{"en":"At the origin the absolute value function has left-hand derivative −1 and right-hand derivative 1.","zh":"绝对值函数尖角的左侧斜率为 -1，右侧斜率为 1。"},"fallback":"A shared V-shaped graph or a two-row side-to-slope table."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=|x|$ 在 $0$ 处，$f(0)=0$，所以差商是 $|h|/h$。$h<0$ 时为 $-1$，$h>0$ 时为 $1$。两侧各有极限，但目标不同，尖角处因此不可导。若把定义域限制在 $[0,+\infty)$，则端点保留右导数 $1$。

</details>

<!-- site:block check -->

##### Self-check

Is $g(x)=|x|^2$ differentiable at $0$? Compute the left-hand and right-hand derivatives to justify your answer.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$g(x)=|x|^2$ 在 $0$ 处是否可导？分别计算左导数和右导数，说明理由。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the same base-point value in the two one-sided quotients.

**Solution**

$$
\displaystyle\lim_{h\to0^-}\frac{h^2-0}{h}=0=\lim_{h\to0^+}\frac{h^2-0}{h}
$$

The quotient is $|h|^2/h=h$ for $h\ne0$. Both sides tend to $0$, so $g'(0)=0$. Squaring changes the local slope behavior.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

左右两侧的差商都要用同一个基点值。

**解答**

$$
\displaystyle\lim_{h\to0^-}\frac{h^2-0}{h}=0=\lim_{h\to0^+}\frac{h^2-0}{h}
$$

$h\ne0$ 时差商为 $|h|^2/h=h$。两侧都趋于 $0$，所以 $g'(0)=0$。平方改变了附近的斜率行为。

</details>

</details>


<a id="section-2-1-3"></a>

### 2.1.3 Geometric Interpretation of the Derivative / 导数的几何意义

<a id="derivative-tangent"></a>

#### Tangent and normal lines / 切线与法线

<!-- site:lesson {"id":"derivative-tangent","status":"deep","phase":3,"prerequisites":["derivative-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to construct a tangent and its perpendicular line from the point and slope.**

A line through a point needs one more piece of information to be determined. The derivative supplies the rate of rise per unit of horizontal movement. For a perpendicular line, keep the same point and change the direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据点和斜率写出切线以及与它垂直的法线。**

直线只给一个点还不能确定。导数提供的是横向每移一个单位，直线升高多少。要画垂线，保留同一个点，再改变方向。

</details>

<!-- site:block rule -->

##### Concepts and results

At $(a,f(a))$, a finite derivative gives the tangent
$$
y-f(a)=f'(a)(x-a).
$$
For $f'(a)\ne0$, the perpendicular normal has slope $-1/f'(a)$. If $f'(a)=0$, the tangent is horizontal and the normal is the vertical line $x=a$. Treat vertical lines separately from finite slope formulas.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在 $(a,f(a))$ 处，有限导数给出的切线为
$$
y-f(a)=f'(a)(x-a).
$$
若 $f'(a)\ne0$，垂直的法线斜率为 $-1/f'(a)$。若 $f'(a)=0$，切线水平，法线是竖直线 $x=a$。竖直线要与有限斜率公式分开处理。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2$ at $a=1$, the point is $(1,1)$ and the derivative is $2$. Insert both pieces into the point-slope form to get $y-1=2(x-1)$. Its normal is $y-1=-(x-1)/2$. The slopes multiply to $-1$ and both lines pass through $(1,1)$, two independent checks.

At $a=0$, the derivative is $0$. Write the tangent as $y=0$ and the normal as $x=0$ directly. Trying to compute a negative reciprocal would divide by zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^2$ 在 $a=1$ 处，点为 $(1,1)$，导数为 $2$。将两者代入点斜式得到 $y-1=2(x-1)$。法线为 $y-1=-(x-1)/2$。可以分别检查两条线是否过 $(1,1)$、两斜率乘积是否为 $-1$。

在 $a=0$，导数为 $0$。直接写切线 $y=0$ 和法线 $x=0$。此时若硬算负倒数，就会除以零。

</details>

<!-- site:block check -->

##### Self-check

For the parabola $y=x^2$ at $x=-1$, find the slopes of the tangent and normal lines.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求抛物线 $y=x^2$ 在 $x=-1$ 处的切线斜率和法线斜率。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Evaluate the derivative first and then impose perpendicularity.

**Solution**

$y-1=-2(x+1),\qquad y-1=\tfrac12(x+1).$

The tangent slope is $2a=-2$. The perpendicular normal slope is $1/2$. Both lines use the actual point $(-1,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先由导函数取切线斜率，再用两条直线垂直的条件。

**解答**

$y-1=-2(x+1),\qquad y-1=\tfrac12(x+1).$

切线斜率为 $2a=-2$，法线斜率为 $1/2$。写两条线方程时都要用实际点 $(-1,1)$。

</details>

</details>


<a id="section-2-1-4"></a>

### 2.1.4 Differentiability and Continuity / 函数可导性与连续性的关系

<a id="derivative-implies-continuity"></a>

#### Differentiability implies continuity / 可导必连续

<!-- site:lesson {"id":"derivative-implies-continuity","status":"deep","phase":3,"prerequisites":["derivative-definition","continuity-at-point"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to explain why a finite slope forces continuity and decide which direction the implication goes.**

A finite derivative says the nearby change in output per unit of input does not blow up. Multiplying that bounded rate by a shrinking input change should then give a shrinking output change. This turns a statement about slopes into a statement about nearby values.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能解释为什么有限导数保证连续，并辨明推理方向。**

有限导数说明附近每单位输入变化对应的输出变化不会越变越大。把这种有界的变化率乘上趋零的输入增量，应当得到趋零的输出增量。借此可以把斜率信息转成附近值的信息。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $f$ is differentiable at $a$, it is continuous at $a$. The derivative must exist as a finite number. Continuity alone only controls the output change, and does not settle the quotient that measures its rate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若 $f$ 在 $a$ 处可导，则它在 $a$ 处连续。这里要求导数存在且有限。单有连续性只控制输出增量，不能决定衡量变化率的差商。

</details>

<!-- site:block steps -->

##### Worked example

For $h\ne0$, factor the increment:
$$
f(a+h)-f(a)=h\frac{f(a+h)-f(a)}h.
$$
As $h\to0$, the first factor tends to $0$ and the second tends to $f'(a)$. The product tends to $0$, which is exactly continuity. For the reverse direction, consider $f(x)=|x|$ at zero. Its increments tend to zero, but dividing each by $h$ still gives two different side slopes. Thus the reverse implication is false.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $h\ne0$，把增量拆开：
$$
f(a+h)-f(a)=h\frac{f(a+h)-f(a)}h.
$$
当 $h\to0$，第一个因子趋于 $0$，第二个趋于 $f'(a)$。乘积趋于 $0$，这正是连续性。反方向看零处的 $f(x)=|x|$。它的增量趋于零，但除以 $h$ 仍给出不同的左右斜率。因此逆命题不成立。

</details>

<!-- site:block check -->

##### Self-check

If a piecewise function has a jump at $a$, can it have a finite derivative there because each separate branch is smooth?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若分段函数在 $a$ 有跳跃，会不会因为每条分支各自光滑，就在该点有有限导数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Factor the increment into the difference quotient and the displacement to test whether a jump is possible.

**Solution**

$$
\displaystyle f(a+h)-f(a)=h\frac{f(a+h)-f(a)}h\longrightarrow 0\cdot f'(a)=0
$$

No. A finite derivative would imply continuity at $a$, contradicting the jump. Smoothness inside the branches cannot repair the break at the meeting point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把函数增量分解成差商和趋零的增量，检验跳跃能否存在。

**解答**

$$
\displaystyle f(a+h)-f(a)=h\frac{f(a+h)-f(a)}h\longrightarrow 0\cdot f'(a)=0
$$

不会。有限导数会推出 $a$ 处连续，与跳跃矛盾。两条分支内部的光滑性无法消去连接处的断开。

</details>

</details>


<a id="section-2-2"></a>

## 2.2 Differentiation Rules / 函数的求导法则


<a id="section-2-2-1"></a>

### 2.2.1 Sum, Difference, Product, and Quotient Rules / 导数的四则运算法则

<a id="derivative-arithmetic"></a>

#### Sum, difference, product, and quotient rules / 导数的四则运算

<!-- site:lesson {"id":"derivative-arithmetic","status":"deep","phase":3,"prerequisites":["derivative-definition","derivative-implies-continuity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the derivative rule for the outermost operation and explain why a product has two terms.**

In a product of two changing quantities, either factor can change the product. If a rectangle’s width and height both change, there is a contribution from each. The derivative records these two first-order contributions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据最外层运算选择求导法则，并解释乘积为什么有两项。**

两个量相乘时，每个因子改变都可能使乘积变化。例如矩形的宽和高都在变，两者各有一份贡献。导数记录了这两份一阶变化。

</details>

<!-- site:block rule -->

##### Concepts and results

For functions $u,v$ differentiable at the point and a constant $c$,
$$
(cu)'=cu',\quad (u\pm v)'=u'\pm v',\quad
(uv)'=u'v+uv',\quad (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0).
$$
In the quotient, the denominator must be nonzero at the point of differentiation. The numerator is the derivative of the numerator times the denominator, minus the numerator times the derivative of the denominator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设 $u,v$ 在所考察点可导，$c$ 为常数，则
$$
(cu)'=cu',\quad (u\pm v)'=u'\pm v',\quad
(uv)'=u'v+uv',\quad (u/v)'=\frac{u'v-uv'}{v^2}\quad(v\ne0).
$$
商法则要求分母在求导点非零。分子按「分子导数乘分母，减分子乘分母导数」的顺序排列。

</details>

<!-- site:block steps -->

##### Worked example

In the product’s difference quotient, add and subtract $u(x+h)v(x)$:
$$
\frac{u(x+h)v(x+h)-u(x)v(x)}h
=u(x+h)\frac{v(x+h)-v(x)}h+v(x)\frac{u(x+h)-u(x)}h.
$$
Continuity sends $u(x+h)$ to $u(x)$. The two quotients give the two derivatives. For $x^2e^x$, the first factor contributes $2xe^x$ and the second contributes $x^2e^x$. For $x/(x+1)$, the numerator of the quotient rule is $(x+1)-x=1$, so the derivative is $1/(x+1)^2$ where $x\ne-1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在乘积的差商中，加上又减去 $u(x+h)v(x)$：
$$
\frac{u(x+h)v(x+h)-u(x)v(x)}h
=u(x+h)\frac{v(x+h)-v(x)}h+v(x)\frac{u(x+h)-u(x)}h.
$$
由连续性，$u(x+h)$ 趋于 $u(x)$。两个差商分别给出两个导数。对 $x^2e^x$，第一个因子贡献 $2xe^x$，第二个贡献 $x^2e^x$。对 $x/(x+1)$，商法则的分子为 $(x+1)-x=1$，所以 $x\ne-1$ 时导数为 $1/(x+1)^2$。

</details>

<!-- site:block check -->

##### Self-check

Why must differentiating the product $x\cdot x$ give $2x$ instead of $1\cdot1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么对乘积 $x\cdot x$ 求导必须得到 $2x$，而非 $1\cdot1$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Expand both changing factors and identify which terms survive division by the increment.

**Solution**

$\displaystyle\frac{(x+h)(x+h)-x^2}{h}=2x+h\longrightarrow2x.$

Each factor changes while the other keeps its current value, giving $1\cdot x+x\cdot1=2x$. This also agrees with treating the original product as $x^2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

展开两个同时变化的因子，观察哪些项在除以增量后留下。

**解答**

$\displaystyle\frac{(x+h)(x+h)-x^2}{h}=2x+h\longrightarrow2x.$

每个因子改变时，另一因子保留当前值，总共给出 $1\cdot x+x\cdot1=2x$。这也与把原乘积看成 $x^2$ 的结果相符。

</details>

</details>


<a id="section-2-2-2"></a>

### 2.2.2 Derivatives of Inverse Functions / 反函数的求导法则

<a id="derivative-inverse"></a>

#### Derivative of an inverse function / 反函数的导数

<!-- site:lesson {"id":"derivative-inverse","status":"deep","phase":3,"prerequisites":["function-inverse","continuity-inverse","derivative-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to locate the point at which to take a reciprocal slope.**

An inverse swaps the coordinate roles. When the original graph rises three units for one unit of horizontal movement, the reflected graph rises one unit for three. The rate becomes a reciprocal, but you must identify the corresponding point first.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能找准应该在哪个点取斜率的倒数。**

反函数交换两个坐标的角色。若原图横向移动一单位就上升三单位，反射后的图便是横向移动三单位才上升一单位。变化率互为倒数，但先要找对对应点。

</details>

<!-- site:block rule -->

##### Concepts and results

Suppose $f$ is continuous and strictly monotone near an interior point $a$, is differentiable at $a$, and satisfies $f'(a)\ne0$. With $b=f(a)$, its inverse has derivative
$$
(f^{-1})'(b)=\frac1{f'(a)}.
$$
The inverse is evaluated at $b$, whereas the original derivative must be evaluated at $a$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设 $f$ 在内点 $a$ 附近连续且严格单调，在 $a$ 可导并且 $f'(a)\ne0$。令 $b=f(a)$，则反函数导数为
$$
(f^{-1})'(b)=\frac1{f'(a)}.
$$
反函数在 $b$ 求导，分母里的原函数导数却在 $a$ 计算。

</details>

<!-- site:block steps -->

##### Worked example

Write a nearby inverse input as $y=f(x)$. By inverse continuity, $y\to b$ implies $x\to a$. For $y\ne b$, the inverse difference quotient is $(x-a)/(f(x)-f(a))$, the reciprocal of the original quotient. Its limit is valid because $f'(a)\ne0$.

For $f(x)=x^3$ at $a=2$, we have $b=8$ and $f'(2)=12$. Hence the cube root has derivative $1/12$ at $8$. At $a=0$, the original slope is zero. The inverse quotient there is $\sqrt[3]{y}/y=1/|y|^{2/3}$ for $y\ne0$, so there is no finite inverse derivative there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

把附近的反函数输入写为 $y=f(x)$。由反函数连续性，$y\to b$ 推出 $x\to a$。在 $y\ne b$ 时，反函数差商为 $(x-a)/(f(x)-f(a))$，是原差商的倒数。因为 $f'(a)\ne0$，才能取这个倒数的极限。

对 $f(x)=x^3$ 在 $a=2$ 处，有 $b=8$、$f'(2)=12$，所以立方根在 $8$ 处的导数为 $1/12$。当 $a=0$，原斜率为零。此时对 $y\ne0$，反函数差商是 $\sqrt[3]{y}/y=1/|y|^{2/3}$，因此没有有限反函数导数。

</details>

<!-- site:block check -->

##### Self-check

Let $f(x)=x^2$ for $x>0$. To find $(f^{-1})'(9)$, should you use $f'(9)$ or $f'(3)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $f(x)=x^2$，取 $x>0$。求 $(f^{-1})'(9)$ 时应使用 $f'(9)$ 还是 $f'(3)$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Locate the preimage of 9 before taking the reciprocal slope.

**Solution**

$f^{-1}(9)=3,\qquad f'(3)=2(3)=6\ne0.$

Use $f'(3)$ because $f(3)=9$. The inverse derivative at $9$ is $1/6$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先找到反函数把 9 送到的点，再取该处斜率的倒数。

**解答**

$f^{-1}(9)=3,\qquad f'(3)=2(3)=6\ne0.$

用 $f'(3)$，因为 $f(3)=9$。反函数在 $9$ 处的导数为 $1/6$。

</details>

</details>


<a id="section-2-2-3"></a>

### 2.2.3 The Chain Rule / 复合函数的求导法则

<a id="derivative-chain-rule"></a>

#### The chain rule / 链式法则

<!-- site:lesson {"id":"derivative-chain-rule","status":"deep","phase":3,"prerequisites":["derivative-definition","function-composition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to multiply rates across two linked changes and explain both factors.**

If the input changes, an inner quantity changes first. The outer quantity responds to that change. Each unit of original movement produces some inner movement, and each unit of inner movement produces some outer movement. This is why two rates are multiplied.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把两段变化率相乘，并解释每个因子从哪里来。**

原输入变化后，先使内层量变化，外层量再随内层变化。每单位原输入带来一定的内层变化，每单位内层变化又带来一定的外层变化，所以要将两个变化率相乘。

</details>

<!-- site:block rule -->

##### Method and conditions

If $g$ is differentiable at $x$ and $f$ is differentiable at $g(x)$, then
$$
(f\circ g)'(x)=f'(g(x))g'(x).
$$
Evaluate the outer derivative at the current inner value, then multiply by the inner derivative. If $g'(x)=0$ and $f$ is differentiable at $g(x)$, the product is zero for every possible outer slope.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

若 $g$ 在 $x$ 可导，且 $f$ 在 $g(x)$ 可导，则
$$
(f\circ g)'(x)=f'(g(x))g'(x).
$$
先把当前内层值代入外层导函数，再乘内层导数。只要外层在该处可导，$g'(x)=0$ 就使这个乘积等于零。

</details>

<!-- site:block steps -->

##### Worked example

For $\sin(x^2)$, let $u=x^2$ and think of the outer rule as $\sin u$. Its derivative with respect to $u$ is $\cos u$. The inner derivative is $2x$, so the answer is $2x\cos(x^2)$. At $x=0$, the inner rate is zero and the composite has zero derivative. The outer factor alone would incorrectly give $\cos0=1$.

To justify the rule for an arbitrary increment $h\ne0$, put $b=g(x)$ and $k=g(x+h)-g(x)$. Differentiability of $f$ at $b$ gives $f(b+k)-f(b)=(f'(b)+\eta(k))k$, where $\eta(k)\to0$ as $k\to0$. Set $\eta(0)=0$ so the identity also holds when $k=0$. Consequently
$$
\frac{f(g(x+h))-f(g(x))}{h}=(f'(b)+\eta(k))\,\frac{k}{h}.
$$
As $h\to0$, differentiability of $g$ gives both $k\to0$ and $k/h\to g'(x)$. The product therefore tends to $f'(g(x))g'(x)$, including at points where $g'(x)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $\sin(x^2)$，令 $u=x^2$，把外层看成 $\sin u$，它对 $u$ 的导数为 $\cos u$。内层导数为 $2x$，所以答案为 $2x\cos(x^2)$。当 $x=0$，内层变化率为零，复合导数也为零。若只保留外层因子，则会错误地得到 $\cos0=1$。

为证明一般情形，取 $h\ne0$，记 $b=g(x)$、$k=g(x+h)-g(x)$。由 $f$ 在 $b$ 处可导，可写成 $f(b+k)-f(b)=(f'(b)+\eta(k))k$，其中当 $k\to0$ 时 $\eta(k)\to0$。约定 $\eta(0)=0$，此等式在 $k=0$ 时也成立。于是
$$
\frac{f(g(x+h))-f(g(x))}{h}=(f'(b)+\eta(k))\,\frac{k}{h}.
$$
当 $h\to0$ 时，由 $g$ 可导知 $k\to0$ 且 $k/h\to g'(x)$。两因子分别取极限便得 $f'(g(x))g'(x)$，这一推导同样适用于 $g'(x)=0$ 的点。

</details>

<!-- site:block check -->

##### Self-check

For $(1+x^2)^3$, evaluate the derivative of the outer function at $1+x^2$. By the chain rule, what other factor is required?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $(1+x^2)^3$，把内层值代入外层导数后得到什么？还要乘哪个因子？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Introduce an intermediate variable and multiply the two rates.

**Solution**

$u=1+x^2,\quad \dfrac{d(u^3)}{du}=3u^2,\quad \dfrac{du}{dx}=2x.$

The outer factor is $3(1+x^2)^2$, and the inner factor is $2x$. The derivative is $6x(1+x^2)^2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

设一个中间变量，把外层与内层的导数相乘。

**解答**

$u=1+x^2,\quad \dfrac{d(u^3)}{du}=3u^2,\quad \dfrac{du}{dx}=2x.$

外层因子为 $3(1+x^2)^2$，还要乘内层因子 $2x$。导数为 $6x(1+x^2)^2$。

</details>

</details>


<a id="section-2-2-4"></a>

### 2.2.4 Basic Differentiation Rules and Derivatives of Elementary Functions / 基本求导法则与导数公式

<a id="derivative-basic-formulas"></a>

#### Derivatives of elementary functions / 基本初等函数的导数公式

<!-- site:lesson {"id":"derivative-basic-formulas","status":"deep","phase":3,"prerequisites":["derivative-chain-rule","derivative-inverse","function-basic-elementary"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the formula by asking whether the base, the exponent, or both change.**

The expressions $x^3$, $3^x$, and $x^x$ all look like powers. In the first the base changes, in the second the exponent changes, and in the third both change. Identifying that difference prevents applying the right formula to the wrong situation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据底数、指数各自是否变化来选择求导公式。**

$x^3$、$3^x$ 和 $x^x$ 看起来都像幂。第一式变的是底数，第二式变的是指数，第三式两者都在变。先辨认这个区别，才能把对的公式用在对的地方。

</details>

<!-- site:block rule -->

##### Concepts and results

At points where the respective functions are differentiable, use
$$
\begin{gathered}
(c)'=0,\quad (x^\alpha)'=\alpha x^{\alpha-1}\ (x>0,\ \alpha\in\mathbb R),\\
(e^x)'=e^x,\quad (a^x)'=a^x\ln a\ (a>0),\quad
(\log_a x)'=\frac1{x\ln a}\ (x>0,\ a>0,\ a\ne1),\\
(\sin x)'=\cos x,\quad(\cos x)'=-\sin x,\quad
(\tan x)'=\sec^2x,\quad(\cot x)'=-\csc^2x,\\
(\sec x)'=\sec x\tan x,\quad(\csc x)'=-\csc x\cot x,\\
(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad
(\arccos x)'=-\frac1{\sqrt{1-x^2}}\ (|x|<1),\\
(\arctan x)'=\frac1{1+x^2},\quad(\operatorname{arccot}x)'=-\frac1{1+x^2}.
\end{gathered}
$$
Angles use radians. Exclude zeros of the defining trigonometric denominators. The stated positive-base power formula extends to points where the particular power is differentiable, for example positive integer powers on all real inputs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在各自可导的范围内，使用
$$
\begin{gathered}
(c)'=0,\quad (x^\alpha)'=\alpha x^{\alpha-1}\ (x>0,\ \alpha\in\mathbb R),\\
(e^x)'=e^x,\quad (a^x)'=a^x\ln a\ (a>0),\quad
(\log_a x)'=\frac1{x\ln a}\ (x>0,\ a>0,\ a\ne1),\\
(\sin x)'=\cos x,\quad(\cos x)'=-\sin x,\quad
(\tan x)'=\sec^2x,\quad(\cot x)'=-\csc^2x,\\
(\sec x)'=\sec x\tan x,\quad(\csc x)'=-\csc x\cot x,\\
(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad
(\arccos x)'=-\frac1{\sqrt{1-x^2}}\ (|x|<1),\\
(\arctan x)'=\frac1{1+x^2},\quad(\operatorname{arccot}x)'=-\frac1{1+x^2}.
\end{gathered}
$$
角度用弧度表示，排除三角函数定义中分母的零点。表中正底数的幂公式可推广到对应幂可导的各点，例如正整数幂可在全体实数上使用。

</details>

<!-- site:block steps -->

##### Worked example

For $x^3$, the exponent is fixed, so the derivative is $3x^2$. For $3^x$, the base is fixed, and writing it as $e^{x\ln3}$ shows why the derivative is $3^x\ln3$. If $y=u(x)^{v(x)}$ with $u(x)>0$, set $\ln y=v\ln u$ before differentiating both sides. The product and chain rules give
$$
y'=y\bigl(v'\ln u+vu'/u\bigr).
$$
Thus for $x^x$ on $x>0$, the answer is $x^x(\ln x+1)$. The logarithm puts the two changing pieces into a product where their separate contributions are visible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x^3$，指数固定，所以导数为 $3x^2$。对 $3^x$，底数固定，写成 $e^{x\ln3}$ 后可看出导数为何是 $3^x\ln3$。若 $y=u(x)^{v(x)}$ 且 $u(x)>0$，先令 $\ln y=v\ln u$，再对两边求导。由乘积和链式法则，
$$
y'=y\bigl(v'\ln u+vu'/u\bigr).
$$
因此当 $x>0$，$x^x$ 的导数为 $x^x(\ln x+1)$。取对数后，两个变化的部分进入一个乘积，各自的贡献就看得见了。

</details>

<!-- site:block check -->

##### Self-check

The value $\arcsin 1$ exists. Does the derivative formula for $\arcsin x$ also apply at $x=1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\arcsin x$ 在端点 $x=1$ 有函数值。仅凭这一点，能在该点使用上表的导数公式吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Inspect the left-hand endpoint quotient using an angular substitution.

**Solution**

$$
x=\cos t,\quad t\downarrow0,\qquad \dfrac{\arcsin x-\pi/2}{x-1}=\dfrac{t}{1-\cos t}\sim\dfrac2t
$$

No. The formula requires $|x|<1$. As $x\to1^-$, the derivative in the interior grows without bound because the denominator tends to zero. Endpoint membership and applicability of the derivative formula are separate checks.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检查端点的左差商；区间内部的公式不能直接代入端点。

**解答**

$$
x=\cos t,\quad t\downarrow0,\qquad \dfrac{\arcsin x-\pi/2}{x-1}=\dfrac{t}{1-\cos t}\sim\dfrac2t
$$

不能。公式要求 $|x|<1$。当 $x\to1^-$，内部导数因分母趋于零而无界增长。端点属于定义域与求导公式能够使用，是两项不同的检查。

</details>

</details>


<a id="section-2-3"></a>

## 2.3 Higher-Order Derivatives / 高阶导数


<a id="section-2-3-1"></a>

### 2.3.1 Definition of Higher-Order Derivatives / 高阶导数的定义

<a id="derivative-higher-order"></a>

#### Higher-order derivatives / 高阶导数

<!-- site:lesson {"id":"derivative-higher-order","status":"deep","phase":1,"prerequisites":["derivative-definition","derivative-rate"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to tell what changes at each order of differentiation and what variable you differentiate with respect to.**

Suppose a moving object has position $s(t)=t^3$ meters at time $t$ seconds. From $t=1$ to $t=2$, its position increases. Its velocity also changes. If you already know the velocity at both times, you can ask a new question about **how fast the velocity itself is changing**. That is the reason for differentiating a second time.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能说出每一阶导数描述的是哪个量的变化，以及每一次对哪个变量求导。**

设一个物体在时刻 $t$ 秒的位置为 $s(t)=t^3$ 米。从 $t=1$ 到 $t=2$，它的位置增加，速度也在变化。如果你已经知道这两个时刻的速度，还可以问一个新问题：**速度本身变得有多快**？这就是需要求第二次导数的原因。

</details>

<!-- site:block rule -->

##### Definitions and notation

Start with $f^{(0)}=f$. For an integer $n\ge1$, wherever the derivative exists define
$$
f^{(n)}=\bigl(f^{(n-1)}\bigr)'.
$$
In particular, $f''=(f')'$ is the derivative of the first derivative function. For $s(t)$, differentiate with respect to $t$ every time. In later lessons about a curve $y$ as a function of $x$, the meaning of $d^2y/dx^2$ is the rate of change of the slope $dy/dx$ with respect to $x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

从 $f^{(0)}=f$ 开始。对整数 $n\ge1$，在相应导数存在的地方定义
$$
f^{(n)}=\bigl(f^{(n-1)}\bigr)'.
$$
特别地，$f''=(f')'$ 是一阶导函数的导数。对 $s(t)$，每一次都对 $t$ 求导。后面讨论把 $y$ 看成 $x$ 的函数时，$d^2y/dx^2$ 表示斜率 $dy/dx$ 相对于 $x$ 的变化率。

</details>

<!-- site:block steps -->

##### Worked example

1. Differentiating position gives the velocity $v(t)=s'(t)=3t^2$. Thus $v(1)=3\ \mathrm{m/s}$ and $v(2)=12\ \mathrm{m/s}$.
2. The average acceleration on $[1,2]$ is $(v(2)-v(1))/(2-1)=9\ \mathrm{m/s^2}$. The instantaneous acceleration is $a(t)=v'(t)=6t$, so $a(2)=12\ \mathrm{m/s^2}$. These two values answer different questions about the same motion.
3. Differentiating once more gives the rate of change of acceleration, $s'''(t)=6\ \mathrm{m/s^3}$. To evaluate a higher derivative at a point, carry out the differentiations before substituting the time.

In [implicit differentiation](#derivative-implicit-second), the slope may depend on both $x$ and $y(x)$. In [parametric differentiation](#derivative-parametric-second), you may first obtain the slope as a function of $t$. In both cases, the second derivative of $y$ with respect to $x$ still asks for slope change **per unit of $x$**.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

1. 对位置函数求导得速度 $v(t)=s'(t)=3t^2$，故 $v(1)=3\ \mathrm{m/s}$，$v(2)=12\ \mathrm{m/s}$。
2. 区间 $[1,2]$ 上的平均加速度为 $(v(2)-v(1))/(2-1)=9\ \mathrm{m/s^2}$。瞬时加速度为 $a(t)=v'(t)=6t$，故 $a(2)=12\ \mathrm{m/s^2}$。前者反映这一秒内速度的平均变化率，后者反映 $t=2$ 时的变化率。
3. 再求一次导数，得加速度的变化率 $s'''(t)=6\ \mathrm{m/s^3}$。求指定时刻的高阶导数时，应先完成各阶求导，再代入时间。

在[隐函数求导](#derivative-implicit-second)中，斜率可能同时含有 $x$ 和 $y(x)$。在[参数方程求导](#derivative-parametric-second)中，可能先算出以 $t$ 表示的斜率。在这两种情况下，$y$ 对 $x$ 的二阶导数仍然问的是**每单位 $x$** 对应多少斜率变化。

</details>

<!-- site:block check -->

##### Self-check

A learner substitutes $t=2$ into $v(t)$, obtaining $12$, then differentiates that constant and says the acceleration is zero. Should the velocity be differentiated before or after evaluating it at $t=2$? Explain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

有人先把 $t=2$ 代入 $v(t)$ 得到 $12$，再对这个常数求导，说加速度为零。哪个步骤应当挪到后面？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Fix the base time of the difference quotient while allowing the other time to vary.

**Solution**

$$
\displaystyle \lim_{h\to0}\frac{3(2+h)^2-12}{h}=\lim_{h\to0}(12+3h)=12
$$

Differentiate the function $v(t)=3t^2$ before substituting. Its derivative is $6t$, so at $t=2$ the acceleration is $12$ meters per second squared. Substituting early keeps a single velocity value and loses the variation of velocity near that instant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把时刻固定在差商的基点，仍然允许第二个时刻移动。

**解答**

$$
\displaystyle \lim_{h\to0}\frac{3(2+h)^2-12}{h}=\lim_{h\to0}(12+3h)=12
$$

应先对函数 $v(t)=3t^2$ 求导，再代入。其导数为 $6t$，故 $t=2$ 时加速度为 $12$ 米每二次方秒。过早代入只留下一个速度值，附近时刻速度如何变化的信息就丢掉了。

</details>

</details>


<a id="section-2-3-2"></a>

### 2.3.2 Computing Higher-Order Derivatives / 高阶导数的计算

<a id="derivative-higher-patterns"></a>

#### Higher derivatives of exponential and trigonometric functions / 指数函数与三角函数的高阶导数

<!-- site:lesson {"id":"derivative-higher-patterns","status":"deep","phase":3,"prerequisites":["derivative-higher-order","derivative-chain-rule","derivative-arithmetic"],"aliases":["Patterns for repeated differentiation","反复求导的规律"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to predict the next derivative without repeating all previous steps.**

Repeatedly differentiating an exponential leaves the same function shape and adds a constant multiplier. A sine can be viewed similarly, except that its phase shifts each time. Finding the update rule often saves more work than expanding every line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用规律预测下一阶导数，无需重做前面所有步骤。**

指数函数反复求导会保持同样的形状，只多出常数倍数。正弦也可以类似地看待，只是每次还会改变相位。找出每次的更新规律，往往比逐行展开更省力。

</details>

<!-- site:block rule -->

##### Concepts and results

For $k\ne0$ and integer $n\ge0$,
$$
(e^{kx})^{(n)}=k^ne^{kx},\qquad
(\sin kx)^{(n)}=k^n\sin(kx+n\pi/2).
$$
The first gains a factor $k$ on each differentiation. The second also shifts the angle by $\pi/2$ because $\cos u=\sin(u+\pi/2)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $k\ne0$ 与整数 $n\ge0$，
$$
(e^{kx})^{(n)}=k^ne^{kx},\qquad
(\sin kx)^{(n)}=k^n\sin(kx+n\pi/2).
$$
第一式每次求导多一个因子 $k$。第二式还将角前移 $\pi/2$，因为 $\cos u=\sin(u+\pi/2)$。

</details>

<!-- site:block steps -->

##### Worked example

For $\sin(2x)$, the first two derivatives are $2\cos(2x)$ and $-4\sin(2x)$. The second also follows from the phase formula with $n=2$. With a non-linear inner function, differentiating the first derivative $f'(g)g'$ requires the product rule:
$$
(f\circ g)''=f''(g)(g')^2+f'(g)g''.
$$
The first term differentiates the outer slope, and the second differentiates the inner rate. For $\sin(x^2)$, this gives $-4x^2\sin(x^2)+2\cos(x^2)$. The second term would disappear if the inner function were linear.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $\sin(2x)$，前两阶导数为 $2\cos(2x)$ 和 $-4\sin(2x)$。把 $n=2$ 代入相位公式也能得到后一式。若内层不是线性的，对一阶导 $f'(g)g'$ 求导时需要乘积法则：
$$
(f\circ g)''=f''(g)(g')^2+f'(g)g''.
$$
第一项来自外层斜率的变化，第二项来自内层变化率的变化。对 $\sin(x^2)$ 得 $-4x^2\sin(x^2)+2\cos(x^2)$。若内层是线性的，后一项便消失。

</details>

<!-- site:block check -->

##### Self-check

Find the fifth derivative of $e^{-2x}$ using the formula for repeated differentiation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

怎样不逐行写五次，就读出 $e^{-2x}$ 的五阶导数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Each differentiation supplies one more factor from the exponent.

**Solution**

$$
\displaystyle D^n e^{-2x}=(-2)^n e^{-2x},\qquad D[(-2)^ne^{-2x}]=(-2)^{n+1}e^{-2x}
$$

Each step multiplies by $-2$, so the fifth derivative is $(-2)^5e^{-2x}=-32e^{-2x}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每次微分指数函数时，内层的斜率都会成为一个新因子。

**解答**

$$
\displaystyle D^n e^{-2x}=(-2)^n e^{-2x},\qquad D[(-2)^ne^{-2x}]=(-2)^{n+1}e^{-2x}
$$

每次乘 $-2$，所以五阶导数是 $(-2)^5e^{-2x}=-32e^{-2x}$。

</details>

</details>


<a id="derivative-leibniz"></a>

#### The general Leibniz rule for the derivative of a product / 乘积的高阶导数与莱布尼茨公式

<!-- site:lesson {"id":"derivative-leibniz","status":"deep","phase":3,"prerequisites":["derivative-arithmetic","derivative-higher-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to count the contributions when differentiating a product repeatedly.**

On each differentiation of a product, one derivative lands on one of the factors. After several steps, group the terms by how many times you differentiated the first factor. Different orders of choices can produce the same term, which explains the coefficients.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能数清一个乘积反复求导时各项的来源。**

乘积每求导一次，就在其中一个因子上多落一个导数。反复几次后，可按第一个因子一共被求了几次导来分组。不同的选择顺序可以给出同一项，这正是系数的来由。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

If $u,v$ have derivatives through order $n$, then
$$
(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}.
$$
The binomial coefficient counts the ways to choose the $k$ differentiations assigned to $u$. For $n=1$, the two choices reproduce the product rule.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

若 $u,v$ 都有直到 $n$ 阶的导数，则
$$
(uv)^{(n)}=\sum_{k=0}^n\binom nk u^{(k)}v^{(n-k)}.
$$
二项式系数数的是从全部求导步骤中选出 $k$ 次分给 $u$ 的方法数。$n=1$ 时这两个选择就是乘积法则。

</details>

<!-- site:block steps -->

##### Worked example

For $u=x^2$ and $v=e^x$, the derivatives $u^{(k)}$ vanish for $k\ge3$, while each derivative of $v$ is still $e^x$. For $n\ge2$, keep just the three terms:
$$
(x^2e^x)^{(n)}=e^x[x^2+2nx+n(n-1)].
$$
The middle term uses $\binom n1=n$. The last term uses $u''=2$ and $2\binom n2=n(n-1)$. When the polynomial factor has low degree, decide which summands vanish before computing anything else.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $u=x^2$、$v=e^x$。$k\ge3$ 时 $u^{(k)}$ 为零，而 $v$ 的各阶导数仍为 $e^x$。所以对 $n\ge2$，只保留三项：
$$
(x^2e^x)^{(n)}=e^x[x^2+2nx+n(n-1)].
$$
中间项用到 $\binom n1=n$，最后一项用到 $u''=2$ 和 $2\binom n2=n(n-1)$。多项式次数较低时，先删去必为零的项，再计算其余项。

</details>

<!-- site:block check -->

##### Self-check

For $(xe^x)^{(4)}$, how many nonzero terms do you need from the general formula?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $(xe^x)^{(4)}$，通式中需要保留几个非零项？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Group the Leibniz terms by the number of derivatives falling on the linear factor.

**Solution**

$\displaystyle {4\choose0}xe^x+{4\choose1}(1)e^x=xe^x+4e^x.$

Only two. The function $x$ and its first derivative can contribute, since every derivative of $x$ of order two or higher is zero. The result is $e^x(x+4)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按分配给线性因子的求导次数整理莱布尼茨公式。

**解答**

$\displaystyle {4\choose0}xe^x+{4\choose1}(1)e^x=xe^x+4e^x.$

只需两项，因为 $x$ 及其一阶导可以留下，更高阶都为零。结果为 $e^x(x+4)$。

</details>

</details>


<a id="section-2-4"></a>

## 2.4 Implicit Differentiation, Parametric Differentiation, and Related Rates / 隐函数求导、参数方程求导与相关变化率


<a id="section-2-4-1"></a>

### 2.4.1 Implicit Differentiation / 隐函数的求导法则

<a id="derivative-implicit"></a>

#### Implicit differentiation / 隐函数求导

<!-- site:lesson {"id":"derivative-implicit","status":"deep","phase":1,"prerequisites":["derivative-chain-rule","derivative-tangent"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to differentiate a constraint and explain when it determines a finite slope.**

The equation $x^2+y^2=1$ describes a circle. If a point on the upper half moves a little to the right, its height must adjust to keep that equation true. The formula is written with two letters, but along the upper half near $(3/5,4/5)$, giving $x$ fixes $y$. You can find the slope of that branch while keeping the original equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能对约束方程求导，并解释它在哪些地方能确定有限斜率。**

方程 $x^2+y^2=1$ 描述一个圆。上半圆上一个点略向右移，要保持方程成立，它的高度就必须调整。公式写着两个字母，但在上半圆 $(3/5,4/5)$ 附近，给定 $x$ 就确定了 $y$。可以保留原方程，直接求这个分支的斜率。

</details>

<!-- site:block rule -->

##### Method and conditions

Suppose a relation $F(x,y)=0$ defines a differentiable branch $y=y(x)$ near the point of interest. Differentiate the identity $F(x,y(x))=0$ with respect to $x$. Each occurrence of $y$ contributes through the chain rule. For example,
$$
\frac{d}{dx}\bigl(y(x)^2\bigr)=2y(x)y'(x).
$$
Collect the terms containing $y'$ before dividing. For the circle $x^2+y^2=r^2$, differentiation gives $2x+2yy'=0$. It follows that $y'=-x/y$ wherever $y\ne0$. At $(r,0)$ with $r>0$ the differentiated identity would require $2r=0$, so no differentiable branch $y(x)$ with finite slope passes through that point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

设关系式 $F(x,y)=0$ 在所考察点附近确定可导分支 $y=y(x)$。对恒等式 $F(x,y(x))=0$ 两边关于 $x$ 求导。含 $y$ 的项须按链式法则求导，例如
$$
\frac{d}{dx}\bigl(y(x)^2\bigr)=2y(x)y'(x).
$$
先合并含 $y'$ 的项，再判断能否相除。以圆 $x^2+y^2=r^2$ 为例，求导得 $2x+2yy'=0$。在 $y\ne0$ 的点可解得 $y'=-x/y$。在 $(r,0)$ 处，若 $r>0$ 且存在有限导数，上式将给出 $2r=0$，矛盾。因此圆在此处没有具有有限斜率的可导分支 $y(x)$。

</details>

<!-- site:block steps -->

##### Worked example

For the circle, differentiate $x^2$ directly and $y^2$ by the chain rule. The constant on the right has derivative zero:
$$
2x+2yy'=0,\qquad y'=-\frac{x}{y}\quad(y\ne0).
$$
With $x=3/5$ and $y=4/5$, the slope is $-3/4$. It is negative, as expected for the upper-right arc. On the lower branch at $x=3/5$, the other height is $y=-4/5$ and the slope is $3/4$. This shows why you should identify the branch before inserting a point.

<!-- site:component
{"id":"implicit-circle-branches","kind":"annotated-plot","mount":"after-current-paragraph","data":{"equation":"x^2+y^2=1","points":[[0.6,0.8],[0.6,-0.8]],"slopes":[-0.75,0.75],"edge":[1,0]},"behavior":["Use equal axis units so the circle is geometrically round.","Use labeled distinct marks at the two points with the same x and draw the corresponding tangent segments.","Label slopes as exact fractions -3/4 and 3/4. The edge point has a separate vertical tangent and no finite dy/dx."],"a11y":{"en":"At x = 0.6, the upper semicircle has negative slope and the lower semicircle has positive slope. At (1, 0) the tangent is vertical.","zh":"在 x = 0.6 处，上半圆的斜率为负，下半圆的斜率为正。在 (1, 0) 处切线竖直。"},"fallback":"An equally scaled circle with both tangent segments labeled and an optional vertical tangent at the right endpoint."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对圆方程，直接对 $x^2$ 求导，对 $y^2$ 用链式法则。右边是常数，导数为零：
$$
2x+2yy'=0,\qquad y'=-\frac{x}{y}\quad(y\ne0).
$$
代入 $x=3/5$、$y=4/5$，斜率为 $-3/4$。结果为负，符合右上方圆弧向下的走势。在下半圆的 $x=3/5$ 处，另一个高度是 $y=-4/5$，斜率则为 $3/4$。这说明代点之前要先辨认分支。

</details>

<!-- site:block boundary -->

##### Scope and cautions

At $(1,0)$, the coefficient $2y$ vanishes, so this calculation cannot solve for a finite $y'$. For this particular circle, you can switch roles and write $x=\sqrt{1-y^2}$ near $y=0$. Then $dx/dy=0$ there, so using $y$ as the parameter gives a tangent direction with zero horizontal component. The tangent is vertical. A vanishing coefficient alerts you to investigate the curve. It does not give a universal conclusion that every such tangent is vertical.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

在 $(1,0)$，系数 $2y$ 为零，因此这一步解不出有限的 $y'$。对于这个圆，可以互换角色，在 $y=0$ 附近写成 $x=\sqrt{1-y^2}$，此处有 $dx/dy=0$。所以用 $y$ 参数化得到的切线方向横向分量为零，切线竖直。系数为零提醒你要另行检查曲线，并不能推出任何同类情形的切线都竖直。

</details>

<!-- site:block check -->

##### Self-check

Why would the differentiated equation $2x+2y=0$ give the wrong result on the upper branch at $x=0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么把导出的方程写成 $2x+2y=0$，在上半圆的 $x=0$ 处会给出错误结果？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Treat the upper branch as a function so the inner derivative appears.

**Solution**

$\dfrac{d}{dx}[y(x)^2]=2y(x)y'(x),\quad y'=-x/y\quad(y\ne0).$

At $x=0$ on the upper branch, $y=1$, so $2x+2y=2$. The chain rule requires $2yy'$, and the correctly differentiated equation gives $y'=0$. The height has stopped changing to first order at the top.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将圆的上半支视作函数，求导时保留内层导数。

**解答**

$\dfrac{d}{dx}[y(x)^2]=2y(x)y'(x),\quad y'=-x/y\quad(y\ne0).$

在上半圆的 $x=0$ 处，$y=1$，所以 $2x+2y=2$。链式法则要求的是 $2yy'$，正确的导数方程给出 $y'=0$。在最高点，局部的一阶高度变化为零。

</details>

</details>


<a id="derivative-implicit-second"></a>

#### Second derivatives of implicit functions / 隐函数的二阶导数

<!-- site:lesson {"id":"derivative-implicit-second","status":"deep","phase":1,"prerequisites":["derivative-implicit","derivative-arithmetic","derivative-higher-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to differentiate a first-slope relation again and account for every product-rule term.**

On the circle $x^2+y^2=1$, you already have $x+yy'=0$ on a smooth branch. Now ask how quickly the slope changes as $x$ increases. In $yy'$, both the height and its slope generally depend on $x$. Before calculating, identify the two factors and decide what each one becomes when differentiated.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能对一阶斜率关系再求一次导数，并说明乘积法则的每一项从何而来。**

在圆 $x^2+y^2=1$ 的光滑分支上，已经有 $x+yy'=0$。现在改问：$x$ 增大时，斜率变得多快？$yy'$ 中的高度与斜率通常都依赖于 $x$。动手前，先辨认这两个因子，想想各自求导会变成什么。

</details>

<!-- site:block rule -->

##### Concepts and results

On a twice differentiable branch $y=y(x)$, differentiate the first-derivative relation with respect to $x$ and solve for $y''$ when its coefficient is nonzero. In particular
$$
(yy')'=y'y'+yy''=(y')^2+yy''.
$$
The square term comes from differentiating the first factor, $y$. The second term comes from differentiating the second factor, $y'$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在二阶可导分支 $y=y(x)$ 上，对一阶导数关系继续按 $x$ 求导，并在 $y''$ 的系数非零时解出它。特别地，
$$
(yy')'=y'y'+yy''=(y')^2+yy''.
$$
平方项来自对第一个因子 $y$ 求导。第二项来自对第二个因子 $y'$ 求导。

</details>

<!-- site:block steps -->

##### Worked example

1. Start with $x+yy'=0$ and differentiate. The result is $1+(y')^2+yy''=0$. This route keeps the expression simple and saves differentiating the quotient for $y'$.
2. Solve before evaluating at a point. On a branch where $y\ne0$,
   $$
   y''=-\frac{1+(y')^2}{y}
       =-\frac{y^2+x^2}{y^3}
       =-\frac1{y^3}.
   $$
   The middle step uses $y'=-x/y$. The last step uses $x^2+y^2=1$.
3. At $(3/5,4/5)$, the answer is $-125/64$. The sign is a geometric check. On the upper branch $y>0$, so $y''<0$ and the slope decreases as you move right. On the lower branch $y<0$, the sign reverses.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

1. 从 $x+yy'=0$ 出发再求导，得到 $1+(y')^2+yy''=0$。这样保留的式子简单，无需对已经解出的 $y'$ 再用商法则。
2. 先解出表达式，再代点。在 $y\ne0$ 的分支上，
   $$
   y''=-\frac{1+(y')^2}{y}
       =-\frac{y^2+x^2}{y^3}
       =-\frac1{y^3}.
   $$
   中间一步用到 $y'=-x/y$，最后一步用到 $x^2+y^2=1$。
3. 在 $(3/5,4/5)$，结果为 $-125/64$。可以用图形检查符号。上半圆 $y>0$，所以 $y''<0$，往右时斜率下降。下半圆 $y<0$，符号反过来。

</details>

<!-- site:block check -->

##### Self-check

If the radius changes to $R>0$, you have $x^2+y^2=R^2$. Which step in the calculation changes, and what is $y''$ where $y\ne0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若半径改为 $R>0$，圆方程成为 $x^2+y^2=R^2$。推导中的哪一步变化了？在 $y\ne0$ 处，$y''$ 等于多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate the first implicit relation again and use the circle equation at the end.

**Solution**

$$
1+(y')^2+yy''=0,\qquad y''=-\dfrac{1+x^2/y^2}{y}=-\dfrac{y^2+x^2}{y^3}
$$

The first slope and the product-rule step stay the same because the right side is still constant. Only the final substitution changes. Now $y^2+x^2=R^2$, so $y''=-R^2/y^3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对一阶隐式关系再次求导，在最后一步利用原圆方程。

**解答**

$$
1+(y')^2+yy''=0,\qquad y''=-\dfrac{1+x^2/y^2}{y}=-\dfrac{y^2+x^2}{y^3}
$$

右侧依然是常数，所以一阶斜率与乘积求导步骤相同。变化发生在最后代入原方程时。此时 $y^2+x^2=R^2$，所以 $y''=-R^2/y^3$。

</details>

</details>


<a id="section-2-4-2"></a>

### 2.4.2 Differentiation of Parametric Equations / 由参数方程确定函数的求导法

<a id="derivative-parametric"></a>

#### First derivatives of functions defined parametrically / 参数方程所确定函数的一阶导数

<!-- site:lesson {"id":"derivative-parametric","status":"deep","phase":1,"prerequisites":["derivative-chain-rule","derivative-tangent"],"aliases":["First derivatives of parametric curves","参数方程的一阶导数"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn the rates of two coordinates into a slope and decide whether the division is allowed.**

Imagine plotting a moving point whose coordinates follow $x=t^2$ and $y=t^3$ for $t>0$. The parameter $t$ tells you which point to draw. The graph’s slope is vertical change per unit of **horizontal change**. Suppose that for a tiny change in $t$, $x$ changes at a rate of $4$ and $y$ at a rate of $12$. How much vertical change would you expect per unit of horizontal change?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把两个坐标各自的变化率换算成曲线斜率，并判断什么时候允许相除。**

想象在平面上画出一个动点，它的坐标满足 $x=t^2$、$y=t^3$，其中 $t>0$。参数 $t$ 告诉你要画哪个点。图形的斜率问的是每单位**横向变化**对应多少竖向变化。设 $t$ 微小变化时，$x$ 的变化率为 $4$，$y$ 的变化率为 $12$。那么横向每变一个单位，竖向大约变多少？

</details>

<!-- site:block rule -->

##### Formula and hypotheses

Suppose $x(t),y(t)$ are continuously differentiable near $t_0$ and $x'(t_0)\ne0$. Then $x$ can be used as a local coordinate near that point. The chain rule says $dy/dt=(dy/dx)(dx/dt)$. Thus
$$
\left.\frac{dy}{dx}\right|_{t=t_0}=\frac{y'(t_0)}{x'(t_0)}.
$$
The primes in the numerator and denominator denote derivatives with respect to $t$. Their ratio converts a vertical rate per unit of $t$ into a vertical rate per unit of $x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

设 $x(t),y(t)$ 在 $t_0$ 附近连续可导，且 $x'(t_0)\ne0$，那么在这一点附近可以用 $x$ 作为局部坐标。链式法则给出 $dy/dt=(dy/dx)(dx/dt)$。所以
$$
\left.\frac{dy}{dx}\right|_{t=t_0}=\frac{y'(t_0)}{x'(t_0)}.
$$
右边的两个撇号都表示对 $t$ 求导。相除是把每单位 $t$ 的竖向变化换成每单位 $x$ 的竖向变化。

</details>

<!-- site:block steps -->

##### Worked example

With $x=t^2$, $y=t^3$ and $t>0$, first calculate $dx/dt=2t$ and $dy/dt=3t^2$. Because $2t>0$, the division is valid. The slope as a function of the parameter is
$$
m(t)=\frac{dy}{dx}=\frac{3t^2}{2t}=\frac{3t}{2}.
$$
At $t=2$ the point is $(4,8)$ and the slope is $3$. This answers the opening question: the vertical rate $12$ divided by the horizontal rate $4$ gives $3$.

To see the same conversion using secants, compare $t=2$ and $t=2+h$. The slope between the two curve points is
$$
\frac{\Delta y}{\Delta x}
=\frac{12h+6h^2+h^3}{4h+h^2}
=\frac{12+6h+h^2}{4+h}\quad(0<|h|<1).
$$
As $h\to0$, the numerator after cancellation tends to the vertical rate and the denominator tends to the horizontal rate. This is why their ratio gives the slope.

<!-- site:component
{"id":"parametric-secant-at-two","kind":"annotated-plot","mount":"after-current-paragraph","data":{"curve":"(t^2,t^3), t>0","baseParameter":2,"basePoint":[4,8],"nearbyParameter":2.1,"nearbyPoint":[4.41,9.261],"tangentSlope":3},"behavior":["Show the secant triangle with horizontal leg Δx=0.41 and vertical leg Δy=1.261. Mark the exact tangent of slope 3 at (4,8).","Label t as a parameter; label the plot axes x and y."],"a11y":{"en":"The horizontal and vertical legs of the secant triangle measure different coordinate changes between the same two parameter values.","zh":"割线三角形的横边和竖边衡量同一对参数值之间两个坐标的变化。"},"fallback":"A shared annotation or table comparing the points (4,8) and (4.41,9.261), their coordinate changes and the tangent slope 3."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x=t^2$、$y=t^3$ 且 $t>0$，先求 $dx/dt=2t$ 和 $dy/dt=3t^2$。因为 $2t>0$，所以可以相除。以参数表示的斜率是
$$
m(t)=\frac{dy}{dx}=\frac{3t^2}{2t}=\frac{3t}{2}.
$$
$t=2$ 时，点为 $(4,8)$，斜率为 $3$。开头的问题因此得到回答：竖向变化率 $12$ 除以横向变化率 $4$，得到 $3$。

用割线也能看出这次换算。比较 $t=2$ 与 $t=2+h$，两点之间的斜率为
$$
\frac{\Delta y}{\Delta x}
=\frac{12h+6h^2+h^3}{4h+h^2}
=\frac{12+6h+h^2}{4+h}\quad(0<|h|<1).
$$
当 $h\to0$ 时，约分后的分子趋于竖向变化率，分母趋于横向变化率。因此它们的比值给出斜率。

</details>

<!-- site:block boundary -->

##### Scope and cautions

If $x'(t_0)=0$ but $y'(t_0)\ne0$, the velocity vector at the point is vertical, so the regular parametric curve has a vertical tangent there. If both rates vanish, the velocity vector gives no direction and you have to inspect nearby points or rewrite the relation. For example, $x=t^3$ and $y=t^3$ trace $y=x$ with slope $1$, even though both rates vanish at $t=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若 $x'(t_0)=0$，但 $y'(t_0)\ne0$，点的速度向量竖直，这条在该处正则的参数曲线有竖直切线。若两个变化率都为零，速度向量就不给出方向，需要考察附近的点或改写关系。例如 $x=t^3$、$y=t^3$ 描出斜率为 $1$ 的直线 $y=x$，尽管两个变化率在 $t=0$ 都为零。

</details>

<!-- site:block check -->

##### Self-check

For $x=2t+1$ and $y=t^2$, at $t=2$ is the slope $4$, $2$, or $1/2$? Explain the units of the two rates you combine.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x=2t+1$、$y=t^2$，$t=2$ 时的斜率是 $4$、$2$ 还是 $1/2$？说明你所组合的两个变化率各是按什么单位衡量的。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Divide the vertical rate by the nonzero horizontal rate so that parameter units cancel.

**Solution**

$\displaystyle \frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{2t}{2}=t.$

The slope is $2$. At $t=2$, the instantaneous vertical rate is $dy/dt=4$ and the instantaneous horizontal rate is $dx/dt=2$. Dividing gives $4/2=2$ vertical units per horizontal unit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用竖向速率除以非零横向速率，参数的单位随之约去。

**解答**

$\displaystyle \frac{dy}{dx}=\frac{dy/dt}{dx/dt}=\frac{2t}{2}=t.$

斜率是 $2$。当 $t=2$ 时，瞬时竖向变化率为 $dy/dt=4$，横向变化率为 $dx/dt=2$。相除得到 $4/2=2$，也就是每单位横向变化对应两个单位的竖向变化。

</details>

</details>


<a id="derivative-parametric-second"></a>

#### Second derivatives of functions defined parametrically / 参数方程所确定函数的二阶导数

<!-- site:lesson {"id":"derivative-parametric-second","status":"deep","phase":1,"prerequisites":["derivative-parametric","derivative-higher-order"],"aliases":["Second derivatives of parametric curves","参数方程的二阶导数"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to find how quickly the slope changes with respect to $x$, even when that slope is first written in terms of $t$.**

On $x=t^2$, $y=t^3$ with $t>0$, the first slope is $m(t)=3t/2$. Its derivative with respect to $t$ is $3/2$. Pause before calling that the second derivative. If the parameter changes by a small amount near $t=2$, the horizontal coordinate changes by roughly four times that amount. Which change belongs in the denominator of the rate you are trying to find?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，即使斜率先用 $t$ 表示，你也能求出斜率相对于 $x$ 的变化率。**

对 $x=t^2$、$y=t^3$ 且 $t>0$，一阶斜率为 $m(t)=3t/2$。它对 $t$ 的导数是 $3/2$。先别把它叫作二阶导数。在 $t=2$ 附近，若参数略微变化，横坐标大约变化参数增量的四倍。你要找的变化率，分母究竟该用哪个增量？

</details>

<!-- site:block rule -->

##### Formula and hypotheses

By definition, $d^2y/dx^2$ is the derivative of the slope $m=dy/dx$ with respect to $x$, written $dm/dx$. On an interval where $x(t),y(t)$ are twice continuously differentiable and $x'(t)\ne0$, apply the first-derivative conversion to $m$:
$$
\frac{d^2y}{dx^2}
=\frac{dm/dt}{dx/dt}
=\frac{1}{x'(t)}\frac{d}{dt}\!\left(\frac{y'(t)}{x'(t)}\right).
$$
Compute in that order. Find the first slope, differentiate the entire slope with respect to $t$, then divide by the horizontal rate once more.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

按定义，$d^2y/dx^2$ 是斜率 $m=dy/dx$ 对 $x$ 的导数 $dm/dx$。在 $x(t),y(t)$ 二阶连续可导且 $x'(t)\ne0$ 的区间上，对 $m$ 再使用一次一阶导数的换算：
$$
\frac{d^2y}{dx^2}
=\frac{dm/dt}{dx/dt}
=\frac{1}{x'(t)}\frac{d}{dt}\!\left(\frac{y'(t)}{x'(t)}\right).
$$
按这个顺序计算。先求一阶斜率，把整个斜率对 $t$ 求导，再除一次横向变化率。

</details>

<!-- site:block steps -->

##### Worked example

For this example, $dm/dt=3/2$ and $dx/dt=2t$. Therefore $d^2y/dx^2=3/(4t)$, which is $3/8$ at $t=2$.

You can see why using small increments. Starting from $t=2$, the change to $t=2+h$ gives $\Delta m=3h/2$ and $\Delta x=4h+h^2$. The requested rate comes from
$$
\frac{\Delta m}{\Delta x}
=\frac{3/2}{4+h}
\longrightarrow\frac38\qquad(h\to0,\ h\ne0).
$$
Dividing by $h$ alone would give the rate per unit of $t$. As a separate check, eliminate $t$ using $y=x^{3/2}$ for $x>0$. Differentiating twice gives $3/(4\sqrt{x})$, which equals $3/(4t)$ on the chosen branch.

<!-- site:component
{"id":"parametric-second-rate-comparison","kind":"calculation-table","mount":"after-current-paragraph","data":{"baseParameter":2,"h":[-0.1,-0.01,0.01,0.1],"columns":["h","deltaX","deltaSlope","deltaSlopePerX"],"rules":{"deltaX":"4*h+h*h","deltaSlope":"1.5*h","deltaSlopePerX":"(1.5)/(4+h)"},"target":0.375},"behavior":["Keep signed changes in the table. A centralized data set must supply the same rows and rounding in both languages.","Display the ratio to at least four decimal places so the approach from either sign of h remains visible."],"a11y":{"en":"For positive and negative parameter increments, the change of slope divided by the horizontal change approaches 3/8.","zh":"参数增量取正或负时，斜率增量除以横向增量均趋于 3/8。"},"fallback":"Render a semantic shared table with the four specified rows and column headers in the selected display language."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

本例中，$dm/dt=3/2$，$dx/dt=2t$。因此 $d^2y/dx^2=3/(4t)$，在 $t=2$ 时等于 $3/8$。

也可以用小增量看清原因。从 $t=2$ 变为 $t=2+h$ 时，$\Delta m=3h/2$，$\Delta x=4h+h^2$。所求变化率来自
$$
\frac{\Delta m}{\Delta x}
=\frac{3/2}{4+h}
\longrightarrow\frac38\qquad(h\to0,\ h\ne0).
$$
单独除以 $h$，得到的是每单位 $t$ 的变化率。还可以消去 $t$ 来验证。对 $x>0$，有 $y=x^{3/2}$，求两次导数得到 $3/(4\sqrt{x})$，在所选分支上等于 $3/(4t)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

In expanded form the quotient rule gives
$$
\frac{d^2y}{dx^2}=\frac{x'(t)y''(t)-y'(t)x''(t)}{[x'(t)]^3},
$$
where the primes in this formula are with respect to $t$. For the worked curve at $t=2$, dividing $y''(t)$ by $x''(t)$ instead would give $12/2=6$. That calculation compares two accelerations with respect to the parameter.

When $x'(t)=0$, the formula itself cannot be evaluated. For $x=t^3$ and $y=t^6$, the underlying curve is $y=x^2$, and its second derivative at $t=0$ is $2$. Rewriting the curve resolves a case the formula could not answer directly.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若展开，商法则给出
$$
\frac{d^2y}{dx^2}=\frac{x'(t)y''(t)-y'(t)x''(t)}{[x'(t)]^3},
$$
此式中的撇号都表示对 $t$ 求导。本例在 $t=2$ 时，若改用 $y''(t)$ 除以 $x''(t)$，会得到 $12/2=6$。这个结果比较的是两个坐标相对于参数的加速度。

当 $x'(t)=0$ 时，该公式无法直接代值。比如 $x=t^3$、$y=t^6$ 描出的是 $y=x^2$，在 $t=0$ 对应点的二阶导数为 $2$。改写曲线关系就能回答公式不能直接回答的情形。

</details>

<!-- site:block check -->

##### Self-check

Take $x=3t$, $y=t^3$. At $t=1$, the parameter derivative of the first slope is $2$. Find $d^2y/dx^2$ at this point and justify the conversion from $t$ to $x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

取 $x=3t$、$y=t^3$。在 $t=1$ 时，一阶斜率对参数的导数是 $2$。那么对 $x$ 的二阶导数是多少？为什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Express differentiation with respect to the horizontal coordinate in terms of the parameter.

**Solution**

$$
\begin{gathered}
\displaystyle \frac{d}{dx}=\frac{1}{3}\frac{d}{dt},\\
\frac{d^2y}{dx^2}=\frac13\frac{d}{dt}\left(\frac{3t^2}{3}\right)
\end{gathered}
$$

The first slope is $m(t)=t^2$. Its derivative is $2t$, giving $2$ at $t=1$. Since $dx/dt=3$, the second derivative with respect to $x$ is $2/3$ at that point. Each unit of parameter change represents three units of horizontal change.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对横坐标求导时用参数微分算子，并保留横向速率。

**解答**

$$
\begin{gathered}
\displaystyle \frac{d}{dx}=\frac{1}{3}\frac{d}{dt},\\
\frac{d^2y}{dx^2}=\frac13\frac{d}{dt}\left(\frac{3t^2}{3}\right)
\end{gathered}
$$

一阶斜率为 $m(t)=t^2$。它的导数为 $2t$，在 $t=1$ 时等于 $2$。由于 $dx/dt=3$，该点对 $x$ 的二阶导数为 $2/3$。每单位参数变化对应三个单位的横向变化。

</details>

</details>


<a id="derivative-polar"></a>

#### Tangent slopes and second derivatives of polar curves / 极坐标曲线的切线斜率与二阶导数

<!-- site:lesson {"id":"derivative-polar","status":"deep","phase":1,"prerequisites":["derivative-parametric","derivative-parametric-second"],"aliases":["Derivatives of polar curves","极坐标曲线的导数"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a polar description into a Cartesian slope and interpret a zero denominator.**

In polar coordinates, $r$ is distance from the origin when $r\ge0$, and $\theta$ is the angle from the positive horizontal axis. A constant $r=2$ traces a circle as the angle changes. The radius stays fixed, yet the tangent turns. Which quantities should you differentiate to find the slope drawn on the usual $x,y$ axes?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把极坐标描述转化为直角坐标斜率，并解释分母为零时的含义。**

在极坐标中，$r\ge0$ 时 $r$ 是到原点的距离，$\theta$ 是从横轴正向量起的角度。固定 $r=2$，转动角度，就描出一个圆。半径始终不变，切线却不断转动。要找通常的 $x,y$ 坐标轴上的斜率，应该对哪些量求导？

</details>

<!-- site:block rule -->

##### Formula and hypotheses

Use the angle as a parameter, measured in radians, and turn the polar formula $r=r(\theta)$ into
$$
x=r(\theta)\cos\theta,\qquad y=r(\theta)\sin\theta.
$$
If $r$ is continuously differentiable and $dx/d\theta\ne0$, apply the parametric slope formula. The product rule on the two coordinates gives
$$
\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}.
$$
Here $r'=dr/d\theta$. The denominator is the horizontal rate, and the numerator is the vertical rate. If these coordinates are twice continuously differentiable, compute a second derivative in the same way as for other parameters, by differentiating the whole slope in $\theta$ and dividing by $dx/d\theta$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

以弧度制下的角度为参数，将极坐标式 $r=r(\theta)$ 改写成
$$
x=r(\theta)\cos\theta,\qquad y=r(\theta)\sin\theta.
$$
若 $r$ 连续可导且 $dx/d\theta\ne0$，就能使用参数方程的斜率公式。对两个坐标使用乘积法则，得到
$$
\frac{dy}{dx}=\frac{r'\sin\theta+r\cos\theta}{r'\cos\theta-r\sin\theta}.
$$
这里 $r'=dr/d\theta$。分母是横向变化率，分子是竖向变化率。若两个坐标二阶连续可导，二阶导数与其他参数的处理相同，把整个斜率对 $\theta$ 求导后，再除以 $dx/d\theta$。

</details>

<!-- site:block steps -->

##### Worked example

For $r=2$, the derivative $r'$ is zero, but the derivatives of the coordinates still include the changing sine and cosine. Thus $dx/d\theta=-2\sin\theta$ and $dy/d\theta=2\cos\theta$. At $\theta=\pi/4$, their ratio is $-1$, at the point $(\sqrt2,\sqrt2)$. The sign is reasonable because the point moves left and upward as the angle increases there.

At $\theta=0$, the horizontal derivative is $0$ and the vertical derivative is $2$. The point is $(2,0)$, with a vertical tangent. The two snapshots help distinguish a negative finite slope from a direction with no finite slope.

<!-- site:component
{"id":"polar-circle-tangent","kind":"interactive-plot","mount":"after-current-paragraph","data":{"radius":2,"anglePresets":["0","pi/4","pi/2"],"initial":"pi/4","points":[[2,0],["sqrt(2)","sqrt(2)"],[0,2]],"tangentSlopes":["vertical","-1","0"]},"behavior":["Angles are in radians. Keep equal axis units and draw the radius and tangent as different marks.","With the zero-angle preset display vertical tangent, not a finite slope or division by zero.","With each preset show the exact point and a non-color cue for tangent direction."],"a11y":{"en":"The radius remains 2 while the circle tangent rotates. At angle zero the tangent is vertical.","zh":"半径保持为 2，圆的切线随角度转动。在零角处切线竖直。"},"fallback":"A shared three-row table of angle, point and tangent direction with a small static circle diagram."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $r=2$，导数 $r'$ 为零，但坐标的导数里还有变化的正弦和余弦。因此 $dx/d\theta=-2\sin\theta$，$dy/d\theta=2\cos\theta$。当 $\theta=\pi/4$，点为 $(\sqrt2,\sqrt2)$，两率之比是 $-1$。角度在这里增大时，点向左上方移动，所以负号和图形一致。

当 $\theta=0$，横向导数为 $0$，竖向导数为 $2$。点为 $(2,0)$，切线竖直。比较这两种情形，可以分清负的有限斜率和没有有限斜率的方向。

</details>

<!-- site:block check -->

##### Self-check

For $r=2$ at $\theta=\pi/2$, predict whether the tangent is horizontal or vertical. Which coordinate rate verifies your answer?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $r=2$ 且 $\theta=\pi/2$，先判断切线水平还是竖直。哪个坐标的变化率能验证你的判断？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the Cartesian coordinates and inspect the components of the tangent vector.

**Solution**

$(x',y')=(-2\sin\theta,2\cos\theta)\big|_{\theta=\pi/2}=(-2,0).$

The tangent is horizontal. At $\theta=\pi/2$, $dx/d\theta=-2$ is nonzero while $dy/d\theta=0$. Therefore $dy/dx=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把极坐标写成两个直角坐标函数，观察切向量的分量。

**解答**

$(x',y')=(-2\sin\theta,2\cos\theta)\big|_{\theta=\pi/2}=(-2,0).$

切线水平。在 $\theta=\pi/2$，$dx/d\theta=-2$ 非零，而 $dy/d\theta=0$，故 $dy/dx=0$。

</details>

</details>


<a id="section-2-4-3"></a>

### 2.4.3 Related Rates / 相关变化率

<a id="derivative-related-rates"></a>

#### Related rates / 相关变化率

<!-- site:lesson {"id":"derivative-related-rates","status":"deep","phase":3,"prerequisites":["derivative-chain-rule","derivative-implicit"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to relate two rates at the same instant, without treating a changing length as constant.**

As a spherical balloon expands, its radius and volume both depend on time. A formula relating the two quantities lets you relate their rates. A given radius describes a snapshot. It can be substituted after you have differentiated the relationship that holds throughout the motion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在同一时刻联系两个变化率，并避免把仍在变化的长度当成常数。**

球形气球膨胀时，半径和体积都随时间变化。把两者联系起来的公式，也能联系它们的变化率。给定半径只是某一瞬间的状态，应先对整个过程中都成立的关系式求导，再代入瞬时数值。

</details>

<!-- site:block rule -->

##### Method and conditions

Write an equation relating the quantities as functions of time $t$. Differentiate both sides with respect to $t$ and apply the chain rule as needed. Substitute the values and known rates at the specified instant, then solve and check units and sign.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

先写出各量作为时间 $t$ 的函数所满足的关系式。对两边按 $t$ 求导，必要时用链式法则。再代入指定时刻的数值和已知变化率，解出目标量，并检查单位与符号。

</details>

<!-- site:block steps -->

##### Worked example

For a sphere $V=4\pi r^3/3$, differentiate while $r$ still varies:
$$
\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}.
$$
At $r=2\,\mathrm{cm}$ and $dr/dt=0.5\,\mathrm{cm/s}$, the result is $8\pi\,\mathrm{cm^3/s}$. The quantity $4\pi r^2$ has units of area and converts a radial speed into a volume rate. Substituting the instantaneous radius into the volume formula before differentiating would wrongly turn the volume into a constant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

球体有 $V=4\pi r^3/3$。保持 $r$ 为变量并求导：
$$
\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}.
$$
当 $r=2\,\mathrm{cm}$、$dr/dt=0.5\,\mathrm{cm/s}$，结果为 $8\pi\,\mathrm{cm^3/s}$。$4\pi r^2$ 的单位是面积，它把径向速度换算成体积变化率。若求导前先把瞬间半径代入体积公式，就会误将体积变成常数。

</details>

<!-- site:block check -->

##### Self-check

If the radius of the sphere increases from $2\,\mathrm{cm}$ to $4\,\mathrm{cm}$ while $dr/dt$ stays the same, by what factor does $dV/dt$ increase?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若球的半径从 $2\,\mathrm{cm}$ 增到 $4\,\mathrm{cm}$，而 $dr/dt$ 保持不变，$dV/dt$ 增为原来的几倍？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate the volume with respect to time before comparing the two instants.

**Solution**

$$
\displaystyle V=\frac43\pi r^3,\quad \dot V=4\pi r^2\dot r,\quad \dot V\big|_{r=4}=4\dot V\big|_{r=2}
$$

It is four times as large, since $dr/dt$ stays the same and the area factor varies as $r^2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对体积公式按时间求导后比较两个时刻。

**解答**

$$
\displaystyle V=\frac43\pi r^3,\quad \dot V=4\pi r^2\dot r,\quad \dot V\big|_{r=4}=4\dot V\big|_{r=2}
$$

是四倍。$dr/dt$ 保持相同，而面积因子与 $r^2$ 成正比。

</details>

</details>


<a id="section-2-5"></a>

## 2.5 The Differential of a Function / 函数的微分


<a id="section-2-5-1"></a>

### 2.5.1 Definition of the Differential / 微分的定义

<a id="differential-definition"></a>

#### The differential as the linear part of an increment / 微分与函数增量的线性主部

<!-- site:lesson {"id":"differential-definition","status":"deep","phase":3,"prerequisites":["derivative-definition","limit-infinitesimal-order"],"aliases":["The differential as the linear part of an increment","微分是增量的线性部分"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to separate the linear part of an increment from the error left over.**

For a smooth graph, a small horizontal move leads to a vertical change. A tangent line predicts a change proportional to the horizontal move. The differential names that predicted linear change. What remains after subtracting it must be small even relative to the horizontal move.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把函数增量拆成线性部分与剩余误差。**

沿光滑图形横向移一小步，会产生竖直变化。切线给出一个与横向增量成正比的预测值，微分就是这个线性变化。减去它后剩下的误差，与横向增量相比也必须很小。

</details>

<!-- site:block rule -->

##### Differentiability and the differential

Let $a$ be an interior point. For an input increment $h$, write $\Delta y=f(a+h)-f(a)$. The function is **differentiable at $a$** if there is a number $A$ and a remainder $r$ such that
$$
\Delta y=Ah+r(h),\qquad \lim_{h\to0}\frac{r(h)}{h}=0.
$$
The notation $r(h)=o(h)$ expresses this remainder condition. For $h\ne0$ the difference quotient equals $A+r(h)/h$, so its limit is $A$. Conversely, if $f'(a)$ exists, take $A=f'(a)$ and $r(h)=\Delta y-f'(a)h$. The definition of the derivative then gives $r(h)/h\to0$. Thus $A$ is unique. Writing $dx=h$, the **differential** at $a$ is the linear part $dy=f'(a)\,dx$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**可微性与微分**

设 $a$ 为定义域的内点。自变量改变 $h$ 时，记函数增量为 $\Delta y=f(a+h)-f(a)$。若存在常数 $A$ 和余项 $r$，使
$$
\Delta y=Ah+r(h),\qquad \lim_{h\to0}\frac{r(h)}{h}=0,
$$
则称函数在 $a$ 处**可微**。余项条件也记作 $r(h)=o(h)$。对 $h\ne0$，差商等于 $A+r(h)/h$，因此其极限为 $A$。反过来，若导数 $f'(a)$ 存在，取 $A=f'(a)$、$r(h)=\Delta y-f'(a)h$，由导数定义即得 $r(h)/h\to0$。由此可见，一元函数在内点可微与可导等价，且 $A$ 唯一。记 $dx=h$，增量的线性部分 $dy=f'(a)\,dx$ 称为在 $a$ 处的**微分**。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2$ at $a=2$, the exact increment is $(2+h)^2-4=4h+h^2$. The part proportional to $h$ is $dy=4h$. The remainder $h^2$ divided by $h$ is $h$, which tends to zero. Although the remainder also vanishes on its own, its smaller order is what makes the linear prediction valid.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^2$ 在 $a=2$，精确增量为 $(2+h)^2-4=4h+h^2$。与 $h$ 成正比的部分是 $dy=4h$。余项 $h^2$ 除以 $h$ 等于 $h$，趋于零。余项本身趋于零还不够，关键在于它相对输入增量是更小的量。

</details>

<!-- site:block check -->

##### Self-check

In this example, could $3h$ be the linear part of the increment merely because the remainder tends to zero?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对同一个例子，若剩余量仍趋于零，$A=3$ 也可以作线性部分的系数吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test the remainder relative to the increment, as required by differentiability.

**Solution**

$\displaystyle \frac{\Delta f-Ah}{h}=(4-A)+h\longrightarrow4-A.$

No. Subtracting $3h$ leaves $h+h^2$. Dividing that by $h$ gives $1+h$, whose limit is $1$, not zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

线性近似要求余项相对于增量消失，检验比值而非只看余项。

**解答**

$\displaystyle \frac{\Delta f-Ah}{h}=(4-A)+h\longrightarrow4-A.$

不可以。减去 $3h$ 后余下 $h+h^2$，除以 $h$ 得 $1+h$，极限为 $1$，而非零。

</details>

</details>


<a id="section-2-5-2"></a>

### 2.5.2 Geometric Interpretation of the Differential / 微分的几何意义

<a id="differential-geometry"></a>

#### Geometric meaning of the differential / 微分的几何意义

<!-- site:lesson {"id":"differential-geometry","status":"deep","phase":3,"prerequisites":["differential-definition","derivative-tangent"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to identify three vertical distances at the same new input.**

Start on the curve and take one horizontal step. At the new input, the curve and tangent usually reach different heights. Measure both heights from the original point’s height. Their difference is the approximation error.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在同一个新输入处辨认三段竖直距离。**

从曲线上的点出发，向横向移一步。到达新输入后，曲线与切线通常给出不同高度。两者都以起点高度为参照，彼此之间的差就是近似误差。

</details>

<!-- site:block rule -->

##### Concepts and results

The actual curve increment is $\Delta y=f(a+h)-f(a)$. The tangent increment is $dy=f'(a)h$. Thus $\Delta y-dy$ is the signed vertical gap from the tangent to the curve at $x=a+h$. It is $o(h)$ when $f$ is differentiable at $a$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

曲线的实际增量为 $\Delta y=f(a+h)-f(a)$，切线的增量为 $dy=f'(a)h$。因此 $\Delta y-dy$ 是在 $x=a+h$ 处从切线到曲线的带符号竖直差。若 $f$ 在 $a$ 可导，它就是 $o(h)$。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2$ at $a=1$, the tangent equation is $y=1+2(x-1)$. At $x=1+h$, the curve height is $1+2h+h^2$ and the tangent height is $1+2h$. Subtract the original height $1$ from both to obtain $\Delta y=2h+h^2$ and $dy=2h$. Subtracting the two changes leaves $h^2$, which is positive even for negative $h$.

<!-- site:component
{"id":"parabola-differential-gap","kind":"interactive-plot","mount":"after-current-paragraph","data":{"curve":"x^2","base":[1,1],"tangent":"1+2*(x-1)","hOptions":[-0.4,-0.2,-0.1,0.1,0.2,0.4],"initialH":0.2,"changes":["2*h+h^2","2*h","h^2"]},"behavior":["At the same x=1+h mark curve and tangent heights; measure both from y=1.","Show signed changes and use separate marks or line patterns. Keep the gap distinct from either increment."],"a11y":{"en":"The tangent and curve share the original point but their heights at the new input differ by h squared.","zh":"切线与曲线共用起点，但在新输入处的高度差为 h 的平方。"},"fallback":"A shared annotated parabola and tangent at h=0.2 with the three distances labeled."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=x^2$ 在 $a=1$，切线方程是 $y=1+2(x-1)$。在 $x=1+h$，曲线高度为 $1+2h+h^2$，切线高度为 $1+2h$。分别减去起点高度 $1$，得到 $\Delta y=2h+h^2$ 和 $dy=2h$。再把两个增量相减，余下 $h^2$，即使 $h$ 为负也为正。

</details>

<!-- site:block check -->

##### Self-check

If the base point for $f(x)=x^2$ is $a=0$, does the horizontal tangent mean the curve has no change at all?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $f(x)=x^2$ 的基点为 $a=0$，切线水平是否意味着曲线完全没有变化？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compute the tangent prediction and the actual increment, then compare orders.

**Solution**

$$
\displaystyle df=f'(0)h=0,\quad f(h)-f(0)=h^2,\quad \lim_{h\to0}\frac{h^2}{h}=0
$$

No. The differential is zero because the tangent is horizontal, but the actual increment is $h^2$. It is smaller than first order.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别计算切线预测的增量与函数的实际增量，用阶数比较两者。

**解答**

$$
\displaystyle df=f'(0)h=0,\quad f(h)-f(0)=h^2,\quad \lim_{h\to0}\frac{h^2}{h}=0
$$

不是。切线水平，所以微分为零；实际增量仍为 $h^2$，只是比一阶量更小。

</details>

</details>


<a id="section-2-5-3"></a>

### 2.5.3 Differential Formulas and Rules / 微分公式与微分运算法则

<a id="differential-rules"></a>

#### Rules for differentials / 微分运算法则

<!-- site:lesson {"id":"differential-rules","status":"deep","phase":3,"prerequisites":["differential-definition","derivative-arithmetic","derivative-chain-rule"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to use differential notation while keeping track of which quantity is the input.**

The derivative gives a rate and a differential gives the linear change associated with a chosen input increment. Writing several changes as differentials makes it possible to combine them directly, provided you keep the same underlying input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能使用微分记号，并始终知道各项对应哪个输入。**

导数给出变化率，微分给出选定输入增量所对应的线性变化。将多个变化写成微分后，可以直接组合，但应确保它们对应同一个底层输入。

</details>

<!-- site:block rule -->

##### Concepts and results

For differentiable quantities $u$ and $v$ depending on the same input,
$$
d(u\pm v)=du\pm dv,\quad d(uv)=v\,du+u\,dv,\quad
d(u/v)=\frac{v\,du-u\,dv}{v^2}\ (v\ne0),\quad d(f(u))=f'(u)\,du.
$$
These follow by multiplying the derivative rules by the input differential. In the last identity, $du$ already accounts for how $u$ changes with the underlying input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设可微量 $u$、$v$ 依赖于同一个输入，则
$$
d(u\pm v)=du\pm dv,\quad d(uv)=v\,du+u\,dv,\quad
d(u/v)=\frac{v\,du-u\,dv}{v^2}\ (v\ne0),\quad d(f(u))=f'(u)\,du.
$$
这些公式来自各求导法则乘上输入的微分。最后一式已经用 $du$ 记录了 $u$ 随底层输入的变化。

</details>

<!-- site:block steps -->

##### Worked example

For $u=x^2$, first write $d(e^u)=e^u\,du$. If the underlying input is $x$, substitute $du=2x\,dx$, giving $d(e^{x^2})=2xe^{x^2}\,dx$. You may work in terms of $du$ temporarily, but replace it only once. Multiplying by another inner derivative after this replacement would count the same change twice.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $u=x^2$，先写 $d(e^u)=e^u\,du$。若底层输入为 $x$，再代入 $du=2x\,dx$，得到 $d(e^{x^2})=2xe^{x^2}\,dx$。可以暂时保留 $du$，但只需替换一次。替换后再乘一个内层导数，就把同一个变化算了两次。

</details>

<!-- site:block check -->

##### Self-check

With $u=1+x^2$, express $d(\ln u)$ entirely in terms of $x$ and $dx$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

当 $u=1+x^2$，怎样把 $d(\ln u)$ 完全写成含 $x$ 与 $dx$ 的式子？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the logarithmic differential and then substitute the differential of its argument.

**Solution**

$$
\displaystyle \frac{d}{dx}\ln(1+x^2)=\frac{1}{1+x^2}\,\frac{d}{dx}(1+x^2)
$$

Since $d(\ln u)=du/u$ and $du=2x\,dx$, the result is $2x\,dx/(1+x^2)$. The denominator is positive on the real line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先写对数的微分，再用内层函数的微分替换。

**解答**

$$
\displaystyle \frac{d}{dx}\ln(1+x^2)=\frac{1}{1+x^2}\,\frac{d}{dx}(1+x^2)
$$

由 $d(\ln u)=du/u$ 和 $du=2x\,dx$，得到 $2x\,dx/(1+x^2)$。分母在全体实数上为正。

</details>

</details>


<a id="section-2-5-4"></a>

### 2.5.4 Linear Approximation Using Differentials / 微分在近似计算中的应用

<a id="differential-linear-approximation"></a>

#### Linear approximation and error / 线性近似与误差

<!-- site:lesson {"id":"differential-linear-approximation","status":"deep","phase":3,"prerequisites":["differential-definition","differential-geometry"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose an easy base input, estimate a nearby value, and check the direction of the error.**

A square root such as $\sqrt{4.04}$ is close to the exact value $\sqrt4$. Find the slope at the easy input and use that local rate to estimate the small change. A separate comparison can then tell you whether the estimate is too high or too low.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选一个容易计算的基点，估计附近值，再检查误差的方向。**

$\sqrt{4.04}$ 这样的平方根接近精确值 $\sqrt4$。在容易计算的输入处求斜率，用局部变化率估计那一小段变化。再做单独比较，就能知道估计偏高还是偏低。

</details>

<!-- site:block rule -->

##### Method and conditions

When $f$ is differentiable at $a$ and $h$ is small,
$$
f(a+h)\approx f(a)+f'(a)h.
$$
The exact error divided by $h$ tends to zero. This local statement does not, by itself, specify the numerical error for a chosen $h$ or its sign.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

当 $f$ 在 $a$ 可导且 $h$ 较小时，
$$
f(a+h)\approx f(a)+f'(a)h.
$$
精确误差除以 $h$ 趋于零。单凭这个局部结论，不能确定某个具体 $h$ 下的误差大小或符号。

</details>

<!-- site:block steps -->

##### Worked example

Use $f(x)=\sqrt x$, $a=4$ and $h=0.04$. Because $f'(4)=1/4$, the estimated change is $0.01$, giving $2.01$. To check the direction, square this positive estimate: $2.01^2=4.0401>4.04$, so it is an overestimate. Its absolute error equals $0.0001/(2.01+\sqrt{4.04})$, by the difference-of-squares identity.

Since $\sqrt{4.04}>2$, the denominator in this error is greater than $4$. Thus $0<2.01-\sqrt{4.04}<0.000025$. This gives a numerical error bound using only the square of the estimate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $f(x)=\sqrt x$、$a=4$、$h=0.04$。由 $f'(4)=1/4$，估计变化为 $0.01$，得到 $2.01$。判断方向时，把这个正估计值平方：$2.01^2=4.0401>4.04$，所以偏高。利用平方差恒等式，绝对误差等于 $0.0001/(2.01+\sqrt{4.04})$。

因为 $\sqrt{4.04}>2$，上式的分母大于 $4$，所以 $0<2.01-\sqrt{4.04}<0.000025$。只给估计值做一次平方，就同时确定了误差方向和大小上界。

</details>

<!-- site:block check -->

##### Self-check

For $\sqrt{3.96}$, the same method gives $1.99$. Is it higher or lower than the actual value? Use the same check.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用同样的方法估计 $\sqrt{3.96}$，得到 $1.99$。它比实际值大还是小？用同样的方法检查。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Linearize at the nearby perfect square and use positivity to compare the squares.

**Solution**

$$
\displaystyle L(3.96)=2+\frac{3.96-4}{2\sqrt4}=1.99,\qquad 1.99^2-3.96=0.0001
$$

Since $1.99^2=3.9601>3.96$ and the estimate is positive, it is again an overestimate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在邻近的完全平方数处作线性近似，用正数平方比较误差符号。

**解答**

$$
\displaystyle L(3.96)=2+\frac{3.96-4}{2\sqrt4}=1.99,\qquad 1.99^2-3.96=0.0001
$$

因为 $1.99^2=3.9601>3.96$ 且估计值为正，所以它仍然偏高。

</details>

</details>

