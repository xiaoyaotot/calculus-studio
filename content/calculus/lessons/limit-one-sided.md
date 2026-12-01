# 单侧极限 / One-sided Limits

## Concepts (zh)

单侧极限（one-sided limit）描述从某一侧接近一点时，函数值的变化趋势。求左极限时只看比该点小的输入，求右极限时只看比该点大的输入。

判断分段函数在分界点 $a$ 是否有有限双侧极限时，用 $a$ 紧邻左侧的分支求左极限，用紧邻右侧的分支求右极限，再比较两个结果。检验只用 $a$ 附近满足 $x\ne a$ 的输入，所以 $f(a)$ 可以取任意值，也可以无定义。

## Concepts (en)

A one-sided limit describes how the function values behave as the input approaches a point from one side. The left-hand limit uses only inputs smaller than the point, and the right-hand limit uses only inputs larger than it.

To determine whether a piecewise function has a finite two-sided limit at a breakpoint $a$, use the branch immediately to the left of $a$ for the left-hand limit and the branch immediately to the right for the right-hand limit. Compare the two results. The test uses nearby inputs with $x\ne a$, so $f(a)$ may be any value or be undefined.

## Definition (en)

Suppose $f$ is defined throughout some interval $(a-\eta,a)$, where $\eta>0$. The **left-hand limit** at $a$ is $L_-$ if for every $\varepsilon>0$ there is a $\delta\in(0,\eta]$ such that

$$
a-\delta<x<a \quad\Longrightarrow\quad \lvert f(x)-L_-\rvert<\varepsilon.
$$

Likewise, if $f$ is defined throughout $(a,a+\eta)$, the **right-hand limit** at $a$ is $L_+$ if for every $\varepsilon>0$ there is a $\delta\in(0,\eta]$ such that

$$
a<x<a+\delta \quad\Longrightarrow\quad \lvert f(x)-L_+\rvert<\varepsilon.
$$

## Definition (zh)

设 $\eta>0$，且 $f$ 在区间 $(a-\eta,a)$ 上处处有定义。若对任意 $\varepsilon>0$，都存在 $\delta\in(0,\eta]$，使得下式成立，则 $f$ 在 $a$ 处的**左极限**为 $L_-$。

$$
a-\delta<x<a \quad\Longrightarrow\quad \lvert f(x)-L_-\rvert<\varepsilon.
$$

同样，若 $f$ 在 $(a,a+\eta)$ 上处处有定义，且对任意 $\varepsilon>0$，都存在 $\delta\in(0,\eta]$，使得下式成立，则 $f$ 在 $a$ 处的**右极限**为 $L_+$。

$$
a<x<a+\delta \quad\Longrightarrow\quad \lvert f(x)-L_+\rvert<\varepsilon.
$$

## Theorem (zh)

**双侧极限判定。** 若 $f$ 在 $a$ 附近的两侧都有定义，则它的有限双侧极限等于 $L$，当且仅当两个单侧极限都存在且等于 $L$。

$$
\lim_{x\to a}f(x)=L
\quad\Longleftrightarrow\quad
\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L,
\qquad L\in\mathbb R.
$$

## Theorem (en)

**Two-sided limit criterion.** When $f$ is defined on both sides near $a$, its finite two-sided limit equals $L$ if and only if both one-sided limits exist and equal $L$.

$$
\lim_{x\to a}f(x)=L
\quad\Longleftrightarrow\quad
\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L,
\qquad L\in\mathbb R.
$$

## Example (en)

*Original problem*

Let

$$
f(x)=
\begin{cases}
\dfrac{x^2-x-6}{x-3}, & x<3,\\
7, & x=3,\\
x+1, & x>3.
\end{cases}
$$

1. **Evaluate** $\displaystyle\lim_{x\to3^-}f(x)$ and $\displaystyle\lim_{x\to3^+}f(x)$.
2. **Determine whether** $\displaystyle\lim_{x\to3}f(x)$ exists. **Justify** your answer.
3. Would changing only $f(3)$ change your conclusion in part 2? **Justify** your answer.

## Example (zh)

*自拟*

设

$$
f(x)=
\begin{cases}
\dfrac{x^2-x-6}{x-3}, & x<3,\\
7, & x=3,\\
x+1, & x>3.
\end{cases}
$$

1. **求出** $\displaystyle\lim_{x\to3^-}f(x)$ 和 $\displaystyle\lim_{x\to3^+}f(x)$。
2. **判断** $\displaystyle\lim_{x\to3}f(x)$ 是否存在，并**说明理由**。
3. 如果只改动 $f(3)$，第 2 小题的结论会改变吗？**说明理由**。

## Solution (en)

**1. Evaluate the left-hand limit.** For $x<3$, the factor $x-3$ is nonzero. Factoring the numerator and canceling the common nonzero factor gives

$$
\frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}=x+2.
$$

As $x\to3^-$, $x+2\to5$. Thus $\displaystyle\lim_{x\to3^-}f(x)=5$.

**2. Evaluate the right-hand limit.** For $x>3$, $f(x)=x+1$. As $x\to3^+$, $x+1\to4$. Thus $\displaystyle\lim_{x\to3^+}f(x)=4$.

**3. Apply the two-sided limit test.** Both one-sided limits exist, and $5\ne4$. Therefore $\displaystyle\lim_{x\to3}f(x)$ does not exist.

**4. Check the role of $f(3)$.** Both one-sided limits use only $x\ne3$. Changing the assigned value $f(3)=7$ leaves the one-sided limits equal to $5$ and $4$, respectively. The two-sided limit therefore still does not exist.

## Solution (zh)

**1. 求左极限。** 当 $x<3$ 时，因子 $x-3$ 非零。因式分解并约分得到

$$
\frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}=x+2.
$$

当 $x\to3^-$ 时，$x+2\to5$。所以 $\displaystyle\lim_{x\to3^-}f(x)=5$。

**2. 求右极限。** 当 $x>3$ 时，$f(x)=x+1$。当 $x\to3^+$ 时，$x+1\to4$。所以 $\displaystyle\lim_{x\to3^+}f(x)=4$。

**3. 用单侧极限判定双侧极限。** 两个单侧极限都存在，且 $5\ne4$。因此 $\displaystyle\lim_{x\to3}f(x)$ 不存在。

**4. 检查 $f(3)$ 的作用。** 两个单侧极限都只使用满足 $x\ne3$ 的输入。改变 $f(3)=7$ 这个点值时，两个单侧极限仍分别为 $5$ 和 $4$，所以双侧极限仍不存在。
