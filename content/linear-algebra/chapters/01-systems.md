# Chapter 1 Systems of Linear Equations and Matrices / 线性方程组与矩阵

[Course outline / 课程目录](../outline.md)

A system of real linear equations may have no solution, one solution, or infinitely many. Writing the system as an augmented matrix makes each elimination step visible. The pivot positions in its echelon form determine consistency and identify the variables that can be chosen freely.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

实线性方程组可能无解、有唯一解或有无穷多解。本章将方程组写成增广矩阵，用初等行变换消元。化为行阶梯形后，主元的位置可以用来判断方程组是否相容，并确定哪些未知量可以自由取值。

</details>

## Topics / 本章知识点

- **1.1 Systems of Linear Equations / 线性方程组**
  - [Elimination in the Nine Chapters and Cayley’s matrix algebra / 《九章算术》的消元法与凯利的矩阵代数](#la-fangcheng)
  - [Solutions and solution sets of linear systems / 线性方程组的解与解集](#la-solution-set)
  - [Back substitution in upper triangular systems / 上三角方程组的回代法](#la-back-substitution)
- **1.2 Linear Systems in Matrix Form / 线性方程组的矩阵表示**
  - [Coefficient matrices and augmented matrices / 系数矩阵与增广矩阵](#la-augmented-matrix)
  - [Elementary row operations and equivalence of linear systems / 初等行变换与方程组的同解性](#la-row-operations)
- **1.3 Reduced Row Echelon Form / 简化行阶梯形**
  - [Row echelon form, pivots, and free variables / 行阶梯形、主元与自由变量](#la-echelon-pivots)
  - [Gaussian elimination and pivot selection / 高斯消元法与主元选取](#la-gaussian-elimination)
  - [Parametric solutions from reduced row echelon form / 由简化行阶梯形求方程组的参数解](#la-rref)
- **1.4 Consistency of Linear Systems / 线性方程组的相容性**
  - [Consistency of overdetermined linear systems / 超定线性方程组的相容性](#la-overdetermined)
  - [Free parameters in underdetermined linear systems / 欠定线性方程组的自由参数](#la-underdetermined)
  - [The general solution of a nonhomogeneous linear system / 非齐次线性方程组通解的结构](#la-homogeneous)

<a id="section-1-1"></a>

## 1.1 Systems of Linear Equations / 线性方程组


<a id="section-1-1-1"></a>

### 1.1.1 A Brief History of Algebra and Linear Algebra / 从方程术到线性代数

<a id="la-fangcheng"></a>

#### Elimination in the Nine Chapters and Cayley’s matrix algebra / 《九章算术》的消元法与凯利的矩阵代数

<!-- site:lesson {"id":"la-fangcheng","status":"deep","phase":1,"prerequisites":[],"aliases":["From a counting board to elimination","从算筹表到消元"]} -->

<!-- site:block why -->

##### Motivation

What calculation survives a change in notation? Imagine two purchases of the same two goods. You know the totals and want the prices.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同样两种货物买了两次，只知道两次的总价，怎样分别求出单价？先想想哪些计算与记号的写法无关。

</details>

<!-- site:block rule -->

##### Historical background

The fangcheng chapter of the Nine Chapters describes arranging quantities with counting rods and combining them to eliminate unknowns. A modern row of coefficients preserves the order of the unknowns. [Roger Hart, The Chinese Roots of Linear Algebra](https://www.press.jhu.edu/books/title/10232/chinese-roots-linear-algebra)

In 1858 Arthur Cayley studied matrices as objects with their own arithmetic. This shift lets us ask about the table itself. For example, does it distinguish every possible input? [Cayley, A Memoir on the Theory of Matrices](https://www.jstor.org/stable/108649)

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方程术与矩阵记法的历史背景**

《九章算术》的方程术把数量用算筹排成阵列，通过成组运算消去未知量。今天写成一行系数，同样需要固定未知量的次序。[罗格·哈特关于方程术的研究](https://www.press.jhu.edu/books/title/10232/chinese-roots-linear-algebra)

1858 年，凯利系统研究了矩阵自身的运算。把表中的数作为一个整体，就能提出新的问题，例如这张表能否区分所有可能的输入。[凯利《矩阵理论论著》](https://www.jstor.org/stable/108649)

</details>

<!-- site:block steps -->

##### Worked example

In modern notation let $2x+y=7$ and $x+y=5$. Take the second purchase away from the first. The extra item costs $x=2$, so $y=3$. The choice to subtract comes from the equal quantities of the second item.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

用今天的记号写成 $2x+y=7$ 和 $x+y=5$。第一单比第二单多一件第一种货物，单价就是差额 $x=2$。代回得 $y=3$。想到相减，依据是两单里第二种货物的数量相同。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Keep one original equation as well as the difference. The difference alone tells you the price of only one item.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

写下差式时，还要保留一条原式。单凭两单的差额只能确定一种货物的单价。

</details>

<!-- site:block check -->

##### Self-check

The totals change to $2x+y=8$ and $x+y=5$. Which price stays fixed if either does?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若总价改为 $2x+y=8$ 与 $x+y=5$，哪一种单价会保持原值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Subtract the purchases to eliminate the equally represented item, then compare each price with the original.

**Solution**

$$
(2x+y)-(x+y)=8-5,\qquad (x,y)_{\rm old}=(2,3),\quad (x,y)_{\rm new}=(3,2)
$$

Subtracting gives $x=3$ and substitution gives $y=2$. Both prices change although the second total stays at $5$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

两笔购买的第二种商品数量相同，可作差消去它，然后与原单价逐项比较。

**解答**

$$
(2x+y)-(x+y)=8-5,\qquad (x,y)_{\rm old}=(2,3),\quad (x,y)_{\rm new}=(3,2)
$$

相减得 $x=3$，代入得 $y=2$。第二单总价仍是 $5$，两种单价却都变了。

</details>

</details>


<a id="section-1-1-2"></a>

### 1.1.2 Systems of Linear Equations / 线性方程组与解

<a id="la-solution-set"></a>

#### Solutions and solution sets of linear systems / 线性方程组的解与解集

<!-- site:lesson {"id":"la-solution-set","status":"deep","phase":1,"prerequisites":["la-fangcheng"],"aliases":["What counts as a solution?","怎样判断一组数是解？"]} -->

<!-- site:block why -->

##### Motivation

If two lines meet in a drawing, how can you certify the point without relying on the picture?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

在图上看见两条直线相交，如何用算式确认交点？

</details>

<!-- site:block rule -->

##### Definitions and notation

A linear equation has the form $a_1x_1+\cdots+a_nx_n=b$ with fixed coefficients. A solution of a system is one ordered tuple satisfying every equation simultaneously. Over the reals a system can have zero, one, or infinitely many solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

线性方程可写成 $a_1x_1+\cdots+a_nx_n=b$，系数给定。一组数要按约定的未知量顺序，同时满足所有方程，才是方程组的解。实数域上的线性方程组可能无解、有唯一解或有无穷多解。

</details>

<!-- site:block steps -->

##### Worked example

For $x+y=3$ and $x-y=1$, adding gives $2x=4$ and then $y=1$. Check both $2+1=3$ and $2-1=1$. Reversing the coordinates would fail the second equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+y=3$ 和 $x-y=1$，两式相加得 $2x=4$，进而得 $y=1$。验算 $2+1=3$、$2-1=1$ 均成立。交换两坐标后，第二个等式就不成立了。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A term such as $xy$ or $x^2$ changes the type of equation. A variable may have coefficient zero and the equation can still be linear.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

出现 $xy$ 或 $x^2$ 这样的项会改变方程的类型。某个未知量的系数为零仍符合线性方程的定义。

</details>

<!-- site:block check -->

##### Self-check

Can two distinct points solve $x+y=3$ and $2x+2y=6$? What follows about all the other solutions?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$x+y=3$ 与 $2x+2y=6$ 能有两个不同的公共解吗？其余的解如何描述？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check whether the second equation adds a constraint, then choose a coordinate as the parameter.

**Solution**

$$
2x+2y=2(x+y),\qquad x=t\ \Longleftrightarrow\ (x,y)=(t,3-t)\quad(x+y=3)
$$

The second equation doubles the first. Both $(0,3)$ and $(1,2)$ work, and every solution is $(t,3-t)$ for a real $t$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

判断第二式是否提供独立约束，再把一个坐标作为自由参数。

**解答**

$$
2x+2y=2(x+y),\qquad x=t\ \Longleftrightarrow\ (x,y)=(t,3-t)\quad(x+y=3)
$$

第二式是第一式的两倍。$(0,3)$ 和 $(1,2)$ 都满足，两式的全部解为 $(t,3-t)$，其中 $t$ 是任意实数。

</details>

</details>


<a id="section-1-1-3"></a>

### 1.1.3 Triangular Systems and Back Substitution / 方程组的三角形式与回代

<a id="la-back-substitution"></a>

#### Back substitution in upper triangular systems / 上三角方程组的回代法

<!-- site:lesson {"id":"la-back-substitution","status":"deep","phase":1,"prerequisites":["la-solution-set"],"aliases":["Work upward through a triangular system","从末行向上回代"]} -->

<!-- site:block why -->

##### Motivation

Which variable can you determine before knowing any others? In an upper triangular system the last row isolates one variable if its diagonal coefficient is nonzero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

哪个未知量可以最先确定？上三角方程组的末行只有最后一个未知量，只要相应对角系数非零，就能先求它。

</details>

<!-- site:block rule -->

##### Method and conditions

With all diagonal entries nonzero, solve $x_i=(b_i-\sum_{j=i+1}^n a_{ij}x_j)/a_{ii}$ in the order $i=n,n-1,\ldots,1$. Each sum uses values already known.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

当对角元均非零，按 $i=n,n-1,\ldots,1$ 的次序应用 $x_i=(b_i-\sum_{j=i+1}^n a_{ij}x_j)/a_{ii}$。求和中出现的量在这一步都已经算出。

</details>

<!-- site:block steps -->

##### Worked example

Start with $x+2y-z=4$, $3y+z=7$, $z=1$. The bottom row gives $z=1$. Next $3y=6$ gives $y=2$. At the top $x=4-4+1=1$.

$$
\begin{aligned}z&=1,\\3y&=7-z=6,\\x&=4-2y+z=1.\end{aligned}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $x+2y-z=4$、$3y+z=7$、$z=1$。由末行知 $z=1$，中间一行化为 $3y=6$，得 $y=2$。第一行给出 $x=4-4+1=1$。

$$
\begin{aligned}z&=1,\\3y&=7-z=6,\\x&=4-2y+z=1.\end{aligned}
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

A zero diagonal entry blocks division. Inspect the row and possible pivots. In standard **matrix** terminology a strictly upper triangular matrix has a zero diagonal. Back substitution for a unique solution uses a triangular matrix with nonzero diagonal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

对角元为零时先检查该行与主元位置，不能直接相除。矩阵术语中的“严格上三角”指主对角线全为零。用回代求唯一解的条件是三角矩阵的对角元均非零。

</details>

<!-- site:block check -->

##### Self-check

If the last row above becomes $0z=0$, what remains free?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若刚才的末行变为 $0z=0$，可以自由选择哪个未知量？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

With the last variable unconstrained, solve for the pivot variables from bottom to top.

**Solution**

$z=t,\quad 3y=7-t,\quad x=4-2y+t=\frac{5t-2}{3}.$

Choose $z=t$. Then $y=(7-t)/3$ and $x=4-2(7-t)/3+t$. Every choice gives a solution. Replacing the last right-hand side by $1$ would instead give a contradiction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

末行不再限制最后一个变量；从倒数第二行向上逐一解出主元变量。

**解答**

$z=t,\quad 3y=7-t,\quad x=4-2y+t=\frac{5t-2}{3}.$

令 $z=t$，回代得 $y=(7-t)/3$、$x=4-2(7-t)/3+t$。每个参数值都给出一个解。若将末行右端改成 $1$，就会出现矛盾。

</details>

</details>


<a id="section-1-2"></a>

## 1.2 Linear Systems in Matrix Form / 线性方程组的矩阵表示


<a id="section-1-2-1"></a>

### 1.2.1 Matrix Notation / 矩阵记号

<a id="la-augmented-matrix"></a>

#### Coefficient matrices and augmented matrices / 系数矩阵与增广矩阵

<!-- site:lesson {"id":"la-augmented-matrix","status":"deep","phase":1,"prerequisites":["la-solution-set"],"aliases":["Translate between equations and an augmented matrix","方程与增广矩阵的互译"]} -->

<!-- site:block why -->

##### Motivation

What information must survive when variable names disappear from the page? Record one fixed column for each variable and another for the right-hand side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

隐去未知量的名字后，怎样保留原方程的全部信息？给每个未知量固定一列，再用一列记录右端常数。

</details>

<!-- site:block rule -->

##### Definitions and notation

For $m$ equations in $n$ unknowns, $Ax=b$ has $A$ of size $m\times n$, a column $x$ of length $n$, and a column $b$ of length $m$. The augmented matrix is $[A\mid b]$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

$m$ 个方程、$n$ 个未知量组成的系统写成 $Ax=b$，其中 $A$ 的大小为 $m\times n$，未知列 $x$ 的长度为 $n$，右端列 $b$ 的长度为 $m$。增广矩阵记为 $[A\mid b]$。

</details>

<!-- site:block steps -->

##### Worked example

For $x-z=2$ and $2y+z=1$, choose the order $(x,y,z)$. The rows of the augmented matrix are $(1,0,-1\mid2)$ and $(0,2,1\mid1)$. Reading the second row backwards recovers the missing $x$ coefficient as zero.

$$
\left[\begin{array}{rrr|r}1&0&-1&2\\0&2&1&1\end{array}\right]
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x-z=2$ 与 $2y+z=1$，固定顺序 $(x,y,z)$，增广矩阵的两行是 $(1,0,-1\mid2)$ 和 $(0,2,1\mid1)$。把第二行读回方程时，$x$ 的系数是零。

$$
\left[\begin{array}{rrr|r}1&0&-1&2\\0&2&1&1\end{array}\right]
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

Dropping a zero placeholder shifts every entry to its right into the wrong column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

省掉占位的零，会使它右侧的所有数错列。

</details>

<!-- site:block check -->

##### Self-check

In the order $(u,v,w)$, which equation has row $(0,-2,1\mid5)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

按 $(u,v,w)$ 排列，行 $(0,-2,1\mid5)$ 对应什么方程？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Multiply each coefficient by the variable in its column and read the augmented entry as the constant.

**Solution**

$\begin{pmatrix}0&-2&1\end{pmatrix}(u,v,w)^T=0u-2v+w=5.$

It gives $-2v+w=5$. The first zero multiplies $u$, and the entry after the bar is the prescribed total.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

依次用每个系数乘以其对应变量，竖线右侧单独作为常数。

**解答**

$\begin{pmatrix}0&-2&1\end{pmatrix}(u,v,w)^T=0u-2v+w=5.$

得到 $-2v+w=5$。第一个零是 $u$ 的系数，竖线后的数是给定的右端。

</details>

</details>


<a id="section-1-2-2"></a>

### 1.2.2 Solving Linear Systems / 解线性方程组

<a id="la-row-operations"></a>

#### Elementary row operations and equivalence of linear systems / 初等行变换与方程组的同解性

<!-- site:lesson {"id":"la-row-operations","status":"deep","phase":1,"prerequisites":["la-augmented-matrix"],"aliases":["Why row operations preserve solutions","初等行变换为什么保解"]} -->

<!-- site:block why -->

##### Motivation

You want to remove a variable without losing any possible solution. Which changes can you undo?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

想消去一个未知量，又要保留所有解。原来每个方程能从变换后的方程恢复吗？

</details>

<!-- site:block rule -->

##### Concepts and results

Swap two rows, multiply a row by a nonzero scalar, or add a multiple of one row to a different row. Apply each operation to the entire augmented row. The inverse operation recovers the old system, so the solution sets agree.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

三种初等行变换是交换两行、一行乘非零常数、给一行加上另一行的倍数。每次都对整条增广行操作。每步都有逆操作，故新旧方程组同解。

</details>

<!-- site:block steps -->

##### Worked example

For $x+y=3$ and $2x+3y=8$, replace the second row by $R_2-2R_1$. The right side becomes $8-2\cdot3=2$, giving $y=2$ and $x=1$. Undoing the step adds twice the first row back.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+y=3$ 与 $2x+3y=8$，把第二行换成 $R_2-2R_1$。右端同时变为 $8-2\cdot3=2$，于是 $y=2$、$x=1$。要恢复原方程，只需再加回第一行的两倍。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Multiplying a row by zero may erase a constraint. Swapping coefficient columns exchanges the roles of variables and requires tracking their names.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

将一行乘零可能抹去约束。交换系数列会调换未知量的角色，需要同时记录变量次序。

</details>

<!-- site:block check -->

##### Self-check

Which row operation reverses $R_3\leftarrow R_3+4R_1$ if the other rows were kept?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

其余行保持原值，怎样撤销 $R_3\leftarrow R_3+4R_1$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Since the first row stays fixed, subtract the multiple just added to the third row.

**Solution**

$$
R_3^{\rm new}=R_3^{\rm old}+4R_1,\qquad R_3^{\rm new}-4R_1=R_3^{\rm old}
$$

Use $R_3\leftarrow R_3-4R_1$. Each old and new solution then satisfies the other system because the replacement follows by adding or subtracting a valid equality.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

只要第一行没有改变，就能用同一行减去刚才加上的倍数。

**解答**

$$
R_3^{\rm new}=R_3^{\rm old}+4R_1,\qquad R_3^{\rm new}-4R_1=R_3^{\rm old}
$$

用 $R_3\leftarrow R_3-4R_1$。加减成立的等式仍给出成立的等式，因此旧解与新解可双向验证。

</details>

</details>


<a id="section-1-3"></a>

## 1.3 Reduced Row Echelon Form / 简化行阶梯形


<a id="section-1-3-1"></a>

### 1.3.1 Row Echelon Form / 行阶梯形

<a id="la-echelon-pivots"></a>

#### Row echelon form, pivots, and free variables / 行阶梯形、主元与自由变量

<!-- site:lesson {"id":"la-echelon-pivots","status":"deep","phase":1,"prerequisites":["la-row-operations"],"aliases":["Read the staircase of pivots","读出阶梯形中的主元"]} -->

<!-- site:block why -->

##### Motivation

After elimination, what tells you where each new constraint begins? Look for the first nonzero entry of each nonzero row.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

消元之后，怎样一眼看出每条新约束从哪里开始？找每个非零行的第一个非零元。

</details>

<!-- site:block rule -->

##### Concepts and results

In row echelon form, zero rows come last, each successive leading entry is strictly farther right, and entries below each leading entry are zero. These leading entries are pivots. In a consistent system, nonpivot variable columns give free variables.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

行阶梯形要求零行在底部，下一非零行的首非零元严格右移，各首非零元下方均为零。这些首非零元称为主元。在相容系统中，无主元的未知量列对应自由变量。

</details>

<!-- site:block steps -->

##### Reading a free variable from echelon form

In the augmented rows $(2,1,0\mid4)$, $(0,0,3\mid6)$, and $(0,0,0\mid0)$, the pivots belong to the $x$- and $z$-columns. The last row imposes no constraint. The second row gives $3z=6$. Letting the free variable $y=t$ in the first row gives $2x+t=4$. Thus the entire solution set is $((4-t)/2,t,2)$ with $t\in\mathbb R$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**由行阶梯形读出自由变量**

增广矩阵的三行依次为 $(2,1,0\mid4)$、$(0,0,3\mid6)$ 和 $(0,0,0\mid0)$。主元分别在 $x$ 列和 $z$ 列。末行是恒等式，第二行给出 $3z=6$。令自由变量 $y=t$，第一行便是 $2x+t=4$。因此全部解为 $((4-t)/2,t,2)$，其中 $t\in\mathbb R$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A leading entry need not be one in ordinary echelon form. A pivot in the augmented column encodes a contradiction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

普通阶梯形允许主元取任意非零值。若增广列出现主元，该行就表示矛盾。

</details>

<!-- site:block check -->

##### Self-check

Do rows $(0,1,2)$ and $(1,0,0)$ in that order form an echelon matrix?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

两行依次为 $(0,1,2)$、$(1,0,0)$ 的矩阵是否已经是行阶梯形？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Mark each row’s leading nonzero entry and test whether its column index strictly increases.

**Solution**

$$
\begin{pmatrix}0&1&2\\1&0&0\end{pmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{pmatrix}1&0&0\\0&1&2\end{pmatrix}
$$

The leading positions are columns two then one. Interchanging the rows makes the leading positions move to the right as required.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

逐行标出首个非零元，以列号检查严格右移的条件。

**解答**

$$
\begin{pmatrix}0&1&2\\1&0&0\end{pmatrix}\xrightarrow{R_1\leftrightarrow R_2}\begin{pmatrix}1&0&0\\0&1&2\end{pmatrix}
$$

首非零元依次在第二列、第一列，未逐行右移。交换两行便满足阶梯形条件。

</details>

</details>


<a id="section-1-3-2"></a>

### 1.3.2 Gaussian Elimination / 高斯消元

<a id="la-gaussian-elimination"></a>

#### Gaussian elimination and pivot selection / 高斯消元法与主元选取

<!-- site:lesson {"id":"la-gaussian-elimination","status":"deep","phase":1,"prerequisites":["la-echelon-pivots","la-back-substitution"],"aliases":["Choose a pivot and eliminate below it","选择主元并向下消元"]} -->

<!-- site:block why -->

##### Motivation

What should you do when the first number in a proposed pivot column is zero? Scan the unused rows in that column before you divide.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

准备用来消元的位置是零，该怎么办？先向下检查同一列剩余的行，再决定是否相除。

</details>

<!-- site:block rule -->

##### Method and conditions

Work from left to right in the coefficient block of $[A\mid b]$. In the current column, choose a nonzero entry at or below the next pivot position and interchange rows if necessary. If all these entries are zero, pass to the next column without advancing the row. With pivot $a_{pj}\ne0$, replace each lower row by $R_i-(a_{ij}/a_{pj})R_p$, including its right-hand side. Each new pivot advances both the row and the column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

在增广矩阵 $[A\mid b]$ 的系数部分从左向右选取主元。考察当前列，从待处理行开始向下寻找非零元，必要时换行。若这一段全为零，行号保持不变，改查下一列。确定主元 $a_{pj}\ne0$ 后，对其下方各行作 $R_i\leftarrow R_i-(a_{ij}/a_{pj})R_p$，右端项也参与运算。每确定一个主元，再向下移一行、向右移一列。

</details>

<!-- site:block steps -->

##### Elimination and back substitution

For $y+z=3$, $x+y=2$, and $2x+y+z=5$, the first coefficient of $x$ is zero. Interchange $R_1$ and $R_2$ to put $1$ in the pivot position. The operation $R_3\leftarrow R_3-2R_1$ gives $-y+z=1$. Then $R_3\leftarrow R_3+R_2$ gives $2z=4$. Back substitution yields $z=2$, $y=3-z=1$, and $x=2-y=1$. All three variable columns contain pivots, so the solution is unique.

$$
\left[\begin{array}{rrr|r}0&1&1&3\\1&1&0&2\\2&1&1&5\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rrr|r}1&1&0&2\\0&1&1&3\\0&0&2&4\end{array}\right]
$$

After the row swap, compare the last entries in the new $R_1$ and $R_3$. Before advancing, work out the right-hand side of $R_3-2R_1$. In the next frame, read the coefficient of $y$ and the right-hand side together to recover the new third equation.

<!-- site:visual
{"id":"la-visual-gaussian-elimination","lessonId":"la-gaussian-elimination","kind":"row-operation-player","mountBlock":"steps","data":{"columnNames":["x","y","z","b"],"initial":[[0,1,1,3],[1,1,0,2],[2,1,1,5]],"steps":["swap(1,2)","R3 = R3 - 2 R1","R3 = R3 + R2"],"states":[[[1,1,0,2],[0,1,1,3],[2,1,1,5]],[[1,1,0,2],[0,1,1,3],[0,-1,1,1]],[[1,1,0,2],[0,1,1,3],[0,0,2,4]]],"solution":[1,1,2]},"behavior":"按步前进、后退和复位。变换前标出两行及倍数，变换后同时更新系数列与常数列。","staticText":{"en":"After the row swap the constants are (2, 3, 5). The next two operations change the third constant to 1 and then to 4.","zh":"换行后，常数列从上到下是 (2, 3, 5)。接下来的两步使第三个常数先变为 1，再变为 4。"},"a11y":{"en":"After the row swap the constants are (2, 3, 5). The next two operations change the third constant to 1 and then to 4.","zh":"换行后，常数列从上到下是 (2, 3, 5)。接下来的两步使第三个常数先变为 1，再变为 4。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**消元与回代**

对方程组 $y+z=3$、$x+y=2$、$2x+y+z=5$，第一行的 $x$ 系数为零。交换 $R_1$ 与 $R_2$，首个主元便为 $1$。作 $R_3\leftarrow R_3-2R_1$ 得 $-y+z=1$，再作 $R_3\leftarrow R_3+R_2$ 得 $2z=4$。从最后一个非零行回代，依次得 $z=2$、$y=3-z=1$ 和 $x=2-y=1$。三个未知量列都有主元，因此这组解唯一。

$$
\left[\begin{array}{rrr|r}0&1&1&3\\1&1&0&2\\2&1&1&5\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rrr|r}1&1&0&2\\0&1&1&3\\0&0&2&4\end{array}\right]
$$

先在图中交换前两行，观察新 $R_1$ 和 $R_3$ 的右端项。进入下一步前，算一算 $R_3-2R_1$ 的右端项。再把新行的 $y$ 系数与右端项一起读回方程，核对你得到的第三个方程。

</details>

<!-- site:block proof -->

##### Justification

One elimination step changes $a_{ij}$ to $a_{ij}-(a_{ij}/a_{pj})a_{pj}=0$ using pivot $a_{pj}\ne0$. Subtracting the same multiple of the entire pivot row preserves the equation. Leaving all earlier pivot columns at zero is what makes the staircase grow.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

选定非零主元 $a_{pj}\ne0$，消去它下方的 $a_{ij}$ 时，该元素变为 $a_{ij}-(a_{ij}/a_{pj})a_{pj}=0$。减去的是整条主元行的相应倍数，所以方程仍同解。先前主元列下方的零不会被破坏，阶梯形便能逐步延伸。

</details>

<!-- site:block boundary -->

##### Scope and cautions

With a parameter, a proposed pivot may vanish for a special value. Split off that value before dividing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

主元含参数时，先把使它为零的参数值单独讨论，再作除法。

</details>

<!-- site:block check -->

##### Self-check

For $x+y=2$ and $x+ay=3$, what does the second row become, and when is the system inconsistent?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x+y=2$ 与 $x+ay=3$，消元后第二行是什么？何时无解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Eliminate the variable with matching unit coefficients and branch on whether the remaining coefficient vanishes.

**Solution**

$(1,a\mid3)-(1,1\mid2)=(0,a-1\mid1),\qquad a=1\Rightarrow 0=1.$

Subtract the first equation to get $(a-1)y=1$. At $a=1$ this is impossible. Otherwise $y=1/(a-1)$ and $x=2-y$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先消去两个方程中系数都为一的变量，再按第二个系数是否为零分类。

**解答**

$(1,a\mid3)-(1,1\mid2)=(0,a-1\mid1),\qquad a=1\Rightarrow 0=1.$

第二式减第一式得 $(a-1)y=1$。若 $a=1$，则出现矛盾。其余情形下 $y=1/(a-1)$，$x=2-y$。

</details>

</details>


<a id="section-1-3-3"></a>

### 1.3.3 Reduced Row Echelon Form / 简化行阶梯形的读法

<a id="la-rref"></a>

#### Parametric solutions from reduced row echelon form / 由简化行阶梯形求方程组的参数解

<!-- site:lesson {"id":"la-rref","status":"deep","phase":1,"prerequisites":["la-gaussian-elimination"],"aliases":["Read the whole solution from reduced row echelon form","从简化行阶梯形读出全部解"]} -->

<!-- site:block why -->

##### Motivation

Can you read the answer without back substitution? Clear the entries above each pivot as well as those below it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

能把结果整理到不用回代就能读出解吗？把每个主元上方也消成零。

</details>

<!-- site:block rule -->

##### Method and conditions

In reduced row echelon form (RREF), each pivot is one and is the only nonzero entry in its column. Every matrix has a unique RREF. For a consistent augmented matrix, assign independent parameters to the free variables and read off the pivot variables.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

在简化行阶梯形（RREF）中，每个主元为一，并且是所在列唯一的非零元。给定矩阵的 RREF 唯一。相容时，每个自由变量取一个独立参数，再由各行读出主元变量。

</details>

<!-- site:block steps -->

##### Worked example

From $(1,2\mid5)$ and $(0,3\mid6)$, divide the second row by $3$ then subtract twice that row from the first. The new rows $(1,0\mid1)$ and $(0,1\mid2)$ give the solution immediately.

$$
\left[\begin{array}{rr|r}1&2&5\\0&3&6\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|r}1&0&1\\0&1&2\end{array}\right]
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

从 $(1,2\mid5)$、$(0,3\mid6)$ 出发，第二行除以 $3$，再由第一行减去新第二行的两倍。得到 $(1,0\mid1)$、$(0,1\mid2)$，可直接读出解。

$$
\left[\begin{array}{rr|r}1&2&5\\0&3&6\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|r}1&0&1\\0&1&2\end{array}\right]
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

For a rectangular matrix, the pivot columns can form an identity pattern while entries in the free columns remain nonzero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

长方形矩阵的主元列可以呈单位阵的样子，自由变量列仍可含非零元。

</details>

<!-- site:block check -->

##### Self-check

A reduced matrix has rows $(1,0,-2\mid3)$ and $(0,1,4\mid1)$. Parameterize the solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

简化矩阵的行是 $(1,0,-2\mid3)$ 与 $(0,1,4\mid1)$。怎样用参数写出全部解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Separate pivot columns from the free column and collect constant and parameter coefficients.

**Solution**

$x-2z=3,\quad y+4z=1,\quad z=t\in\mathbb R.$

Let $z=t$. Then $x=3+2t$, $y=1-4t$, so the solution is $(3,1,0)+t(2,-4,1)$. The vector multiplying $t$ records what changes when $z$ increases by one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

识别主元列与自由列，将自由变量的系数和常数项分别收集。

**解答**

$x-2z=3,\quad y+4z=1,\quad z=t\in\mathbb R.$

令 $z=t$，则 $x=3+2t$、$y=1-4t$。解为 $(3,1,0)+t(2,-4,1)$。$t$ 的系数向量记录了 $z$ 增加一时各分量的改变量。

</details>

</details>


<a id="section-1-4"></a>

## 1.4 Consistency of Linear Systems / 线性方程组的相容性


<a id="section-1-4-1"></a>

### 1.4.1 Overdetermined Systems / 超定方程组

<a id="la-overdetermined"></a>

#### Consistency of overdetermined linear systems / 超定线性方程组的相容性

<!-- site:lesson {"id":"la-overdetermined","status":"deep","phase":1,"prerequisites":["la-rref"],"aliases":["When an extra equation adds a contradiction","多一条方程何时产生矛盾"]} -->

<!-- site:block why -->

##### Motivation

Three measurements concern only two unknowns. Does the third measurement agree with the first two?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

三次测量只涉及两个未知量。第三次测量是否与前两次吻合？

</details>

<!-- site:block rule -->

##### Concepts and results

A system is overdetermined when $m>n$. It is consistent exactly when elimination produces no row $[0\ \cdots\ 0\mid c]$ with $c\ne0$. Equivalently the coefficient matrix and augmented matrix have equal ranks, meaning equal numbers of pivots.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

方程数多于未知量数，即 $m>n$，称为超定。消元后不出现 $[0\ \cdots\ 0\mid c]$ 且 $c\ne0$ 的行，系统就相容。等价地说，系数矩阵与增广矩阵的秩相等，也就是主元数相等。

</details>

<!-- site:block steps -->

##### Worked example

Take $x+y=3$, $x-y=1$, $2x=4$. The first two require $(x,y)=(2,1)$. The third is their sum, so it adds a check. Changing its right side to $5$ introduces $0=1$ after subtracting the first two equations.

**Compare the values.** The first two lines meet at (2, 1). The third contains that point for right-hand side 4 and misses it for 5.

<!-- site:visual
{"id":"la-visual-overdetermined","lessonId":"la-overdetermined","kind":"constraint-overlay","mountBlock":"steps","data":{"equations":[[1,1,3],[1,-1,1],[2,0,4]],"thirdRhs":[4,5],"candidate":[2,1]},"behavior":"切换第三式右端为 4 或 5；给三条线用不同线型，在同一坐标窗报告前两线交点是否满足第三式。","staticText":{"en":"The first two lines meet at (2, 1). The third contains that point for right-hand side 4 and misses it for 5.","zh":"前两线交于 (2, 1)。第三式的右端为 4 时经过交点，为 5 时错开。"},"a11y":{"en":"The first two lines meet at (2, 1). The third contains that point for right-hand side 4 and misses it for 5.","zh":"前两线交于 (2, 1)。第三式的右端为 4 时经过交点，为 5 时错开。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $x+y=3$、$x-y=1$、$2x=4$。前两式确定 $(x,y)=(2,1)$。第三式是前两式之和，只起核对作用。若右端改成 $5$，第三式减去前两式便得 $0=1$。

**数值对照。** 前两线交于 (2, 1)。第三式的右端为 4 时经过交点，为 5 时错开。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Counting equations alone cannot detect duplicates or conflicting right sides. Three multiples of the same equation in two unknowns can leave an entire line of solutions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

只数方程条数无法识别重复条件或右端冲突。一个二元方程的三个倍式仍可能留下一整条解直线。

</details>

<!-- site:block check -->

##### Self-check

For $x=1$, $y=2$, $x+2y=c$, find all values of $c$ giving consistency.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

方程为 $x=1$、$y=2$、$x+2y=c$，$c$ 取何值时方程组相容？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The first two constraints fix a candidate point; test it in the remaining constraint.

**Solution**

$(x+2y)-x-2y=0=c-1-2(2)\quad\Longleftrightarrow\quad c=5.$

The first two fix the only candidate. Substitution gives $c=1+2\cdot2=5$. Every other value contradicts that candidate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

由前两条独立约束锁定候选点，再检验剩余约束。

**解答**

$(x+2y)-x-2y=0=c-1-2(2)\quad\Longleftrightarrow\quad c=5.$

前两式固定了唯一候选解，代入得 $c=1+2\cdot2=5$。其余取值均与这个候选解矛盾。

</details>

</details>


<a id="section-1-4-2"></a>

### 1.4.2 Underdetermined Systems / 欠定方程组

<a id="la-underdetermined"></a>

#### Free parameters in underdetermined linear systems / 欠定线性方程组的自由参数

<!-- site:lesson {"id":"la-underdetermined","status":"deep","phase":1,"prerequisites":["la-echelon-pivots","la-overdetermined"],"aliases":["Count the free parameters of a consistent system","数出相容系统的自由参数"]} -->

<!-- site:block why -->

##### Motivation

Can two independent constraints determine three real unknowns uniquely? Track how many columns can hold pivots.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个独立条件能唯一确定三个实未知量吗？数一数最多有几个主元列。

</details>

<!-- site:block rule -->

##### Concepts and results

When $m<n$, at most $m$ variable columns can contain pivots. If the system is consistent and has $r$ pivots, its $n-r$ free variables are independent parameters. Selecting their values determines all pivot variables.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

当 $m<n$，未知量列中最多有 $m$ 列含主元。若系统相容且有 $r$ 个主元，则有 $n-r$ 个自由变量。分别给它们赋值后，主元变量才随之确定。

</details>

<!-- site:block steps -->

##### Worked example

For $x+y+z=4$ and $y-z=0$, choose $z=t$. The second equation gives $y=t$, and the first gives $x=4-2t$. The solutions trace a line through $(4,0,0)$ with direction $(-2,1,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+y+z=4$ 与 $y-z=0$，令 $z=t$。第二式给出 $y=t$，第一式给出 $x=4-2t$。解集是一条过 $(4,0,0)$、方向为 $(-2,1,1)$ 的直线。

</details>

<!-- site:block boundary -->

##### Scope and cautions

An underdetermined system may still be inconsistent, for example $x+y+z=1$ and $x+y+z=2$. Check consistency before counting parameters.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

欠定系统仍可无解，例如 $x+y+z=1$ 与 $x+y+z=2$。应先检查相容性，再数自由参数。

</details>

<!-- site:block check -->

##### Self-check

A consistent system has five unknowns, three equations, and only two pivots. How many parameters are needed?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

相容系统有五个未知量、三个方程、两个主元。解通式需要几个参数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Consistency permits back substitution, with one independent parameter per nonpivot column.

**Solution**

$$
\dim\ker A=n-\operatorname{rank}A=5-2=3,\qquad x=x_p+h,\quad h\in\ker A
$$

There are $5-2=3$ free variables. One of the three rows imposes no independent constraint after elimination.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每个非主元列给一个独立参数，先确认相容性保证可以回代。

**解答**

$$
\dim\ker A=n-\operatorname{rank}A=5-2=3,\qquad x=x_p+h,\quad h\in\ker A
$$

有 $5-2=3$ 个自由变量。消元后，三个方程中有一个没有提供独立约束。

</details>

</details>


<a id="section-1-4-3"></a>

### 1.4.3 Homogeneous Systems / 齐次方程组

<a id="la-homogeneous"></a>

#### The general solution of a nonhomogeneous linear system / 非齐次线性方程组通解的结构

<!-- site:lesson {"id":"la-homogeneous","status":"deep","phase":1,"prerequisites":["la-underdetermined"],"aliases":["Separate a particular solution from homogeneous directions","把特解与齐次解方向分开"]} -->

<!-- site:block why -->

##### Motivation

If two inputs produce the same right-hand side, where does their difference go? Subtract their equations.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两组输入得到相同的右端，输入之差会被送到哪里？将它们满足的等式相减。

</details>

<!-- site:block rule -->

##### Structure of the solution set

Let $A\in\mathbb R^{m\times n}$. The homogeneous system $Ax=0$ always has the solution $x=0$. Its solution set is the null space $\ker A$. It contains a nonzero vector precisely when the echelon form has a free variable. If $Ap=b$, the solution set of $Ax=b$ is the translate $p+\ker A=\{p+h:h\in\ker A\}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**线性方程组解集的结构**

设 $A\in\mathbb R^{m\times n}$。齐次方程组 $Ax=0$ 总有零解，其解集称为 $A$ 的零空间，记作 $\ker A$。它含有非零向量，当且仅当阶梯形中存在自由变量。若 $p$ 满足 $Ap=b$，则非齐次方程组 $Ax=b$ 的解集是零空间的平移，即 $p+\ker A=\{p+h:h\in\ker A\}$。

</details>

<!-- site:block steps -->

##### Worked example

For $x+y=3$, take $p=(3,0)$. The associated homogeneous equation is $x+y=0$, whose solutions are $t(-1,1)$. Sliding by these directions gives $(3-t,t)$, exactly the original line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+y=3$，取特解 $p=(3,0)$。相应齐次方程为 $x+y=0$，解为 $t(-1,1)$。沿这些方向平移得到 $(3-t,t)$，恰好是原来的解直线。

</details>

<!-- site:block proof -->

##### Justification

If $Ax=b$ and $Ap=b$, then $A(x-p)=0$. Conversely $A(p+h)=b+0$ for every homogeneous solution $h$. The two implications give the entire set.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

由 $Ax=b$ 与 $Ap=b$ 得 $A(x-p)=0$。反过来，对每个齐次解 $h$ 都有 $A(p+h)=b+0$。两个方向一起保证已写出全部解。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Adding two solutions of a nonhomogeneous system usually doubles the right-hand side. Subtracting cancels it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

把两个非齐次解相加，右端会变成原来的两倍。把它们相减，右端相消。

</details>

<!-- site:block check -->

##### Self-check

The only solution of $Ah=0$ is zero and one solution of $Ax=b$ is known. How many solutions does $Ax=b$ have?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

已知 $Ah=0$ 只有零解，且 $Ax=b$ 已找到一组解。$Ax=b$ 有多少组解？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the homogeneous equation to test whether two solutions to the inhomogeneous equation can differ.

**Solution**

$Ax_1=Ax_2=b\Rightarrow A(x_1-x_2)=0\Rightarrow x_1-x_2=0.$

It has exactly one. The difference of any second candidate and the known solution would have to be a homogeneous solution, hence zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用齐次方程检验两个非齐次解是否可能不同。

**解答**

$Ax_1=Ax_2=b\Rightarrow A(x_1-x_2)=0\Rightarrow x_1-x_2=0.$

恰有一组。任取另一候选解，它与已知解之差必为齐次解，只能是零。

</details>

</details>
