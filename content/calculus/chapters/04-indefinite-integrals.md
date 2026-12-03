# Chapter 4 Indefinite Integrals / 不定积分

[Course index / 课程总目录](../outline.md)

Given a derivative, which functions could have produced it? On an interval, any two antiderivatives differ by a constant. Reading the chain rule and the product rule in reverse gives substitution and integration by parts. For rational integrands, partial fractions reduce the calculation to simpler terms. Each proposed antiderivative can be checked by differentiation on its stated interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

给定导数，如何找回原函数？在同一个区间上，任意两个原函数只相差一个常数。逆用链式法则与乘积求导法则，可以分别得到换元积分法和分部积分法。对于有理函数，部分分式分解把积分化为若干较简单的项。所得原函数可在相应区间上通过求导验证。

</details>

## Topics / 本章知识点

- **4.1 Concepts and Properties of Indefinite Integrals / 不定积分的概念与性质**
  - [Antiderivatives and the constant of integration / 原函数与积分常数](#integral-antiderivative)
  - [Basic power, exponential, and trigonometric integrals / 幂、指数与三角函数的基本积分](#integral-basic-formulas)
  - [Arctangent and arcsine integration formulas / 反正切型与反正弦型积分公式](#integral-inverse-trig-forms)
  - [Linearity of indefinite integration / 不定积分的线性](#integral-linearity)
- **4.2 Integration by Substitution / 换元积分法**
  - [Integration by substitution with $u=g(x)$ / 第一类换元法](#integral-first-substitution)
  - [Integration by substitution with $x=\phi(t)$ / 第二类换元法](#integral-second-substitution)
  - [Trigonometric substitutions for radicals / 根式的三角换元](#integral-trigonometric-substitution)
- **4.3 Integration by Parts / 分部积分法**
  - [Integration by parts / 分部积分法](#integral-by-parts)
  - [Repeated and cyclic integration by parts / 反复与循环分部积分](#integral-parts-recurrence)
- **4.4 Integration of Rational Functions / 有理函数及其不定积分**
  - [Rational functions and partial fractions / 有理函数与部分分式](#rational-partial-fractions)
  - [Term-by-term integration of partial fractions / 逐项积分部分分式](#rational-integrate-fractions)
  - [A reduction formula for integrals of $(x^2+a^2)^{-n}$ / $(x^2+a^2)^{-n}$ 型积分的递推公式](#rational-quadratic-reduction)
  - [The tangent half-angle substitution for rational trigonometric integrands / 三角有理式积分的正切半角代换](#rational-tangent-half-angle)
  - [Antiderivatives beyond elementary functions / 不能用初等函数表示的原函数](#integral-nonelementary)

<a id="section-4-1"></a>

## 4.1 Concepts and Properties of Indefinite Integrals / 不定积分的概念与性质


<a id="section-4-1-1"></a>

### 4.1.1 Antiderivatives and the Indefinite Integral / 原函数与不定积分的定义

<a id="integral-antiderivative"></a>

#### Antiderivatives and the constant of integration / 原函数与积分常数

<!-- site:lesson {"id":"integral-antiderivative","status":"deep","phase":3,"prerequisites":["derivative-definition","mvt-lagrange","function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recover a family of antiderivatives on an interval and select the member that satisfies an initial value.**

Suppose you know that a particle has velocity $2t$ throughout an interval. Its position could be $t^2$ or $t^2+5$. Both have derivative $2t$, and the initial position tells you which path to choose.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在一个区间上求出所有原函数，并用初值选出符合条件的那个。**

假设已知质点在一段时间内的速度一直是 $2t$。它的位置可以是 $t^2$，也可以是 $t^2+5$。两者的导数都是 $2t$，初始位置决定了要选哪一条运动轨迹。

</details>

<!-- site:block rule -->

##### Definitions and notation

On an interval $I$, a function $F$ is an **antiderivative** of $f$ if $F'(x)=f(x)$ throughout $I$ (at interior points, with one-sided interpretation at included endpoints when relevant). The **indefinite integral** denotes the family
$$
\int f(x)\,dx=F(x)+C,\qquad C\in\mathbb R.
$$
The integrand is $f(x)$, $dx$ specifies the variable of integration, and $C$ is an arbitrary constant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

在区间 $I$ 上，若 $F'(x)=f(x)$ 在 $I$ 的内部处处成立，$F$ 就是 $f$ 的一个**原函数**。涉及区间端点时，导数按相应单侧理解。**不定积分**表示这一族函数：
$$
\int f(x)\,dx=F(x)+C,\qquad C\in\mathbb R.
$$
$f(x)$ 是被积函数，$dx$ 指明积分变量，$C$ 是任意常数。

</details>

<!-- site:block proof -->

##### Justification

Why does one constant describe **every** answer? If $F$ and $G$ are antiderivatives, put $H=F-G$. For any two interior points $a<b$ in the same interval, apply the Mean Value Theorem to $H$ on $[a,b]$. It gives a point $c$ with
$$
H(b)-H(a)=H'(c)(b-a)=0.
$$
Thus $H$ is constant on the interior. Continuity extends the same value to each included endpoint. To see why the interval matters, take $f(x)=1/x$ with $F(1)=0$. On $x>0$ we get $F(x)=\ln x$. On $x<0$, every $F(x)=\ln(-x)+K$ also has derivative $1/x$. The initial condition at $1$ leaves $K$ entirely free, since the domain has a gap at $0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

为什么一个常数就能描述**所有**答案？如果 $F$ 和 $G$ 都是原函数，令 $H=F-G$。在同一个区间的内部任取两点 $a<b$，对 $H$ 在 $[a,b]$ 上应用拉格朗日中值定理，得到某个点 $c$，使得
$$
H(b)-H(a)=H'(c)(b-a)=0.
$$
因此 $H$ 在区间内部为常数，连续性把这个常值延伸到区间包含的端点。区间为什么重要？取 $f(x)=1/x$，并给定 $F(1)=0$。在 $x>0$ 上得到 $F(x)=\ln x$。在 $x<0$ 上，任意 $F(x)=\ln(-x)+K$ 的导数也都等于 $1/x$。定义域在 $0$ 处断开，因此给在 $1$ 处的初值无法确定负半轴上的常数 $K$。

</details>

<!-- site:block steps -->

##### Worked example

Suppose $F'(x)=x^2$ and $F(1)=3$. Start by asking what differentiates to $x^2$. Differentiating $x^3$ introduces a factor of $3$, so use $F(x)=x^3/3+C$. Substitute the initial value to get $C=8/3$. Check both requirements: the derivative is $x^2$, and $1/3+8/3=3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $F'(x)=x^2$ 且 $F(1)=3$。先找求导后得到 $x^2$ 的函数。$x^3$ 的导数会多出一个因子 $3$，所以写成 $F(x)=x^3/3+C$。代入初值求得 $C=8/3$。最后核对两个要求：导数是 $x^2$，且 $1/3+8/3=3$。

</details>

<!-- site:block check -->

##### Self-check

If $G'(x)=2x$ for every real $x$ and $G(0)=4$, what is $G$? Which condition tells you the constant?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若对每个实数 $x$ 都有 $G'(x)=2x$，且 $G(0)=4$，求 $G$。哪个条件决定了积分常数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Subtract one known antiderivative and apply the mean value theorem to its difference from the unknown function.

**Solution**

$H(x)=G(x)-x^2,\qquad H'(x)=0,\quad H(x)=H(0)=4.$

As $(x^2)'=2x$, we have $G(x)=x^2+C$. The initial value $G(0)=4$ gives $C=4$, so $G(x)=x^2+4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

减去一个已知原函数，用中值定理确定差在实轴上是常数。

**解答**

$H(x)=G(x)-x^2,\qquad H'(x)=0,\quad H(x)=H(0)=4.$

因为 $(x^2)'=2x$，所以 $G(x)=x^2+C$。初值 $G(0)=4$ 给出 $C=4$，从而 $G(x)=x^2+4$。

</details>

</details>


<a id="section-4-1-2"></a>

### 4.1.2 Formulas for Indefinite Integrals / 不定积分的基本公式

<a id="integral-basic-formulas"></a>

#### Basic power, exponential, and trigonometric integrals / 幂、指数与三角函数的基本积分

<!-- site:lesson {"id":"integral-basic-formulas","status":"deep","phase":3,"prerequisites":["integral-antiderivative","derivative-basic-formulas"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a basic integral formula, state its domain, and check the result by differentiation.**

When differentiating a power, the exponent drops by one. Run that reasoning backwards: raise the exponent first, then cancel the factor differentiation will introduce.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选用基本积分公式，说明定义范围，并用求导检验结果。**

幂函数求导时，指数降低一。逆着想：先把指数提高一，再消去求导时会出现的因子。

</details>

<!-- site:block rule -->

##### Concepts and results

On an interval where the expressions are defined, the following pairs reverse familiar derivative formulas. For arbitrary real exponents use $x>0$. For integer powers, the formulas also apply on other intervals where both expressions are defined.
$$
\begin{aligned}
\int x^\alpha\,dx&=\frac{x^{\alpha+1}}{\alpha+1}+C &&(\alpha\ne-1),&
\int \frac{dx}{x}&=\ln|x|+C &&(x\ne0),\\
\int e^x\,dx&=e^x+C,&
\int a^x\,dx&=\frac{a^x}{\ln a}+C &&(a>0,\ a\ne1),\\
\int \sin x\,dx&=-\cos x+C,&
\int \cos x\,dx&=\sin x+C,\\
\int \sec^2x\,dx&=\tan x+C,&
\int \csc^2x\,dx&=-\cot x+C.
\end{aligned}
$$
For the last row, work between the points where the trigonometric functions are undefined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在式子有定义的同一区间内，下列积分公式由常用求导公式反向得到。任意实指数的情形取 $x>0$。整数指数的公式也可在左右两边都有定义的其他区间使用。
$$
\begin{aligned}
\int x^\alpha\,dx&=\frac{x^{\alpha+1}}{\alpha+1}+C &&(\alpha\ne-1),&
\int \frac{dx}{x}&=\ln|x|+C &&(x\ne0),\\
\int e^x\,dx&=e^x+C,&
\int a^x\,dx&=\frac{a^x}{\ln a}+C &&(a>0,\ a\ne1),\\
\int \sin x\,dx&=-\cos x+C,&
\int \cos x\,dx&=\sin x+C,\\
\int \sec^2x\,dx&=\tan x+C,&
\int \csc^2x\,dx&=-\cot x+C.
\end{aligned}
$$
使用最后一行时，要在相邻的三角函数无定义的点之间取区间。

</details>

<!-- site:block steps -->

##### Worked example

For $\int \sqrt{x}\,dx$ on $x>0$, write the integrand as $x^{1/2}$. Raising the exponent gives $3/2$ and dividing by it gives $(2/3)x^{3/2}+C$. Differentiating verifies the coefficient. For $\int dx/x$, raising the exponent would give $0$, and a constant differentiates to zero. Use the logarithm instead. On $x<0$, differentiating $\ln(-x)$ by the chain rule gives $(-1)/(-x)=1/x$, which explains the absolute value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $x>0$ 上求 $\int \sqrt{x}\,dx$ 时，先写成 $x^{1/2}$。指数提高到 $3/2$，再除以这个指数，得到 $(2/3)x^{3/2}+C$。求导即可核对系数。对于 $\int dx/x$，提高指数会得到 $0$，而常数的导数为零，因此应使用对数。在 $x<0$ 上，用链式法则对 $\ln(-x)$ 求导得到 $(-1)/(-x)=1/x$，这解释了绝对值的作用。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int x^{-2}\,dx$ on $x<0$. Explain why the logarithm formula does or does not apply.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $x<0$ 上求 $\int x^{-2}\,dx$，并说明这里是否应使用对数公式。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Identify the power and differentiate the proposed antiderivative to check its sign.

**Solution**

$$
\displaystyle \frac{x^{-2+1}}{-2+1}=-x^{-1},\qquad (-x^{-1})'=x^{-2}\quad(x<0)
$$

The exponent is $-2$, so raising it gives $-1$. The power rule gives $-x^{-1}+C$, whose derivative is $x^{-2}$. The logarithm formula is for the exponent $-1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先识别幂指数，再对候选原函数求导验算符号。

**解答**

$$
\displaystyle \frac{x^{-2+1}}{-2+1}=-x^{-1},\qquad (-x^{-1})'=x^{-2}\quad(x<0)
$$

被积函数的指数是 $-2$，提高一次得到 $-1$。用幂函数积分公式得到 $-x^{-1}+C$，其导数是 $x^{-2}$。对数公式对应的被积函数指数为 $-1$。

</details>

</details>


<a id="integral-inverse-trig-forms"></a>

#### Arctangent and arcsine integration formulas / 反正切型与反正弦型积分公式

<!-- site:lesson {"id":"integral-inverse-trig-forms","status":"deep","phase":3,"prerequisites":["integral-basic-formulas","derivative-basic-formulas"],"aliases":["Integrals involving inverse trigonometric functions as antiderivatives","反三角函数型积分"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize two inverse trigonometric integral forms and normalize a denominator to use the right one.**

Compare $1+x^2$ with $\sqrt{1-x^2}$. In the first case the denominator is positive everywhere. In the second case the integrand is real and finite only for $|x|<1$. Their antiderivatives inherit this difference.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能辨认两类反三角函数型积分，并把分母化成所需的形式。**

比较 $1+x^2$ 和 $\sqrt{1-x^2}$。前者在实数范围内恒为正。后者作为分母时，被积函数仅在 $|x|<1$ 时为有限实数。原函数的适用范围也随之不同。

</details>

<!-- site:block rule -->

##### Concepts and results

For $a>0$, the chain rule applied to $\arctan(x/a)$ and $\arcsin(x/a)$ gives
$$
\int\frac{dx}{a^2+x^2}=\frac{1}{a}\arctan\!\left(\frac{x}{a}\right)+C,\qquad
\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\!\left(\frac{x}{a}\right)+C\quad (|x|<a).
$$
When verifying the second antiderivative by differentiation, $\sqrt{1-(x/a)^2}=\sqrt{a^2-x^2}/a$ because $a>0$. The factor $1/a$ from the inner derivative cancels.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

取 $a>0$。对 $\arctan(x/a)$ 和 $\arcsin(x/a)$ 应用链式法则并反向读取，得到
$$
\int\frac{dx}{a^2+x^2}=\frac{1}{a}\arctan\!\left(\frac{x}{a}\right)+C,\qquad
\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\!\left(\frac{x}{a}\right)+C\quad (|x|<a).
$$
检验第二式时，因为 $a>0$，所以 $\sqrt{1-(x/a)^2}=\sqrt{a^2-x^2}/a$。内层求导给出的因子 $1/a$ 恰好抵消。

</details>

<!-- site:block steps -->

##### Worked example

For $\int dx/(x^2+4x+8)$, first complete the square: $x^2+4x+8=(x+2)^2+4$. The shifted expression $x+2$ has derivative $1$, and $a=2$. Thus the result is $(1/2)\arctan((x+2)/2)+C$. In the derivative check, the outer factor $1/2$ and the inner factor $1/2$ restore the $4$ in the denominator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int dx/(x^2+4x+8)$ 时先配方：$x^2+4x+8=(x+2)^2+4$。平移后的式子 $x+2$ 的导数是 $1$，且 $a=2$，因此结果是 $(1/2)\arctan((x+2)/2)+C$。求导检验时，外部的 $1/2$ 和内层求导的 $1/2$ 一起把分母中的 $4$ 还原出来。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int dx/\sqrt{9-x^2}$ and state the largest open interval on which this formula applies.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int dx/\sqrt{9-x^2}$，并给出此公式适用的最大开区间。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Normalize the radical to the arcsine form and require a real, nonzero denominator.

**Solution**

$$
\displaystyle u=x/3,\quad \frac{dx}{\sqrt{9-x^2}}=\frac{3\,du}{3\sqrt{1-u^2}},\quad |u|<1
$$

The denominator has the square-root form with $a=3$. The result is $\arcsin(x/3)+C$ on $(-3,3)$. At each endpoint the denominator is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把根号化为标准反正弦形式，同时确定实数分母存在且非零的范围。

**解答**

$$
\displaystyle u=x/3,\quad \frac{dx}{\sqrt{9-x^2}}=\frac{3\,du}{3\sqrt{1-u^2}},\quad |u|<1
$$

分母是 $a=3$ 的平方根形式，因此在 $(-3,3)$ 上结果为 $\arcsin(x/3)+C$。两个端点的分母都为零。

</details>

</details>


<a id="section-4-1-3"></a>

### 4.1.3 Linearity of the Indefinite Integral / 不定积分的运算法则

<a id="integral-linearity"></a>

#### Linearity of indefinite integration / 不定积分的线性

<!-- site:lesson {"id":"integral-linearity","status":"deep","phase":3,"prerequisites":["integral-basic-formulas","derivative-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to integrate a weighted sum term by term and identify products that need another method.**

A long integrand often becomes manageable once you identify its top-level operations. An addition sign separates terms. In a product, the factors still interact under differentiation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能对带系数的和逐项积分，并识别需要改用其他方法的乘积。**

遇到较长的被积函数，先看最外层的运算是什么。加号可以把式子分成几项，而乘积的各因子在求导时会共同影响结果。

</details>

<!-- site:block rule -->

##### Algebraic properties

If $F'=f$ and $G'=g$ on the same interval, and $a,b$ are constants, then
$$
\int (af(x)+bg(x))\,dx=aF(x)+bG(x)+C.
$$
This follows from $(aF+bG)'=af+bg$. If you attached constants to the individual terms during calculation, combine them into one arbitrary constant at the end.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

若在同一区间上 $F'=f$ 且 $G'=g$，并且 $a,b$ 都是常数，则
$$
\int (af(x)+bg(x))\,dx=aF(x)+bG(x)+C.
$$
理由是 $(aF+bG)'=af+bg$。如果计算时在各项后分别写了常数，最后把它们并为一个任意常数。

</details>

<!-- site:block steps -->

##### Worked example

In $\int(3x^2-4\cos x)\,dx$, integrate $x^2$ to $x^3/3$ and $\cos x$ to $\sin x$. Keep their coefficients to obtain $x^3-4\sin x+C$. A factor containing $x$ cannot be pulled outside in the same way. For instance, the product rule gives $(x\sin x)'=\sin x+x\cos x$, so $x\sin x$ would introduce an extra term when used for $\int x\cos x\,dx$. Integration by parts will show how to account for that extra term.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int(3x^2-4\cos x)\,dx$ 时，$x^2$ 积分得 $x^3/3$，$\cos x$ 积分得 $\sin x$。带回原有系数，得到 $x^3-4\sin x+C$。含 $x$ 的因子无法这样移到积分号外。例如乘积法则给出 $(x\sin x)'=\sin x+x\cos x$。如果把 $x\sin x$ 当成 $\int x\cos x\,dx$ 的结果，求导会多出一项。分部积分法会说明怎样处理这一项。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int (2e^x-3\sin x)\,dx$. Which derivative checks the sign of the trigonometric term?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int (2e^x-3\sin x)\,dx$。用哪个导数可以核对三角函数项的符号？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use linearity to integrate the exponential and sine contributions separately.

**Solution**

$\displaystyle \int(2e^x-3\sin x)\,dx=2e^x-3(-\cos x)+C.$

The result is $2e^x+3\cos x+C$. Since $(\cos x)'=-\sin x$, the positive coefficient $3$ yields the negative sine term.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

利用积分的线性分别还原指数项与正弦项。

**解答**

$\displaystyle \int(2e^x-3\sin x)\,dx=2e^x-3(-\cos x)+C.$

结果是 $2e^x+3\cos x+C$。因为 $(\cos x)'=-\sin x$，所以正系数 $3$ 求导后给出负的正弦项。

</details>

</details>


<a id="section-4-2"></a>

## 4.2 Integration by Substitution / 换元积分法


<a id="section-4-2-1"></a>

### 4.2.1 Integration by Substitution: $u=g(x)$ / 第一类换元法

<a id="integral-first-substitution"></a>

#### Integration by substitution with $u=g(x)$ / 第一类换元法

<!-- site:lesson {"id":"integral-first-substitution","status":"deep","phase":3,"prerequisites":["integral-linearity","derivative-chain-rule"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to spot an inner expression and a matching derivative, then evaluate the integral by substitution.**

The derivative of $\sin(x^2+1)$ is $2x\cos(x^2+1)$. If the integrand contains this same inner expression and the extra factor $x$, you already know nearly the whole antiderivative.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别内层式子及其配套导数，并据此用换元法求积分。**

$\sin(x^2+1)$ 的导数是 $2x\cos(x^2+1)$。如果被积函数里有同一个内层式子，还乘着因子 $x$，原函数的形式其实已经基本确定了。

</details>

<!-- site:block rule -->

##### Substitution as the reverse chain rule

Let $I$ be an interval, let $g$ be differentiable on $I$, and suppose $F'=f$ on an interval containing $g(I)$. The chain rule gives $(F\circ g)'(x)=f(g(x))g'(x)$, hence
$$
\int f(g(x))g'(x)\,dx=F(g(x))+C\quad (x\in I).
$$
Writing $u=g(x)$ and $du=g'(x)\,dx$ identifies the factor supplied by the chain rule. We never solve for $x$ in terms of $u$, so $g$ need not be one-to-one on $I$. Any constant factor that remains must be retained.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**由链式法则得到第一类换元公式**

设 $I$ 为区间，$g$ 在 $I$ 上可导，且 $F'=f$ 在包含 $g(I)$ 的区间上成立。由链式法则有 $(F\circ g)'(x)=f(g(x))g'(x)$，因此
$$
\int f(g(x))g'(x)\,dx=F(g(x))+C\quad (x\in I).
$$
写作 $u=g(x)$、$du=g'(x)\,dx$，是为了辨认链式法则产生的因子。推导中无须由 $u$ 反解 $x$，所以此处不要求 $g$ 在 $I$ 上一一对应。匹配后若剩有常数因子，应保留在积分式中。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int x\cos(x^2+1)\,dx$. Let $u=x^2+1$, so $du=2x\,dx$ and $x\,dx=du/2$.
$$
\int x\cos(x^2+1)\,dx
=\frac12\int\cos u\,du
=\frac12\sin(x^2+1)+C.
$$
Differentiating the answer returns the starting integrand. If the integrand were $\cos(x^2+1)$ alone, the missing $x$ could not be supplied by multiplying by a constant. The same direct pattern would not apply.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int x\cos(x^2+1)\,dx$。令 $u=x^2+1$，则 $du=2x\,dx$，所以 $x\,dx=du/2$。
$$
\int x\cos(x^2+1)\,dx
=\frac12\int\cos u\,du
=\frac12\sin(x^2+1)+C.
$$
对答案求导可还原被积函数。如果式子中只有 $\cos(x^2+1)$，缺少的 $x$ 无法靠乘常数补出来，因而不能照搬这个直接换元的模式。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int x(1+x^2)^4\,dx$. Identify the factor that must go outside the integral.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int x(1+x^2)^4\,dx$，指出换元后要移到积分号外的因子。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Identify a constant multiple of the derivative of the inner polynomial.

**Solution**

$$
\displaystyle \int x(1+x^2)^4\,dx=\tfrac12\int u^4\,du=\frac{u^5}{10}+C
$$

For $u=1+x^2$, we have $x\,dx=du/2$. Thus use $1/2$ outside the integral and obtain $(1+x^2)^5/10+C$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

被积式中寻找内层多项式的导数，并保留常数倍。

**解答**

$$
\displaystyle \int x(1+x^2)^4\,dx=\tfrac12\int u^4\,du=\frac{u^5}{10}+C
$$

令 $u=1+x^2$，则 $x\,dx=du/2$。因此积分号外应有因子 $1/2$，结果是 $(1+x^2)^5/10+C$。

</details>

</details>


<a id="section-4-2-2"></a>

### 4.2.2 Integration by Substitution: $x=\phi(t)$ / 第二类换元法

<a id="integral-second-substitution"></a>

#### Integration by substitution with $x=\phi(t)$ / 第二类换元法

<!-- site:lesson {"id":"integral-second-substitution","status":"deep","phase":3,"prerequisites":["integral-first-substitution","function-inverse"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a new parameter that simplifies the original variable, carry out the integration, and return to the original variable.**

A square root of the original variable can make several parts of an integrand awkward at once. Introducing a new variable by $x=t^2$ can simplify them together, provided you choose a branch on which $\sqrt{x}=t$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能引入新参数简化原变量，完成积分，再换回原变量。**

原变量的平方根可能同时出现在被积函数的几个地方。令 $x=t^2$ 可以一起简化这些部分，前提是选定使 $\sqrt{x}=t$ 成立的分支。

</details>

<!-- site:block rule -->

##### Method and conditions

Choose $x=\phi(t)$ to map a working interval of $t$ one-to-one onto the relevant interval of $x$, with $\phi$ continuously differentiable and $\phi'(t)\ne0$. If $H'(t)=f(\phi(t))\phi'(t)$, then
$$
\int f(x)\,dx=H\bigl(\phi^{-1}(x)\bigr)+C.
$$
This follows from the chain rule: differentiating the right side multiplies $H'(t)$ by $1/\phi'(t)$ at $t=\phi^{-1}(x)$. The two factors $\phi'(t)$ cancel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

选取 $x=\phi(t)$，使所取的 $t$ 区间一一映射到相应的 $x$ 区间。要求 $\phi$ 连续可导且 $\phi'(t)\ne0$。若 $H'(t)=f(\phi(t))\phi'(t)$，则
$$
\int f(x)\,dx=H\bigl(\phi^{-1}(x)\bigr)+C.
$$
理由来自链式法则：对右边求导时，在 $t=\phi^{-1}(x)$ 处把 $H'(t)$ 乘以 $1/\phi'(t)$，两个 $\phi'(t)$ 因子随之抵消。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int dx/(\sqrt{x}(1+\sqrt{x}))$ on $x>0$. Set $x=t^2$ with $t>0$. Now $\sqrt{x}=t$ and $dx=2t\,dt$.
$$
\int\frac{dx}{\sqrt{x}(1+\sqrt{x})}
=\int\frac{2}{1+t}\,dt
=2\ln(1+t)+C
=2\ln(1+\sqrt{x})+C.
$$
The cancellation works because the substitution changes $dx$ as well as the square roots. The choice $t>0$ gives the unique inverse $t=\sqrt{x}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $x>0$ 上求 $\int dx/(\sqrt{x}(1+\sqrt{x}))$。取 $x=t^2$ 且 $t>0$，于是 $\sqrt{x}=t$，$dx=2t\,dt$。
$$
\int\frac{dx}{\sqrt{x}(1+\sqrt{x})}
=\int\frac{2}{1+t}\,dt
=2\ln(1+t)+C
=2\ln(1+\sqrt{x})+C.
$$
这里能约去因子，是因为换元改变了平方根，也改变了 $dx$。选择 $t>0$ 后，反解唯一，为 $t=\sqrt{x}$。

</details>

<!-- site:block check -->

##### Self-check

If you instead choose $x=t^2$ with $t<0$, what expressions replace $\sqrt{x}$ and $dx$? What is the inverse substitution on that branch?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

如果改取 $x=t^2$ 且 $t<0$，$\sqrt{x}$ 和 $dx$ 分别应写成什么？这时怎样反解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the nonnegative square root and work consistently on the negative branch.

**Solution**

$$
\displaystyle\frac{dx}{\sqrt{x}(1+\sqrt{x})}=\frac{2t\,dt}{(-t)(1-t)}=-\frac{2\,dt}{1-t},\qquad t<0
$$

Now $\sqrt{x}=|t|=-t$ while $dx=2t\,dt$ still holds. The inverse on this branch is $t=-\sqrt{x}$. The transformed integrand is $-2/(1-t)$ and still gives $2\ln(1+\sqrt{x})+C$ after converting back.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

根号取非负值，先在指定的负支上改写它再换微分。

**解答**

$$
\displaystyle\frac{dx}{\sqrt{x}(1+\sqrt{x})}=\frac{2t\,dt}{(-t)(1-t)}=-\frac{2\,dt}{1-t},\qquad t<0
$$

此时 $\sqrt{x}=|t|=-t$，而 $dx=2t\,dt$ 仍然成立。这一分支的反解是 $t=-\sqrt{x}$。变换后的被积函数为 $-2/(1-t)$，换回去仍得到 $2\ln(1+\sqrt{x})+C$。

</details>

</details>


<a id="integral-trigonometric-substitution"></a>

#### Trigonometric substitutions for radicals / 根式的三角换元

<!-- site:lesson {"id":"integral-trigonometric-substitution","status":"deep","phase":3,"prerequisites":["integral-second-substitution","function-basic-elementary","integral-inverse-trig-forms"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to select a trigonometric substitution for a radical, check its sign on a chosen branch, and convert the result back to $x$.**

In $\sqrt{a^2-x^2}$, the two squared terms suggest the identity $1-\sin^2t=\cos^2t$. A useful substitution makes the radical a simple trigonometric function whose sign you already know.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能按根式的形式选择三角换元，判断所选分支上的符号，并把答案换回 $x$。**

在 $\sqrt{a^2-x^2}$ 中，两项都是平方，这提示我们使用恒等式 $1-\sin^2t=\cos^2t$。选得好的换元能把根式化成简单的三角函数，而且它在所选区间上的符号是已知的。

</details>

<!-- site:block rule -->

##### Method and conditions

Take $a>0$ and use a branch on which the substitution is invertible.

- For $\sqrt{a^2-x^2}$ on $|x|<a$, use $x=a\sin t$ with $-\pi/2<t<\pi/2$. The radical becomes $a\cos t$.
- For $\sqrt{a^2+x^2}$ on $\mathbb R$, use $x=a\tan t$ on that same open interval. The radical becomes $a\sec t$.
- For $\sqrt{x^2-a^2}$ on $x>a$ or $x<-a$, use $x=a\sec t$ or $x=-a\sec t$, respectively, with $0<t<\pi/2$. The radical is $a\tan t$ on either branch.

In each case $\sqrt{q^2}=|q|$. For example, at $x=-2a$ use the negative branch $x=-a\sec t$, so $t=\pi/3$. The radical is $a\tan t=\sqrt{3}\,a>0$. The minus sign enters through the differential $dx=-a\sec t\tan t\,dt$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

取 $a>0$，并选取换元关系可逆的分支。

- 对 $|x|<a$ 上的 $\sqrt{a^2-x^2}$，令 $x=a\sin t$，其中 $-\pi/2<t<\pi/2$。根式化为 $a\cos t$。
- 对 $\mathbb R$ 上的 $\sqrt{a^2+x^2}$，在同一个开区间上取 $x=a\tan t$。根式化为 $a\sec t$。
- 对 $x>a$ 或 $x<-a$ 上的 $\sqrt{x^2-a^2}$，分别令 $x=a\sec t$ 或 $x=-a\sec t$，都取 $0<t<\pi/2$。两个分支上的根式都化为 $a\tan t$。

三种情形都用到了 $\sqrt{q^2}=|q|$。例如，当 $x=-2a$ 时，选负分支 $x=-a\sec t$，得到 $t=\pi/3$。根式取值 $a\tan t=\sqrt{3}\,a>0$。换元的负号出现在微分 $dx=-a\sec t\tan t\,dt$ 中。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int\sqrt{a^2-x^2}\,dx$ for $|x|<a$. Use $x=a\sin t$, so $dx=a\cos t\,dt$. The product gives $a^2\cos^2t\,dt$. From $\cos^2t=(1+\cos 2t)/2$, its integral is $a^2(t+\sin t\cos t)/2+C$. Return using $t=\arcsin(x/a)$, $\sin t=x/a$, and $\cos t=\sqrt{a^2-x^2}/a$.
$$
\int\sqrt{a^2-x^2}\,dx
=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin(x/a)+C.
$$
<!-- site:component
{"id":"trig-substitution-branch","kind":"interactive-graph","mount":"steps","data":{"a":2,"angleDomain":[-1.57079632679,1.57079632679],"relations":["x=a sin(t)","vertical coordinate=a cos(t)"],"initialAngle":0.65},"behavior":"Draw the upper semicircle and the radius to (a sin(t), a cos(t)). Provide a keyboard-operable angle slider with open endpoints; show the signed horizontal projection x and positive vertical projection a cos(t), including x<0 and t=0. Keep formulas and derivation visible.","a11y":{"en":"As the angle varies, the horizontal projection may be negative. The vertical projection stays positive on this open branch.","zh":"角度变化时，水平投影可以为负，而所选开区间上的竖直投影始终为正。"},"fallback":{"en":"Show three states at negative, zero, and positive angles with the two labeled projections.","zh":"画出负角、零角、正角三种情况，并标出两种投影。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $|x|<a$ 上求 $\int\sqrt{a^2-x^2}\,dx$。令 $x=a\sin t$，则 $dx=a\cos t\,dt$。两部分相乘得 $a^2\cos^2t\,dt$。由 $\cos^2t=(1+\cos 2t)/2$，积分得到 $a^2(t+\sin t\cos t)/2+C$。换回时用到 $t=\arcsin(x/a)$、$\sin t=x/a$ 和 $\cos t=\sqrt{a^2-x^2}/a$。
$$
\int\sqrt{a^2-x^2}\,dx
=\frac{x}{2}\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin(x/a)+C.
$$

</details>

<!-- site:block check -->

##### Self-check

You set $x=3\sin t$ in $\int dx/\sqrt{9-x^2}$. Why is the transformed denominator $3\cos t$ on the chosen branch? What integral remains?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $\int dx/\sqrt{9-x^2}$ 令 $x=3\sin t$。为什么在所选分支上，分母化为 $3\cos t$？化简后剩下什么积分？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Fix a monotone branch of the substitution before simplifying the square root.

**Solution**

$\sqrt{9-9\sin^2t}=3\sqrt{\cos^2t}=3|\cos t|.$

On $-\pi/2<t<\pi/2$, $\cos t>0$, so $3|\cos t|=3\cos t$. The numerator $dx=3\cos t\,dt$ cancels the denominator, leaving $\int dt=t+C$. Converting back gives $\arcsin(x/3)+C$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先限定三角代换的单调分支，再决定平方根的符号。

**解答**

$\sqrt{9-9\sin^2t}=3\sqrt{\cos^2t}=3|\cos t|.$

在 $-\pi/2<t<\pi/2$ 上，$\cos t>0$，所以 $3|\cos t|=3\cos t$。分子 $dx=3\cos t\,dt$ 可以与分母约去，剩下 $\int dt=t+C$。换回后得到 $\arcsin(x/3)+C$。

</details>

</details>


<a id="section-4-3"></a>

## 4.3 Integration by Parts / 分部积分法

<a id="integral-by-parts"></a>

### Integration by parts / 分部积分法

<!-- site:lesson {"id":"integral-by-parts","status":"deep","phase":3,"prerequisites":["integral-antiderivative","integral-linearity","derivative-arithmetic"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to choose $u$ and $dv$, use integration by parts, and test whether the remaining integral is simpler.**

In $\int xe^x\,dx$, differentiating the factor $x$ gives $1$, and integrating $e^x$ leaves $e^x$. This suggests moving one differentiation onto the factor that gets simpler.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选择 $u$ 和 $dv$，完成分部积分，并判断剩余积分是否变得更简单。**

在 $\int xe^x\,dx$ 中，因子 $x$ 求导后变成 $1$，而 $e^x$ 积分后仍是 $e^x$。这提示我们把求导放在能变简单的因子上。

</details>

<!-- site:block rule -->

#### Formula and hypotheses

Let $u$ and $v$ have continuous derivatives on an interval $I$. The product rule gives $uv'=(uv)'-u'v$. If $G$ is any antiderivative of $u'v$ on $I$, then $(uv-G)'=uv'$ throughout $I$. In differential notation, with $du=u'(x)\,dx$ and $dv=v'(x)\,dx$, this identity is
$$
\int u\,dv=uv-\int v\,du.
$$
Choose $dv$ so that a primitive $v$ is available, and check whether $v\,du$ is easier to integrate. One choice of $v$ suffices because the arbitrary constant is included in the final family of antiderivatives.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

设 $u,v$ 在区间 $I$ 上连续可导。由乘积求导法则得 $uv'=(uv)'-u'v$。若 $G$ 是 $u'v$ 在 $I$ 上的一个原函数，则在 $I$ 上恒有 $(uv-G)'=uv'$。记 $du=u'(x)\,dx$、$dv=v'(x)\,dx$，上式即
$$
\int u\,dv=uv-\int v\,du.
$$
选取 $dv$ 时，应能求出它的一个原函数 $v$，再判断 $v\,du$ 是否更易积分。求 $v$ 时选定一个原函数即可，最后用任意常数表示所得的原函数族。

</details>

<!-- site:block steps -->

#### Worked example

For $\int xe^x\,dx$, let $u=x$ and $dv=e^x\,dx$. Then $du=dx$ and $v=e^x$, so
$$
\int xe^x\,dx=xe^x-\int e^x\,dx=(x-1)e^x+C.
$$
Check with the product rule: the derivative of $xe^x$ includes an extra $e^x$, which is canceled by the derivative of $-e^x$. If you take $u=e^x$ and $dv=x\,dx$ instead, the remaining integral contains $x^2e^x$. The formula still applies, but the polynomial factor has become harder.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int xe^x\,dx$ 时，取 $u=x$、$dv=e^x\,dx$。于是 $du=dx$，$v=e^x$，从而
$$
\int xe^x\,dx=xe^x-\int e^x\,dx=(x-1)e^x+C.
$$
用乘积法则核对：$xe^x$ 的导数多出一项 $e^x$，而 $-e^x$ 的导数正好将它抵消。如果反过来取 $u=e^x$、$dv=x\,dx$，剩余积分含有 $x^2e^x$。公式仍然成立，但多项式因子变得更复杂了。

</details>

<!-- site:block check -->

#### Self-check

Evaluate $\int\ln x\,dx$ on $x>0$. Which factor can you include to make the product structure visible?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $x>0$ 上求 $\int\ln x\,dx$。可以补写哪个因子，让式子的乘积结构显现出来？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

View the logarithm as a product with one and differentiate the factor that simplifies.

**Solution**

$$
\displaystyle \int\ln x\,dx=x\ln x-\int x\frac{dx}{x}=x\ln x-\int1\,dx
$$

Write the integrand as $\ln x\cdot1$. With $u=\ln x$ and $dv=dx$, we get $du=dx/x$ and $v=x$. The remaining integrand simplifies to $1$, giving $x\ln x-x+C$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把对数乘以常数函数，然后选择微分后能化简的因子。

**解答**

$$
\displaystyle \int\ln x\,dx=x\ln x-\int x\frac{dx}{x}=x\ln x-\int1\,dx
$$

把被积函数写成 $\ln x\cdot1$。取 $u=\ln x$、$dv=dx$，则 $du=dx/x$，$v=x$。剩余被积函数化为 $1$，得到 $x\ln x-x+C$。

</details>

</details>


<a id="integral-parts-recurrence"></a>

### Repeated and cyclic integration by parts / 反复与循环分部积分

<!-- site:lesson {"id":"integral-parts-recurrence","status":"deep","phase":3,"prerequisites":["integral-by-parts","integral-basic-formulas"]} -->

<!-- site:block why -->

#### Motivation

**You will be able to handle repeated integration by parts by either reducing a degree or solving for a returning integral.**

With a polynomial times an exponential, each round can lower the polynomial degree. With a sine or cosine times an exponential, two rounds can return you to the original integral. Once it returns, you can solve an equation for it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能处理反复分部积分，既能逐次降低次数，也能在原积分再次出现时用方程求解。**

对于多项式与指数函数的乘积，每做一次都可能把多项式次数降低一。对于正弦或余弦与指数函数的乘积，做两次可能回到原积分。这时可以列方程求出原积分。

</details>

<!-- site:block rule -->

#### Concepts and results

When tracking a recurrence, work with representatives of the antiderivatives up to additive constants and add $C$ in the final result. For $I_n=\int x^n e^x\,dx$ and positive integers $n$, choosing $u=x^n$ gives the recurrence, up to a constant,
$$
I_n=x^ne^x-nI_{n-1}.
$$
Start from $I_0=e^x$ and stop when you have reduced to this known case.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

追踪递推式时，可以先用只相差常数的原函数代表进行计算，最终结果再加 $C$。设 $I_n=\int x^n e^x\,dx$，其中 $n$ 为正整数。取 $u=x^n$，得到忽略加法常数时的递推式
$$
I_n=x^ne^x-nI_{n-1}.
$$
以 $I_0=e^x$ 为基础，逐次降低次数，直到能用上这个已知结果。

</details>

<!-- site:block steps -->

#### Worked example

Find an antiderivative of $e^x\cos x$. Let $I$ and $J$ be antiderivatives of $e^x\cos x$ and $e^x\sin x$, respectively. Integrating the exponential factor by parts twice gives
$$
I=e^x\cos x+J+C_1,\qquad J=e^x\sin x-I+C_2.
$$
The plus sign before $J$ comes from $(\cos x)'=-\sin x$. Substitute the second identity into the first and collect the two occurrences of $I$. The constants combine into a single arbitrary constant, giving
$$
\int e^x\cos x\,dx=\frac{e^x}{2}(\cos x+\sin x)+C.
$$
Differentiating the proposed antiderivative gives $e^x[(\cos x+\sin x)+(-\sin x+\cos x)]/2=e^x\cos x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $e^x\cos x$ 的原函数。分别记 $I,J$ 为 $e^x\cos x$ 与 $e^x\sin x$ 的原函数。两次分部积分都对指数因子积分，得到
$$
I=e^x\cos x+J+C_1,\qquad J=e^x\sin x-I+C_2.
$$
第一式中 $J$ 前的正号来自 $(\cos x)'=-\sin x$。把第二式代入第一式，移项合并两个 $I$，并将积分常数合并，得
$$
\int e^x\cos x\,dx=\frac{e^x}{2}(\cos x+\sin x)+C.
$$
对结果求导得到 $e^x[(\cos x+\sin x)+(-\sin x+\cos x)]/2=e^x\cos x$，与被积函数一致。

</details>

<!-- site:block check -->

#### Self-check

Apply the reduction formula twice to obtain an antiderivative of $x^2 e^x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

只做两次代换，用递推式求出 $x^2 e^x$ 的一个原函数。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Integrate by parts to lower the polynomial degree and substitute down to the exponential base case.

**Solution**

$I_0=e^x,\quad I_n=x^ne^x-nI_{n-1},\quad I_2=x^2e^x-2(xe^x-I_0).$

The base case gives $I_1=xe^x-e^x$. Then $I_2=x^2e^x-2I_1=e^x(x^2-2x+2)$. Add $C$ to describe the family.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每次分部积分把多项式次数降一；回代到最低次的指数积分。

**解答**

$I_0=e^x,\quad I_n=x^ne^x-nI_{n-1},\quad I_2=x^2e^x-2(xe^x-I_0).$

通过基础情形得到 $I_1=xe^x-e^x$。再求得 $I_2=x^2e^x-2I_1=e^x(x^2-2x+2)$。加上 $C$ 就得到所有原函数。

</details>

</details>


<a id="section-4-4"></a>

## 4.4 Integration of Rational Functions / 有理函数及其不定积分


<a id="section-4-4-1"></a>

### 4.4.1 Rational Functions and Partial Fractions / 有理函数与部分分式

<a id="rational-partial-fractions"></a>

#### Rational functions and partial fractions / 有理函数与部分分式

<!-- site:lesson {"id":"rational-partial-fractions","status":"deep","phase":3,"prerequisites":["integral-linearity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the partial fraction form for a real rational function and determine its coefficients by matching numerators.**

One large denominator can hide several simpler ones. If you can recombine fractions by taking a common denominator, you can reverse the process to find smaller pieces.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能为实系数有理函数写出部分分式的形式，并通过比较分子确定系数。**

一个复杂的分母可能藏着几个更简单的分母。如果你会通分合并分式，就可以把这个过程倒过来，把式子拆成几个小部分。

</details>

<!-- site:block rule -->

##### Method and conditions

For a rational function $P(x)/Q(x)$ where $P$ and $Q$ are real polynomials and $Q$ is not identically zero, polynomial division gives a polynomial quotient and a remainder $R$, with $R=0$ or $\deg R<\deg Q$. If $R\ne0$, decompose the proper rational function $R/Q$ into partial fractions. Factor its denominator over the reals. For a linear factor $x-r$ of multiplicity $m$, include $A_k/(x-r)^k$ for each $k=1,\ldots,m$. For an irreducible quadratic factor $Q_2(x)$ of multiplicity $m$, include $(B_kx+C_k)/Q_2(x)^k$ for each $k=1,\ldots,m$. Multiply by the common denominator to get a polynomial identity. Solve by substituting special values and comparing coefficients. If you simplified by canceling a factor, keep any excluded points from the original domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

设 $P,Q$ 是实系数多项式且 $Q$ 不是零多项式。对有理函数 $P(x)/Q(x)$ 先做多项式除法，设所得余式为 $R$，则 $R=0$ 或 $\deg R<\deg Q$。若 $R\ne0$，对真分式 $R/Q$ 作部分分式分解，将分母在实数范围内因式分解。若一次因子 $x-r$ 的重数为 $m$，对每个 $k=1,\ldots,m$ 写一项 $A_k/(x-r)^k$。若不可约二次因子 $Q_2(x)$ 的重数为 $m$，对每个 $k=1,\ldots,m$ 写一项 $(B_kx+C_k)/Q_2(x)^k$。乘以公分母，得到多项式恒等式，再用代入特殊值和比较系数求解。如果化简时约去了因子，要保留原定义域所排除的点。

</details>

<!-- site:block steps -->

##### Worked example

Decompose $(3x+1)/(x(x+1))$ on its domain $x\notin\{0,-1\}$. The denominator has two distinct linear factors and the numerator has lower degree, so seek $A/x+B/(x+1)$. After clearing denominators,
$$
3x+1=A(x+1)+Bx.
$$
The two sides are polynomials. If they agree wherever the original fraction is defined, their difference has infinitely many zeros and is therefore the zero polynomial. We may now use $x=0$ in the polynomial identity to get $A=1$, and $x=-1$ to get $B=2$. Recombining the fractions verifies the coefficients, since the resulting numerator is $(x+1)+2x=3x+1$ on the original domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在原定义域 $x\notin\{0,-1\}$ 上分解 $(3x+1)/(x(x+1))$。分母有两个不同的一次因子，且分子次数低于分母次数，因此设分解式为 $A/x+B/(x+1)$。通分并比较分子，得
$$
3x+1=A(x+1)+Bx.
$$
等式两端均为多项式。若它们在原分式的定义域上相等，两者之差便有无穷多个零点，因而只能是零多项式。故可在这个多项式恒等式中代入 $x=0$ 得 $A=1$，代入 $x=-1$ 得 $B=2$。把两项重新通分，分子为 $(x+1)+2x=3x+1$，验证了分解式在原定义域上成立。

</details>

<!-- site:block check -->

##### Self-check

Write the form of the partial fraction decomposition of $1/[x^2(x^2+1)]$ with undetermined coefficients. Which factor contributes terms with two different powers in their denominators?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

写出 $1/[x^2(x^2+1)]$ 的完整部分分式形式。哪个因子需要列出两个幂次？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use a constant numerator at each power of a linear factor and a linear numerator over an irreducible quadratic.

**Solution**

Clearing denominators gives $1=Ax(x^2+1)+B(x^2+1)+(Cx+D)x^2$. Comparing coefficients yields $B=1,D=-1,A=C=0$.

The factor $x$ occurs with multiplicity two, while $x^2+1$ is irreducible over the reals. The form is $A/x+B/x^2+(Cx+D)/(x^2+1)$. Only solving for the coefficients tells you whether one of these terms vanishes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

给实线性因子的每个幂次配常数分子，给不可约二次因子配一次分子。

**解答**

清分母得到 $1=Ax(x^2+1)+B(x^2+1)+(Cx+D)x^2$，比较系数可核对 $B=1,D=-1,A=C=0$。

因子 $x$ 的重数为二，而 $x^2+1$ 在实数范围内不可约。应写成 $A/x+B/x^2+(Cx+D)/(x^2+1)$。哪些项最终为零，要在求出系数后才能确定。

</details>

</details>


<a id="section-4-4-2"></a>

### 4.4.2 Integration of Rational Functions / 有理函数的不定积分

<a id="rational-integrate-fractions"></a>

#### Term-by-term integration of partial fractions / 逐项积分部分分式

<!-- site:lesson {"id":"rational-integrate-fractions","status":"deep","phase":3,"prerequisites":["rational-partial-fractions","integral-inverse-trig-forms","integral-first-substitution"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to integrate simple partial fractions and split a quadratic numerator into parts with recognizable antiderivatives.**

A term with denominator $x-r$ gives a logarithm. For a positive quadratic denominator $Q(x)$, check how much of the numerator looks like $Q'(x)$. That portion also produces a logarithm, and the remaining constant numerator leads to a different formula.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能逐项积分常见的部分分式，并把二次分母上的分子拆成能辨认原函数的几部分。**

分母是 $x-r$ 的一阶分式会产生对数。若分母是恒正的二次式 $Q(x)$，就检查分子中有多少可以写成 $Q'(x)$ 的倍数。那部分也会产生对数，剩下的常数分子则要用另一种公式。

</details>

<!-- site:block rule -->

##### Concepts and results

On any interval excluding $r$, a simple pole at $x=r$ gives $\int dx/(x-r)=\ln|x-r|+C$. For an integer $k>1$, use the power form
$$
\int\frac{dx}{(x-r)^k}=\frac{(x-r)^{1-k}}{1-k}+C.
$$
With a monic irreducible quadratic $Q(x)$ and linear numerator $Bx+C_0$, match the coefficient of $x$ to write $Bx+C_0=\lambda Q'(x)+\mu$. The term $\lambda Q'(x)/Q(x)$ has the antiderivative $\lambda\ln Q(x)$, since a real monic irreducible quadratic is positive everywhere. Complete the square in the second part to use the arctangent formula.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在任何不含 $r$ 的区间上，分母是一次因子的简单分式给出 $\int dx/(x-r)=\ln|x-r|+C$。指数为整数 $k>1$ 时，使用幂函数型
$$
\int\frac{dx}{(x-r)^k}=\frac{(x-r)^{1-k}}{1-k}+C.
$$
若 $Q(x)$ 是首项系数为一的不可约二次式，分子是 $Bx+C_0$，通过比较 $x$ 的系数写成 $Bx+C_0=\lambda Q'(x)+\mu$。第一部分积分为 $\lambda\ln Q(x)$。第二部分先对分母配方，再套用反正切公式。

</details>

<!-- site:block steps -->

##### Worked example

Evaluate $\int(2x+3)/(x^2+2x+2)\,dx$. Put $Q=x^2+2x+2$, so $Q'=2x+2$ and $2x+3=Q'+1$. This gives one derivative-over-function term and one constant-over-quadratic term. Since $Q=(x+1)^2+1$, the result is
$$
\ln(x^2+2x+2)+\arctan(x+1)+C.
$$
Both terms are defined for every real $x$. After differentiation their numerators add to $2x+3$ over the common denominator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int(2x+3)/(x^2+2x+2)\,dx$。记 $Q=x^2+2x+2$，则 $Q'=2x+2$，且 $2x+3=Q'+1$。于是拆出一项导数除以原式，以及一项常数除以二次式。由 $Q=(x+1)^2+1$，结果为
$$
\ln(x^2+2x+2)+\arctan(x+1)+C.
$$
这两项对所有实数 $x$ 都有定义。分别求导后通分，分子相加得 $2x+3$。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\int[1/(x-1)+1/(x-1)^2]\,dx$. Do both terms produce logarithms?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $\int[1/(x-1)+1/(x-1)^2]\,dx$。这两个分式都会产生对数吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Translate the variable and integrate the two different powers separately.

**Solution**

$$
\displaystyle u=x-1\ne0,\quad \int(u^{-1}+u^{-2})\,du=\ln|u|-u^{-1}+C
$$

The first term gives $\ln|x-1|$. The second gives $-1/(x-1)$ by the power rule. The sum is $\ln|x-1|-1/(x-1)+C$, with the constant chosen separately on each side of $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

令平移后的变量为新变量，根据幂指数分别积分。

**解答**

$$
\displaystyle u=x-1\ne0,\quad \int(u^{-1}+u^{-2})\,du=\ln|u|-u^{-1}+C
$$

第一项给出 $\ln|x-1|$，第二项用幂函数积分公式得到 $-1/(x-1)$。总结果为 $\ln|x-1|-1/(x-1)+C$，其中 $1$ 两侧的区间可以分别选取常数。

</details>

</details>


<a id="rational-quadratic-reduction"></a>

#### A reduction formula for integrals of $(x^2+a^2)^{-n}$ / $(x^2+a^2)^{-n}$ 型积分的递推公式

<!-- site:lesson {"id":"rational-quadratic-reduction","status":"deep","phase":3,"prerequisites":["rational-integrate-fractions","derivative-arithmetic","derivative-chain-rule"],"aliases":["A reduction formula for powers of a quadratic denominator","重二次分母的降幂公式"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to reduce an integral with a repeated positive quadratic denominator to a smaller power and eventually to an arctangent.**

The formula for $1/(x^2+a^2)$ gives a starting point. With its square or cube in the denominator, we need a relation that removes one power at a time.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把分母为恒正二次式高次幂的积分逐次降幂，最后归到反正切形式。**

$1/(x^2+a^2)$ 的积分公式是一个起点。如果分母变成这个二次式的平方或立方，就需要一个能逐次去掉一层幂的关系。

</details>

<!-- site:block rule -->

##### Concepts and results

Let $a>0$ and $I_n=\int dx/(x^2+a^2)^n$. For integers $n\ge2$, with constants combined at the end,
$$
I_n=\frac{x}{2a^2(n-1)(x^2+a^2)^{n-1}}+\frac{2n-3}{2a^2(n-1)}I_{n-1}.
$$
The base case is $I_1=a^{-1}\arctan(x/a)$ up to an additive constant. For a shifted monic positive quadratic, complete the square and shift the variable before applying the formula.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

取 $a>0$，记 $I_n=\int dx/(x^2+a^2)^n$。当 $n\ge2$ 为整数时，暂将积分常数留到最后合并，有
$$
I_n=\frac{x}{2a^2(n-1)(x^2+a^2)^{n-1}}+\frac{2n-3}{2a^2(n-1)}I_{n-1}.
$$
基础情形是 $I_1=a^{-1}\arctan(x/a)$，两边可以相差一个加法常数。对于带平移、首项系数为一的恒正二次式，先配方、平移变量，再用这个公式。

</details>

<!-- site:block proof -->

##### Justification

Write $Q=x^2+a^2$. We want a derivative that produces both powers, so differentiate $xQ^{1-n}$.
$$
(xQ^{1-n})'=Q^{1-n}-2(n-1)x^2Q^{-n}
=-(2n-3)Q^{1-n}+2a^2(n-1)Q^{-n}.
$$
The last step uses $x^2=Q-a^2$. Isolate $Q^{-n}$ and integrate. The derivative integrates to $xQ^{1-n}$, and $Q^{1-n}$ integrates to $I_{n-1}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

记 $Q=x^2+a^2$。为了让一个导数同时产生相邻两种幂次，对 $xQ^{1-n}$ 求导。
$$
(xQ^{1-n})'=Q^{1-n}-2(n-1)x^2Q^{-n}
=-(2n-3)Q^{1-n}+2a^2(n-1)Q^{-n}.
$$
最后一步用了 $x^2=Q-a^2$。解出 $Q^{-n}$ 后积分。导数那一项积分得到 $xQ^{1-n}$，而 $Q^{1-n}$ 积分得到 $I_{n-1}$。

</details>

<!-- site:block steps -->

##### Worked example

For $\int dx/(1+x^2)^2$, use $a=1$ and $n=2$. Both coefficients in the recurrence become $1/2$, so
$$
\int\frac{dx}{(1+x^2)^2}=\frac{x}{2(1+x^2)}+\frac12\arctan x+C.
$$
In the derivative check, the two terms have numerators $1-x^2$ and $1+x^2$ over $2(1+x^2)^2$. They add to $2$, leaving the required integrand.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\int dx/(1+x^2)^2$ 时，取 $a=1$ 和 $n=2$。递推式的两个系数都变为 $1/2$，因此
$$
\int\frac{dx}{(1+x^2)^2}=\frac{x}{2(1+x^2)}+\frac12\arctan x+C.
$$
求导检验时，两项通分到 $2(1+x^2)^2$，分子分别是 $1-x^2$ 和 $1+x^2$。相加为 $2$，化简即为所求的被积函数。

</details>

<!-- site:block check -->

##### Self-check

With $a=1$ and $n=3$, what multiple of $I_2$ appears? What tells you that repeating the formula will end?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

当 $a=1$、$n=3$ 时，递推式中 $I_2$ 的系数是多少？为什么反复应用公式一定会结束？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Insert the parameters into the recurrence and follow the decrease of its index.

**Solution**

$$
\displaystyle I_3=\frac{x}{4(1+x^2)^2}+\frac34 I_2,\qquad 3\longrightarrow2\longrightarrow1
$$

The coefficient is $(2\cdot3-3)/(2(3-1))=3/4$. Each step decreases the positive integer exponent by one, so it reaches the known $I_1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将给定参数直接代入递推式，然后追踪指标的递减。

**解答**

$$
\displaystyle I_3=\frac{x}{4(1+x^2)^2}+\frac34 I_2,\qquad 3\longrightarrow2\longrightarrow1
$$

系数为 $(2\cdot3-3)/(2(3-1))=3/4$。每一步都把正整数指数减一，因此最终会到达已知的 $I_1$。

</details>

</details>


<a id="rational-tangent-half-angle"></a>

#### The tangent half-angle substitution for rational trigonometric integrands / 三角有理式积分的正切半角代换

<!-- site:lesson {"id":"rational-tangent-half-angle","status":"deep","phase":3,"prerequisites":["integral-second-substitution","rational-integrate-fractions"],"aliases":["The tangent half-angle substitution for rational trigonometric integrands","三角有理式的有理化"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a rational expression in sine and cosine into a rational function of one variable and identify where the substitution is valid.**

If a quotient mixes $\sin x$ and $\cos x$, a substitution for just one may leave the other behind. The half-angle identity expresses both using one new variable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把正弦和余弦的有理式化为一个变量的有理函数，并确定换元在哪些区间上成立。**

如果一个分式同时含有 $\sin x$ 和 $\cos x$，只换掉其中一个，另一个可能还留在式子里。半角公式能把二者都写成同一个新变量的函数。

</details>

<!-- site:block rule -->

##### Method and conditions

On an interval between successive odd multiples of $\pi$, let $t=\tan(x/2)$. The double-angle formulas and differentiation give
$$
\sin x=\frac{2t}{1+t^2},\qquad
\cos x=\frac{1-t^2}{1+t^2},\qquad
dx=\frac{2}{1+t^2}\,dt.
$$
For instance, the formula for $\cos x$ follows by dividing $\cos^2(x/2)-\sin^2(x/2)$ by $\cos^2(x/2)+\sin^2(x/2)$ and then dividing the numerator and denominator by $\cos^2(x/2)$. A rational expression in $\sin x$ and $\cos x$ now becomes rational in $t$. Also retain any points excluded by the original integrand.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

在相邻的两个 $\pi$ 的奇数倍之间，令 $t=\tan(x/2)$。由二倍角公式和求导得到
$$
\sin x=\frac{2t}{1+t^2},\qquad
\cos x=\frac{1-t^2}{1+t^2},\qquad
dx=\frac{2}{1+t^2}\,dt.
$$
例如，$\cos x$ 可由 $\cos^2(x/2)-\sin^2(x/2)$ 除以 $\cos^2(x/2)+\sin^2(x/2)$ 表示，再将分子、分母同时除以 $\cos^2(x/2)$ 得到。于是 $\sin x$、$\cos x$ 的有理式化为 $t$ 的有理式。依然要保留原被积函数所排除的点。

</details>

<!-- site:block steps -->

##### Worked example

In $\int dx/(1+\cos x)$, the denominator becomes $2/(1+t^2)$, which is also the factor relating $dx$ to $dt$. Hence
$$
\int\frac{dx}{1+\cos x}=\int 1\,dt=\tan(x/2)+C.
$$
Both the original integrand and this substitution exclude $x=(2k+1)\pi$ for integers $k$. Check using $(\tan(x/2))'=\frac12\sec^2(x/2)$ and $1+\cos x=2\cos^2(x/2)$. If a different integrand is defined at one of the substitution's excluded points, a formula obtained this way is initially valid on the separate intervals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $\int dx/(1+\cos x)$ 中，分母化为 $2/(1+t^2)$，也正好是联系 $dx$ 与 $dt$ 的因子。因此
$$
\int\frac{dx}{1+\cos x}=\int 1\,dt=\tan(x/2)+C.
$$
原被积函数和这次换元都排除 $x=(2k+1)\pi$，其中 $k$ 为整数。可用 $(\tan(x/2))'=\frac12\sec^2(x/2)$ 和 $1+\cos x=2\cos^2(x/2)$ 核对结果。如果另一个被积函数在换元所排除的点上仍有定义，用这种方法得到的公式起初只在分开的区间上成立。

</details>

<!-- site:block check -->

##### Self-check

Under the substitution $t=\tan(x/2)$, express $dx/(1-\cos x)$ in terms of $t$ and $dt$. Which value of $t$ must be excluded because the original denominator vanishes?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

作代换 $t=\tan(x/2)$ 后，用 $t$ 和 $dt$ 表示 $dx/(1-\cos x)$。为使原分母非零，须排除哪个 $t$ 值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Transform both the cosine and the differential, then test the transformed denominator.

**Solution**

$$
\displaystyle\frac{dx}{1-\cos x}=\frac{2\,dt/(1+t^2)}{1-(1-t^2)/(1+t^2)}=\frac{dt}{t^2}
$$

Here $1-\cos x=2t^2/(1+t^2)$, so the expression becomes $dt/t^2$. The denominator excludes $t=0$. Integrating gives $-1/t+C=-\cot(x/2)+C$ wherever the substitution is valid. The result can also be checked directly at points where the original integrand is defined but $t$ is undefined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

同时换掉余弦和微分，检查换元范围内分母何时为零。

**解答**

$$
\displaystyle\frac{dx}{1-\cos x}=\frac{2\,dt/(1+t^2)}{1-(1-t^2)/(1+t^2)}=\frac{dt}{t^2}
$$

这里 $1-\cos x=2t^2/(1+t^2)$，所以化为 $dt/t^2$。分母要求排除 $t=0$。积分后得到 $-1/t+C=-\cot(x/2)+C$，先在换元有效的区间上成立。若某些点上原被积函数有定义而 $t$ 无定义，还可以直接求导来检验结果在这些点是否成立。

</details>

</details>


<a id="section-4-4-3"></a>

### 4.4.3 Antiderivatives That Are Not Elementary Functions / 不能表示为初等函数的不定积分

<a id="integral-nonelementary"></a>

#### Antiderivatives beyond elementary functions / 不能用初等函数表示的原函数

<!-- site:lesson {"id":"integral-nonelementary","status":"deep","phase":3,"prerequisites":["integral-antiderivative","function-elementary-construction"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to explain how an antiderivative can exist without a formula in elementary functions and verify one using the accumulated area.**

For $e^{x^2}$, the factor $2x$ would let you reverse the chain rule. What can you do if an integrand such as $e^{-x^2}$ has no such factor and no elementary antiderivative?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能说明原函数可以存在而无法用初等函数写出，并用累积面积验证这样的一个原函数。**

对于 $e^{x^2}$，若外面乘上因子 $2x$，就可以反用链式法则。如果遇到 $e^{-x^2}$ 这类既没有配套因子、又没有初等原函数的被积函数，还可以怎么表示原函数？

</details>

<!-- site:block rule -->

##### Concepts and results

Every continuous function on an interval has an antiderivative, as the next chapter shows. The standard example $e^{-x^2}$ has antiderivatives that cannot be expressed using elementary functions. Establishing that fact requires tools beyond this course. An unsuccessful attempt at substitution alone cannot establish it. One exact way to define an antiderivative satisfying $F(0)=0$ is
$$
F(x)=\int_0^x e^{-t^2}\,dt.
$$
The variable $t$ runs through the interval inside the integral, while $x$ tells you where the accumulation ends. For $x<0$, integrate with reversed orientation, so the accumulated value is negative.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

每个在区间上连续的函数都有原函数，下一章会证明这一点。$e^{-x^2}$ 是一个经典例子，它的原函数不能用初等函数表示。这一结论需要本课程之外的工具才能证明，单靠一次换元尝试失败并不能证明它。可以用下面的方式精确定义满足 $F(0)=0$ 的原函数：
$$
F(x)=\int_0^x e^{-t^2}\,dt.
$$
变量 $t$ 在积分区间内变化，$x$ 指明累积到哪里。若 $x<0$，积分方向反转，所以累积值为负。

</details>

<!-- site:block steps -->

##### Worked example

Why is $F'(x)=e^{-x^2}$? For $h\ne0$, the difference quotient is the average of $e^{-t^2}$ over the interval with endpoints $x$ and $x+h$:
$$
\frac{F(x+h)-F(x)}{h}=\frac{1}{h}\int_x^{x+h} e^{-t^2}\,dt.
$$
For a negative $h$, reversing the integral and changing the sign of the denominator gives the same average interpretation. The average lies between the minimum and maximum values of the integrand on the short interval. By continuity, both approach $e^{-x^2}$ as $h\to0$. See [Fundamental Theorem of Calculus, Part I](05-definite-integrals.md#ftc-accumulation) for the general argument.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

为什么 $F'(x)=e^{-x^2}$？当 $h\ne0$ 时，差商是 $e^{-t^2}$ 在以 $x$ 和 $x+h$ 为端点的区间上的平均值：
$$
\frac{F(x+h)-F(x)}{h}=\frac{1}{h}\int_x^{x+h} e^{-t^2}\,dt.
$$
当 $h$ 为负时，将积分反向、同时改变分母符号，仍可理解为同一区间上的平均值。平均值介于被积函数在这段短区间上的最小值和最大值之间。由连续性，当 $h\to0$ 时，两者都趋向 $e^{-x^2}$。一般形式见[微积分第一基本定理](05-definite-integrals.md#ftc-accumulation)。

</details>

<!-- site:block check -->

##### Self-check

How would you change $F$ so that its derivative is still $e^{-x^2}$ and its value at $0$ is $2$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

怎样修改 $F$，使导数仍为 $e^{-x^2}$，并且在 $0$ 处的值为 $2$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Set the initial value by adding a constant and verify the derivative with the fundamental theorem of calculus.

**Solution**

$$
\displaystyle G(x)=2+\int_0^x e^{-t^2}\,dt,\qquad G(0)=2,\quad G'(x)=e^{-x^2}
$$

Since $F(0)=0$, use $F(x)+2$. The constant changes the value at $0$ by $2$ and contributes zero to the derivative.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

通过加常数调整初值，用微积分基本定理核对导数。

**解答**

$$
\displaystyle G(x)=2+\int_0^x e^{-t^2}\,dt,\qquad G(0)=2,\quad G'(x)=e^{-x^2}
$$

因为 $F(0)=0$，所以改用 $F(x)+2$。常数使函数在 $0$ 处的值增加 $2$，对导数的贡献为零。

</details>

</details>

