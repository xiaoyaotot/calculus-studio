# Chapter 3 Vector Spaces / 向量空间

[Course outline / 课程目录](../outline.md)

A solution of $Ax=0$ can be expressed in terms of its free variables. The vectors multiplying these parameters form a basis of the null space. This example leads to the notions of a spanning set, linear independence, and dimension. Applied to the columns of $A$, they explain how rank and nullity account for all input coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

将 $Ax=0$ 的解写成自由变量的线性组合，取各参数所乘的向量，便得到零空间的一组基。本章从这个例子引入生成组、线性无关与维数。把这些概念用于矩阵的列，就可以说明秩与零化度之和为何等于未知量的个数。

</details>

## Topics / 本章知识点

- **3.1 Definitions and Examples / 定义与例子**
  - [Real vector spaces and their axioms / 实向量空间及其公理](#la-vector-space)
  - [Vector spaces of matrices, functions, and polynomials / 矩阵空间、函数空间与多项式空间](#la-space-examples)
  - [The standard basis of Euclidean space / 欧氏空间的标准基](#la-euclidean-space)
  - [Dot products, outer products, and the outer product expansion of a matrix product / 点积、外积与矩阵乘积的外积展开](#la-outer-product)
- **3.2 Subspaces / 子空间**
  - [The subspace criterion / 子空间判别准则](#la-subspace-test)
  - [The null space of a matrix / 矩阵的零空间](#la-null-space)
  - [Linear combinations and the span of a set of vectors / 线性组合与向量组的张成空间](#la-span)
- **3.3 Linear Independence / 线性无关**
  - [Linear independence and dependence / 线性无关与线性相关](#la-independence)
  - [Minimal spanning sets and redundant vectors / 极小生成集与冗余向量](#la-minimal-span)
  - [A basis for the null space from free variables / 由自由变量构造零空间的基](#la-null-basis)
- **3.4 Basis and Dimension / 基与维数**
  - [Bases and uniqueness of representation / 基与向量表示的唯一性](#la-basis)
  - [Bases and dimension of a finite-dimensional vector space / 有限维向量空间的基与维数](#la-dimension)
- **3.5 Change of Basis / 换基**
  - [Coordinates relative to an ordered basis / 向量在有序基下的坐标](#la-basis-coordinates)
  - [Change-of-basis matrices in the plane / 平面上的换基矩阵](#la-change-plane)
  - [Composition and inversion of change-of-basis matrices / 换基矩阵的复合与求逆](#la-change-general)
- **3.6 Row and Column Spaces / 行空间与列空间**
  - [Bases for the row space and the column space / 行空间与列空间的基](#la-row-column-spaces)
  - [Matrix rank and pivot positions / 矩阵的秩与主元位置](#la-rank)
  - [The rank–nullity theorem / 秩–零化度定理](#la-rank-nullity)

<a id="section-3-1"></a>

## 3.1 Definitions and Examples / 定义与例子


<a id="section-3-1-1"></a>

### 3.1.1 Definition of a Vector Space / 向量空间的定义

<a id="la-vector-space"></a>

#### Real vector spaces and their axioms / 实向量空间及其公理

<!-- site:lesson {"id":"la-vector-space","status":"deep","phase":1,"prerequisites":["la-column-combination"],"aliases":["Which rules define a vector space?","什么样的对象可以组成向量空间？"]} -->

<!-- site:block why -->

##### Motivation

Arrows can be added and scaled. So can polynomials. Which shared rules let us reason about both with the same argument?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

箭头可以相加、数乘，多项式也可以。哪些共同规则使同一套推理能用在两者上？

</details>

<!-- site:block rule -->

##### Definitions and notation

A real vector space is closed under addition and real scalar multiplication. Addition is commutative and associative, with a zero vector and additive inverses. Scalars obey $1v=v$, $a(bv)=(ab)v$, $a(u+v)=au+av$, and $(a+b)v=av+bv$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

实向量空间对加法、实数数乘封闭。加法满足交换律、结合律，有零向量，每个向量有加法逆元。数乘满足 $1v=v$、$a(bv)=(ab)v$、$a(u+v)=au+av$、$(a+b)v=av+bv$。

</details>

<!-- site:block steps -->

##### Worked example

For polynomials of degree at most one, $(1+t)+(2-t)=3$ and $-2(1+t)=-2-2t$. Both results stay in the set. The constant zero polynomial is the additive identity. Equality can be checked coefficient by coefficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在次数至多一的多项式中，$(1+t)+(2-t)=3$，$-2(1+t)=-2-2t$，结果仍在集合内。零多项式就是加法单位元，等式也可按系数验证。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Requiring degree exactly one excludes the zero polynomial and permits leading terms to cancel out of the set.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若强制次数恰为一，零多项式已不在集合中，而且两个一次项相消后，和也可能跑出集合。

</details>

<!-- site:block check -->

##### Self-check

Can all positive real numbers with the usual addition and scalar multiplication form a real vector space?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

全体正实数配上普通加法、实数数乘，能构成实向量空间吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test closure under scalar multiplication and the existence of the additive identity; either failure suffices.

**Solution**

$$
1\in(0,\infty),\qquad (-1)1=-1\notin(0,\infty),\qquad 0\notin(0,\infty)
$$

No. Multiplying $1$ by $-1$ leaves the set, and the additive identity $0$ is absent. Either failure already rules it out.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检验数乘封闭与零向量要求，任一反例均可作否定结论。

**解答**

$$
1\in(0,\infty),\qquad (-1)1=-1\notin(0,\infty),\qquad 0\notin(0,\infty)
$$

不能。$1$ 乘 $-1$ 会跑出集合，加法单位元 $0$ 也缺失。任一条都足以否定。

</details>

</details>


<a id="section-3-1-2"></a>

### 3.1.2 Examples of Vector Spaces / 向量空间的例子

<a id="la-space-examples"></a>

#### Vector spaces of matrices, functions, and polynomials / 矩阵空间、函数空间与多项式空间

<!-- site:lesson {"id":"la-space-examples","status":"deep","phase":1,"prerequisites":["la-vector-space"],"aliases":["Treat matrices, functions, and polynomials as vectors","把矩阵、函数、多项式当作向量"]} -->

<!-- site:block why -->

##### Motivation

What plays the role of a coordinate when the object is a function? You can add outputs at each input without choosing a finite coordinate list.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

对象若是函数，怎样理解向量加法？可以在每个输入处把函数值相加，无须先选一组有限坐标。

</details>

<!-- site:block rule -->

##### Concepts and results

All real $m\times n$ matrices of fixed shape form a vector space with entrywise operations. Real functions on a fixed domain form one with pointwise operations. The space $\mathcal P_k$ consists of polynomials of degree at most $k$, including the zero polynomial.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

固定形状的全体 $m\times n$ 实矩阵在逐项运算下构成向量空间。固定定义域上的全体实值函数在逐点运算下也是向量空间。$\mathcal P_k$ 表示次数至多 $k$ 的多项式空间，包含零多项式。

</details>

<!-- site:block steps -->

##### Worked example

For $f(t)=t$ and $g(t)=1-t$, the vector $2f+g$ is the function $t\mapsto 1+t$. Evaluating at $t=3$ gives $4$, just as combining the separate evaluations does.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $f(t)=t$、$g(t)=1-t$。向量 $2f+g$ 是函数 $t\mapsto 1+t$。在 $t=3$ 处取值得 $4$，先分别取值再作同样的线性组合也得这个结果。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Specifying the underlying set and operations matters. Matrices of arbitrary different shapes cannot all be added entrywise to one another.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

必须说明对象的集合与运算。任意尺寸的矩阵放在一起，两个对象之间的逐项加法未必有定义。

</details>

<!-- site:block check -->

##### Self-check

Do all continuous real functions on $[0,1]$ form a vector space with pointwise operations?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$[0,1]$ 上的全体实值连续函数配以逐点运算，是向量空间吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Regard the continuous functions as a subset of the space of all real functions and apply the subspace test.

**Solution**

For continuous $f,g$ and any real $a,b$, the pointwise combination $af+bg$ is continuous. Setting $a=b=0$ gives the zero function.

Yes. The zero function is continuous, and sums and real multiples of continuous functions are continuous. The remaining algebraic laws hold at each input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把连续函数看作全体实函数空间的子集，验证对子空间运算封闭。

**解答**

若 $f,g$ 连续，则对任意实数 $a,b$，逐点定义的 $af+bg$ 仍连续；取 $a=b=0$ 即得零函数。

是。零函数连续，连续函数的和及实数倍仍连续，其余代数规律可对定义域中的每一点验证。

</details>

</details>


<a id="section-3-1-3"></a>

### 3.1.3 Euclidean Vector Space / 欧氏坐标向量空间

<a id="la-euclidean-space"></a>

#### The standard basis of Euclidean space / 欧氏空间的标准基

<!-- site:lesson {"id":"la-euclidean-space","status":"deep","phase":1,"prerequisites":["la-space-examples","la-identity"],"aliases":["Build a vector from standard coordinate directions","从标准坐标方向重建向量"]} -->

<!-- site:block why -->

##### Motivation

What does the third entry of a long coordinate vector measure? Isolate that coordinate by moving only in the third standard direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

长向量的第三个数在记录什么？试试只沿第三个标准方向移动。

</details>

<!-- site:block rule -->

##### Concepts and results

In $\mathbb R^n$, addition and scaling act coordinatewise. Every $x=(x_1,\ldots,x_n)$ has the expansion $x=\sum_i x_i e_i$ in standard unit vectors. The usual dot product is $x^Ty=\sum_i x_i y_i$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在 $\mathbb R^n$ 中，加法与数乘逐分量进行。每个 $x=(x_1,\ldots,x_n)$ 都能按标准单位向量展开为 $x=\sum_i x_i e_i$。通常的点积是 $x^Ty=\sum_i x_i y_i$。

</details>

<!-- site:block steps -->

##### Worked example

For $x=(2,-1,3)$, write $x=2e_1-e_2+3e_3$. The dot product $e_2^Tx=-1$ extracts the second coefficient because every other standard coordinate in $e_2$ is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x=(2,-1,3)$，有 $x=2e_1-e_2+3e_3$。用 $e_2^Tx=-1$ 可单独取出第二个系数，因为 $e_2$ 的其他分量全为零。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A coordinate list refers to an ordered basis. The same geometric vector will acquire different numbers if those axes are replaced.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

坐标依赖一组有序基。更换坐标轴后，同一几何向量可以用另一组数表示。

</details>

<!-- site:block check -->

##### Self-check

Find $x$ if $e_1^Tx=4$, $e_2^Tx=0$, $e_3^Tx=-2$ in standard three-dimensional space.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在三维标准坐标下，若 $e_1^Tx=4$、$e_2^Tx=0$、$e_3^Tx=-2$，求 $x$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Expand in the standard basis and use each dot product to select its coefficient.

**Solution**

$\displaystyle x=\sum_{i=1}^3(e_i^Tx)e_i=4e_1+0e_2-2e_3.$

These are its individual coordinates, so $x=(4,0,-2)$. It lies in the coordinate plane defined by $x_2=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把向量写成标准基的线性组合，点积选取相应的系数。

**解答**

$\displaystyle x=\sum_{i=1}^3(e_i^Tx)e_i=4e_1+0e_2-2e_3.$

三个点积分别给出坐标，故 $x=(4,0,-2)$。它位于 $x_2=0$ 所确定的坐标平面内。

</details>

</details>


<a id="section-3-1-4"></a>

### 3.1.4 Inner and Outer Products and Matrix Expansions / 内积、外积与矩阵乘积的展开

<a id="la-outer-product"></a>

#### Dot products, outer products, and the outer product expansion of a matrix product / 点积、外积与矩阵乘积的外积展开

<!-- site:lesson {"id":"la-outer-product","status":"deep","phase":1,"prerequisites":["la-euclidean-space","la-block-product"],"aliases":["Distinguish a dot product from an outer product","分清内积、外积与乘积展开"]} -->

<!-- site:block why -->

##### Motivation

Why can multiplying two vectors give either one number or an entire table? Specify which vector is the row.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个向量相乘，为什么有时得一个数，有时得一张表？先确定谁写成行向量。

</details>

<!-- site:block rule -->

##### Concepts and results

For columns of the same length, $u^Tv$ is their dot product. For $u\in\mathbb R^m$, $v\in\mathbb R^n$, the outer product $uv^T$ is $m\times n$ with entries $u_iv_j$. Also $AB=\sum_k A_{:k}B_{k:}$ sums column–row outer products.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

等长列向量的 $u^Tv$ 是内积。对 $u\in\mathbb R^m$、$v\in\mathbb R^n$，外积 $uv^T$ 为 $m\times n$ 矩阵，各元素是 $u_iv_j$。矩阵乘积还可展开为 $AB=\sum_k A_{:k}B_{k:}$，即按“列乘行”累加外积。

</details>

<!-- site:block steps -->

##### Worked example

Let $u=(1,2)^T$ and $v=(3,4)^T$. Then $u^Tv=11$, while $uv^T=\begin{pmatrix}3&4\\6&8\end{pmatrix}$. Acting on any vector $x$, the latter gives $u(v^Tx)$, which always points along the line spanned by $u$ or equals zero.

$$
\begin{aligned}\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}&=11,\\[2pt]\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}3&4\end{pmatrix}&=\begin{pmatrix}3&4\\6&8\end{pmatrix}.\end{aligned}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $u=(1,2)^T$、$v=(3,4)^T$，内积 $u^Tv=11$，外积 $uv^T=\begin{pmatrix}3&4\\6&8\end{pmatrix}$。后者作用于任意向量 $x$ 得到 $u(v^Tx)$，结果始终位于 $u$ 张成的直线上。

$$
\begin{aligned}\begin{pmatrix}1&2\end{pmatrix}\begin{pmatrix}3\\4\end{pmatrix}&=11,\\[2pt]\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}3&4\end{pmatrix}&=\begin{pmatrix}3&4\\6&8\end{pmatrix}.\end{aligned}
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

This outer product is defined in all finite dimensions and produces a matrix. The three-dimensional cross product produces a vector and uses a choice of orientation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

这里的外积在任意有限维都可定义，结果是矩阵。三维叉积的结果是向量，并依赖空间的定向。

</details>

<!-- site:block check -->

##### Self-check

Take $u=(1,2)^T$ and $v=(2,-1)^T$. Can their dot product be zero while their outer product is nonzero?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

取 $u=(1,2)^T$、$v=(2,-1)^T$，内积能为零、外积同时非零吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The inner product sums matched products; the outer product retains each pairwise product separately.

**Solution**

$\displaystyle u^Tv=1(2)+2(-1),\qquad (uv^T)_{11}=1(2)=2\ne0.$

Yes. $u^Tv=2-2=0$ but $uv^T=\begin{pmatrix}2&-1\\4&-2\end{pmatrix}$. Orthogonality cancels a sum of terms, while the outer product keeps the terms in separate positions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

内积把配对乘积相加，外积则保留每一对分量的乘积。

**解答**

$\displaystyle u^Tv=1(2)+2(-1),\qquad (uv^T)_{11}=1(2)=2\ne0.$

能。$u^Tv=2-2=0$，而 $uv^T=\begin{pmatrix}2&-1\\4&-2\end{pmatrix}$。正交使求和的两项相消，外积则把乘积保存在不同位置。

</details>

</details>


<a id="section-3-2"></a>

## 3.2 Subspaces / 子空间


<a id="section-3-2-1"></a>

### 3.2.1 The Subspace Test / 子空间的判别

<a id="la-subspace-test"></a>

#### The subspace criterion / 子空间判别准则

<!-- site:lesson {"id":"la-subspace-test","status":"deep","phase":1,"prerequisites":["la-vector-space","la-homogeneous"],"aliases":["Test closure under linear combinations","用线性组合判别子空间"]} -->

<!-- site:block why -->

##### Motivation

Two lines have the same direction, but only one passes through the origin. Which one can be a vector space with the inherited operations?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两条平行直线中只有一条经过原点。哪一条在原有加法与数乘下可能是向量空间？

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

A subset $W$ of a vector space is a subspace if it contains zero and for all $u,v\in W$ and scalars $a,b$, $au+bv\in W$. The other vector-space laws are inherited from the ambient space.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

向量空间的子集 $W$ 若含零向量，并且任取 $u,v\in W$ 和标量 $a,b$ 均有 $au+bv\in W$，就构成子空间。其余向量空间公理由原空间继承。

</details>

<!-- site:block steps -->

##### Worked example

For $W=\{(x,y,z):x+y-z=0\}$, zero satisfies the equation. If two vectors satisfy it, applying the left side to their combination gives $a\cdot0+b\cdot0=0$. Thus every such combination remains in the plane.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $W=\{(x,y,z):x+y-z=0\}$，零向量满足方程。两个向量都满足方程时，把它们的线性组合代入左端得 $a\cdot0+b\cdot0=0$，因此组合仍在这个平面内。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Passing through zero is necessary but alone says little about closure. The union of the two coordinate axes contains zero, although adding one vector from each axis may leave the union.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

包含原点是必要条件，还要检验封闭性。两条坐标轴的并含原点，但分别从两轴取向量相加，结果可能跑到两轴之外。

</details>

<!-- site:block check -->

##### Self-check

Is the set of polynomials $p$ satisfying $p(1)=0$ a subspace of $\mathcal P_2$ when $p$ is restricted to that space?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $\mathcal P_2$ 中取满足 $p(1)=0$ 的多项式 $p$，这些多项式构成子空间吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check the value condition for the zero polynomial and for any linear combination.

**Solution**

$$
E_1:\mathcal P_2\to\mathbb R,\quad E_1(p)=p(1),\qquad \{p:p(1)=0\}=\ker E_1
$$

Yes. The zero polynomial vanishes at one, and $(ap+bq)(1)=ap(1)+bq(1)=0$ whenever both polynomials vanish there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检验取值条件对零多项式与任意线性组合均成立。

**解答**

$$
E_1:\mathcal P_2\to\mathbb R,\quad E_1(p)=p(1),\qquad \{p:p(1)=0\}=\ker E_1
$$

构成。零多项式在输入为一时取零，且若两个多项式在该处都为零，则 $(ap+bq)(1)=ap(1)+bq(1)=0$。

</details>

</details>


<a id="section-3-2-2"></a>

### 3.2.2 The Null Space of a Matrix / 矩阵的零空间

<a id="la-null-space"></a>

#### The null space of a matrix / 矩阵的零空间

<!-- site:lesson {"id":"la-null-space","status":"deep","phase":1,"prerequisites":["la-subspace-test","la-homogeneous"],"aliases":["Describe all inputs sent to zero","描述所有被送到零的输入"]} -->

<!-- site:block why -->

##### Motivation

What information can a matrix lose? Collect all input changes that leave its output untouched.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个矩阵会丢掉哪些信息？把所有不会改变输出的输入改变量收集起来。

</details>

<!-- site:block rule -->

##### Definitions and notation

For $A$ of size $m\times n$, $\ker A=\{x\in\mathbb R^n:Ax=0\}$ is its null space. It is a subspace of the input space because $A(au+bv)=aAu+bAv$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对 $m\times n$ 矩阵 $A$，$\ker A=\{x\in\mathbb R^n:Ax=0\}$ 称为零空间。它是输入空间的子空间，因为 $A(au+bv)=aAu+bAv$。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&2&-1\\0&1&1\end{pmatrix}$ the second row says $y=-z$. Substitute in the first to get $x=3z$. Thus every null vector equals $t(3,-1,1)$, and multiplication verifies it row by row.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&2&-1\\0&1&1\end{pmatrix}$，第二行给出 $y=-z$。代入第一行得 $x=3z$。故每个零空间向量都形如 $t(3,-1,1)$，逐行乘回即可验证。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The zero on the right belongs to the output space. Members of the null space have the length of an input column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

右端的零是输出空间的零向量，零空间中的元素长度却与输入列相同。

</details>

<!-- site:block check -->

##### Self-check

For a nonzero row $A=[1\ 2]$, is $(-2,1)$ a member? Is $(1,-2)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对非零行 $A=[1\ 2]$，$(-2,1)$、$(1,-2)$ 各自是否属于零空间？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Substitute each candidate into the homogeneous scalar equation defined by the row.

**Solution**

$\ker A=\{(x,y):x+2y=0\}=\{t(-2,1):t\in\mathbb R\}.$

$1(-2)+2(1)=0$ puts the first in the null space. The second gives $1-4=-3$ and fails the test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

代入由该行给出的齐次标量方程。

**解答**

$\ker A=\{(x,y):x+2y=0\}=\{t(-2,1):t\in\mathbb R\}.$

第一个满足 $1(-2)+2(1)=0$，属于零空间。第二个给出 $1-4=-3$，不满足条件。

</details>

</details>


<a id="section-3-2-3"></a>

### 3.2.3 The Span of Vectors / 向量组的张成空间

<a id="la-span"></a>

#### Linear combinations and the span of a set of vectors / 线性组合与向量组的张成空间

<!-- site:lesson {"id":"la-span","status":"deep","phase":1,"prerequisites":["la-subspace-test","la-column-combination"],"aliases":["Characterize what a set of vectors can generate","描述一组向量能张成的范围"]} -->

<!-- site:block why -->

##### Motivation

If several directions are available, can you reach a target using only additions and real multiples?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

手上有几个方向，只允许相加和取实数倍，能走到指定位置吗？

</details>

<!-- site:block rule -->

##### Definitions and notation

$\operatorname{span}(v_1,\ldots,v_k)$ consists of all $\sum_i c_i v_i$. It contains the listed vectors, is closed under linear combinations, and is contained in every subspace containing them. Thus it is the smallest such subspace.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

$\operatorname{span}(v_1,\ldots,v_k)$ 由全部 $\sum_i c_i v_i$ 构成。它包含所列向量，对线性组合封闭。任何含有所列向量的子空间也必须含全部这些组合，所以它是满足条件的最小子空间。

</details>

<!-- site:block steps -->

##### Worked example

With $u=(1,0,1)$ and $v=(0,1,1)$, the combination $au+bv=(a,b,a+b)$. Hence their span is the plane $z=x+y$. The target $(2,3,5)$ belongs, with coefficients $2,3$.

**Compare the values.** At coefficients (2, 3), the endpoint is (2, 3, 5). All endpoints satisfy z = x + y.

<!-- site:visual
{"id":"la-visual-span","lessonId":"la-span","kind":"span-parameters","mountBlock":"steps","data":{"generators":[[1,0,1],[0,1,1]],"coefficients":{"a":[-3,3,1],"b":[-3,3,1]},"initial":[2,3],"plane":"z=x+y"},"behavior":"两个有标签的整数滑杆控制系数，列出输入组合、终点及平面方程的两边；提供水平投影。","staticText":{"en":"At coefficients (2, 3), the endpoint is (2, 3, 5). All endpoints satisfy z = x + y.","zh":"系数为 (2, 3) 时终点为 (2, 3, 5)。所有终点均满足 z = x + y。"},"a11y":{"en":"At coefficients (2, 3), the endpoint is (2, 3, 5). All endpoints satisfy z = x + y.","zh":"系数为 (2, 3) 时终点为 (2, 3, 5)。所有终点均满足 z = x + y。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $u=(1,0,1)$ 和 $v=(0,1,1)$，组合为 $au+bv=(a,b,a+b)$。张成空间因此是平面 $z=x+y$。目标 $(2,3,5)$ 在其中，系数为 $2,3$。

**数值对照。** 系数为 (2, 3) 时终点为 (2, 3, 5)。所有终点均满足 z = x + y。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Adding another vector already in the span enlarges the list but leaves the reachable set unchanged.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

新加入的向量若本就在张成空间内，只会增加向量个数，能到达的范围相同。

</details>

<!-- site:block check -->

##### Self-check

Does adding $w=(0,0,1)$ to the two directions above make every point reachable?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

再加入 $w=(0,0,1)$ 后，能否到达空间中的每一点？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Match the first two coordinates and use the added direction to correct the third.

**Solution**

$x(1,0,1)+y(0,1,1)=(x,y,x+y),\qquad (x,y,z)-(x,y,x+y)=(z-x-y)w.$

Yes. For any $(x,y,z)$ take $xu+yv+(z-x-y)w$. The last term adjusts the third coordinate independently.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先按目标的前两个分量匹配系数，再用新方向修正第三分量。

**解答**

$x(1,0,1)+y(0,1,1)=(x,y,x+y),\qquad (x,y,z)-(x,y,x+y)=(z-x-y)w.$

能。任意 $(x,y,z)$ 都可写成 $xu+yv+(z-x-y)w$，最后一项单独补足第三个分量。

</details>

</details>


<a id="section-3-3"></a>

## 3.3 Linear Independence / 线性无关


<a id="section-3-3-1"></a>

### 3.3.1 Linear Dependence and Independence / 线性相关与线性无关

<a id="la-independence"></a>

#### Linear independence and dependence / 线性无关与线性相关

<!-- site:lesson {"id":"la-independence","status":"deep","phase":1,"prerequisites":["la-span","la-null-space"],"aliases":["Find a relation among directions","判断方向之间是否有冗余"]} -->

<!-- site:block why -->

##### Motivation

If a target has two different coefficient lists, what do you get by subtracting them?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同一目标若有两套不同的组合系数，把两套系数相减会得到什么？

</details>

<!-- site:block rule -->

##### Definitions and notation

Vectors $v_1,\ldots,v_k$ are independent if $\sum_i c_iv_i=0$ forces every $c_i=0$. A nonzero coefficient list solving this equation is a dependence relation. Equivalently the matrix with these columns has trivial null space.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

若 $\sum_i c_iv_i=0$ 迫使每个 $c_i=0$，则称 $v_1,\ldots,v_k$ 线性无关。使该等式成立的一组非全零系数称为相关关系。等价地，以它们为列的矩阵的零空间只有零向量。

</details>

<!-- site:block steps -->

##### Worked example

For $u=(1,0)$, $v=(0,1)$, $w=(1,1)$, the equality $u+v-w=0$ is a nontrivial relation. Any two of the three are independent. Dependence of a whole list need not be visible in any pair.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $u=(1,0)$、$v=(0,1)$、$w=(1,1)$。$u+v-w=0$ 是非平凡关系。但三者中任取两个都无关，所以整个向量组的相关性未必在任意一对中表现出来。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A list containing the zero vector is dependent. With one nonzero vector alone, a zero combination forces its single coefficient to vanish.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

含零向量的组必相关。若只有一个非零向量，零组合的唯一系数只能为零。

</details>

<!-- site:block check -->

##### Self-check

Are $(1,1,0)$ and $(1,1,1)$ independent? Identify a coordinate that settles the issue.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$(1,1,0)$ 和 $(1,1,1)$ 是否无关？从哪个分量最容易判断？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Set the combination equal to zero and start with a coordinate where just one vector is nonzero.

**Solution**

$a(1,1,0)+b(1,1,1)=(a+b,a+b,b)=(0,0,0).$

In a zero combination the third coordinate first forces the second coefficient to be zero. Either of the first two coordinates then forces the first coefficient to be zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

令线性组合为零，优先选择只有一个向量有非零坐标的位置。

**解答**

$a(1,1,0)+b(1,1,1)=(a+b,a+b,b)=(0,0,0).$

在零组合中，第三分量先迫使第二个系数为零。再看前两个分量中的任一个，就知第一个系数也为零。

</details>

</details>


<a id="section-3-3-2"></a>

### 3.3.2 Minimal Spanning Sets / 向量空间的极小生成组

<a id="la-minimal-span"></a>

#### Minimal spanning sets and redundant vectors / 极小生成集与冗余向量

<!-- site:lesson {"id":"la-minimal-span","status":"deep","phase":1,"prerequisites":["la-independence"],"aliases":["Remove a redundant generator without changing the span","删去冗余生成元并保持张成空间"]} -->

<!-- site:block why -->

##### Motivation

A spanning list has more directions than you need. How can you justify deleting one?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个生成组里有多余的方向。删除某个向量前，怎样证明剩余向量还够用？

</details>

<!-- site:block rule -->

##### Concepts and results

In a finite spanning list, a relation with a nonzero coefficient of $v_j$ expresses $v_j$ in terms of the other vectors. Remove it and the span stays fixed. A spanning set is minimal under deletion exactly when it is independent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在有限生成组中，若某个相关关系里 $v_j$ 的系数非零，便能将 $v_j$ 表示为其余向量的组合。删除它保持张成空间。生成组删去任一向量都不能继续生成原空间，当且仅当该组无关。

</details>

<!-- site:block steps -->

##### Worked example

For $(1,0)$, $(1,1)$, $(0,1)$, the middle vector equals the sum of the outer ones. Removing it leaves two coordinate directions. Alternatively remove the first, since it is the middle vector minus the last.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $(1,0)$、$(1,1)$、$(0,1)$，中间向量是首尾之和，可删去中间项，留下两个坐标方向。也可删去第一项，因为它等于中间项减去末项。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The deletable vector need not be unique. Deleting several vectors at once can destroy the span if their redundancy depended on each other.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

可删的向量未必唯一。若几项之间相互替代，一次全删可能缩小张成空间。

</details>

<!-- site:block check -->

##### Self-check

In the list $(u,2u,3u)$ with $u\ne0$, which minimal spanning lists can you keep?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $(u,2u,3u)$ 且 $u\ne0$，哪些子组是极小生成组？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test both spanning and loss of spanning after deleting any member.

**Solution**

$$
\operatorname{span}\{ku\}=\{tu:t\in\mathbb R\}=\operatorname{span}\{u,2u,3u\}\quad(k=1,2,3)
$$

Any one of the three alone works. Each is nonzero and can generate the other two by scaling. The empty list spans only the zero space $\{0\}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

极小生成组要同时满足张成原空间以及删去任何一项都会失去张成性。

**解答**

$$
\operatorname{span}\{ku\}=\{tu:t\in\mathbb R\}=\operatorname{span}\{u,2u,3u\}\quad(k=1,2,3)
$$

三个向量中的任意一个都够。每个非零向量都能通过数乘生成另外两个。空组只能张成零空间 $\{0\}$。

</details>

</details>


<a id="section-3-3-3"></a>

### 3.3.3 A Basis for the Null Space / 零空间的极小生成组

<a id="la-null-basis"></a>

#### A basis for the null space from free variables / 由自由变量构造零空间的基

<!-- site:lesson {"id":"la-null-basis","status":"deep","phase":1,"prerequisites":["la-null-space","la-independence","la-minimal-span"],"aliases":["Build null-space basis vectors one free variable at a time","让自由变量逐个取一，构造零空间的基"]} -->

<!-- site:block why -->

##### Motivation

A homogeneous solution involves two parameters. How do you extract two reusable vectors from the parameterization?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

齐次解含两个参数，怎样从表达式中提取两个固定方向？

</details>

<!-- site:block rule -->

##### Method and conditions

Solve the reduced homogeneous system. For each free variable, set it to one and all other free variables to zero. The resulting vectors span the null space. Their free-coordinate entries form identity columns, so they are independent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

先解化简后的齐次系统。依次将一个自由变量置一、其余自由变量置零，所得向量张成零空间。在自由坐标的位置，它们恰好组成单位阵的各列，因此线性无关。

</details>

<!-- site:block steps -->

##### Worked example

For $x+2y-z=0$ let $y=s,z=t$. Then $(x,y,z)=s(-2,1,0)+t(1,0,1)$. Reading the last two coordinates recovers $s,t$, which also proves uniqueness of this expression.

$$
\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}-2s+t\\s\\t\end{pmatrix}=s\begin{pmatrix}-2\\1\\0\end{pmatrix}+t\begin{pmatrix}1\\0\\1\end{pmatrix}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x+2y-z=0$，令 $y=s,z=t$，则 $(x,y,z)=s(-2,1,0)+t(1,0,1)$。由最后两个分量能读回 $s,t$，说明这组表示是唯一的。

$$
\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}-2s+t\\s\\t\end{pmatrix}=s\begin{pmatrix}-2\\1\\0\end{pmatrix}+t\begin{pmatrix}1\\0\\1\end{pmatrix}
$$

</details>

<!-- site:block proof -->

##### Justification

Each solution is determined by its free entries. A general free-coordinate tuple $(t_1,\ldots,t_k)$ is the sum of the individual unit tuples with coefficients $t_i$. The pivot equations are linear, so the same weighted sum reconstructs every pivot coordinate. This explains why the procedure gives all null vectors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

每个解由自由坐标唯一确定。任一自由坐标组 $(t_1,\ldots,t_k)$ 都是各个单位坐标组按 $t_i$ 加权所得。主元方程是线性的，同样的加权和也会重建每个主元坐标。这就保证构造囊括整个零空间。

</details>

<!-- site:block boundary -->

##### Scope and cautions

When there are no free variables the null space is $\{0\}$ and its basis is the empty list. The list consisting of the zero vector is dependent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若无自由变量，零空间为 $\{0\}$，其基是空组。只列一个零向量得到的是相关组。

</details>

<!-- site:block check -->

##### Self-check

Find a basis for the null space of the row $[0\ 1\ 1]$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求行矩阵 $[0\ 1\ 1]$ 的零空间的一组基。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Separate the free parameters in the null-space solution and verify independence of the directions.

**Solution**

$a(1,0,0)+b(0,-1,1)=(a,-b,b)=0\Rightarrow a=b=0.$

Here $x$ and $z$ are free and $y=-z$. The general solution is $x(1,0,0)+z(0,-1,1)$. The displayed directions form a basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把零空间的通解拆成自由参数乘方向向量，并验证这两个方向无关。

**解答**

$a(1,0,0)+b(0,-1,1)=(a,-b,b)=0\Rightarrow a=b=0.$

$x$ 与 $z$ 自由，$y=-z$。通解为 $x(1,0,0)+z(0,-1,1)$，两个方向向量就构成一组基。

</details>

</details>


<a id="section-3-4"></a>

## 3.4 Basis and Dimension / 基与维数


<a id="section-3-4-1"></a>

### 3.4.1 Bases of Vector Spaces / 向量空间的基

<a id="la-basis"></a>

#### Bases and uniqueness of representation / 基与向量表示的唯一性

<!-- site:lesson {"id":"la-basis","status":"deep","phase":1,"prerequisites":["la-minimal-span","la-null-basis"],"aliases":["A basis gives exactly one description of each vector","基使每个向量都有唯一表示"]} -->

<!-- site:block why -->

##### Motivation

What must a coordinate system do? It should reach every point and assign just one coordinate list to each point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一套坐标要满足什么要求？它要能表示每个向量，也要让一个向量只有一套坐标。

</details>

<!-- site:block rule -->

##### Definitions and notation

A basis is an independent spanning set. Spanning gives existence of coefficients. If two coefficient lists produce the same vector, subtracting gives a zero relation. Independence gives uniqueness. Ordering a basis fixes the order of coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

基是既张成空间又线性无关的向量组。张成性保证系数存在，两组系数若表示同一向量，相减得到零关系，无关性使对应系数相等。为基排序就确定了坐标的顺序。

</details>

<!-- site:block steps -->

##### Worked example

In $\mathcal P_2$ the list $(1,t,t^2)$ spans by the coefficient formula. If $a+bt+ct^2$ vanishes identically, every coefficient is zero. Thus $2-t+4t^2$ has coordinates $(2,-1,4)$ in this basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $\mathcal P_2$ 中，由多项式的系数表示知 $(1,t,t^2)$ 张成全空间。若 $a+bt+ct^2$ 恒等于零，则各系数均为零。故 $2-t+4t^2$ 在这组基下的坐标为 $(2,-1,4)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Independent vectors can span only part of the desired space. Always name the space for which a basis is claimed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

一组无关向量可能只张成目标空间的一部分。判断是否为基，要写清它属于哪个空间。

</details>

<!-- site:block check -->

##### Self-check

Is $(1,t)$ a basis for $\mathcal P_2$? For $\mathcal P_1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$(1,t)$ 是 $\mathcal P_2$ 的基吗？是 $\mathcal P_1$ 的基吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test spanning and independence with the degree bounds of the two polynomial spaces in view.

**Solution**

$$
a+bt\equiv0\Rightarrow a=b=0,\qquad a+bt\not\equiv t^2\quad(\forall a,b\in\mathbb R)
$$

It cannot produce $t^2$, so it misses a direction in $\mathcal P_2$. It is independent and spans all of $\mathcal P_1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别检验张成性和线性无关性，并留意两个多项式空间的次数上界。

**解答**

$$
a+bt\equiv0\Rightarrow a=b=0,\qquad a+bt\not\equiv t^2\quad(\forall a,b\in\mathbb R)
$$

它不能生成 $t^2$，所以在 $\mathcal P_2$ 中缺少一个方向。它能张成整个 $\mathcal P_1$，且线性无关，因而是后者的基。

</details>

</details>


<a id="section-3-4-2"></a>

### 3.4.2 Dimension of a Vector Space / 向量空间的维数

<a id="la-dimension"></a>

#### Bases and dimension of a finite-dimensional vector space / 有限维向量空间的基与维数

<!-- site:lesson {"id":"la-dimension","status":"deep","phase":1,"prerequisites":["la-basis"],"aliases":["Count independent directions without choosing special axes","用维数计量独立方向"]} -->

<!-- site:block why -->

##### Motivation

Different bases can look unrelated. Why do they still require the same number of coordinates?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

不同的基可以长得完全不同，为什么所需坐标个数却相同？

</details>

<!-- site:block rule -->

##### Dimension and the exchange lemma

Let $V$ be a finite-dimensional vector space. The exchange lemma implies that a linearly independent list in $V$ has at most as many vectors as any finite spanning list. If $B$ and $C$ are bases, this gives both $|B|\le |C|$ and $|C|\le |B|$. Their common cardinality is the dimension of $V$. In particular, $\{0\}$ has the empty basis and dimension zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**维数与基交换引理**

设 $V$ 为有限维向量空间。由基交换引理，$V$ 中线性无关向量组的长度不超过任一有限生成组的长度。若 $B,C$ 都是基，分别用两组基作无关组和生成组，可得 $|B|\le |C|$ 与 $|C|\le |B|$。这个共同的数目称为 $V$ 的维数。特别地，只含零向量的空间 $\{0\}$ 以空集为基，维数为零。

</details>

<!-- site:block steps -->

##### A basis for symmetric matrices of order two

Every real symmetric $2\times2$ matrix admits the expansion
$$
\begin{pmatrix}a&b\\b&c\end{pmatrix}
=a\begin{pmatrix}1&0\\0&0\end{pmatrix}
+b\begin{pmatrix}0&1\\1&0\end{pmatrix}
+c\begin{pmatrix}0&0\\0&1\end{pmatrix}.
$$
This identity establishes spanning. If the sum is the zero matrix, the entries in positions $(1,1)$, $(1,2)$, and $(2,2)$ give $a=b=c=0$. The three displayed matrices are therefore linearly independent and form a basis. The dimension is three.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**二阶对称矩阵空间的一组基**

任意实二阶对称矩阵都有如下展开。
$$
\begin{pmatrix}a&b\\b&c\end{pmatrix}
=a\begin{pmatrix}1&0\\0&0\end{pmatrix}
+b\begin{pmatrix}0&1\\1&0\end{pmatrix}
+c\begin{pmatrix}0&0\\0&1\end{pmatrix}.
$$
这个等式说明右侧的三个矩阵张成整个空间。若右侧为零矩阵，依次比较 $(1,1)$、$(1,2)$ 和 $(2,2)$ 位置的元素，可得 $a=b=c=0$，因此三个矩阵线性无关。它们构成一组基，故该空间的维数为三。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Counting visible entries can overcount linked values. Both off-diagonal entries above carry the same parameter.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

只数表面上的元素可能把有联系的量重复计算。上例的两个非对角元由同一个参数决定。

</details>

<!-- site:block check -->

##### Self-check

What is the dimension of all real $2\times3$ matrices?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

全体实 $2\times3$ 矩阵组成的空间维数是多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use a matrix unit for each entry and compare entries to prove uniqueness.

**Solution**

$$
\begin{gathered}
\displaystyle A=\sum_{i=1}^2\sum_{j=1}^3 a_{ij}E_{ij},\\
\left(\sum c_{ij}E_{ij}\right)_{kl}=c_{kl}
\end{gathered}
$$

It is six. One matrix with a single one at each possible position gives six independent generators, and every input matrix is their weighted sum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

构造每个矩阵位置的标准基矩阵，以逐项比较证明表示唯一。

**解答**

$$
\begin{gathered}
\displaystyle A=\sum_{i=1}^2\sum_{j=1}^3 a_{ij}E_{ij},\\
\left(\sum c_{ij}E_{ij}\right)_{kl}=c_{kl}
\end{gathered}
$$

维数为六。每个位置各放一个一、其余位置填零，得到六个无关的生成元，任何同形矩阵都是它们的加权和。

</details>

</details>


<a id="section-3-5"></a>

## 3.5 Change of Basis / 换基


<a id="section-3-5-1"></a>

### 3.5.1 Coordinates Relative to a Basis / 向量在基下的坐标

<a id="la-basis-coordinates"></a>

#### Coordinates relative to an ordered basis / 向量在有序基下的坐标

<!-- site:lesson {"id":"la-basis-coordinates","status":"deep","phase":1,"prerequisites":["la-basis"],"aliases":["Find coordinates relative to an ordered basis","求有序基下的坐标"]} -->

<!-- site:block why -->

##### Motivation

A point has ordinary coordinates $(3,1)$. What numbers would someone using diagonal axes write down?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一点的标准坐标为 $(3,1)$，使用两条对角方向作坐标轴的人会记下哪两个数？

</details>

<!-- site:block rule -->

##### Definitions and notation

For an ordered basis $B=(b_1,\ldots,b_n)$, the column $[v]_B$ lists the unique coefficients in $v=\sum_i c_i b_i$. In ordinary coordinate space the matrix $S_B=[b_1\ \cdots\ b_n]$ converts basis coordinates to standard coordinates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对有序基 $B=(b_1,\ldots,b_n)$，列向量 $[v]_B$ 记录 $v=\sum_i c_i b_i$ 中唯一确定的组合系数。在标准坐标空间中，矩阵 $S_B=[b_1\ \cdots\ b_n]$ 将这组基下的坐标转为标准坐标。

</details>

<!-- site:block steps -->

##### Worked example

Take $B=((1,1),(1,-1))$. To express $v=(3,1)$ solve $a+b=3$ and $a-b=1$. Thus $a=2,b=1$ and $[v]_B=(2,1)^T$. Rebuilding the vector gives $2(1,1)+(1,-1)=(3,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $B=((1,1),(1,-1))$。为表示 $v=(3,1)$，解 $a+b=3$ 和 $a-b=1$。得 $a=2,b=1$，所以 $[v]_B=(2,1)^T$。检验重建结果为 $2(1,1)+(1,-1)=(3,1)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Dotting with a basis vector reads off a coordinate automatically only for an orthonormal basis under the chosen inner product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

在给定内积下，直接与各基向量作内积就能读出相应坐标，要求基是标准正交基。

</details>

<!-- site:block check -->

##### Self-check

In the same basis, what vector has coordinate column $(0,1)^T$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在同一组基中，坐标列 $(0,1)^T$ 对应哪个向量？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Interpret the coordinates as ordered basis coefficients and reconstruct the vector.

**Solution**

$v=[v]_{B,1}b_1+[v]_{B,2}b_2=0b_1+1b_2=b_2.$

It is the second basis vector $(1,-1)$. The entries zero and one specify coefficients of the two basis vectors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

坐标是按基的指定次序排列的系数，将其代入重组公式。

**解答**

$v=[v]_{B,1}b_1+[v]_{B,2}b_2=0b_1+1b_2=b_2.$

就是第二个基向量 $(1,-1)$，零和一分别是两个基向量的系数。

</details>

</details>


<a id="section-3-5-2"></a>

### 3.5.2 Change of Basis in the Plane / 二维空间的换基

<a id="la-change-plane"></a>

#### Change-of-basis matrices in the plane / 平面上的换基矩阵

<!-- site:lesson {"id":"la-change-plane","status":"deep","phase":1,"prerequisites":["la-basis-coordinates","la-inverse"],"aliases":["Follow the direction of a change-of-basis matrix","辨认平面换基矩阵的方向"]} -->

<!-- site:block why -->

##### Motivation

The same vector is described in two coordinate systems. Which side of the conversion should hold the old coordinate column?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同一向量在两套坐标中都有表示。哪一边乘原坐标，哪一边得到新坐标？

</details>

<!-- site:block rule -->

##### Concepts and results

Write $P_{C\leftarrow B}$ for conversion from $B$ to $C$. Its columns are the old basis vectors expressed in the new basis. Equivalently $P_{C\leftarrow B}=S_C^{-1}S_B$ and $[v]_C=P_{C\leftarrow B}[v]_B$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

用 $P_{C\leftarrow B}$ 表示从 $B$ 到 $C$ 的转换。其各列是旧基向量在新基下的坐标。等价地，$P_{C\leftarrow B}=S_C^{-1}S_B$，且 $[v]_C=P_{C\leftarrow B}[v]_B$。

</details>

<!-- site:block steps -->

##### Worked example

Take $B=((1,1),(1,-1))$ and let $E$ be the standard basis. Then $P_{E\leftarrow B}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. Its inverse is $\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$. A vector with $[v]_E=(3,1)^T$ therefore has $[v]_B=(2,1)^T$.

$$
\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix},\qquad \begin{pmatrix}2\\1\end{pmatrix}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3\\1\end{pmatrix}
$$

**Compare the values.** The same point reads (3, 1) on standard axes and (2, 1) in the diagonal basis.

<!-- site:visual
{"id":"la-visual-change-plane","lessonId":"la-change-plane","kind":"basis-coordinates","mountBlock":"steps","data":{"standardPoint":[3,1],"basisColumns":[[1,1],[1,-1]],"basisCoordinates":[2,1],"alternatePoints":[[3,1],[1,1],[1,-1]]},"behavior":"可换目标点，并在标准网格与斜轴刻度间切换。屏幕中的点与物理坐标比例保持一致。","staticText":{"en":"The same point reads (3, 1) on standard axes and (2, 1) in the diagonal basis.","zh":"同一点在标准轴上读作 (3, 1)，在给定对角基下读作 (2, 1)。"},"a11y":{"en":"The same point reads (3, 1) on standard axes and (2, 1) in the diagonal basis.","zh":"同一点在标准轴上读作 (3, 1)，在给定对角基下读作 (2, 1)。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $B=((1,1),(1,-1))$，$E$ 为标准基。则 $P_{E\leftarrow B}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$，其逆为 $\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$。因此 $[v]_E=(3,1)^T$ 的向量满足 $[v]_B=(2,1)^T$。

$$
\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix},\qquad \begin{pmatrix}2\\1\end{pmatrix}=\tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}3\\1\end{pmatrix}
$$

**数值对照。** 同一点在标准轴上读作 (3, 1)，在给定对角基下读作 (2, 1)。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A change of basis leaves the geometric vector fixed. A linear transformation can move the vector while leaving the coordinate axes fixed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

换基时空间中的几何向量固定，只重写描述它的数字。线性变换则可以固定坐标轴、移动向量。

</details>

<!-- site:block check -->

##### Self-check

If $P_{C\leftarrow B}=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $[v]_C=(5,2)^T$, find $[v]_B$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $P_{C\leftarrow B}=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ 且 $[v]_C=(5,2)^T$，求 $[v]_B$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The matrix sends $B$-coordinates to $C$-coordinates, so solve for its input.

**Solution**

$$
\begin{gathered}
\displaystyle \begin{pmatrix}1&2\\0&1\end{pmatrix}\binom{b_1}{b_2}=\binom52,\\
\begin{pmatrix}1&2\\0&1\end{pmatrix}\binom12=\binom52
\end{gathered}
$$

Solve $b_2=2$ and $b_1+2b_2=5$. Thus $[v]_B=(1,2)^T$. Using the displayed matrix in the forward direction verifies the result.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

给的是从 $B$ 到 $C$ 的矩阵；现已知输出坐标，需要反解输入。

**解答**

$$
\begin{gathered}
\displaystyle \begin{pmatrix}1&2\\0&1\end{pmatrix}\binom{b_1}{b_2}=\binom52,\\
\begin{pmatrix}1&2\\0&1\end{pmatrix}\binom12=\binom52
\end{gathered}
$$

反解 $b_2=2$ 与 $b_1+2b_2=5$，得 $[v]_B=(1,2)^T$。再用题给矩阵正向乘一次，就能验算。

</details>

</details>


<a id="section-3-5-3"></a>

### 3.5.3 Change of Basis in n Dimensions / n 维向量空间的换基

<a id="la-change-general"></a>

#### Composition and inversion of change-of-basis matrices / 换基矩阵的复合与求逆

<!-- site:lesson {"id":"la-change-general","status":"deep","phase":1,"prerequisites":["la-change-plane","la-space-examples"],"aliases":["Compose coordinate changes in any finite dimension","在有限维空间中复合换基"]} -->

<!-- site:block why -->

##### Motivation

How would you change the coordinates of a polynomial when there are no literal arrows to place into a matrix? Expand each old basis element in the new basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

多项式没有可以直接摆进矩阵的几何箭头，怎样换基？将每个旧基元素用新基展开。

</details>

<!-- site:block rule -->

##### Concepts and results

For ordered bases $B,C,D$ in the same finite-dimensional space, $P_{D\leftarrow B}=P_{D\leftarrow C}P_{C\leftarrow B}$ and $P_{B\leftarrow C}=(P_{C\leftarrow B})^{-1}$. These identities follow by applying the conversions successively to any coordinate column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

同一有限维空间有有序基 $B,C,D$，则 $P_{D\leftarrow B}=P_{D\leftarrow C}P_{C\leftarrow B}$，并有 $P_{B\leftarrow C}=(P_{C\leftarrow B})^{-1}$。让两次转换相继作用于任意坐标列，即可推出这些关系。

</details>

<!-- site:block steps -->

##### Worked example

In $\mathcal P_2$ take $B=(1,t,t^2)$ and $C=(1,t-1,(t-1)^2)$. Since $t=(t-1)+1$ and $t^2=(t-1)^2+2(t-1)+1$, the columns of $P_{C\leftarrow B}$ are $(1,0,0)$, $(1,1,0)$, $(1,2,1)$. Thus $t^2-t$ has new coordinates $(0,1,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $\mathcal P_2$ 中取 $B=(1,t,t^2)$ 与 $C=(1,t-1,(t-1)^2)$。由 $t=(t-1)+1$、$t^2=(t-1)^2+2(t-1)+1$，得 $P_{C\leftarrow B}$ 的各列为 $(1,0,0)$、$(1,1,0)$、$(1,2,1)$。于是 $t^2-t$ 的新坐标为 $(0,1,1)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A conversion matrix must be square and invertible. If the proposed new list is dependent, a single-valued coordinate inverse cannot be defined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

换基矩阵必为可逆方阵。拟用的新向量组若相关，就不能定义唯一的反向坐标转换。

</details>

<!-- site:block check -->

##### Self-check

In the same bases, what polynomial has $C$-coordinates $(1,0,1)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

同上，若 $C$ 基坐标为 $(1,0,1)$，对应哪个多项式？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Reconstruct in the shifted basis before expanding in the power basis.

**Solution**

$p(t)=1\cdot1+0\cdot(t-1)+1\cdot(t-1)^2=1+(t^2-2t+1).$

Read the coefficients directly to get $1+(t-1)^2=t^2-2t+2$. Its $B$-coordinates are $(2,-2,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先按平移后的基重组多项式，再展开读取普通幂基的系数。

**解答**

$p(t)=1\cdot1+0\cdot(t-1)+1\cdot(t-1)^2=1+(t^2-2t+1).$

按系数重组得 $1+(t-1)^2=t^2-2t+2$，它的 $B$ 基坐标为 $(2,-2,1)$。

</details>

</details>


<a id="section-3-6"></a>

## 3.6 Row and Column Spaces / 行空间与列空间


<a id="section-3-6-1"></a>

### 3.6.1 Constructing Row and Column Spaces / 行空间与列空间的构造

<a id="la-row-column-spaces"></a>

#### Bases for the row space and the column space / 行空间与列空间的基

<!-- site:lesson {"id":"la-row-column-spaces","status":"deep","phase":1,"prerequisites":["la-span","la-rref","la-independence"],"aliases":["Get a row basis and a column basis from one elimination","一次消元求行空间与列空间的基"]} -->

<!-- site:block why -->

##### Motivation

A row operation changes the columns as actual vectors. Which columns should you keep when you want a basis for the original column space?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

行变换会改写每个列向量的具体数值。要求原矩阵的列空间基，应当从哪张矩阵取列？

</details>

<!-- site:block rule -->

##### Concepts and results

The row space of an $m\times n$ matrix lies in $\mathbb R^n$ and the column space in $\mathbb R^m$. The nonzero rows of an echelon form give a row-space basis. Identify pivot indices there and take those columns from the **original** matrix for a column-space basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$m\times n$ 矩阵的行空间位于 $\mathbb R^n$，列空间位于 $\mathbb R^m$。阶梯形的非零行构成行空间的一组基。由阶梯形读出主元列号，再回到**原矩阵**取相应列，才得到原列空间的一组基。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&2\\2&4\\1&2\end{pmatrix}$ one echelon form has sole nonzero row $(1,2)$. Column one is the pivot column, so the column-space basis is the single original vector $(1,2,1)^T$. The reduced column $(1,0,0)^T$ points elsewhere.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&2\\2&4\\1&2\end{pmatrix}$，阶梯形只有非零行 $(1,2)$。第一列含主元，故列空间的一组基是原矩阵的列 $(1,2,1)^T$。化简后的列 $(1,0,0)^T$ 指向另一个方向。

</details>

<!-- site:block proof -->

##### Justification

A sequence of elementary row operations has the form $R=EA$ with $E$ invertible. The rows of $R$ are linear combinations of the rows of $A$. The reverse identity $A=E^{-1}R$ gives the opposite inclusion of row spaces. For the columns, $Rc=0$ is equivalent to $Ac=0$ for every coefficient vector $c$. Hence the linear relations among the columns are identical, which explains why the pivot indices of $R$ select independent spanning columns in $A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

一系列初等行变换可写为 $R=EA$，其中 $E$ 可逆。$R$ 的每一行都是 $A$ 的行向量的线性组合，由 $A=E^{-1}R$ 又得反向包含关系，因此二者行空间相同。对于列向量，每个系数向量 $c$ 都满足 $Rc=0\iff Ac=0$。因此列之间的线性关系完全保留，按 $R$ 的主元列号从 $A$ 中取列，即可得到原列空间的一个线性无关生成组。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Row-space and column-space dimensions agree, even when the spaces lie in ambient spaces of different dimensions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

行空间与列空间的维数相等，即使两者所在的环境空间维数不同。

</details>

<!-- site:block check -->

##### Self-check

For $\begin{pmatrix}0&1&2\\0&2&4\end{pmatrix}$, select a column-space basis and a row-space basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $\begin{pmatrix}0&1&2\\0&2&4\end{pmatrix}$，各选一组列空间基与行空间基。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Inspect proportional rows and columns to find one nonzero spanning direction for each space.

**Solution**

$c_1=0,\quad c_3=2c_2,\quad c_2\ne0;\qquad r_2=2r_1,\quad r_1\ne0.$

The pivot is in column two, whose original vector is $(1,2)^T$. The first row $(0,1,2)$ spans the row space since the second doubles it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用成比例的行与列直接找出各空间的一条非零生成方向。

**解答**

$c_1=0,\quad c_3=2c_2,\quad c_2\ne0;\qquad r_2=2r_1,\quad r_1\ne0.$

主元在第二列，取原列 $(1,2)^T$。第一行 $(0,1,2)$ 张成行空间，因为第二行是其两倍。

</details>

</details>


<a id="section-3-6-2"></a>

### 3.6.2 Rank of a Matrix / 矩阵的秩

<a id="la-rank"></a>

#### Matrix rank and pivot positions / 矩阵的秩与主元位置

<!-- site:lesson {"id":"la-rank","status":"deep","phase":1,"prerequisites":["la-row-column-spaces"],"aliases":["Rank counts effective independent outputs","秩衡量有多少个独立输出方向"]} -->

<!-- site:block why -->

##### Motivation

A device reports three numbers, but the last is always the sum of the first two. How many independently variable outputs can it have?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

设备报告三个数，但最后一个始终是前两个的和。输出最多有几个可独立变化的方向？

</details>

<!-- site:block rule -->

##### Rank and pivot positions

The rank of $A$ is the dimension of its column space, also the dimension of its row space and the number of pivots. Thus $\operatorname{rank} A\le\min(m,n)$ for an $m\times n$ matrix.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**秩与主元位置**

$A$ 的秩是列空间的维数，也等于行空间的维数和主元数。对 $m\times n$ 矩阵有 $\operatorname{rank} A\le\min(m,n)$。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$ the output is $(x,y,x+y)$. The first two entries vary independently and fix the third, so the image is a plane of dimension two. The two pivot columns confirm $\operatorname{rank} A=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&0\\0&1\\1&1\end{pmatrix}$，输出为 $(x,y,x+y)$。前两个分量独立变化，同时决定第三分量，故像是二维平面。两个主元列也说明 $\operatorname{rank} A=2$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Full column rank means every input column is a pivot. Full row rank means every output can be reached. A rectangular matrix can satisfy only one of these if its dimensions differ.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

满列秩指每个未知量列都是主元列。满行秩意味着每个输出都可达。行列不相等时，两种满秩性质无法同时满足。

</details>

<!-- site:block check -->

##### Self-check

A $4\times2$ matrix has independent columns. What is its rank? Can it reach every vector in $\mathbb R^4$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一个 $4\times2$ 矩阵的列无关。它的秩是多少？能到达 $\mathbb R^4$ 中每个向量吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the maximum number of independent columns and compare the image dimension with the target dimension.

**Solution**

$\dim\operatorname{im}A=2<4=\dim\mathbb R^4.$

Its rank is two. Its column space has dimension two inside a four-dimensional space, so some targets cannot be reached.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

秩是独立列的最大数，比较列空间维数与目标维数即可判断满射性。

**解答**

$\dim\operatorname{im}A=2<4=\dim\mathbb R^4.$

秩为二。列空间只有二维，而输出空间为四维，因此有些目标不可达。

</details>

</details>


<a id="section-3-6-3"></a>

### 3.6.3 The Rank–Nullity Theorem / 秩–零化度定理

<a id="la-rank-nullity"></a>

#### The rank–nullity theorem / 秩–零化度定理

<!-- site:lesson {"id":"la-rank-nullity","status":"deep","phase":1,"prerequisites":["la-rank","la-null-basis","la-dimension"],"aliases":["Account for every input coordinate","用秩与零化度数清所有输入坐标"]} -->

<!-- site:block why -->

##### Motivation

A matrix preserves some independent directions and loses others. Which dimension is split between these two counts?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

矩阵保留一部分独立方向的信息，也丢掉另一部分。应把哪个空间的维数拆成这两项？

</details>

<!-- site:block rule -->

##### The rank–nullity theorem for matrices

Let $A\in\mathbb R^{m\times n}$ have $r$ pivots. Its pivot columns, taken in the original matrix, form a basis for its column space, so $\operatorname{rank}A=r$. In the homogeneous system the other $n-r$ variables can be assigned freely, and back substitution determines all pivot variables. Setting one free variable to $1$ and the others to $0$ in turn gives $n-r$ independent solutions spanning $\ker A$. Hence $\operatorname{rank} A+\dim\ker A=n$, where $\dim\ker A$ is the nullity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**矩阵的秩–零化度定理**

设 $A\in\mathbb R^{m\times n}$ 有 $r$ 个主元。按主元列号从原矩阵中取列，可得列空间的一组基，所以 $\operatorname{rank} A=r$。在齐次方程组中，其余 $n-r$ 个未知量可自由赋值，主元变量由回代确定。依次令一个自由变量为 $1$、其余为 $0$，就得到 $n-r$ 个线性无关且张成 $\ker A$ 的解向量。因此 $\operatorname{rank} A+\dim\ker A=n$，其中 $\dim\ker A$ 称为零化度。

</details>

<!-- site:block steps -->

##### Worked example

A $3\times5$ matrix with two pivots has rank $2$ and nullity $5-2=3$. A compatible right-hand side therefore has a three-parameter family of solutions, obtained by translating the kernel by one particular solution.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

一个 $3\times5$ 矩阵有两个主元，其秩是 $2$，零化度为 $5-2=3$。相容时，特解加上零空间就给出含三个参数的全部解。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Use the number of input coordinates as the total. Using the number of equations gives a wrong nullity for a rectangular matrix.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

总数应取输入坐标的个数。若误用方程条数，长方形矩阵的零化度便可能算错。

</details>

<!-- site:block check -->

##### Self-check

Could a linear map from $\mathbb R^4$ to $\mathbb R^2$ have a one-dimensional kernel?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

从 $\mathbb R^4$ 到 $\mathbb R^2$ 的线性映射，核有可能是一维吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Bound the rank by the codomain dimension and apply rank–nullity in the domain.

**Solution**

$$
\operatorname{rank}T\le2,\qquad \dim\ker T=4-\operatorname{rank}T\ge4-2
$$

A one-dimensional kernel would require rank $4-1=3$, exceeding the output dimension $2$. The kernel has dimension at least two.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

由陪域维数限制秩，再用秩与零度之和等于定义域维数。

**解答**

$$
\operatorname{rank}T\le2,\qquad \dim\ker T=4-\operatorname{rank}T\ge4-2
$$

一维核将要求秩为 $4-1=3$，超过输出空间的维数 $2$。核的维数至少为二。

</details>

</details>
