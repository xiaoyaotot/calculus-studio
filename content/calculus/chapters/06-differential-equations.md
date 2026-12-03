# Chapter 6 Ordinary Differential Equations / 常微分方程

[Course index / 课程总目录](../outline.md)

A differential equation specifies a relation between an unknown function and its derivatives. Separation of variables and integrating factors give two ways to solve certain first-order equations. For higher-order linear equations, superposition characterizes how solutions can be combined. In a model of mixing or vibration, the equation describes the rate law, while the initial data select the motion or concentration of interest.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

微分方程给出未知函数与其导数之间的关系。对于一阶方程，可从可分离变量或线性结构入手。对高阶线性方程，叠加原理把求解转化为寻找基本解组和特解。在混合或振动模型中，方程描述变化规律，初始条件则用来确定所考察的浓度变化或运动过程。

</details>

## Topics / 本章知识点

- **6.1 Ordinary Differential Equations: Examples and Basic Concepts / 常微分方程举例及基本概念**
  - [Ordinary differential equations and the free-fall model / 常微分方程与自由落体模型](#ode-model-introduction)
  - [Order, solutions, and initial conditions / 阶、解与初始条件](#ode-order-and-solution)
- **6.2 First-Order Differential Equations / 一阶常微分方程**
  - [Separation of variables and equilibrium solutions / 分离变量与平衡解](#ode-separation)
  - [First-order homogeneous equations of the form $y'=F(y/x)$ / 比值型一阶齐次方程](#ode-homogeneous-ratio)
  - [Reducing affine expressions to separable form / 将含一次式的方程化为可分离形式](#ode-affine-substitutions)
  - [First-order linear equations and integrating factors / 一阶线性方程与积分因子](#ode-integrating-factor)
  - [The Bernoulli differential equation / 伯努利方程](#ode-bernoulli)
  - [Linearizing substitutions for first-order differential equations / 化一阶微分方程为线性方程的变量代换](#ode-other-linearizing-substitutions)
- **6.3 Reduction of Order for Higher-Order Differential Equations / 可降阶的高阶微分方程**
  - [Order reduction by repeated integration / 用逐次积分降阶](#ode-repeated-integration)
  - [Reducing order when the dependent variable is absent / 方程不显含因变量时的降阶](#ode-missing-dependent-variable)
  - [Reducing order when the independent variable is absent / 方程不显含自变量时的降阶](#ode-missing-independent-variable)
- **6.4 Higher-Order Linear Differential Equations / 高阶线性微分方程**
  - [Second-order linear models of mechanical and electrical systems / 机械振动与电路的二阶线性微分方程模型](#ode-linear-models)
  - [Linear differential equations and superposition of homogeneous solutions / 线性微分方程与齐次解的叠加原理](#ode-linear-superposition)
  - [Fundamental sets of solutions and the Wronskian / 基本解组与朗斯基行列式](#ode-fundamental-solutions)
  - [The general solution of a nonhomogeneous linear differential equation / 非齐次线性微分方程通解的结构](#ode-particular-plus-homogeneous)
- **6.5 Linear Differential Equations with Constant Coefficients / 常系数线性微分方程**
  - [Characteristic roots of second-order linear equations with constant coefficients / 二阶常系数线性微分方程的特征根](#ode-characteristic-roots)
  - [Repeated characteristic roots of higher-order linear equations with constant coefficients / 高阶常系数线性微分方程的重复特征根](#ode-multiple-root-bases)
  - [Undetermined coefficients and resonance / 待定系数法与共振修正](#ode-undetermined-coefficients)
- **6.6 The Cauchy–Euler Equation / 欧拉方程（柯西–欧拉方程）**
  - [The Cauchy–Euler differential equation / 柯西–欧拉方程](#ode-euler-equation)
- **6.7 Applications of Differential Equations / 微分方程的应用**
  - [Differential equations for curves with prescribed tangent directions / 由切线方向确定曲线的微分方程](#ode-curve-models)
  - [A first-order mass balance for a well-mixed tank / 充分混合容器中的一阶质量守恒模型](#ode-balance-models)
  - [Free, damped, and forced oscillations / 自由振动、阻尼振动与强迫振动](#ode-oscillations)

<a id="section-6-1"></a>

## 6.1 Ordinary Differential Equations: Examples and Basic Concepts / 常微分方程举例及基本概念


<a id="section-6-1-1"></a>

### 6.1.1 Examples of Differential Equations / 常微分方程举例

<a id="ode-model-introduction"></a>

#### Ordinary differential equations and the free-fall model / 常微分方程与自由落体模型

<!-- site:lesson {"id":"ode-model-introduction","status":"deep","phase":4,"prerequisites":["derivative-rate","derivative-higher-order","integral-antiderivative"],"aliases":["From a rate law to a differential equation","从变化率规律到微分方程"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to translate a statement about acceleration into an equation for an unknown position and recover the motion using starting data.**

Two balls can have the same downward acceleration and still follow different paths. One could be dropped from rest and the other thrown downward. Their starting data carry information that the rate law does not specify.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把加速度规律写成关于未知位置的方程，并利用起始数据求出运动。**

两个球的向下加速度可以相同，运动却不同。一个可以从静止释放，另一个可以向下抛出。加速度规律没有指定这些起始数据。

</details>

<!-- site:block rule -->

##### Concepts and results

An ordinary differential equation relates an unknown function of one independent variable to one or more of its derivatives. For free fall with negligible air resistance and constant gravitational acceleration $g>0$, take the downward direction as positive. Then position $s(t)$ satisfies $s''(t)=g$. Its first derivative is velocity, and its second is acceleration.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

常微分方程把只有一个自变量的未知函数与它的一个或多个导数联系起来。忽略空气阻力并取恒定重力加速度 $g>0$，以向下为正方向，则位置 $s(t)$ 满足 $s''(t)=g$。它的一阶导数是速度，二阶导数是加速度。

</details>

<!-- site:block steps -->

##### Worked example

Integrate once to obtain $s'(t)=gt+C_1$. The condition $s'(0)=v_0$ gives $C_1=v_0$. Integrate again to obtain $s(t)=gt^2/2+v_0t+C_2$. The condition $s(0)=s_0$ gives $C_2=s_0$. Differentiate twice and evaluate the initial values to check both the law and the starting data. Use the model only over the interval before impact and where its acceleration assumption holds.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

积分一次得到 $s'(t)=gt+C_1$。条件 $s'(0)=v_0$ 给出 $C_1=v_0$。再积分一次得到 $s(t)=gt^2/2+v_0t+C_2$。条件 $s(0)=s_0$ 给出 $C_2=s_0$。最后求两次导数并代入初值，同时检验运动规律和起始条件。模型只用于碰撞前且加速度假设成立的区间。

</details>

<!-- site:block check -->

##### Self-check

Take $s(0)=0$ and $s'(0)=0$ and approximate $g$ by $10$ meters per second squared. Find the position and velocity at $t=2$ seconds if there has been no impact.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $s(0)=0$、$s'(0)=0$，用 $10$ 米每二次方秒近似 $g$。若尚未发生碰撞，求 $t=2$ 秒时的位置和速度。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Take downward as positive, integrate twice, and impose each initial condition in turn.

**Solution**

$$
s''=10,\quad s'=10t+C_1,\quad s'(0)=0\Rightarrow C_1=0,\quad s=5t^2+C_2,\quad s(0)=0\Rightarrow C_2=0
$$

Use $s(t)=5t^2$ and $s'(t)=10t$. The position is $20$ meters downward from its starting point, and the velocity is $20$ meters per second downward.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

取向下为正，对加速度积分两次，并在每一步使用相应的初值。

**解答**

$$
s''=10,\quad s'=10t+C_1,\quad s'(0)=0\Rightarrow C_1=0,\quad s=5t^2+C_2,\quad s(0)=0\Rightarrow C_2=0
$$

用 $s(t)=5t^2$ 和 $s'(t)=10t$。物体位于起点下方 $20$ 米，速度为向下 $20$ 米每秒。

</details>

</details>


<a id="section-6-1-2"></a>

### 6.1.2 Basic Concepts / 基本概念

<a id="ode-order-and-solution"></a>

#### Order, solutions, and initial conditions / 阶、解与初始条件

<!-- site:lesson {"id":"ode-order-and-solution","status":"deep","phase":4,"prerequisites":["ode-model-introduction","integral-antiderivative"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to identify the order, verify a solution on an interval, and distinguish a family from a solution selected by initial data.**

An algebraic equation asks for numbers. A differential equation usually asks for a whole function, and a proposed function must pass the equation at every input in its solution interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断方程的阶数，在区间上验证解，并区分解族与初值所选出的解。**

代数方程要求找数，微分方程通常要求找整个函数。候选函数必须在求解区间的每个点都满足方程。

</details>

<!-- site:block rule -->

##### Concepts and results

The order of a differential equation is the order of the highest derivative that occurs in it. For example, $(y'')^3+y'=0$ is second order because the highest derivative is $y''$ even though it is cubed. A solution has the needed derivatives and satisfies the equation on its interval, where all terms are defined. A regular $n$th-order initial-value problem typically specifies $y,y',\ldots,y^{(n-1)}$ at one point. Existence and uniqueness of a solution depend on the hypotheses satisfied by the equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

阶数是方程中最高阶导数的阶。比如 $(y'')^3+y'=0$ 是二阶方程，因为最高阶导数是 $y''$，外面的三次方并不增加阶数。解应具有所需导数，在各项都有定义的区间上处处满足方程。正则 $n$ 阶初值问题一般在同一点指定 $y,y',\ldots,y^{(n-1)}$。解是否存在、是否唯一取决于该方程满足的条件。

</details>

<!-- site:block steps -->

##### Worked example

For $y'=2x$, integrate to get the family $y=x^2+C$. To solve $y(1)=3$, impose $1+C=3$, giving $y=x^2+2$. Check the derivative on the whole interval and check the value at $1$ independently. Merely passing through the initial point does not show that the differential equation holds.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y'=2x$，积分得到解族 $y=x^2+C$。要满足 $y(1)=3$，令 $1+C=3$，得到 $y=x^2+2$。要分别检查整个区间上的导数和在 $1$ 处的函数值。仅仅经过初始点无法说明函数满足微分方程。

</details>

<!-- site:block check -->

##### Self-check

Is $y=x^2$ a solution of $y''=2$ with $y'(0)=1$? Give a function satisfying both requirements.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$y=x^2$ 是 $y''=2$ 且 $y'(0)=1$ 的解吗？给出一个同时满足两项要求的函数。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check the differential equation and the initial condition separately and use the integration constant to set the slope.

**Solution**

$y''=2\Rightarrow y'=2x+A\Rightarrow y=x^2+Ax+B,\quad y'(0)=A=1.$

It satisfies $y''=2$ but has $y'(0)=0$. For example, $y=x^2+x$ has second derivative $2$ and first derivative $1$ at zero. An arbitrary constant can still be added because the value at zero was not specified.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将微分方程和附加条件分开检验，再由积分常数满足初始斜率。

**解答**

$y''=2\Rightarrow y'=2x+A\Rightarrow y=x^2+Ax+B,\quad y'(0)=A=1.$

它满足 $y''=2$，却有 $y'(0)=0$。例如 $y=x^2+x$ 的二阶导数是 $2$，在零点的一阶导数是 $1$。由于题目未指定零点的函数值，仍可加任意常数。

</details>

</details>


<a id="section-6-2"></a>

## 6.2 First-Order Differential Equations / 一阶常微分方程


<a id="section-6-2-1"></a>

### 6.2.1 First-Order Separable Differential Equations / 一阶可分离变量的常微分方程

<a id="ode-separation"></a>

#### Separation of variables and equilibrium solutions / 分离变量与平衡解

<!-- site:lesson {"id":"ode-separation","status":"deep","phase":4,"prerequisites":["ode-order-and-solution","integral-first-substitution"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to solve a separable equation, record equilibrium solutions before dividing, and fit the initial value.**

When the rate factors into one expression in the input and another in the unknown, the two factors can be integrated separately. A factor that vanishes may already describe a whole solution.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能求解可分离变量方程，先记录除法可能漏掉的平衡解，再代入初值。**

当变化率可拆成只含自变量和只含未知函数的两个因子时，可把它们分开积分。某个因子等于零时，可能已经给出一个完整的解。

</details>

<!-- site:block rule -->

##### Method and conditions

For $y'=g(x)h(y)$, test constant $y=c$ whenever $h(c)=0$. On a branch where $h(y)\ne0$, take an antiderivative $H$ of $1/h$ and use the chain rule, $(H(y(x)))'=g(x)$. Thus
$$
\int\frac{dy}{h(y)}=\int g(x)\,dx+C.
$$
Check each branch in the original equation on its stated interval. When the initial value problem has a unique solution, an initial value at equilibrium yields the constant solution. If uniqueness fails, a solution may remain at equilibrium for a time and then depart. For example, $y'=2\sqrt{y}$, $y(0)=0$, admits $y\equiv0$. For every $a\ge0$ it also admits the solution $y=0$ for $x\le a$ and $y=(x-a)^2$ for $x>a$. For $x>a$, both sides equal $2(x-a)$. At the join both one-sided derivatives and the right side equal zero. Separating by dividing by $\sqrt{y}$ is valid only along the positive portion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

对 $y'=g(x)h(y)$，凡 $h(c)=0$ 时先检验常值解 $y=c$。在 $h(y)\ne0$ 的分支上，取 $1/h$ 的一个原函数 $H$，由链式法则得 $(H(y(x)))'=g(x)$。因此
$$
\int\frac{dy}{h(y)}=\int g(x)\,dx+C.
$$
求出分支后，在所取区间上代回原方程检验。若初值问题的解唯一，从平衡值出发便只能得到常值解。解不唯一时，也可能先停在平衡值，后来才离开。例如 $y'=2\sqrt{y}$、$y(0)=0$ 有恒零解。对任意 $a\ge0$，还可以在 $x\le a$ 时取 $y=0$，在 $x>a$ 时取 $y=(x-a)^2$。在后一段上，方程两边都等于 $2(x-a)$。拼接点两侧的导数以及方程右端都等于零。因此这一整条曲线也满足初值问题，而除以 $\sqrt{y}$ 的计算只适用于它取正值的部分。

</details>

<!-- site:block steps -->

##### Worked example

Solve $y'=xy$ with $y(0)=-2$. The equation admits the equilibrium $y\equiv0$, which does not meet the initial condition. Since $y(0)<0$, continuity gives an interval about $0$ on which $y<0$. There the chain rule gives $(\ln|y|)'=y'/y=x$. Integrating from $0$ to $x$ yields
$$
\ln|y(x)|-\ln 2=\frac{x^2}{2}.
$$
Exponentiation gives $|y(x)|=2e^{x^2/2}$, and the negative sign is fixed by the initial value. The resulting function $y(x)=-2e^{x^2/2}$ is defined and negative on all of $\mathbb R$. Its derivative is $-2xe^{x^2/2}=xy(x)$ and $y(0)=-2$, so it solves the initial-value problem on the entire real line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求初值问题 $y'=xy,\ y(0)=-2$ 的解。原方程有平衡解 $y\equiv0$，但它不满足给定初值。由 $y(0)<0$ 和解的连续性，在 $0$ 的某个邻域内有 $y<0$。在此范围内，由链式法则得 $(\ln|y|)'=y'/y=x$。从 $0$ 到 $x$ 积分，得
$$
\ln|y(x)|-\ln 2=\frac{x^2}{2}.
$$
取指数得 $|y(x)|=2e^{x^2/2}$，初值确定应取负号。所得函数 $y(x)=-2e^{x^2/2}$ 在整个实轴上有定义且恒为负。其导数为 $-2xe^{x^2/2}=xy(x)$，且 $y(0)=-2$，故它是整个实轴上的初值问题的解。

</details>

<!-- site:block check -->

##### Self-check

For $y'=y(1-y)$, which constant solutions would division by $y(1-y)$ remove?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $y'=y(1-y)$，若直接除以 $y(1-y)$，会丢失哪些常值解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Before dividing by an expression involving the unknown, substitute its zeros directly into the equation.

**Solution**

$$
y(x)\equiv c\quad\Longrightarrow\quad 0=c(1-c)\quad\Longleftrightarrow\quad c\in\{0,1\}
$$

The constants are $y=0$ and $y=1$. Both make the right side zero and have derivative zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

除以一个含未知函数的因子之前，找出该因子的所有零点并代回。

**解答**

$$
y(x)\equiv c\quad\Longrightarrow\quad 0=c(1-c)\quad\Longleftrightarrow\quad c\in\{0,1\}
$$

常值解为 $y=0$ 和 $y=1$。两者都使右边为零，而且导数为零。

</details>

</details>


<a id="section-6-2-2"></a>

### 6.2.2 Equations Reducible to Separable Form / 可化为一阶可分离变量的微分方程

<a id="ode-homogeneous-ratio"></a>

#### First-order homogeneous equations of the form $y'=F(y/x)$ / 比值型一阶齐次方程

<!-- site:lesson {"id":"ode-homogeneous-ratio","status":"deep","phase":4,"prerequisites":["ode-separation","derivative-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to spot a dependence on the ratio of two coordinates and use the ratio as the new unknown.**

At points on the same ray from the origin, the ratio $y/x$ stays fixed. If the slope law depends only on that ratio, it is natural to track how the ratio changes along a solution.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别只依赖两个坐标之比的方程，并把比值作为新未知函数。**

从原点出发的同一条射线上，$y/x$ 保持不变。如果斜率规律只由这个比值决定，就可以沿解曲线追踪比值怎样变化。

</details>

<!-- site:block rule -->

##### Concepts and results

For $y'=F(y/x)$ on an interval excluding $x=0$, set $u=y/x$, so $y=xu$ and $y'=u+xu'$. The resulting equation $xu'=F(u)-u$ separates. Before dividing by $F(u)-u$, test its zeros, since a constant ratio gives a straight-line solution $y=ux$. In this first-order equation, “homogeneous” refers to the dependence on the ratio $y/x$. For a linear differential equation, “homogeneous” means that the forcing term is identically zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对不含 $x=0$ 的区间上的 $y'=F(y/x)$，令 $u=y/x$，于是 $y=xu$ 且 $y'=u+xu'$。得到 $xu'=F(u)-u$，可分离变量。在除以 $F(u)-u$ 前先检验它的零点，因为常值比值给出直线解 $y=ux$。这里的「齐次」指比值形式，与线性方程中右端为零的用法不同。

</details>

<!-- site:block steps -->

##### Worked example

For $y'=1+y/x$, substitute to get $u+xu'=1+u$. It reduces to $u'=1/x$. Integrate and convert back:
$$
u=\ln|x|+C,\qquad y=x(\ln|x|+C).
$$
Check by differentiating the product. Its derivative is $\ln|x|+C+1$, the original right side. Choose the positive or negative half-axis as a working interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y'=1+y/x$，代入后 $u+xu'=1+u$，化为 $u'=1/x$。积分再换回：
$$
u=\ln|x|+C,\qquad y=x(\ln|x|+C).
$$
对乘积求导核对，得到 $\ln|x|+C+1$，与原方程右边相同。应选正半轴或负半轴作为求解区间。

</details>

<!-- site:block check -->

##### Self-check

For $y'=(y/x)^2$, find the constant-ratio solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $y'=(y/x)^2$，找出比值恒定的解。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Hold the ratio constant and test when a line through the origin satisfies the equation.

**Solution**

$y=kx,\quad y'=k,\quad (y/x)^2=k^2\quad(x\ne0),\qquad k(k-1)=0.$

Constant ratios satisfy $u^2-u=0$, so $u=0$ or $u=1$. Thus $y=0$ and $y=x$ satisfy the equation on intervals avoiding zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

设比值为常数，直接检验一条过原点的直线何时满足方程。

**解答**

$y=kx,\quad y'=k,\quad (y/x)^2=k^2\quad(x\ne0),\qquad k(k-1)=0.$

常值比值满足 $u^2-u=0$，所以 $u=0$ 或 $u=1$。因此 $y=0$ 和 $y=x$ 在避开零点的区间上满足方程。

</details>

</details>


<a id="ode-affine-substitutions"></a>

#### Reducing affine expressions to separable form / 将含一次式的方程化为可分离形式

<!-- site:lesson {"id":"ode-affine-substitutions","status":"deep","phase":4,"prerequisites":["ode-homogeneous-ratio","ode-separation","derivative-chain-rule"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to decide whether a repeated affine expression or a translated ratio gives a separable equation.**

When $x$ and $y$ repeatedly occur together as one expression, name the expression first and see whether its derivative can be written in the same variable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断该把反复出现的一次式整体代换，还是先平移以得到可分离的比值方程。**

当 $x$ 和 $y$ 总是组合成同一个式子出现，可以先把这个式子作为新未知量，看看它的导数能否也用它表示。

</details>

<!-- site:block rule -->

##### Concepts and results

For $y'=F(ax+by+c)$ with $b\ne0$, set $u=ax+by+c$ and derive $u'=a+bF(u)$. For a ratio of two affine expressions, linearly independent coefficient vectors imply that the two lines defined by setting the affine expressions equal to zero intersect at a unique point. Shift that intersection to the origin and use the homogeneous ratio method on appropriate intervals. If the linear parts are proportional, use their common linear combination as the substitution. Always exclude points where the original denominator is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $y'=F(ax+by+c)$ 且 $b\ne0$，令 $u=ax+by+c$，得到 $u'=a+bF(u)$。对于两个一次式的比，若它们的线性部分独立，两条零值直线相交。把交点平移到原点，再在合适区间使用齐次比值法。若线性部分成比例，将共同的线性组合作为代换。始终排除使原分母为零的点。

</details>

<!-- site:block steps -->

##### Worked example

For $y'=(x+y+1)^2-1$, choose $u=x+y+1$. Differentiating gives $u'=1+y'=u^2$. One solution is $u=0$; on the nonzero branch $-1/u=x+C$. Convert back using $y=u-x-1$ and avoid any point where $x+C=0$ on the nonzero branch. For a ratio example, $(x+y-2)/(x-y)$ has zero lines meeting at $(1,1)$, so $X=x-1$, $Y=y-1$ turn the ratio into $(X+Y)/(X-Y)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y'=(x+y+1)^2-1$，取 $u=x+y+1$。求导得 $u'=1+y'=u^2$。一个解是 $u=0$，非零分支满足 $-1/u=x+C$。用 $y=u-x-1$ 换回，在非零分支上避开 $x+C=0$。再看分式例子，$(x+y-2)/(x-y)$ 的两条零值直线交于 $(1,1)$，所以取 $X=x-1$、$Y=y-1$ 后，比分化为 $(X+Y)/(X-Y)$。

</details>

<!-- site:block check -->

##### Self-check

For $y'=2x+y+3$, set $u=2x+y+3$. Give the equation for $u$ and the constant value of $u$ that solves it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $y'=2x+y+3$，令 $u=2x+y+3$。写出 $u$ 的方程，并求满足方程的常值 $u$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate the substitution, impose constancy, and recover the original dependent variable.

**Solution**

$u'=2+y'=2+u,\qquad u=-2\Rightarrow y=u-2x-3=-2x-5.$

The equation is $u'=2+u$. The constant solution is $u=-2$, which gives $y=-2x-5$ in the original variables.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对新变量求导，引入常值条件，再由定义还原原变量。

**解答**

$u'=2+y'=2+u,\qquad u=-2\Rightarrow y=u-2x-3=-2x-5.$

方程是 $u'=2+u$。常值解为 $u=-2$，换回原变量得到 $y=-2x-5$。

</details>

</details>


<a id="section-6-2-3"></a>

### 6.2.3 First-Order Linear Differential Equations / 一阶线性微分方程

<a id="ode-integrating-factor"></a>

#### First-order linear equations and integrating factors / 一阶线性方程与积分因子

<!-- site:lesson {"id":"ode-integrating-factor","status":"deep","phase":4,"prerequisites":["ode-order-and-solution","derivative-arithmetic","integral-first-substitution"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to derive an integrating factor and use it to solve a first-order linear initial-value problem.**

In $y'+2y$, try to recognize the two terms in a product derivative. Multiplying by $\mu(x)$ gives $\mu y'+2\mu y$. Compare this with $(\mu y)'=\mu y'+\mu' y$. Choosing $\mu'=2\mu$ makes the two expressions equal and allows one integration.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能推出积分因子，并用它解一阶线性初值问题。**

看 $y'+2y$，能不能把这两项合成一个乘积的导数？同乘 $\mu(x)$ 后得到 $\mu y'+2\mu y$。展开乘积的导数，有 $(\mu y)'=\mu y'+\mu' y$。只要选取满足 $\mu'=2\mu$ 的非零函数 $\mu$，两式就逐项相等，下一步就能直接积分。

</details>

<!-- site:block rule -->

##### Method and conditions

Write $y'+P(x)y=Q(x)$ after normalizing the coefficient of $y'$. Work on an interval where $P,Q$ are continuous. If $\mu'=\mu P$ then $(\mu y)'=\mu y'+\mu P y$. One positive choice is $\mu(x)=\exp(\int_{x_0}^xP(t)\,dt)$, which gives $\mu(x_0)=1$. With $y(x_0)=y_0$, integrate to obtain
$$
y(x)=\frac{y_0+\int_{x_0}^x\mu(t)Q(t)\,dt}{\mu(x)}.
$$
Because $\mu$ never vanishes, dividing by it recovers exactly one solution for those initial data.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

先把 $y'$ 的系数化为一，写成 $y'+P(x)y=Q(x)$，并在 $P,Q$ 连续的区间讨论。若 $\mu'=\mu P$，则 $(\mu y)'=\mu y'+\mu P y$。可取正函数 $\mu(x)=\exp(\int_{x_0}^xP(t)\,dt)$，使 $\mu(x_0)=1$。给定 $y(x_0)=y_0$，积分得到
$$
y(x)=\frac{y_0+\int_{x_0}^x\mu(t)Q(t)\,dt}{\mu(x)}.
$$
由于 $\mu$ 永不为零，除以它就唯一地得到满足这些初始数据的解。

</details>

<!-- site:block steps -->

##### Solving the initial-value problem with an integrating factor

Solve $y'+2y=1$ subject to $y(0)=2$. The factor $\mu(x)=e^{2x}$ has $\mu'=2\mu$ and $\mu(0)=1$. Multiplication gives $(e^{2x}y(x))'=e^{2x}$. Integrate from the initial point $0$ to $x$ to obtain
$$
e^{2x}y(x)-2=\int_0^x e^{2t}\,dt=\frac{e^{2x}-1}{2},
\qquad y(x)=\frac12+\frac32e^{-2x}.
$$
Without the initial condition the same calculation gives the family $y=1/2+Ce^{-2x}$. Here $C=3/2$. Direct verification gives $y'+2y=-3e^{-2x}+1+3e^{-2x}=1$ and $y(0)=2$. As $x\to+\infty$, the exponential term vanishes and the solution tends to the equilibrium $1/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**用积分因子求解初值问题**

求初值问题 $y'+2y=1,\ y(0)=2$ 的解。取积分因子 $\mu(x)=e^{2x}$，它满足 $\mu'=2\mu$ 且 $\mu(0)=1$。方程两边同乘该因子，得 $(e^{2x}y(x))'=e^{2x}$。从初始点 $0$ 积到 $x$，有
$$
e^{2x}y(x)-2=\int_0^x e^{2t}\,dt=\frac{e^{2x}-1}{2},
\qquad y(x)=\frac12+\frac32e^{-2x}.
$$
若不指定初值，同法得到解族 $y=1/2+Ce^{-2x}$，本题的初值给出 $C=3/2$。代回可验 $y'+2y=-3e^{-2x}+1+3e^{-2x}=1$ 且 $y(0)=2$。当 $x\to+\infty$ 时，指数项趋于零，解趋于平衡值 $1/2$。

</details>

<!-- site:block check -->

##### Self-check

For $xy'+2y=x$ on $x>0$, find an integrating factor after normalizing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x>0$ 上的 $xy'+2y=x$，先化为标准形式，再求一个积分因子。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Read the linear coefficient after normalization and verify that the integrating factor produces a product derivative.

**Solution**

$$
\displaystyle P(x)=2/x,\qquad \mu'=(2/x)\mu,\quad (x^2y)'=x^2y'+2xy=x^2
$$

Divide by $x$ to get $y'+(2/x)y=1$. An integrating factor is $e^{2\ln x}=x^2$. It turns the left side into $(x^2y)'$ after multiplication.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

从标准形式读出一次项系数，检验积分因子是否把左侧变成乘积的导数。

**解答**

$$
\displaystyle P(x)=2/x,\qquad \mu'=(2/x)\mu,\quad (x^2y)'=x^2y'+2xy=x^2
$$

除以 $x$ 得 $y'+(2/x)y=1$。可取积分因子 $e^{2\ln x}=x^2$。同乘后左边成为 $(x^2y)'$。

</details>

</details>


<a id="section-6-2-4"></a>

### 6.2.4 The Bernoulli Differential Equation / 伯努利方程

<a id="ode-bernoulli"></a>

#### The Bernoulli differential equation / 伯努利方程

<!-- site:lesson {"id":"ode-bernoulli","status":"deep","phase":4,"prerequisites":["ode-integrating-factor","derivative-chain-rule"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize a Bernoulli equation, transform it to a linear one, and recover permitted branches.**

The extra power of the unknown prevents linearity, but the derivative of a suitable power of the unknown can absorb it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别伯努利方程，将它化为线性方程，并换回允许的分支。**

未知函数的额外幂次使方程不再线性，不过未知函数某个合适幂次的导数可以把这项吸收进去。

</details>

<!-- site:block rule -->

##### Method and conditions

For $y'+Py=Qy^m$ with $m\ne0,1$, work on a nonzero branch where the powers are differentiable. Divide by $y^m$ and set $u=y^{1-m}$, so $u'=(1-m)y^{-m}y'$. Multiplying by $1-m$ gives
$$
u'+(1-m)Pu=(1-m)Q.
$$
Solve the linear equation for $u$, then invert the power on the chosen branch. Check the zero solution separately if the original equation is defined there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

对 $y'+Py=Qy^m$ 且 $m\ne0,1$，在各幂可导的非零分支讨论。除以 $y^m$，令 $u=y^{1-m}$，则 $u'=(1-m)y^{-m}y'$。再乘 $1-m$ 得
$$
u'+(1-m)Pu=(1-m)Q.
$$
先解 $u$ 的线性方程，再在所选分支上反解幂关系。若原方程在零值处有定义，还应单独检查零解。

</details>

<!-- site:block steps -->

##### Worked example

For $y'+y=y^2$, direct substitution first gives the equilibrium $y\equiv0$. On any interval where $y\ne0$, put $u=1/y$. Then $u'=-y'/y^2=u-1$, so $u'-u=-1$. Since $(e^{-x}u)'=-e^{-x}$, integration gives $u=1+Ce^x$ and
$$
y(x)=\frac{1}{1+Ce^x}.
$$
For $C\ge0$ this solution is defined on all of $\mathbb R$, and $C=0$ gives the other equilibrium $y\equiv1$. For $C<0$ the denominator vanishes at $x=\ln(-1/C)$. Each side of this point is a separate maximal interval of definition. On either side, $y'=-Ce^x/(1+Ce^x)^2=y^2-y$, as required.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y'+y=y^2$，先代回验证平衡解 $y\equiv0$。在 $y\ne0$ 的区间上，令 $u=1/y$，则 $u'=-y'/y^2=u-1$，即 $u'-u=-1$。由 $(e^{-x}u)'=-e^{-x}$ 积分得 $u=1+Ce^x$，反代得
$$
y(x)=\frac{1}{1+Ce^x}.
$$
若 $C\ge0$，解在整个实轴上有定义，其中 $C=0$ 给出另一个平衡解 $y\equiv1$。若 $C<0$，分母在 $x=\ln(-1/C)$ 处为零，该点左右两侧分别是两个不同的最大定义区间。在各自区间内，$y'=-Ce^x/(1+Ce^x)^2=y^2-y$，与原方程一致。

</details>

<!-- site:block check -->

##### Self-check

If $m=3$ and you work on $y>0$, what substitution and inverse do you use?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $m=3$ 且在 $y>0$ 上求解，应该如何代换和反代？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the Bernoulli power $1-m$ and the prescribed sign when inverting the substitution.

**Solution**

$u=y^{1-3},\quad u'=-2y^{-3}y',\quad y^2=1/u,\quad u>0.$

Use $u=y^{-2}=1/y^2$ and recover $y=1/\sqrt u$ where $u>0$. The positive branch was specified before the substitution.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

伯努利代换取指数 $1-m$，还原时使用已知解的符号。

**解答**

$u=y^{1-3},\quad u'=-2y^{-3}y',\quad y^2=1/u,\quad u>0.$

令 $u=y^{-2}=1/y^2$，在 $u>0$ 时还原 $y=1/\sqrt u$。正分支在换元前已经指定。

</details>

</details>


<a id="section-6-2-5"></a>

### 6.2.5 Other Equations Reducible to First-Order Linear Form / 其他可化为一阶线性微分方程的例子

<a id="ode-other-linearizing-substitutions"></a>

#### Linearizing substitutions for first-order differential equations / 化一阶微分方程为线性方程的变量代换

<!-- site:lesson {"id":"ode-other-linearizing-substitutions","status":"deep","phase":4,"prerequisites":["ode-integrating-factor","derivative-chain-rule"],"aliases":["Recognizing a hidden linear equation","识别可线性化的组合"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize an expression and its derivative inside a nonlinear equation and test whether the resulting candidate can be inverted.**

The appearance of $yy'$ next to $y^2$ is a clue. Both are built from the square of the unknown, one as a derivative and the other as a value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从非线性方程中认出同一表达式和它的导数，并检查代换后的解能否反解。**

$yy'$ 与 $y^2$ 同时出现是一个线索。两项都来自未知函数的平方，一项对应导数，一项对应函数值。

</details>

<!-- site:block rule -->

##### Concepts and results

Try $u=\phi(y)$ when the equation contains $\phi(y)$ and a multiple of $\phi'(y)y'$. If the transformed equation is linear, solve it for $u$ first. Choose a real differentiable inverse branch to recover $y$. At points where the inverse formula fails to be differentiable, check any proposed continuation in the original equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

当方程同时含 $\phi(y)$ 和 $\phi'(y)y'$ 的倍数时，可以令 $u=\phi(y)$。若新方程是线性的，先求 $u$，再选实值可导的反函数分支还原 $y$。遇到反代公式不可导的点，要在原方程中检验能否延拓。

</details>

<!-- site:block steps -->

##### Worked example

For $yy'+y^2=x$, set $u=y^2$, so $u'=2yy'$. The equation becomes $u'+2u=2x$. Multiplication by $e^{2x}$ or direct verification gives $u=x-1/2+Ce^{-2x}$. On any interval where $u>0$, take $y=\sqrt u$ or $y=-\sqrt u$. Each gives $yy'=u'/2$. A zero of $u$ with $x\ne0$ cannot lie in a differentiable solution: at $y=0$ the original left side is zero and therefore requires $x=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $yy'+y^2=x$，令 $u=y^2$，则 $u'=2yy'$。方程变为 $u'+2u=2x$。同乘 $e^{2x}$ 或直接验证，可得 $u=x-1/2+Ce^{-2x}$。在 $u>0$ 的任一区间取 $y=\sqrt u$ 或 $y=-\sqrt u$，两者都满足 $yy'=u'/2$。若 $u$ 在 $x\ne0$ 时为零，该点不能属于可导解，因为在 $y=0$ 时原方程左侧为零，要求 $x=0$。

</details>

<!-- site:block check -->

##### Self-check

For $3y^2y'+y^3=x$, which substitution gives a linear equation? Write it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $3y^2y'+y^3=x$，用什么代换可得到线性方程？请写出来。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Look for a power of the unknown whose derivative gives the entire product term.

**Solution**

$u'= (y^3)'=3y^2y',\qquad 3y^2y'+y^3=u'+u.$

Use $u=y^3$, giving $u'+u=x$. At a zero of $u$, differentiability of the recovered cube-root solution still needs checking.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

寻找导数刚好产生乘积项的幂函数。

**解答**

$u'= (y^3)'=3y^2y',\qquad 3y^2y'+y^3=u'+u.$

令 $u=y^3$，得到 $u'+u=x$。若 $u$ 为零，还要检查用立方根还原的解是否可导。

</details>

</details>


<a id="section-6-3"></a>

## 6.3 Reduction of Order for Higher-Order Differential Equations / 可降阶的高阶微分方程

<a id="ode-repeated-integration"></a>

### Order reduction by repeated integration / 用逐次积分降阶

<!-- site:lesson {"id":"ode-repeated-integration","status":"deep","phase":4,"prerequisites":["ode-order-and-solution","integral-antiderivative"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to solve an equation giving the highest derivative directly and preserve an independent constant at each step.**

If you know the acceleration, one integration gives velocity and another gives position. Each changes the type of quantity and leaves a separate starting value to determine.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能求解直接给出最高阶导数的方程，并在每步积分中保留独立常数。**

知道加速度后，积一次得到速度，再积一次得到位置。每一步都换了一种物理量，也留下一个待定的起始值。

</details>

<!-- site:block rule -->

#### Concepts and results

When $y^{(n)}=f(x)$ for continuous $f$ on an interval, integrate successively $n$ times. Keep one new constant each time. With data for derivatives at $x_0$, you can instead integrate from $x_0$ each time and add the specified derivative value there. This is the order-reduction method for equations with no lower derivatives on the right.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $y^{(n)}=f(x)$ 且 $f$ 在区间上连续，逐次积分 $n$ 次。每一步保留一个新常数。已知 $x_0$ 处各阶导数的数据时，也可以每步从 $x_0$ 作定积分，再加上该阶导数在起点的已知值。这个降阶法适用于右边没有低阶导数的方程。

</details>

<!-- site:block steps -->

#### Worked example

Solve $y'''=6$ with $y''(0)=4$, $y'(0)=-1$, and $y(0)=2$. Integrate in descending derivative order. First $y''=6x+4$, then $y'=3x^2+4x-1$, and finally $y=x^3+2x^2-x+2$. The coefficients are introduced as the lower derivatives are recovered. Differentiate the final expression three times and cross-check the three values at zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

解 $y'''=6$，其中 $y''(0)=4$、$y'(0)=-1$、$y(0)=2$。按导数阶数从高到低积分，先得 $y''=6x+4$，再得 $y'=3x^2+4x-1$，最后是 $y=x^3+2x^2-x+2$。各系数是在还原低阶导数时逐步确定的。最后求三次导数，并核对零点的三个给定值。

</details>

<!-- site:block check -->

#### Self-check

If $y''=0$ and $y(1)=4$, is the solution unique? Express the remaining freedom.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $y''=0$ 且 $y(1)=4$，解是否唯一？写出仍可自由选取的量。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Integrate twice and count which constants are fixed by the given data.

**Solution**

$y'=A,\quad y=Ax+B,\quad A+B=4\Rightarrow B=4-A.$

The slope is an arbitrary constant $A$. Every solution satisfying the data is $y=4+A(x-1)$, so the initial height alone does not fix the slope.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

两次积分后计算每条初始数据能确定几个常数。

**解答**

$y'=A,\quad y=Ax+B,\quad A+B=4\Rightarrow B=4-A.$

斜率是任意常数 $A$。满足数据的解是 $y=4+A(x-1)$，所以只指定初始高度不能确定斜率。

</details>

</details>


<a id="ode-missing-dependent-variable"></a>

### Reducing order when the dependent variable is absent / 方程不显含因变量时的降阶

<!-- site:lesson {"id":"ode-missing-dependent-variable","status":"deep","phase":4,"prerequisites":["ode-order-and-solution","ode-separation"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to lower the order when the equation contains the slope and its derivative but omits the original height.**

If shifting a solution vertically leaves the equation unchanged, solve first for the slope, then restore the height.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在方程含斜率及其导数却不显含原高度时进行降阶。**

若把解曲线竖直平移后方程仍成立，可以先求斜率，再还原高度。

</details>

<!-- site:block rule -->

#### Concepts and results

For $y''=F(x,y')$, set $p(x)=y'(x)$ so $p'=F(x,p)$ is first order. Solve for $p$, including any constant solutions for $p$, then integrate $y'=p$ to recover $y$. The integration adds a constant that determines the vertical shift.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $y''=F(x,y')$，令 $p(x)=y'(x)$，得到一阶方程 $p'=F(x,p)$。先求 $p$，包括可能的常斜率解，再积分 $y'=p$ 还原 $y$。新增的积分常数决定竖直平移量。

</details>

<!-- site:block steps -->

#### Worked example

Solve $y''=2y'$ with $y'(0)=3$ and $y(0)=4$. The slope solves $p'=2p$ and $p(0)=3$, giving $p=3e^{2x}$. One more integration gives $y=(3/2)e^{2x}+C$. The height condition sets $C=5/2$. Even without data, the constant slope $p=0$ must be included, giving the constant-height solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

解 $y''=2y'$ 且 $y'(0)=3$、$y(0)=4$。斜率满足 $p'=2p$ 和 $p(0)=3$，故 $p=3e^{2x}$。再积分得 $y=(3/2)e^{2x}+C$，由高度初值定出 $C=5/2$。即使没有初值，也应把常斜率 $p=0$ 纳入讨论，它给出常值高度解。

</details>

<!-- site:block check -->

#### Self-check

Solve $y''=y'+1$ for solutions with constant slope. What form do they have?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $y''=y'+1$ 中斜率恒定的解。这些解是什么形式？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

If the slope is constant, set the second derivative to zero and check the resulting line.

**Solution**

$y=px+C\Rightarrow y'=p,\quad y''=0,\quad 0=p+1.$

For constant $p$, the equation is $0=p+1$, so $p=-1$. Integrating gives $y=-x+C$. Substitution verifies the whole family.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

令一阶导数恒定，让二阶导数为零，并代回确认。

**解答**

$y=px+C\Rightarrow y'=p,\quad y''=0,\quad 0=p+1.$

若 $p$ 恒定，方程化为 $0=p+1$，所以 $p=-1$。积分得到 $y=-x+C$，代回可验证整个解族。

</details>

</details>


<a id="ode-missing-independent-variable"></a>

### Reducing order when the independent variable is absent / 方程不显含自变量时的降阶

<!-- site:lesson {"id":"ode-missing-independent-variable","status":"deep","phase":4,"prerequisites":["ode-missing-dependent-variable","derivative-chain-rule","function-inverse"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to use position as the local variable for the slope, and explain what needs separate treatment at a turning point.**

When the acceleration law depends on position and velocity but does not mention time, you can compare speeds at different positions. This requires a part of the motion where position can identify time.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在局部用位置作斜率的自变量，并解释转向点为什么要单独处理。**

当加速度规律只涉及位置和速度，不显含时间时，可以比较各个位置的速度。为此，要先选一段能由位置辨认时间的运动。

</details>

<!-- site:block rule -->

#### Concepts and results

For $y''=F(y,y')$, on a branch where $y'\ne0$, use the local inverse to write $y'=p(y)$. Then the chain rule gives $y''=p(y)\,dp/dy$. Solve the reduced equation $p\,dp/dy=F(y,p)$ and then solve $dy/dx=p(y)$. Equilibria satisfy $F(c,0)=0$ for the constant solution $y=c$. A turning point may join branches of the same solution, so verify there with the original equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $y''=F(y,y')$，在 $y'\ne0$ 的分支上用局部反函数得到 $y'=p(y)$。链式法则给出 $y''=p(y)\,dp/dy$。先解降阶方程 $p\,dp/dy=F(y,p)$，再解 $dy/dx=p(y)$。常值解 $y=c$ 须满足 $F(c,0)=0$。转向点可能连接同一解的不同分支，要回到原方程检验。

</details>

<!-- site:block steps -->

#### Worked example

Solve $y''=-y$ with $y(0)=0$ and $y'(0)=1$. Since $y'(0)>0$, use $p(y)=y'$ locally. The reduced equation $p\,dp/dy=-y$ gives $p^2+y^2=C$. The initial data give $C=1$, and the positive sign of $p$ near zero selects $y'=\sqrt{1-y^2}$. Thus
$$
\int_0^{y(x)}\frac{ds}{\sqrt{1-s^2}}=x,\qquad y(x)=\sin x
$$
on the increasing branch containing $x=0$. At $x=\pi/2$, $y'=0$ and this choice of $p$ no longer describes the continuation. The function $\sin x$ itself satisfies $y''=-y$ and both initial conditions on $\mathbb R$, so it gives the global solution, including the decreasing branch beyond the turning point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求初值问题 $y''=-y,\ y(0)=0,\ y'(0)=1$ 的解。由于 $y'(0)>0$，在初始点附近可将 $p(y)=y'$ 看作 $y$ 的函数。由降阶方程 $p\,dp/dy=-y$ 积分得 $p^2+y^2=C$。初值给出 $C=1$，又因初始点附近 $p>0$，须取 $y'=\sqrt{1-y^2}$。故
$$
\int_0^{y(x)}\frac{ds}{\sqrt{1-s^2}}=x,\qquad y(x)=\sin x,
$$
这给出包含 $x=0$ 的递增分支。在 $x=\pi/2$ 处有 $y'=0$，越过此点后不能沿用正根。函数 $\sin x$ 本身在整个实轴上满足 $y''=-y$ 和两个初始条件，因此它给出全局解，也包括转折点后的递减分支。

</details>

<!-- site:block check -->

#### Self-check

For $y''=-y$, does $y'=0$ at one instant imply a constant solution? Give an example.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $y''=-y$，某一时刻 $y'=0$ 是否就意味着解为常值？举例说明。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Distinguish a zero slope at one instant from a derivative identically zero on an interval.

**Solution**

$$
y=\cos x,\quad y'=-\sin x,\quad y''=-\cos x=-y,\qquad y(0)=1,\quad y(\pi)=-1
$$

With $y=\cos x$, the slope at zero is zero but $y''(0)=-1$. The only constant solution is $y=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

区分某时刻斜率为零和整个区间斜率恒为零。

**解答**

$$
y=\cos x,\quad y'=-\sin x,\quad y''=-\cos x=-y,\qquad y(0)=1,\quad y(\pi)=-1
$$

对 $y=\cos x$，零点斜率为零，但 $y''(0)=-1$。唯一的常值解是 $y=0$。

</details>

</details>


<a id="section-6-4"></a>

## 6.4 Higher-Order Linear Differential Equations / 高阶线性微分方程


<a id="section-6-4-1"></a>

### 6.4.1 Examples of Higher-Order Linear Differential Equations / 高阶线性微分方程举例

<a id="ode-linear-models"></a>

#### Second-order linear models of mechanical and electrical systems / 机械振动与电路的二阶线性微分方程模型

<!-- site:lesson {"id":"ode-linear-models","status":"deep","phase":4,"prerequisites":["ode-model-introduction","ode-order-and-solution"],"aliases":["Second-order linear models","二阶线性微分方程的模型"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to construct a second-order linear model and name the role of each term.**

A displaced spring pulls toward equilibrium. A damper resists velocity. The law of motion adds these forces before relating them to acceleration.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能建立二阶线性模型，并说出每一项的作用。**

弹簧被拉离平衡处后，回复力朝向平衡位置。阻尼力抵抗速度。运动规律先将这些力相加，再与加速度联系起来。

</details>

<!-- site:block rule -->

##### Concepts and results

With mass $m>0$, damping $c\ge0$, and spring constant $k>0$, let $x(t)$ be displacement from equilibrium. The force balance is
$$
m x''+c x'+k x=F(t).
$$
It is linear because the unknown and its derivatives occur only in first-degree terms with coefficients independent of them. In a series RLC circuit, the same structure is $Lq''+Rq'+q/C=E(t)$ for charge $q$, with current $q'$ and inductance $L>0$, resistance $R$, and capacitance $C>0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设质量 $m>0$、阻尼系数 $c\ge0$、劲度系数 $k>0$，令 $x(t)$ 为偏离平衡位置的位移。受力方程为
$$
m x''+c x'+k x=F(t).
$$
未知函数及其导数只以一次项出现，且系数与它们无关，因此这是线性方程。串联 RLC 电路中，关于电荷 $q$ 的同类方程为 $Lq''+Rq'+q/C=E(t)$，电流为 $q'$，其中电感 $L>0$、电阻为 $R$、电容 $C>0$。

</details>

<!-- site:block steps -->

##### Worked example

For $m=2$, $c=3$, $k=8$ and forcing $F(t)=4\cos t$, the equation is $2x''+3x'+8x=4\cos t$. Divide by $2$ to get normal form. If released from rest after displacement $1$, the data are $x(0)=1$ and $x'(0)=0$. Replacing $x$ by $x^3$ in the restoring term would make the equation nonlinear.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

若 $m=2$、$c=3$、$k=8$，外力为 $F(t)=4\cos t$，方程为 $2x''+3x'+8x=4\cos t$。同除以 $2$ 即得标准形式。如果在位移 $1$ 处从静止释放，初始数据是 $x(0)=1$ 和 $x'(0)=0$。若将回复力项中的 $x$ 改为 $x^3$，方程就变为非线性。

</details>

<!-- site:block check -->

##### Self-check

Classify $y''+t y'+(1+t^2)y=\sin t$ by order, linearity, and homogeneity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

判断 $y''+t y'+(1+t^2)y=\sin t$ 的阶数、线性及是否有外加项。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Inspect the highest derivative, the degree in the unknown and its derivatives, and whether the forcing vanishes identically.

**Solution**

$a_2(t)=1,\qquad a_1(t)=t,\qquad a_0(t)=1+t^2,\qquad r(t)=\sin t.$

It is a second-order, nonhomogeneous linear differential equation with variable coefficients and forcing term $\sin t$. The coefficients depend on the independent variable only.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按最高阶导数、各阶未知量的次数以及右端是否恒为零逐项判断。

**解答**

$a_2(t)=1,\qquad a_1(t)=t,\qquad a_0(t)=1+t^2,\qquad r(t)=\sin t.$

它是二阶线性方程，系数随自变量变化，且有非零外加项 $\sin t$。各系数只依赖自变量。

</details>

</details>


<a id="section-6-4-2"></a>

### 6.4.2 Structure of Solutions of Linear Differential Equations / 线性微分方程解的结构

<a id="ode-linear-superposition"></a>

#### Linear differential equations and superposition of homogeneous solutions / 线性微分方程与齐次解的叠加原理

<!-- site:lesson {"id":"ode-linear-superposition","status":"deep","phase":4,"prerequisites":["ode-linear-models","derivative-arithmetic"],"aliases":["Linear differential equations and the superposition principle","线性方程与齐次解叠加"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to combine solutions correctly and track the forcing term under addition and scaling.**

Differentiating a sum gives the sum of its derivatives. Writing the whole left-hand side as a single operation makes the same rule visible at the equation level.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能正确叠加解，并追踪相加或数乘后右端怎样变化。**

和的导数等于导数的和。把整个左端记成一个运算，就能在方程层面看出同样的规则。

</details>

<!-- site:block rule -->

##### Concepts and results

For a normalized linear equation, write
$$
L[y]=y^{(n)}+a_{n-1}(x)y^{(n-1)}+\cdots+a_0(x)y=r(x).
$$
By linearity of differentiation, $L[\alpha y_1+\beta y_2]=\alpha L[y_1]+\beta L[y_2]$ for constants $\alpha,\beta$. If both right sides vanish, every such combination still solves the homogeneous equation. For nonzero forcing, the right side also combines with those coefficients.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

将标准形式的线性方程记为
$$
L[y]=y^{(n)}+a_{n-1}(x)y^{(n-1)}+\cdots+a_0(x)y=r(x).
$$
由求导的线性，对常数 $\alpha,\beta$ 有 $L[\alpha y_1+\beta y_2]=\alpha L[y_1]+\beta L[y_2]$。若两个解的右端均为零，任何这种组合仍解齐次方程。右端非零时，右端也按相同系数组合。

</details>

<!-- site:block steps -->

##### Worked example

For $L[y]=y''+y$, both $\cos x$ and $\sin x$ give zero. Hence $3\cos x-2\sin x$ does too. The functions $1$ and $x$ give right sides $1$ and $x$, so $2+x$ gives $2+x$. If two solutions both give the same nonzero $r$, their sum gives $2r$ while their difference gives zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $L[y]=y''+y$，$\cos x$ 与 $\sin x$ 都给出零，所以 $3\cos x-2\sin x$ 也给出零。函数 $1$ 和 $x$ 分别给出右端 $1$ 和 $x$，于是 $2+x$ 给出 $2+x$。如果两个解的右端都是同一个非零 $r$，它们的和给出 $2r$，差给出零。

</details>

<!-- site:block check -->

##### Self-check

If $L[u]=r$ and $L[v]=r$, what are $L[2u-v]$ and $L[u+v]$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $L[u]=r$ 且 $L[v]=r$，求 $L[2u-v]$ 与 $L[u+v]$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Apply linearity term by term and combine the identical right-hand sides.

**Solution**

$L[\alpha u+\beta v]=\alpha L[u]+\beta L[v]=(\alpha+\beta)r.$

They are $2r-r=r$ and $r+r=2r$, respectively. The first combination preserves the forcing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

线性算子可以逐项作用，保留系数后合并两个相同右端。

**解答**

$L[\alpha u+\beta v]=\alpha L[u]+\beta L[v]=(\alpha+\beta)r.$

分别是 $2r-r=r$ 和 $r+r=2r$。第一种组合保留原右端。

</details>

</details>


<a id="ode-fundamental-solutions"></a>

#### Fundamental sets of solutions and the Wronskian / 基本解组与朗斯基行列式

<!-- site:lesson {"id":"ode-fundamental-solutions","status":"deep","phase":4,"prerequisites":["ode-linear-superposition","ode-order-and-solution"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to tell whether candidate solutions give enough independent freedom to satisfy initial data.**

Two solutions related by a constant multiple only let you vary one direction of initial data. A second-order equation needs two independent directions if you want to choose both a starting value and a starting slope.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断候选解是否给出了足够多的独立方向来满足初始数据。**

若两个解互为常数倍，只能沿一个方向改变初始数据。对于二阶方程，要能自由选择初始函数值和斜率，就需要两个独立方向。

</details>

<!-- site:block rule -->

##### Concepts and results

For an $n$th-order homogeneous linear differential equation in standard form with continuous coefficients on an interval, a **fundamental set of solutions** consists of $n$ solutions that are linearly independent on that interval. Its Wronskian is the determinant whose row $i$, column $j$ entry is $y_j^{(i-1)}$. For the second-order case:
$$
W(y_1,y_2)(x)=
\begin{vmatrix}y_1(x)&y_2(x)\\y_1'(x)&y_2'(x)\end{vmatrix}
=y_1y_2'-y_1'y_2.
$$
If the determinant at one point is nonzero, the vectors of initial data are independent. Solve for the coefficients of a linear combination that matches any given initial vector. Uniqueness for the linear initial-value problem with continuous coefficients shows that this combination is the entire solution matching those data.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对区间上系数连续、已化为标准形式的 $n$ 阶线性齐次方程，基本解组由 $n$ 个线性无关解构成。其朗斯基行列式的第 $i$ 行、第 $j$ 列元素为 $y_j^{(i-1)}$。二阶情形为：
$$
W(y_1,y_2)(x)=
\begin{vmatrix}y_1(x)&y_2(x)\\y_1'(x)&y_2'(x)\end{vmatrix}
=y_1y_2'-y_1'y_2.
$$
若某点的行列式非零，初始数据向量线性无关，能为任意给定初值解出线性组合的系数。对系数连续的线性初值问题，唯一性说明此组合就是满足这组数据的整个区间上的解。

</details>

<!-- site:block steps -->

##### Worked example

For $y''+y=0$, both $\cos x$ and $\sin x$ solve the equation. At $x=0$ their initial-data columns are $(1,0)$ and $(0,1)$, so the determinant is $1$. They therefore form a fundamental set. For $y(0)=2$ and $y'(0)=-3$, the two columns immediately give $y=2\cos x-3\sin x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y''+y=0$，$\cos x$ 和 $\sin x$ 都满足方程。在 $x=0$ 处，两列初始数据为 $(1,0)$ 和 $(0,1)$，行列式为 $1$，所以它们构成基本解组。给定 $y(0)=2$、$y'(0)=-3$，由这两列立即得到 $y=2\cos x-3\sin x$。

</details>

<!-- site:block check -->

##### Self-check

Do $\cos x$ and $2\cos x$ form a fundamental set of solutions of $y''+y=0$? Which initial data at $x=0$ cannot be attained by their linear combinations?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\cos x$ 与 $2\cos x$ 是否构成 $y''+y=0$ 的基本解组？它们的线性组合无法满足 $x=0$ 处的哪类初值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Differentiate the general linear combination and inspect its possible initial slopes.

**Solution**

$w=(A+2B)\cos x,\qquad w'=-(A+2B)\sin x,\quad w'(0)=0.$

The two functions are linearly dependent. Every combination has $y'(0)=0$, so a nonzero initial slope is impossible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

直接写出线性组合的一阶导数，观察所有初始斜率构成的集合。

**解答**

$w=(A+2B)\cos x,\qquad w'=-(A+2B)\sin x,\quad w'(0)=0.$

两个解成倍数关系，因而线性相关。任意线性组合都满足 $y'(0)=0$，因此无法得到非零初始斜率。

</details>

</details>


<a id="ode-particular-plus-homogeneous"></a>

#### The general solution of a nonhomogeneous linear differential equation / 非齐次线性微分方程通解的结构

<!-- site:lesson {"id":"ode-particular-plus-homogeneous","status":"deep","phase":4,"prerequisites":["ode-linear-superposition","ode-fundamental-solutions"],"aliases":["The general solution of a nonhomogeneous linear equation","非齐次方程的解的结构"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to assemble the general solution of a forced equation from one forced response and the homogeneous family.**

A forced solution responds to a specified input. Any two responses to that same input must differ by a motion that needs no input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用一个非齐次特解和齐次通解，合成非齐次方程的通解。**

非齐次解响应给定的外加输入。对同一个输入，两种响应的差一定是在没有该输入时仍能存在的运动。

</details>

<!-- site:block rule -->

##### Concepts and results

For a linear operator $L$, suppose $L[y_p]=r$ on an interval. Then the general solution of $L[y]=r$ is the sum of this particular solution and the general solution of the associated homogeneous equation:
$$
y=y_p+y_h,\qquad L[y_h]=0.
$$
Subtract to get $L[y-y_p]=r-r=0$ for any solution of the nonhomogeneous equation. Conversely adding a homogeneous solution preserves the forcing. Apply the initial conditions after adding both pieces.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对线性算子 $L$，设区间上 $L[y_p]=r$。则 $L[y]=r$ 的全部解形如
$$
y=y_p+y_h,\qquad L[y_h]=0.
$$
任取非齐次解，相减有 $L[y-y_p]=r-r=0$。反过来，加一个齐次解会保留原右端。要把两部分相加之后再套初始条件。

</details>

<!-- site:block steps -->

##### Worked example

Solve $y''+y=1$ with $y(0)=0$ and $y'(0)=2$. The constant $y_p=1$ solves the forced equation. Add $C_1\cos x+C_2\sin x$ from the homogeneous equation. At zero, $1+C_1=0$ and $C_2=2$, giving $y=1-\cos x+2\sin x$. Check that the trigonometric terms produce zero under the left side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

解 $y''+y=1$，初值为 $y(0)=0$、$y'(0)=2$。常值 $y_p=1$ 解非齐次方程。加上齐次部分 $C_1\cos x+C_2\sin x$。在零处有 $1+C_1=0$、$C_2=2$，于是 $y=1-\cos x+2\sin x$。代回左端，验证三角函数项的贡献为零。

</details>

<!-- site:block check -->

##### Self-check

Suppose $u$ and $v$ solve the same nonhomogeneous linear equation. Which of $u-v$ and $(u+v)/2$ solves the associated homogeneous equation?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $u,v$ 解同一个非齐次线性方程，$u-v$ 和 $(u+v)/2$ 中哪个是齐次解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Track the sum of the coefficients, which scales the common forcing term.

**Solution**

$$
L[\alpha u+\beta v]=(\alpha+\beta)r,\qquad 1+(-1)=0,\quad \tfrac12+\tfrac12=1
$$

By linearity, $L[u-v]=r-r=0$, so $u-v$ solves the homogeneous equation. The average satisfies $L[(u+v)/2]=(r+r)/2=r$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检查组合系数之和：相同的非齐次右端按这个和缩放。

**解答**

$$
L[\alpha u+\beta v]=(\alpha+\beta)r,\qquad 1+(-1)=0,\quad \tfrac12+\tfrac12=1
$$

由线性性，$L[u-v]=r-r=0$，因此 $u-v$ 解对应的齐次方程。平均值满足 $L[(u+v)/2]=(r+r)/2=r$。

</details>

</details>


<a id="section-6-5"></a>

## 6.5 Linear Differential Equations with Constant Coefficients / 常系数线性微分方程


<a id="section-6-5-1"></a>

### 6.5.1 Homogeneous Linear Equations with Constant Coefficients / 常系数线性齐次微分方程

<a id="ode-characteristic-roots"></a>

#### Characteristic roots of second-order linear equations with constant coefficients / 二阶常系数线性微分方程的特征根

<!-- site:lesson {"id":"ode-characteristic-roots","status":"deep","phase":4,"prerequisites":["ode-fundamental-solutions","derivative-basic-formulas"],"aliases":["Characteristic roots and homogeneous solutions","特征根与齐次解"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a second-order constant-coefficient equation into a quadratic and interpret all three root cases.**

For an exponential, each differentiation only multiplies by a constant. This is why a differential equation can become an algebraic equation for that multiplier.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把二阶常系数方程转为二次方程，并处理三种根的情形。**

指数函数每求导一次，只多乘一个常数。所以关于导数的方程能变成关于这个常数的代数方程。

</details>

<!-- site:block rule -->

##### Concepts and results

For $y''+py'+qy=0$ with real constants $p$ and $q$, substituting $y=e^{rx}$ yields the characteristic equation $r^2+pr+q=0$. Use the root type to obtain two independent solutions:

- Distinct real roots $r_1,r_2$: $e^{r_1x}$ and $e^{r_2x}$.
- Double real root $r$: $e^{rx}$ and $xe^{rx}$.
- Complex roots $\alpha\pm i\beta$, $\beta>0$: $e^{\alpha x}\cos(\beta x)$ and $e^{\alpha x}\sin(\beta x)$.

The complex case follows by taking the real and imaginary parts of a complex exponential. For a double root, writing $y=e^{rx}v$ reduces the equation to $v''=0$. For each pair, the Wronskian at zero is nonzero. The pair therefore forms a fundamental set of solutions, and every solution is a linear combination of its two members.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对实常数 $p,q$，在 $y''+py'+qy=0$ 中代入 $y=e^{rx}$，得特征方程 $r^2+pr+q=0$。按根的情形选两个线性无关解：

- 两个不同实根 $r_1,r_2$：$e^{r_1x}$ 和 $e^{r_2x}$。
- 一个二重实根 $r$：$e^{rx}$ 和 $xe^{rx}$。
- 共轭复根 $\alpha\pm i\beta$，$\beta>0$：$e^{\alpha x}\cos(\beta x)$ 和 $e^{\alpha x}\sin(\beta x)$。

复根情形来自取复指数的实部、虚部。二重根时，写成 $y=e^{rx}v$ 可将方程化为 $v''=0$。以上每对解在零点的朗斯基行列式均非零，因此任一解都是其线性组合。

</details>

<!-- site:block steps -->

##### Worked example

For $y''+4y'+13y=0$, the characteristic equation is $r^2+4r+13=0$ and the roots are $-2\pm3i$. The real solution family is $e^{-2x}(C_1\cos3x+C_2\sin3x)$. Here the angular frequency is $3$ and the exponential factor produces decay as $x\to+\infty$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $y''+4y'+13y=0$，特征方程为 $r^2+4r+13=0$，根为 $-2\pm3i$。实解族为 $e^{-2x}(C_1\cos3x+C_2\sin3x)$。其中角频率为 $3$，指数因子使解在 $x\to+\infty$ 时衰减。

</details>

<!-- site:block check -->

##### Self-check

Find the general solution of $y''-6y'+9y=0$. Which second function would be missing if you copied the same exponential twice?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $y''-6y'+9y=0$ 的通解。如果把同一个指数函数写两遍，会漏掉哪个函数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Factor out the repeated exponential; the remaining factor then has zero second derivative.

**Solution**

$y=e^{3x}v,\qquad y''-6y'+9y=e^{3x}v''=0\Rightarrow v=C_1+C_2x.$

The polynomial is $(r-3)^2$, so $y=(C_1+C_2x)e^{3x}$. The independent second function is $xe^{3x}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

重根可通过提取指数因子来处理，剩余函数满足二阶导数为零。

**解答**

$y=e^{3x}v,\qquad y''-6y'+9y=e^{3x}v''=0\Rightarrow v=C_1+C_2x.$

特征多项式为 $(r-3)^2$，所以 $y=(C_1+C_2x)e^{3x}$。第二个独立函数为 $xe^{3x}$。

</details>

</details>


<a id="ode-multiple-root-bases"></a>

#### Repeated characteristic roots of higher-order linear equations with constant coefficients / 高阶常系数线性微分方程的重复特征根

<!-- site:lesson {"id":"ode-multiple-root-bases","status":"deep","phase":4,"prerequisites":["ode-characteristic-roots","ode-fundamental-solutions"],"aliases":["Repeated characteristic roots of higher-order linear equations","高阶常系数方程的重根"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to construct the basis for a higher-order constant-coefficient equation, including repeated roots.**

A repeated root supplies more than one independent mode. The extra solutions arise by multiplying the exponential by successive powers of the independent variable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能构造高阶常系数方程的基本解组，包括有重根的情形。**

重根能给出多个独立解。额外的解来自在指数函数前乘以自变量的一系列幂。

</details>

<!-- site:block rule -->

##### Concepts and results

Let $D=d/dx$ and let $P$ be the characteristic polynomial of the operator $P(D)$. A root $r$ of multiplicity $m$ supplies $x^k e^{rx}$ for $k=0,\ldots,m-1$. Indeed,
$$
(D-r)(e^{rx}v)=e^{rx}v',
$$
so $(D-r)^m$ annihilates the product when $v$ has degree less than $m$. For a repeated conjugate pair, take real and imaginary parts for each power. To see independence across distinct roots, isolate one root by applying all factors belonging to the other roots. These factors annihilate the terms associated with the other roots. On the chosen group each such factor acts on its polynomial by differentiation plus multiplication by a nonzero constant, an invertible operation on polynomials of bounded degree.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

令 $D=d/dx$，$P$ 为算子 $P(D)$ 的特征多项式。$m$ 重根 $r$ 给出 $x^k e^{rx}$，其中 $k=0,\ldots,m-1$。因为
$$
(D-r)(e^{rx}v)=e^{rx}v',
$$
若 $v$ 的次数小于 $m$，连续作用 $(D-r)^m$ 就得到零。对重复出现的共轭根，每个幂次分别取实部和虚部。要看不同根对应的组为何独立，可以作用属于其他根的所有因子，把那些组消去。每个这样的因子在所选组的多项式上等于求导再加一个非零常数倍，这是在次数有界的多项式空间上的可逆运算。

</details>

<!-- site:block steps -->

##### Worked example

For $(D-1)^2(D+2)y=0$, the root $1$ contributes $e^x$ and $xe^x$, while $-2$ contributes $e^{-2x}$. The total is three independent functions for a third-order equation. The full family is $C_1e^x+C_2xe^x+C_3e^{-2x}$. Counting multiplicities reveals whether a term has been omitted.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $(D-1)^2(D+2)y=0$，根 $1$ 给出 $e^x$、$xe^x$，根 $-2$ 给出 $e^{-2x}$。三阶方程共得到三个线性无关函数，通解为 $C_1e^x+C_2xe^x+C_3e^{-2x}$。按重数计数可检查是否有漏项。

</details>

<!-- site:block check -->

##### Self-check

For $P(r)=(r^2+1)^2$, list the four real basis functions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $P(r)=(r^2+1)^2$，列出四个实基本解。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Take real and imaginary parts of the conjugate exponentials and include the extra linear factor for multiplicity two.

**Solution**

$$
P(r)=(r-i)^2(r+i)^2,\quad e^{ix}=\cos x+i\sin x,\quad xe^{ix}=x\cos x+ix\sin x
$$

The conjugate roots are double. The functions are $\cos x$, $\sin x$, $x\cos x$, and $x\sin x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把共轭指数解取实部和虚部，重数为二时还需带一次幂的解。

**解答**

$$
P(r)=(r-i)^2(r+i)^2,\quad e^{ix}=\cos x+i\sin x,\quad xe^{ix}=x\cos x+ix\sin x
$$

两个共轭根均为二重根。四个函数为 $\cos x$、$\sin x$、$x\cos x$ 和 $x\sin x$。

</details>

</details>


<a id="section-6-5-2"></a>

### 6.5.2 Nonhomogeneous Linear Equations with Constant Coefficients / 常系数线性非齐次方程

<a id="ode-undetermined-coefficients"></a>

#### Undetermined coefficients and resonance / 待定系数法与共振修正

<!-- site:lesson {"id":"ode-undetermined-coefficients","status":"deep","phase":4,"prerequisites":["ode-particular-plus-homogeneous","ode-multiple-root-bases"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose and solve a trial form for a forced constant-coefficient equation, including resonance.**

Derivative operations keep exponentials, polynomials, sine, and cosine within related families. A trial built from the appropriate family is easier to differentiate and compare with the forcing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能为常系数非齐次方程选择待定特解形式，解出系数，并处理共振。**

求导使指数、多项式、正弦和余弦仍留在相关的函数族里。按右端选好同族的试探形式，就便于求导和比较。

</details>

<!-- site:block rule -->

##### Method and conditions

For $P(D)y=e^{\alpha x}P_m(x)$, with $P_m$ a polynomial of degree $m$, try $y_p=x^s e^{\alpha x}Q_m(x)$ with a polynomial $Q_m$ of degree at most $m$. Here $s$ is the multiplicity of $\alpha$ as a root of the characteristic polynomial, or zero if absent. For forcing of the form $e^{\alpha x}[A_m(x)\cos(\beta x)+B_m(x)\sin(\beta x)]$, with $\beta>0$ and polynomial degrees at most $m$, try
$$
y_p=x^s e^{\alpha x}[U_m(x)\cos(\beta x)+V_m(x)\sin(\beta x)],
$$
where both trial polynomials have degree at most $m$, and $s$ is the multiplicity of $\alpha+i\beta$, or zero if absent. Match coefficients after substitution. The extra power of $x$ compensates for the factor in the differential operator that annihilates the uncorrected mode.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

对 $P(D)y=e^{\alpha x}P_m(x)$，若 $P_m$ 为 $m$ 次多项式，设 $y_p=x^s e^{\alpha x}Q_m(x)$，其中 $Q_m$ 的次数至多为 $m$。$s$ 为 $\alpha$ 在特征多项式中的重数，不是根时取零。对于形如 $e^{\alpha x}[A_m(x)\cos(\beta x)+B_m(x)\sin(\beta x)]$ 的右端，若 $\beta>0$ 且两个多项式次数至多为 $m$，试探式取
$$
y_p=x^s e^{\alpha x}[U_m(x)\cos(\beta x)+V_m(x)\sin(\beta x)],
$$
两个待定多项式的次数都至多为 $m$。$s$ 取 $\alpha+i\beta$ 的重数，不是根时取零。代入后比较系数。额外乘的 $x$ 的幂补偿了微分算子中会把原有模式消去的因子。

</details>

<!-- site:block steps -->

##### Worked example

For $y''-y=e^x$, the characteristic roots are $1$ and $-1$. A trial $Ae^x$ would give a zero left side, since $1$ is already a simple root. Try $y_p=Axe^x$. Differentiating gives $y_p''=A(x+2)e^x$, hence $y_p''-y_p=2Ae^x$. Match it to the forcing to obtain $A=1/2$. The full family is $C_1e^x+C_2e^{-x}+xe^x/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

解 $y''-y=e^x$，特征根为 $1$ 和 $-1$。由于 $1$ 已是单根，试探式 $Ae^x$ 会使左端为零。改取 $y_p=Axe^x$。求导得 $y_p''=A(x+2)e^x$，从而 $y_p''-y_p=2Ae^x$。与右端比较得 $A=1/2$。通解为 $C_1e^x+C_2e^{-x}+xe^x/2$。

</details>

<!-- site:block check -->

##### Self-check

For $y''+y=\cos(2x)$, give a trial that includes all terms of the trigonometric family. Do you need a factor of $x$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $y''+y=\cos(2x)$，写出包含整个三角函数族的试探式。需要额外乘 $x$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check the forcing frequency for resonance and match coefficients after substitution.

**Solution**

$(D^2+1)(A\cos 2x+B\sin 2x)=-3A\cos 2x-3B\sin 2x.$

Try $A\cos(2x)+B\sin(2x)$. The roots are $\pm i$, so $2i$ is not a root and no factor of $x$ is needed. Matching gives $A=-1/3$ and $B=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先以频率检查是否共振，再代入三角函数试探式比较系数。

**解答**

$(D^2+1)(A\cos 2x+B\sin 2x)=-3A\cos 2x-3B\sin 2x.$

取 $A\cos(2x)+B\sin(2x)$。特征根为 $\pm i$，所以 $2i$ 不是根，不用额外乘 $x$。比较系数得 $A=-1/3$、$B=0$。

</details>

</details>


<a id="section-6-6"></a>

## 6.6 The Cauchy–Euler Equation / 欧拉方程（柯西–欧拉方程）

<a id="ode-euler-equation"></a>

### The Cauchy–Euler differential equation / 柯西–欧拉方程

<!-- site:lesson {"id":"ode-euler-equation","status":"deep","phase":4,"prerequisites":["ode-characteristic-roots","derivative-chain-rule"],"aliases":["The Cauchy–Euler differential equation","欧拉微分方程"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to turn a Cauchy–Euler equation into a constant-coefficient equation and state where its solution is valid.**

In an Euler equation each derivative is paired with the corresponding power of the input. A logarithmic coordinate absorbs those powers.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把欧拉方程化成常系数方程，并说明所得解在哪些区间有效。**

欧拉方程的各阶导数与自变量的相应幂次配对。改用对数坐标，可以吸收这些幂次。

</details>

<!-- site:block rule -->

#### Concepts and results

On either side of zero set $t=\ln|x|$ and write $y(x)=Y(t)$. Since $dt/dx=1/x$, the chain and product rules give $xy'=Y'$ and $x^2y''=Y''-Y'$, where the primes on $Y$ denote differentiation with respect to $t$. Thus
$$
x^2y''+axy'+by=0 \quad\Longrightarrow\quad Y''+(a-1)Y'+bY=0.
$$
A root $r$ gives $e^{rt}=|x|^r$. A repeated root also gives $te^{rt}=|x|^r\ln|x|$. At zero the leading coefficient vanishes and the change of variable fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在零点任一侧，令 $t=\ln|x|$，写 $y(x)=Y(t)$。因为 $dt/dx=1/x$，用链式和乘积法则得到 $xy'=Y'$、$x^2y''=Y''-Y'$，其中 $Y$ 的导数按 $t$ 求。因此
$$
x^2y''+axy'+by=0 \quad\Longrightarrow\quad Y''+(a-1)Y'+bY=0.
$$
根 $r$ 给出 $e^{rt}=|x|^r$。重根还给出 $te^{rt}=|x|^r\ln|x|$。在零点，最高阶项系数为零，而且换元失效。

</details>

<!-- site:block steps -->

#### Worked example

For $x^2y''-xy'+y=0$, the transformed equation is $Y''-2Y'+Y=0$. The characteristic equation is $(r-1)^2=0$, so $Y=e^t(C_1+C_2t)$. On $x>0$, this gives $y=x(C_1+C_2\ln x)$. On $x<0$, use $|x|$ and $\ln|x|$ and choose constants for that side separately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x^2y''-xy'+y=0$，新方程为 $Y''-2Y'+Y=0$。特征方程为 $(r-1)^2=0$，所以 $Y=e^t(C_1+C_2t)$。在 $x>0$ 上得到 $y=x(C_1+C_2\ln x)$。在 $x<0$ 上使用 $|x|$ 与 $\ln|x|$，并为该侧另外选择常数。

</details>

<!-- site:block check -->

#### Self-check

Solve $x^2y''+xy'-4y=0$ on $x>0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $x>0$ 上解 $x^2y''+xy'-4y=0$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Exploit the matching powers in the Euler equation by substituting $y=x^r$.

**Solution**

$x^2 r(r-1)x^{r-2}+xrx^{r-1}-4x^r=x^r(r^2-4)=0,\qquad x>0.$

The transformed equation is $Y''-4Y=0$, whose roots are $2$ and $-2$. Thus $y=C_1x^2+C_2x^{-2}$ on the specified interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

利用欧拉方程中相同的幂次，令 $y=x^r$ 并解指标方程。

**解答**

$x^2 r(r-1)x^{r-2}+xrx^{r-1}-4x^r=x^r(r^2-4)=0,\qquad x>0.$

变换后为 $Y''-4Y=0$，根为 $2$ 和 $-2$。所以在指定区间上 $y=C_1x^2+C_2x^{-2}$。

</details>

</details>


<a id="section-6-7"></a>

## 6.7 Applications of Differential Equations / 微分方程的应用

<a id="ode-curve-models"></a>

### Differential equations for curves with prescribed tangent directions / 由切线方向确定曲线的微分方程

<!-- site:lesson {"id":"ode-curve-models","status":"deep","phase":4,"prerequisites":["ode-model-introduction","ode-separation","derivative-tangent"],"aliases":["Modeling geometric conditions","从几何条件建立方程"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to turn a geometric slope rule into an initial-value problem and verify that the curve fits the geometry.**

At every point of an unknown curve, a tangent condition gives a relationship between coordinates and slope. A point on the curve supplies the initial value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把几何斜率规律写成初值问题，再检验所得曲线是否符合几何条件。**

对未知曲线上的任一点，切线条件将坐标与斜率联系起来。曲线经过的一个点可用作初值。

</details>

<!-- site:block rule -->

#### Concepts and results

Take $(x,y(x))$ as a typical point and write the finite tangent slope as $y'$. Translate the geometric constraint into a relationship involving $x,y,y'$, then translate a specified point into $y(x_0)=y_0$. If using a slope quotient, check where its denominator vanishes and whether a vertical direction was excluded.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

以 $(x,y(x))$ 表示曲线上的一般点，有限的切线斜率记为 $y'$。把几何条件化成关于 $x,y,y'$ 的关系，再把给定点化为 $y(x_0)=y_0$。若用两个增量的比表示斜率，要检查分母在哪里为零，以及是否排除了竖直方向。

</details>

<!-- site:block steps -->

#### Worked example

Find a curve through $(1,2)$ whose tangent is parallel to the line joining the origin to the point of tangency. For $x>0$, that line has slope $y/x$, so $y'=y/x$. Separation on the branch through $(1,2)$ gives $\ln|y|=\ln x+C$, hence $y=Kx$ there. The initial point gives $K=2$. The tangent and radial line both have slope $2$, as required. The original slope quotient does not describe the equation at zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求经过 $(1,2)$ 的曲线，使其切线平行于原点到切点的连线。在 $x>0$ 时，连线斜率为 $y/x$，所以 $y'=y/x$。在过 $(1,2)$ 的分支上分离变量得到 $\ln|y|=\ln x+C$，故该处 $y=Kx$。由给定点得 $K=2$。切线和径向连线的斜率均为 $2$，符合条件。原斜率分式不能用来描述零点处的方程。

</details>

<!-- site:block check -->

#### Self-check

At each point of a curve the tangent slope is twice the horizontal coordinate. Write the equation and find the curve through $(1,3)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一条曲线上每点的切线斜率都是横坐标的两倍。写出方程，求经过 $(1,3)$ 的曲线。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Translate the tangent slope into a derivative and fix the integration constant using the given point.

**Solution**

$\displaystyle y(x)-y(1)=\int_1^x2t\,dt=x^2-1,\qquad y(1)=3.$

The equation is $y'=2x$, so $y=x^2+C$. The condition $y(1)=3$ gives $C=2$, resulting in $y=x^2+2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用导数表达切线斜率，积分后让曲线经过指定点。

**解答**

$\displaystyle y(x)-y(1)=\int_1^x2t\,dt=x^2-1,\qquad y(1)=3.$

方程是 $y'=2x$，所以 $y=x^2+C$。由 $y(1)=3$ 得 $C=2$，因此 $y=x^2+2$。

</details>

</details>


<a id="ode-balance-models"></a>

### A first-order mass balance for a well-mixed tank / 充分混合容器中的一阶质量守恒模型

<!-- site:lesson {"id":"ode-balance-models","status":"deep","phase":4,"prerequisites":["ode-integrating-factor","ode-model-introduction"],"aliases":["First-order balance models","一阶收支平衡模型"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to build a balance equation from input and output rates, then predict its steady amount.**

In a mixing tank, inflowing solution brings solute in while outflow carries some away. The outflow concentration follows the tank, so the amount already present affects the rate of change.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据流入和流出建立收支方程，并预测长期稳定的含量。**

在混合罐里，流入液体带来溶质，流出液体带走一部分。流出浓度取决于罐内浓度，所以现有溶质量会影响变化率。

</details>

<!-- site:block rule -->

#### Conservation of mass

Let $S(t)$ be solute mass. In a perfectly mixed tank of constant volume $V>0$ with equal inflow and outflow $q>0$, the outlet concentration is $S/V$. If inlet concentration $c_{\mathrm{in}}$ is constant, then
$$
S'=q c_{\mathrm{in}}-\frac{q}{V}S,\qquad
S(t)=Vc_{\mathrm{in}}+[S(0)-Vc_{\mathrm{in}}]e^{-qt/V}.
$$
Volume per time times mass per volume yields mass per time. The constant solution is $Vc_{\mathrm{in}}$. Subtract it to get a homogeneous first-order equation for the deviation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**质量守恒方程**

令 $S(t)$ 为溶质质量。若罐内完全混合，体积恒为 $V>0$，流入和流出速率相同且为 $q>0$，则出口浓度为 $S/V$。若入口浓度 $c_{\mathrm{in}}$ 恒定，则
$$
S'=q c_{\mathrm{in}}-\frac{q}{V}S,\qquad
S(t)=Vc_{\mathrm{in}}+[S(0)-Vc_{\mathrm{in}}]e^{-qt/V}.
$$
体积流率乘质量浓度，得到质量变化率。常值解是 $Vc_{\mathrm{in}}$。减去这个常值，就得到偏差的一阶齐次方程。

</details>

<!-- site:block steps -->

#### Worked example

Suppose $V=100$ liters, $q=5$ liters per minute, and $c_{\mathrm{in}}=2$ grams per liter. Starting with pure water gives $S(0)=0$. Solute enters at $10$ grams per minute, so $S'=10-S/20$. The solution is $S(t)=200(1-e^{-t/20})$ grams. Its initial derivative is $10$, and it eventually approaches $200$. If the two flow rates differ, the volume is time-dependent and the concentration denominator must change.
<!-- site:component
{"id":"mixing-tank-equilibrium","kind":"interactive-plot","mount":"after-current-paragraph","data":{"volume":100,"flow":5,"inletConcentration":2,"equilibriumMass":200,"timeDomain":[0,100],"initialMassChoices":[0,100,200,300],"initialMass":0,"solution":"200+(S0-200)*exp(-t/20)"},"behavior":["Use a keyboard-operable initial mass selector. Plot the trajectory and label the fixed equilibrium line, the initial point, axes and units.","Textually report whether the curve rises, falls or stays constant, and retain the selection when Chinese is expanded."],"a11y":{"en":"Initial masses below equilibrium rise, those above fall, and a start at equilibrium stays flat.","zh":"初始质量低于平衡值时上升，高于平衡值时下降，从平衡值出发则保持不变。"},"fallback":{"en":"Show the three representative initial masses 0, 200 and 300 with the same equilibrium line.","zh":"展示初始质量为 0、200、300 的三条曲线及同一平衡线。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $V=100$ 升、$q=5$ 升每分钟、$c_{\mathrm{in}}=2$ 克每升。最初是纯水，因此 $S(0)=0$。溶质以 $10$ 克每分钟流入，故 $S'=10-S/20$。解为 $S(t)=200(1-e^{-t/20})$ 克。初始变化率为 $10$，长期趋近 $200$。若两侧流率不等，体积随时间变化，计算浓度时的分母必须随之改变。

</details>

<!-- site:block check -->

#### Self-check

In the same tank, suppose $S(0)=300$ grams. Is the initial derivative positive or negative? What is the limiting mass?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

同一个罐，若 $S(0)=300$ 克，初始导数为正还是为负？溶质质量趋向多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Find the equilibrium from zero net flow and then solve for the deviation from equilibrium.

**Solution**

$S_* =200,\quad (S-200)'=-(S-200)/20,\quad S(t)=200+100e^{-t/20}.$

Substituting gives $S'(0)=10-300/20=-5$, so the mass decreases. The exponential deviation vanishes as time grows, leaving $200$ grams.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先令净流量为零求平衡，再写出相对平衡的偏差方程。

**解答**

$S_* =200,\quad (S-200)'=-(S-200)/20,\quad S(t)=200+100e^{-t/20}.$

代入得 $S'(0)=10-300/20=-5$，所以质量下降。指数偏差随时间增长趋于零，质量趋于 $200$ 克。

</details>

</details>


<a id="ode-oscillations"></a>

### Free, damped, and forced oscillations / 自由振动、阻尼振动与强迫振动

<!-- site:lesson {"id":"ode-oscillations","status":"deep","phase":4,"prerequisites":["ode-linear-models","ode-characteristic-roots","ode-undetermined-coefficients"],"aliases":["Free, damped, and forced oscillations","自由振动、阻尼与强迫振动"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to classify the free response of a spring and connect exact resonant forcing to the extra factor in a trial solution.**

Pull a mass away from equilibrium and release it. Strong damping may bring it back without oscillation. With no damping, a periodic push at the natural frequency can make successive swings larger.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能给弹簧的自由响应分类，并说明精确共振为何会使试探解多一个因子。**

将物体拉离平衡位置后释放。很强的阻尼可能使它不经振荡就回到平衡位置。若无阻尼，按固有频率周期施力可能使摆幅越来越大。

</details>

<!-- site:block rule -->

#### Concepts and results

For $mx''+cx'+kx=F(t)$ with $m,k>0$, the free equation sets $F=0$. For $c>0$, the sign of $c^2-4mk$ gives overdamping (positive), critical damping (zero), or underdamping (negative). For $c=0$, the natural angular frequency is $\omega_0=\sqrt{k/m}$. With no damping and exact forcing $F(t)=A\cos(\omega_0t)$,
$$
x_p(t)=\frac{A}{2m\omega_0}t\sin(\omega_0t).
$$
Since sine and cosine at $\omega_0$ already solve the free equation, start with a trial multiplied by $t$. Differentiating the displayed particular solution twice and adding $\omega_0^2 x_p$ leaves $A\cos(\omega_0t)/m$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $mx''+cx'+kx=F(t)$ 且 $m,k>0$，自由方程取 $F=0$。当 $c>0$ 时，$c^2-4mk$ 为正、零或负分别对应过阻尼、临界阻尼、欠阻尼。若 $c=0$，固有角频率为 $\omega_0=\sqrt{k/m}$。无阻尼且外力恰好为 $F(t)=A\cos(\omega_0t)$ 时，
$$
x_p(t)=\frac{A}{2m\omega_0}t\sin(\omega_0t).
$$
频率为 $\omega_0$ 的正弦和余弦已经是自由解，所以试探式多乘一个 $t$。对上面的特解求两次导数，再加 $\omega_0^2 x_p$，剩下 $A\cos(\omega_0t)/m$。

</details>

<!-- site:block steps -->

#### Worked example

Take $m=k=1$ and zero damping. With $F(t)=\cos t$ the equation is $x''+x=\cos t$. A particular solution is $x_p=t\sin t/2$. Its growth envelope is $t/2$ for positive time. Free terms $C_1\cos t+C_2\sin t$ stay bounded and cannot remove the long-term growth. If forcing is changed to $\cos(2t)$, the trial has no extra $t$ and gives the bounded particular solution $-\cos(2t)/3$.
<!-- site:component
{"id":"oscillation-resonant-response","kind":"interactive-plot","mount":"after-current-paragraph","data":{"timeDomain":[0,24],"m":1,"k":1,"c":0,"options":[{"frequency":1,"particular":"t*sin(t)/2","envelope":"t/2"},{"frequency":2,"particular":"-cos(2*t)/3","envelope":"1/3"}],"initialFrequency":1},"behavior":["Switch between the two forced particular solutions with fixed horizontal and vertical axes. Draw both positive and negative envelopes with dashed lines. Label curves as particular solutions rather than matched initial-value solutions.","Place a textual description next to the plot and make the frequency selector keyboard operable."],"a11y":{"en":"When the forcing angular frequency equals the natural angular frequency, the amplitude envelope grows linearly with time. At angular frequency 2, the illustrated particular solution remains bounded.","zh":"外力角频率等于固有角频率时，振幅包络随时间线性增长。外力角频率为 2 时，所示特解有界。"},"fallback":{"en":"Show two same-scale plots of the particular solutions with labeled envelopes.","zh":"用相同比例展示两个特解，并标出各自的包络。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $m=k=1$ 且无阻尼。若 $F(t)=\cos t$，方程为 $x''+x=\cos t$。一个特解是 $x_p=t\sin t/2$，正时间的增长包络为 $t/2$。自由项 $C_1\cos t+C_2\sin t$ 保持有界，无法消除长期增长。若改用外力 $\cos(2t)$，试探式无需多乘 $t$，得到有界特解 $-\cos(2t)/3$。

</details>

<!-- site:block check -->

#### Self-check

For $m=1$, $k=4$, and $c=4$, classify the damping of the free oscillation and find the repeated root of the characteristic equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

取 $m=1$、$k=4$、$c=4$，判断自由响应的阻尼类型，并给出重根。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Insert the parameters into the free-response characteristic polynomial and classify its roots.

**Solution**

$mr^2+cr+k=r^2+4r+4=(r+2)^2.$

The discriminant is $4^2-4(1)(4)=0$, so it is critically damped. The repeated root is $-2$ and the free solution has the form $(C_1+C_2t)e^{-2t}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把参数代入自由振动的特征多项式，通过根的重数分类。

**解答**

$mr^2+cr+k=r^2+4r+4=(r+2)^2.$

判别式为 $4^2-4(1)(4)=0$，所以是临界阻尼。重根为 $-2$，自由解形如 $(C_1+C_2t)e^{-2t}$。

</details>

</details>

