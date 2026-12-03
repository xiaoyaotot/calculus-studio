# Chapter 6 Matrix Diagonalization / 矩阵对角化

[Course outline / 课程目录](../outline.md)

Two choices of basis simplify different calculations. In an orthonormal basis, inner products give the coordinates of a vector. In a basis of eigenvectors, the matrix of a linear operator is diagonal, so each coordinate is scaled by its corresponding eigenvalue. This chapter develops Gram–Schmidt orthogonalization and the criterion for the existence of an eigenbasis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

两类基适用于不同的计算。在标准正交基下，向量的坐标可由内积求出。在特征向量构成的基下，线性算子的矩阵为对角矩阵，每个坐标只需乘以对应的特征值。本章介绍格拉姆–施密特正交化，并给出特征基存在的判别条件。

</details>

## Topics / 本章知识点

- **6.1 Inner Products and Inner Product Spaces / 内积与内积空间**
  - [Inner products, norms, and orthogonality in real vector spaces / 实向量空间中的内积、范数与正交性](#la-inner-spaces)
- **6.2 Orthonormal Sets and Orthogonal Subspaces / 标准正交组与正交子空间**
  - [Orthonormal expansions and orthogonal projection / 标准正交展开与正交投影](#la-orthonormal)
  - [Orthogonal matrices and preservation of the inner product / 正交矩阵与内积不变性](#la-orthogonal-matrix)
  - [Orthogonal complements and orthogonal decomposition / 正交补与正交分解](#la-orthogonal-complement)
- **6.3 The Gram–Schmidt Process / 格拉姆–施密特正交化**
  - [The Gram–Schmidt orthonormalization process / 格拉姆–施密特正交归一化方法](#la-gram-schmidt)
- **6.4 Eigenvalues and Eigenvectors / 特征值与特征向量**
  - [Eigenvalues, eigenvectors, and eigenspaces / 特征值、特征向量与特征子空间](#la-eigenpair)
  - [Algebraic and geometric multiplicity of an eigenvalue / 特征值的代数重数与几何重数](#la-multiplicities)
  - [Trace and determinant in terms of eigenvalues / 迹与行列式的特征值表示](#la-trace-spectrum)
  - [Eigenvalues and eigenspaces of similar matrices / 相似矩阵的特征值与特征子空间](#la-similar-spectrum)
- **6.5 Diagonalization / 对角化**
  - [Diagonalization and bases of eigenvectors / 矩阵对角化与特征向量基](#la-diagonalize)
  - [Matrix powers by diagonalization / 利用对角化计算矩阵的幂](#la-matrix-powers)

<a id="section-6-1"></a>

## 6.1 Inner Products and Inner Product Spaces / 内积与内积空间

<a id="la-inner-spaces"></a>

#### Inner products, norms, and orthogonality in real vector spaces / 实向量空间中的内积、范数与正交性

<!-- site:lesson {"id":"la-inner-spaces","status":"deep","phase":1,"prerequisites":["la-dot-product","la-vector-space"],"aliases":["Change the inner product, change the geometry","内积改变时，几何也随之改变"]} -->

<!-- site:block why -->

##### Motivation

Can the same arrow have two different lengths? It can if two measurement rules weight its coordinates differently.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同一个向量会有两种不同的长度吗？当两种测量规则对各坐标赋予的权重不同时，就有可能。

</details>

<!-- site:block rule -->

##### Inner products on real vector spaces

An inner product on a real vector space $V$ assigns a real number $\langle u,v\rangle$ to each pair of vectors. It is linear in each argument, symmetric in its arguments, and satisfies $\langle v,v\rangle>0$ for every $v\ne0$. It induces the norm $\|v\|=\sqrt{\langle v,v\rangle}$. Two vectors are orthogonal when $\langle u,v\rangle=0$. In real coordinates, a symmetric positive definite matrix $G$ defines the inner product $\langle u,v\rangle_G=u^TGv$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**实向量空间上的内积**

实向量空间 $V$ 上的内积对每对向量 $u,v$ 赋予一个实数 $\langle u,v\rangle$。它对两个变量分别线性，满足对称性，并且对每个 $v\ne0$ 有 $\langle v,v\rangle>0$。内积诱导范数 $\|v\|=\sqrt{\langle v,v\rangle}$。当 $\langle u,v\rangle=0$ 时，称 $u$ 与 $v$ 正交。在实坐标空间中，任一实对称正定矩阵 $G$ 都可定义内积 $\langle u,v\rangle_G=u^TGv$。

</details>

<!-- site:block steps -->

##### Verifying a weighted inner product

On $\mathbb R^2$, take $G=\operatorname{diag}(1,4)$. Then $\langle u,v\rangle_G=u_1v_1+4u_2v_2$. Its symmetry and bilinearity follow directly from the formula, and $\langle v,v\rangle_G=v_1^2+4v_2^2>0$ whenever $v\ne0$. For $u=(1,1)$ the induced norm is $\sqrt{1+4}=\sqrt5$. With $v=(4,-1)$ we have $\langle u,v\rangle_G=4-4=0$, whereas the Euclidean dot product is $4-1=3$. The same pair is therefore orthogonal with respect to the specified weighted inner product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**验证一个加权内积**

在 $\mathbb R^2$ 上取 $G=\operatorname{diag}(1,4)$，则 $\langle u,v\rangle_G=u_1v_1+4u_2v_2$。对称性和双线性可由公式直接验证。只要 $v\ne0$，就有 $\langle v,v\rangle_G=v_1^2+4v_2^2>0$，故正定性也成立。取 $u=(1,1)$，其诱导范数为 $\sqrt{1+4}=\sqrt5$。再取 $v=(4,-1)$，可得 $\langle u,v\rangle_G=4-4=0$，而欧氏点积为 $4-1=3$。因此这两个向量在所给的加权内积下正交。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A symmetric formula may fail positivity. For $G=\operatorname{diag}(1,-1)$ a nonzero vertical vector has negative self-product, so a real norm cannot be defined this way.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

对称的式子也可能不正定。取 $G=\operatorname{diag}(1,-1)$，非零竖直向量与自身的积为负，无法用它定义实范数。

</details>

<!-- site:block check -->

##### Self-check

On $\mathcal P_1$, does $\langle p,q\rangle=p(0)q(0)$ define an inner product?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $\mathcal P_1$ 上，$\langle p,q\rangle=p(0)q(0)$ 是内积吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For positive definiteness, test whether a nonzero polynomial can have zero inner product with itself.

**Solution**

$$
p(1)=1\Rightarrow p\ne0,\qquad \langle p,p\rangle=p(0)^2=0^2=0\quad(p(t)=t)
$$

Take the nonzero polynomial $p(t)=t$. Its self-product is $0$, so positive definiteness fails. Symmetry and bilinearity alone are insufficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检验正定性时，需要排除非零函数的自内积为零的可能。

**解答**

$$
p(1)=1\Rightarrow p\ne0,\qquad \langle p,p\rangle=p(0)^2=0^2=0\quad(p(t)=t)
$$

取非零多项式 $p(t)=t$，它的自内积为 $0$，违背正定性。只有对称性和双线性还不够。

</details>

</details>


<a id="section-6-2"></a>

## 6.2 Orthonormal Sets and Orthogonal Subspaces / 标准正交组与正交子空间


<a id="section-6-2-1"></a>

### 6.2.1 Orthonormal Sets / 标准正交组

<a id="la-orthonormal"></a>

#### Orthonormal expansions and orthogonal projection / 标准正交展开与正交投影

<!-- site:lesson {"id":"la-orthonormal","status":"deep","phase":1,"prerequisites":["la-inner-spaces","la-basis-coordinates"],"aliases":["Read coefficients by taking inner products","用标准正交组直接读取系数"]} -->

<!-- site:block why -->

##### Motivation

When can you avoid solving a linear system for basis coordinates? Look for directions that distinguish themselves through inner products.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

什么时候求基坐标可以免去解方程组？要让各方向在内积中能被单独挑出。

</details>

<!-- site:block rule -->

##### Concepts and results

An orthonormal set satisfies $\langle q_i,q_j\rangle=\delta_{ij}$, where $\delta_{ij}$ is one for equal indices and zero otherwise. In its span, $v=\sum_i\langle v,q_i\rangle q_i$. The same sum gives the orthogonal projection if $v$ lies outside the span.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

标准正交组满足 $\langle q_i,q_j\rangle=\delta_{ij}$，$\delta_{ij}$ 在下标相同时为一，其他情形为零。张成空间中的向量有展开 $v=\sum_i\langle v,q_i\rangle q_i$。若 $v$ 在空间外，同一个和式给出其正交投影。

</details>

<!-- site:block steps -->

##### Worked example

Take $q_1=(1,1)/\sqrt2$, $q_2=(1,-1)/\sqrt2$ and $v=(3,1)$. The coefficients are $4/\sqrt2=2\sqrt2$ and $2/\sqrt2=\sqrt2$. Rebuilding gives $(2,2)+(1,-1)=(3,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $q_1=(1,1)/\sqrt2$、$q_2=(1,-1)/\sqrt2$ 和 $v=(3,1)$。两个系数为 $4/\sqrt2=2\sqrt2$、$2/\sqrt2=\sqrt2$，按基重组得 $(2,2)+(1,-1)=(3,1)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

An orthogonal list may contain vectors of different lengths. With nonunit orthogonal vectors, divide each inner product by the corresponding squared norm to get its coefficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

正交组内各向量长度未必为一。若用相互正交的非零向量作基，每个内积还需除以相应向量的范数平方才是坐标系数。

</details>

<!-- site:block check -->

##### Self-check

In $\mathbb R^3$, use only $e_1,e_2$ on $v=(2,3,4)$. What vector does the coefficient sum reconstruct?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $\mathbb R^3$ 中只用 $e_1,e_2$，对 $v=(2,3,4)$ 作内积展开，重建出什么向量？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Extract coordinates along the given orthonormal directions and inspect the residual.

**Solution**

$(v^Te_1)e_1+(v^Te_2)e_2=2e_1+3e_2,\qquad v-2e_1-3e_2=4e_3.$

It gives $(2,3,0)$, the projection onto their plane. The residual $(0,0,4)$ is perpendicular to both chosen directions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

只沿给定正交单位方向提取坐标，检验余下的分量。

**解答**

$(v^Te_1)e_1+(v^Te_2)e_2=2e_1+3e_2,\qquad v-2e_1-3e_2=4e_3.$

得 $(2,3,0)$，即在它们张成的平面上的投影。残差 $(0,0,4)$ 与两个已选方向均垂直。

</details>

</details>


<a id="section-6-2-2"></a>

### 6.2.2 Orthogonal Matrices / 正交矩阵

<a id="la-orthogonal-matrix"></a>

#### Orthogonal matrices and preservation of the inner product / 正交矩阵与内积不变性

<!-- site:lesson {"id":"la-orthogonal-matrix","status":"deep","phase":1,"prerequisites":["la-orthonormal","la-transpose"],"aliases":["Recognize distance-preserving matrices","识别保持距离的正交矩阵"]} -->

<!-- site:block why -->

##### Motivation

How could you reverse a rotation without solving a system? Its column directions form an orthonormal basis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

不解方程组，能怎样撤销旋转？观察它的各列组成怎样的一组基。

</details>

<!-- site:block rule -->

##### Algebraic properties

A real square matrix $Q$ is orthogonal when $Q^TQ=I$. Then $Q^{-1}=Q^T$ and $QQ^T=I$. It preserves dot products because $(Qu)^T(Qv)=u^TQ^TQv=u^Tv$, hence lengths and angles. Also $\det Q=\pm1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

实方阵 $Q$ 满足 $Q^TQ=I$ 时称为正交矩阵。于是 $Q^{-1}=Q^T$、$QQ^T=I$。由 $(Qu)^T(Qv)=u^TQ^TQv=u^Tv$ 可见它保持点积，从而保持长度与夹角，并有 $\det Q=\pm1$。

</details>

<!-- site:block steps -->

##### Worked example

For $Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, the columns are unit and perpendicular. The vector $(2,1)$ goes to $(-1,2)$, with squared length $5$ both times. Multiplication by $Q^T$ returns it to the initial position.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $Q=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$，两列互相垂直、长度为一。$(2,1)$ 变为 $(-1,2)$，前后长度平方都为 $5$。再乘 $Q^T$ 就回到原位。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A tall matrix can have orthonormal columns and $Q^TQ=I$ while $QQ^T$ is a projection. The square hypothesis is what gives a two-sided inverse.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

高而窄的矩阵也可能列标准正交并满足 $Q^TQ=I$，此时 $QQ^T$ 是投影。要求方阵，才能得到双侧逆。

</details>

<!-- site:block check -->

##### Self-check

Is $\operatorname{diag}(2,1/2)$ orthogonal because its determinant is one?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\operatorname{diag}(2,1/2)$ 的行列式为一，它是正交矩阵吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Orthogonality requires unit column norms as well as pairwise orthogonality.

**Solution**

$$
Q^TQ=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}^2=\begin{pmatrix}4&0\\0&1/4\end{pmatrix}\ne I_2
$$

Its first column has length $2$, so it fails the unit-length test. Its Gram matrix is $\operatorname{diag}(4,1/4)$, different from the identity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

正交矩阵需要每一列都是单位向量，而且不同列彼此正交。

**解答**

$$
Q^TQ=\begin{pmatrix}2&0\\0&1/2\end{pmatrix}^2=\begin{pmatrix}4&0\\0&1/4\end{pmatrix}\ne I_2
$$

第一列长度为 $2$，不满足单位长度条件。其列的内积矩阵为 $\operatorname{diag}(4,1/4)$，与单位阵不同。

</details>

</details>


<a id="section-6-2-3"></a>

### 6.2.3 Orthogonal Subspaces / 正交子空间

<a id="la-orthogonal-complement"></a>

#### Orthogonal complements and orthogonal decomposition / 正交补与正交分解

<!-- site:lesson {"id":"la-orthogonal-complement","status":"deep","phase":1,"prerequisites":["la-orthonormal","la-null-space"],"aliases":["Find all vectors perpendicular to a subspace","求与整个子空间正交的向量"]} -->

<!-- site:block why -->

##### Motivation

To be perpendicular to a plane, must a vector be tested against infinitely many vectors? A basis suffices by linearity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

要证明某个向量垂直于一个平面，需要检验无穷多个向量吗？由线性，只需检验一组基。

</details>

<!-- site:block rule -->

##### Concepts and results

$W^\perp=\{v:\langle v,w\rangle=0\text{ for all }w\in W\}$. In finite-dimensional inner product spaces, $V=W\oplus W^\perp$ and $\dim W^\perp=\dim V-\dim W$. In Euclidean coordinates, $\ker A=(\operatorname{Row} A)^\perp$ since each row supplies an orthogonality equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$W^\perp=\{v:\langle v,w\rangle=0\text{ for all }w\in W\}$ 称为正交补。在有限维内积空间中，$V=W\oplus W^\perp$，且 $\dim W^\perp=\dim V-\dim W$。在欧氏坐标下，$\ker A=(\operatorname{Row} A)^\perp$，因为矩阵的每一行都给出一个正交条件。

</details>

<!-- site:block steps -->

##### Worked example

Let $W=\operatorname{span}((1,1,0),(0,0,1))$. A perpendicular vector $(x,y,z)$ must satisfy $x+y=0$ and $z=0$. Therefore $W^\perp=\operatorname{span}((1,-1,0))$. Its dimension one completes the plane's dimension two.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $W=\operatorname{span}((1,1,0),(0,0,1))$。与其正交的 $(x,y,z)$ 需满足 $x+y=0$ 与 $z=0$，故 $W^\perp=\operatorname{span}((1,-1,0))$。一维正交补与二维原平面的维数相加为三。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Two subspaces may meet only at zero and still be nonorthogonal. Orthogonality requires every cross-pair to have inner product zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

两个子空间即使只交于零，也未必正交。正交要求两个空间之间任取一对向量，其内积都为零。

</details>

<!-- site:block check -->

##### Self-check

For $W=\operatorname{span}((1,1))$ in the usual plane, split $(2,0)$ as one vector in $W$ and one in $W^\perp$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在通常平面中令 $W=\operatorname{span}((1,1))$，将 $(2,0)$ 分解为 $W$ 与 $W^\perp$ 中各一个向量之和。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the component in the line as a multiple of its generator and enforce orthogonality of the residual.

**Solution**

$[(2,0)-a(1,1)]\cdot(1,1)=(2-a)-a=0\Rightarrow a=1.$

The projection onto $W$ is $(1,1)$. Subtracting leaves $(1,-1)\in W^\perp$. Their sum is the given vector, and their dot product vanishes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将平面内的成分设成生成向量的数乘，用残差正交来定系数。

**解答**

$[(2,0)-a(1,1)]\cdot(1,1)=(2-a)-a=0\Rightarrow a=1.$

在 $W$ 上的投影为 $(1,1)$，相减余下 $(1,-1)\in W^\perp$。两者之和正好是给定向量，点积也为零。

</details>

</details>


<a id="section-6-3"></a>

## 6.3 The Gram–Schmidt Process / 格拉姆–施密特正交化

<a id="la-gram-schmidt"></a>

#### The Gram–Schmidt orthonormalization process / 格拉姆–施密特正交归一化方法

<!-- site:lesson {"id":"la-gram-schmidt","status":"deep","phase":1,"prerequisites":["la-projection-line","la-orthonormal"],"aliases":["Build orthonormal directions without losing the span","逐个减投影，构造标准正交基"]} -->

<!-- site:block why -->

##### Motivation

How can you keep the plane generated by two oblique arrows while making your working directions perpendicular? Remove the part of the second arrow already explained by the first.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两个斜交向量已经张成一个平面，怎样保留这个平面又得到直角坐标方向？从第二个向量中减去已由第一个方向解释的部分。

</details>

<!-- site:block rule -->

##### Method and conditions

For independent inputs in an inner product space, set $w_k=v_k-\sum_{j<k}\langle v_k,q_j\rangle q_j$ and $q_k=w_k/\|w_k\|$. At the first step the sum is empty. After each step the old and new first $k$ vectors span the same subspace.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

对内积空间中的无关输入，依次令 $w_k=v_k-\sum_{j<k}\langle v_k,q_j\rangle q_j$、$q_k=w_k/\|w_k\|$。第一步的和为空。每完成一步，新旧两组的前 $k$ 个向量张成同一个子空间。

</details>

<!-- site:block steps -->

##### Worked example

Take $v_1=(1,1,0)$ and $v_2=(1,0,1)$. Then $q_1=(1,1,0)/\sqrt2$. Subtract the projection $(1/2,1/2,0)$ from the second input, giving $w_2=(1/2,-1/2,1)$ and $q_2=(1,-1,2)/\sqrt6$. Their dot product is zero and each has norm one.

$$
\begin{aligned}w_2&=(1,0,1)-\tfrac12(1,1,0)=(\tfrac12,-\tfrac12,1),\\q_2&=\frac{(1,-1,2)}{\sqrt6}.\end{aligned}
$$

**Compare the values.** The residual (1/2, −1/2, 1) is perpendicular to (1, 1, 0). Normalization gives (1, −1, 2)/√6.

<!-- site:visual
{"id":"la-visual-gram-schmidt","lessonId":"la-gram-schmidt","kind":"projection-steps","mountBlock":"steps","data":{"inputs":[[1,1,0],[1,0,1]],"projected":[0.5,0.5,0],"residual":[0.5,-0.5,1],"unitNumerator":[1,-1,2],"unitDenominatorSquared":6},"behavior":"依次查看投影、相减、归一化；显示残差与第一方向的点积。加入与第一向量成比例的输入时单列零残差状态。","staticText":{"en":"The residual (1/2, −1/2, 1) is perpendicular to (1, 1, 0). Normalization gives (1, −1, 2)/√6.","zh":"残差 (1/2, −1/2, 1) 垂直于 (1, 1, 0)，单位化后为 (1, −1, 2)/√6。"},"a11y":{"en":"The residual (1/2, −1/2, 1) is perpendicular to (1, 1, 0). Normalization gives (1, −1, 2)/√6.","zh":"残差 (1/2, −1/2, 1) 垂直于 (1, 1, 0)，单位化后为 (1, −1, 2)/√6。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $v_1=(1,1,0)$ 与 $v_2=(1,0,1)$，先得 $q_1=(1,1,0)/\sqrt2$。由第二向量减去投影 $(1/2,1/2,0)$，得 $w_2=(1/2,-1/2,1)$，归一化后为 $q_2=(1,-1,2)/\sqrt6$。可验二者点积为零，且各自长度均为一。

$$
\begin{aligned}w_2&=(1,0,1)-\tfrac12(1,1,0)=(\tfrac12,-\tfrac12,1),\\q_2&=\frac{(1,-1,2)}{\sqrt6}.\end{aligned}
$$

**数值对照。** 残差 (1/2, −1/2, 1) 垂直于 (1, 1, 0)，单位化后为 (1, −1, 2)/√6。

</details>

<!-- site:block proof -->

##### Orthogonality and preservation of span

Fix $i<k$. Since $\langle q_j,q_i\rangle=\delta_{ji}$, the inner product of the sum of projections with $q_i$ is exactly $\langle v_k,q_i\rangle$. Subtracting the sum thus gives $\langle w_k,q_i\rangle=0$. Moreover, $v_k-w_k$ belongs to the span of the preceding vectors. A zero residual would place $v_k$ in this span, contradicting linear independence. Hence $\|w_k\|>0$ and normalization is valid. The identity $v_k=w_k+(v_k-w_k)$ shows that replacing $v_k$ by $q_k$ preserves the span at this step.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**正交性与张成空间的保持**

固定 $i<k$。由于 $\langle q_j,q_i\rangle=\delta_{ji}$，全部投影之和与 $q_i$ 的内积恰为 $\langle v_k,q_i\rangle$。减去该和即得 $\langle w_k,q_i\rangle=0$。此外，$v_k-w_k$ 属于前面向量的张成空间。若 $w_k=0$，则 $v_k$ 已在该空间内，与输入向量线性无关矛盾。因此 $\|w_k\|>0$，可以单位化。再由 $v_k=w_k+(v_k-w_k)$ 可知，用 $q_k$ 替换 $v_k$ 后，这一步的张成空间保持相同。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A zero residual identifies an input already in the previous span. Skip it when extracting a basis from dependent inputs. Division by its norm is undefined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

残差为零表明该输入已经在先前的张成空间中。从相关组抽基时应跳过该项，不能除以零范数。

</details>

<!-- site:block check -->

##### Self-check

Apply the process to $(1,0),(2,0),(1,1)$, skipping redundant vectors. What survives?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $(1,0),(2,0),(1,1)$ 顺序正交化并跳过冗余向量，留下什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Subtract projections onto the previously retained unit directions and discard any zero residual.

**Solution**

$v_2-2e_1=(2,0)-(2,0)=0,\qquad v_3-e_1=(1,1)-(1,0)=(0,1).$

The first unit vector is $(1,0)$. The second gives zero residual. Removing the horizontal projection from the third leaves $(0,1)$, already unit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

每个输入都减去它在已经保留的单位方向上的投影；零残差跳过。

**解答**

$v_2-2e_1=(2,0)-(2,0)=0,\qquad v_3-e_1=(1,1)-(1,0)=(0,1).$

第一个单位向量是 $(1,0)$。第二个残差为零。第三个减去水平投影后剩下 $(0,1)$，已是单位向量。

</details>

</details>


<a id="section-6-4"></a>

## 6.4 Eigenvalues and Eigenvectors / 特征值与特征向量


<a id="section-6-4-1"></a>

### 6.4.1 Eigenvalues, Eigenvectors, and Eigenspaces / 特征值、特征向量与特征空间

<a id="la-eigenpair"></a>

#### Eigenvalues, eigenvectors, and eigenspaces / 特征值、特征向量与特征子空间

<!-- site:lesson {"id":"la-eigenpair","status":"deep","phase":1,"prerequisites":["la-kernel-image","la-det-singular"],"aliases":["Find directions a matrix only scales","寻找矩阵只作伸缩的方向"]} -->

<!-- site:block why -->

##### Motivation

A transformation usually rotates or shears a direction. Which nonzero inputs stay on their own lines after it acts?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个变换可能转动或错切向量。哪些非零输入变换后仍落在原来的直线上？

</details>

<!-- site:block rule -->

##### Eigenvalues and eigenspaces over a specified field

For $A\in\mathbb F^{n\times n}$ over $\mathbb F=\mathbb R$ or $\mathbb C$, a scalar $\lambda\in\mathbb F$ is an eigenvalue if $Av=\lambda v$ for some nonzero $v\in\mathbb F^n$. Such a $v$ is an eigenvector associated with $\lambda$. The eigenspace $E_\lambda=\ker(A-\lambda I)$ contains these eigenvectors and the zero vector. The equation $(A-\lambda I)v=0$ has a nonzero solution precisely when $\det(\lambda I-A)=0$. Finding the roots gives the eigenvalues in $\mathbb F$. Solving the corresponding homogeneous systems then gives their eigenspaces.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**给定数域上的特征值与特征空间**

设 $A\in\mathbb F^{n\times n}$，其中数域 $\mathbb F$ 为 $\mathbb R$ 或 $\mathbb C$。若存在非零向量 $v\in\mathbb F^n$ 使 $Av=\lambda v$，则标量 $\lambda\in\mathbb F$ 称为特征值，$v$ 称为属于 $\lambda$ 的特征向量。特征空间 $E_\lambda=\ker(A-\lambda I)$ 由这些特征向量及零向量组成。齐次方程 $(A-\lambda I)v=0$ 有非零解，当且仅当 $\det(\lambda I-A)=0$。求此方程在 $\mathbb F$ 中的根可得特征值，再分别求相应齐次方程组的解，即得各特征空间。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$, the characteristic polynomial is $(\lambda-2)(\lambda-3)$. At $\lambda=2$, solving gives $y=0$ and $E_2=\operatorname{span}((1,0))$. At $\lambda=3$, the equation $-x+y=0$ gives $E_3=\operatorname{span}((1,1))$.

$$
\begin{aligned}(A-2I)v=0&\iff y=0,\\(A-3I)v=0&\iff y=x.\end{aligned}
$$

**Compare the values.** Inputs (1, 0) and (1, 1) stay on their own lines. Input (0, 1) moves to (1, 3), off its original line.

<!-- site:visual
{"id":"la-visual-eigenpair","lessonId":"la-eigenpair","kind":"eigendirections","mountBlock":"steps","data":{"matrix":[[2,1],[0,3]],"inputs":[[1,0],[1,1],[0,1]],"outputs":[[2,0],[3,3],[1,3]]},"behavior":"选择三个输入方向，通过原箭头和像箭头是否共线判断；列出两向量的二阶行列式，禁选零向量。","staticText":{"en":"Inputs (1, 0) and (1, 1) stay on their own lines. Input (0, 1) moves to (1, 3), off its original line.","zh":"(1, 0) 与 (1, 1) 各自保留所在直线。(0, 1) 变为 (1, 3)，离开原直线。"},"a11y":{"en":"Inputs (1, 0) and (1, 1) stay on their own lines. Input (0, 1) moves to (1, 3), off its original line.","zh":"(1, 0) 与 (1, 1) 各自保留所在直线。(0, 1) 变为 (1, 3)，离开原直线。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$，特征多项式为 $(\lambda-2)(\lambda-3)$。当 $\lambda=2$，解得 $y=0$，故 $E_2=\operatorname{span}((1,0))$。当 $\lambda=3$，由 $-x+y=0$ 得 $E_3=\operatorname{span}((1,1))$。

$$
\begin{aligned}(A-2I)v=0&\iff y=0,\\(A-3I)v=0&\iff y=x.\end{aligned}
$$

**数值对照。** (1, 0) 与 (1, 1) 各自保留所在直线。(0, 1) 变为 (1, 3)，离开原直线。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Zero may be an eigenvalue, but zero is never an eigenvector. A real matrix may have no real eigenvalues, as a quarter turn in the plane shows.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

零可以是特征值，零向量却不能作为特征向量。实矩阵也可能没有实特征值，例如平面中的九十度旋转。

</details>

<!-- site:block check -->

##### Self-check

For $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ find the eigenvalue and describe all eigenvectors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，求特征值，并描述全部特征向量。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Find the characteristic roots and solve the homogeneous eigensystem, excluding the zero vector.

**Solution**

$$
\begin{gathered}
\det(\lambda I-A)=\det\begin{pmatrix}\lambda&-1\\0&\lambda\end{pmatrix}=\lambda^2,\\
A(x,y)^T=(y,0)^T
\end{gathered}
$$

The polynomial is $\lambda^2$, so the only eigenvalue is zero. The equation $Av=0$ requires $y=0$. The eigenvectors are all $(x,0)$ with $x\ne0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先解特征方程，再解对应齐次系统，并排除零向量。

**解答**

$$
\begin{gathered}
\det(\lambda I-A)=\det\begin{pmatrix}\lambda&-1\\0&\lambda\end{pmatrix}=\lambda^2,\\
A(x,y)^T=(y,0)^T
\end{gathered}
$$

特征多项式为 $\lambda^2$，唯一特征值为零。$Av=0$ 要求 $y=0$，故特征向量是全部形如 $(x,0)$ 且 $x\ne0$ 的向量。

</details>

</details>

<a id="la-multiplicities"></a>

#### Algebraic and geometric multiplicity of an eigenvalue / 特征值的代数重数与几何重数

<!-- site:lesson {"id":"la-multiplicities","status":"deep","phase":1,"prerequisites":["la-eigenpair","la-dimension"],"aliases":["Compare algebraic and geometric multiplicity","比较代数重数与几何重数"]} -->

<!-- site:block why -->

##### Motivation

When a root occurs twice in a characteristic polynomial, does it provide two independent eigenvectors? Count the dimensions of the solution space.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

特征多项式的一个根出现两次，它一定会给出两个独立的特征向量吗？还需考察哪一个空间？

</details>

<!-- site:block rule -->

##### Definitions and notation

The algebraic multiplicity is the root multiplicity of $\lambda$ in the characteristic polynomial. The geometric multiplicity is $\dim E_\lambda$. For each eigenvalue it lies between one and the algebraic multiplicity, inclusive.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

代数重数是 $\lambda$ 作为特征多项式根的重数，几何重数是 $\dim E_\lambda$。对每个特征值，几何重数至少为一，至多为相应的代数重数。

</details>

<!-- site:block steps -->

##### Worked example

Both $2I_2$ and $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ have polynomial $(\lambda-2)^2$. For $2I_2$, every vector lies in $E_2$. For $J$, the equation $(J-2I)v=0$ imposes $y=0$. Their geometric multiplicities are two and one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

$2I_2$ 与 $J=\begin{pmatrix}2&1\\0&2\end{pmatrix}$ 的特征多项式同为 $(\lambda-2)^2$。对 $2I_2$，每个向量都在 $E_2$ 中。对 $J$，方程 $(J-2I)v=0$ 要求 $y=0$。两者的几何重数分别为二和一。

</details>

<!-- site:block proof -->

##### Why geometric multiplicity is bounded by algebraic multiplicity

Let $g=\dim E_\lambda$ and extend a basis of $E_\lambda$ to a basis of the whole $n$-dimensional space. If $g=n$, then $A=\lambda I$ and the algebraic multiplicity is $n$. For $g<n$, the first $g$ basis vectors are eigenvectors, so the matrix in this basis has the block form $\begin{pmatrix}\lambda I_g&C\\0&H\end{pmatrix}$. Its characteristic polynomial is $(t-\lambda)^g\det(tI_{n-g}-H)$. Thus $\lambda$ is a root of multiplicity at least $g$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**几何重数不超过代数重数的依据**

记 $g=\dim E_\lambda$，将 $E_\lambda$ 的一组基扩充为整个 $n$ 维空间的一组基。若 $g=n$，则 $A=\lambda I$，代数重数为 $n$。若 $g<n$，新基的前 $g$ 个向量是属于 $\lambda$ 的特征向量，矩阵在该基下具有分块形式 $\begin{pmatrix}\lambda I_g&C\\0&H\end{pmatrix}$。其特征多项式为 $(t-\lambda)^g\det(tI_{n-g}-H)$，故根 $\lambda$ 的重数至少为 $g$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

An eigenspace line contains infinitely many eigenvectors over the reals yet contributes only one independent direction. Counting vectors and counting dimensions give different information.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

实数域上的一条特征直线含无穷多个特征向量，却只贡献一个独立方向。对角化时要数的是独立方向数。

</details>

<!-- site:block check -->

##### Self-check

Over the complex numbers a three-by-three matrix has only the eigenvalue $4$ and $\operatorname{rank}(A-4I)=1$. Find both multiplicities.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一个三阶矩阵在复数域中只有特征值 $4$，且 $\operatorname{rank}(A-4I)=1$。求两种重数。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Read algebraic multiplicity from the characteristic polynomial and geometric multiplicity from the nullity of the shifted matrix.

**Solution**

$$
\chi_A(\lambda)=(\lambda-4)^3,\qquad E_4=\ker(A-4I),\qquad \dim E_4=3-\operatorname{rank}(A-4I)
$$

The algebraic multiplicity is three when the characteristic polynomial splits with that sole root. Rank–nullity gives $\dim E_4=3-1=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

代数重数来自特征多项式，几何重数来自相应齐次系统的零度。

**解答**

$$
\chi_A(\lambda)=(\lambda-4)^3,\qquad E_4=\ker(A-4I),\qquad \dim E_4=3-\operatorname{rank}(A-4I)
$$

特征多项式完全分解且只有这一个根，故代数重数为三。由秩–零化度定理，$\dim E_4=3-1=2$，几何重数为二。

</details>

</details>


<a id="section-6-4-2"></a>

### 6.4.2 Product and Sum of Eigenvalues / 特征值的积与和

<a id="la-trace-spectrum"></a>

#### Trace and determinant in terms of eigenvalues / 迹与行列式的特征值表示

<!-- site:lesson {"id":"la-trace-spectrum","status":"deep","phase":1,"prerequisites":["la-eigenpair","la-det-permutations"],"aliases":["Check eigenvalues with trace and determinant","用迹与行列式核对特征值"]} -->

<!-- site:block why -->

##### Motivation

You have computed several roots of a characteristic polynomial. Which two quick totals should they reproduce?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

已经算出特征多项式的根，有哪两个容易计算的量可用于验算？

</details>

<!-- site:block rule -->

##### Concepts and results

For $n$ eigenvalues counted with algebraic multiplicities over $\mathbb C$, $\sum_i\lambda_i=\operatorname{tr} A$ and $\prod_i\lambda_i=\det A$. The trace is the sum of the diagonal entries. Comparing the coefficient of degree $n-1$ and the constant term in $\det(tI-A)=\prod_i(t-\lambda_i)$ proves both identities.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在 $\mathbb C$ 上按代数重数计入全部 $n$ 个根，则 $\sum_i\lambda_i=\operatorname{tr} A$、$\prod_i\lambda_i=\det A$。迹是对角元之和。比较 $\det(tI-A)=\prod_i(t-\lambda_i)$ 的 $n-1$ 次项系数和常数项即可推出这两个公式。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, trace $7$ and determinant $10$ give the polynomial $t^2-7t+10$. Its roots $5$ and $2$ reproduce the sum and product. This recovers the entire polynomial in order two.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$，迹 $7$、行列式 $10$ 给出特征多项式 $t^2-7t+10$。根 $5$ 与 $2$ 的和与积均吻合。对二阶矩阵，这两个量就能恢复整个特征多项式。

</details>

<!-- site:block boundary -->

##### Scope and cautions

In dimensions three and higher the sum and product need not determine all eigenvalues. A real matrix may require complex roots to obtain the correct totals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

三阶及以上通常无法只由和与积确定所有根。对实矩阵也可能需要计入非实根才能核对这两式。

</details>

<!-- site:block check -->

##### Self-check

A three-by-three matrix has eigenvalues $2,2,a$ and trace $7$. Find $a$ and the determinant.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

某三阶矩阵的特征值为 $2,2,a$，迹为 $7$。求 $a$ 与行列式。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Count the eigenvalues with algebraic multiplicity; the trace gives their sum and the determinant their product.

**Solution**

$\operatorname{tr}A=2+2+a=7,\qquad \det A=2^2a.$

The trace gives $a=7-2-2=3$. The determinant is $2\cdot2\cdot3=12$, with the repeated root counted twice.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

将特征值按代数重数列出；迹给出和，行列式给出积。

**解答**

$\operatorname{tr}A=2+2+a=7,\qquad \det A=2^2a.$

由迹得 $a=7-2-2=3$。行列式为 $2\cdot2\cdot3=12$，重根在乘积中也应出现两次。

</details>

</details>


<a id="section-6-4-3"></a>

### 6.4.3 The Eigenvalues and Eigenvectors of Similar Matrices / 相似矩阵的特征值与特征向量

<a id="la-similar-spectrum"></a>

#### Eigenvalues and eigenspaces of similar matrices / 相似矩阵的特征值与特征子空间

<!-- site:lesson {"id":"la-similar-spectrum","status":"deep","phase":1,"prerequisites":["la-similarity","la-eigenpair"],"aliases":["Transport eigenvectors through a change of basis","用换基矩阵传递特征向量"]} -->

<!-- site:block why -->

##### Motivation

Two coordinate descriptions of one operator should have the same exceptional scaling factors. How do you pair the actual coordinate eigenvectors?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

同一算子的两种坐标表示，应有相同的特征伸缩因子。两套表示下的特征向量怎样对应？

</details>

<!-- site:block rule -->

##### Concepts and results

If $B=P^{-1}AP$, then $Av=\lambda v$ implies $B(P^{-1}v)=\lambda(P^{-1}v)$. The eigenspaces correspond via $P^{-1}$. Also $tI-B=P^{-1}(tI-A)P$, so multiplication of determinants gives identical characteristic polynomials.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $B=P^{-1}AP$，由 $Av=\lambda v$ 可得 $B(P^{-1}v)=\lambda(P^{-1}v)$。两者特征空间由 $P^{-1}$ 一一对应。又有 $tI-B=P^{-1}(tI-A)P$，两边取行列式得特征多项式相同。

</details>

<!-- site:block steps -->

##### Worked example

Take $A=\operatorname{diag}(2,3)$ and $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Then $B=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$. For the eigenvalue $3$ the vector $(0,1)$ for $A$ becomes $P^{-1}(0,1)^T=(-1,1)^T$, and its product by $B$ is $(-3,3)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $A=\operatorname{diag}(2,3)$、$P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，则 $B=\begin{pmatrix}2&-1\\0&3\end{pmatrix}$。对特征值 $3$，$A$ 的特征向量 $(0,1)$ 改用新坐标为 $P^{-1}(0,1)^T=(-1,1)^T$，用 $B$ 乘它得 $(-3,3)^T$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Equal spectra, even with algebraic multiplicities, are insufficient to prove similarity. Dimensions of corresponding eigenspaces must agree too.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

即使各特征值及代数重数相同，也不足以推出相似。对应特征空间的维数同样必须匹配。

</details>

<!-- site:block check -->

##### Self-check

Could $I_2$ and $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ be similar? Compare their eigenspaces at one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$I_2$ 与 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 能相似吗？比较它们关于特征值一的空间。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Solve both shifted homogeneous systems and use the bijection of eigenspaces under change of basis.

**Solution**

$$
B=P^{-1}AP\Rightarrow (B-I)v=0\ \Longleftrightarrow\ (A-I)Pv=0,\quad \dim E_1(B)=\dim E_1(A)
$$

For the identity the eigenspace has dimension two. For the second matrix it consists of $(x,0)$ and has dimension one. An invertible change of basis cannot change that dimension.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

解两个矩阵的 $(A-I)v=0$，并说明可逆换基如何在特征空间间给出一一对应。

**解答**

$$
B=P^{-1}AP\Rightarrow (B-I)v=0\ \Longleftrightarrow\ (A-I)Pv=0,\quad \dim E_1(B)=\dim E_1(A)
$$

单位阵的相应空间为二维。第二个矩阵的相应空间由 $(x,0)$ 组成，只有一维。可逆换基不能改变这个维数。

</details>

</details>


<a id="section-6-5"></a>

## 6.5 Diagonalization / 对角化

<a id="la-diagonalize"></a>

#### Diagonalization and bases of eigenvectors / 矩阵对角化与特征向量基

<!-- site:lesson {"id":"la-diagonalize","status":"deep","phase":1,"prerequisites":["la-multiplicities","la-similar-spectrum"],"aliases":["Assemble a diagonalization from eigenvectors","按对应顺序用特征向量组装对角化"]} -->

<!-- site:block why -->

##### Motivation

What basis makes a linear map just multiply coordinates one at a time? Look for one independent eigenvector for every input slot.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

采用怎样的基，变换才只需逐个坐标相乘？每个基方向都要找一个独立特征向量。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

An $n\times n$ matrix is diagonalizable over the chosen field exactly when it has $n$ linearly independent eigenvectors there. Put them into $P=[v_1\ \cdots\ v_n]$ and their matching eigenvalues into $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$. Then $AP=PD$ and $A=PDP^{-1}$. Distinct eigenvalues give independent eigenvectors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

$n\times n$ 矩阵在给定数域上可对角化，当且仅当在该数域中有 $n$ 个线性无关的特征向量。按列排成 $P=[v_1\ \cdots\ v_n]$，对应特征值同序放入 $D=\operatorname{diag}(\lambda_1,\ldots,\lambda_n)$。则 $AP=PD$，故 $A=PDP^{-1}$。不同特征值对应的特征向量线性无关。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ use $v_1=(1,0)$, $v_2=(1,1)$. Thus $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and $D=\operatorname{diag}(2,3)$. Both $AP$ and $PD$ have columns $(2,0)$ and $(3,3)$. This verifies the order before taking any inverse.

$$
\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&3\\0&3\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}2&0\\0&3\end{pmatrix}
$$

**Compare the values.** Swapping only the diagonal entries makes the first columns of AP and PD equal (2, 0) and (3, 0). Swapping the eigenvector columns as well restores equality.

<!-- site:visual
{"id":"la-visual-diagonalize","lessonId":"la-diagonalize","kind":"eigenvector-order","mountBlock":"steps","data":{"matrix":[[2,1],[0,3]],"columns":[[1,0],[1,1]],"values":[2,3],"orders":[[0,1],[1,0]]},"behavior":"可分别交换特征向量列与对角元，逐列比较 AP、PD；仅同步交换或同时保持原序时两矩阵相等。","staticText":{"en":"Swapping only the diagonal entries makes the first columns of AP and PD equal (2, 0) and (3, 0). Swapping the eigenvector columns as well restores equality.","zh":"只换对角元时，AP、PD 的第一列分别为 (2, 0)、(3, 0)。再同步交换特征向量列即可恢复相等。"},"a11y":{"en":"Swapping only the diagonal entries makes the first columns of AP and PD equal (2, 0) and (3, 0). Swapping the eigenvector columns as well restores equality.","zh":"只换对角元时，AP、PD 的第一列分别为 (2, 0)、(3, 0)。再同步交换特征向量列即可恢复相等。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ 取 $v_1=(1,0)$、$v_2=(1,1)$，得 $P=\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$D=\operatorname{diag}(2,3)$。$AP$ 与 $PD$ 的列都是 $(2,0)$、$(3,3)$。先检验这一等式就能核对配对次序。

$$
\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}1&1\\0&1\end{pmatrix}=\begin{pmatrix}2&3\\0&3\end{pmatrix}=\begin{pmatrix}1&1\\0&1\end{pmatrix}\begin{pmatrix}2&0\\0&3\end{pmatrix}
$$

**数值对照。** 只换对角元时，AP、PD 的第一列分别为 (2, 0)、(3, 0)。再同步交换特征向量列即可恢复相等。

</details>

<!-- site:block proof -->

##### Justification

For distinct eigenvalues, consider a shortest nontrivial dependence among eigenvectors. Apply $A-\lambda_k I$ using the last eigenvalue in that relation. Its term disappears while every other coefficient is multiplied by a nonzero eigenvalue difference. This contradicts minimality.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

若不同特征值的特征向量间有非平凡关系，取一条项数最少的。施加 $A-\lambda_k I$，其中选取的是最后一项的特征值。该项消失，其余系数都乘了非零的特征值差，得到更短的非平凡关系，矛盾。

</details>

<!-- site:block boundary -->

##### Field of scalars and repeated eigenvalues

Over a specified field $\mathbb F$, the characteristic polynomial must split into linear factors and the geometric multiplicity of each eigenvalue must equal its algebraic multiplicity. These conditions are also sufficient because bases of the different eigenspaces then give $n$ independent vectors. A repeated eigenvalue is therefore compatible with diagonalizability. A quarter-turn of the real plane illustrates the role of the field, since its characteristic polynomial $t^2+1$ splits into two distinct linear factors over $\mathbb C$ and has no real root.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**数域与重特征值**

在给定数域 $\mathbb F$ 上，矩阵可对角化要求特征多项式分解为一次因式之积，且每个特征值的几何重数等于其代数重数。这两个条件同时成立也充分，因为此时把各特征空间的基合并，恰得到 $n$ 个线性无关的特征向量。重特征值因而也允许矩阵可对角化。平面旋转九十度的特征多项式为 $t^2+1$，它没有实根，在 $\mathbb C$ 上却有两个不同的一次因式，因此该矩阵在复数域上可对角化。

</details>

<!-- site:block check -->

##### Self-check

The diagonal of $D$ is reordered to $(3,2)$. What must change in the construction above?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将 $D$ 的对角元重排为 $(3,2)$，上例还需要怎样修改？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Read the diagonalization identity column by column and reorder each eigenvector along with its eigenvalue.

**Solution**

$$
P'=[v_3\ v_2],\quad Av_3=3v_3,\ Av_2=2v_2\Rightarrow AP'=[3v_3\ 2v_2]=P'\operatorname{diag}(3,2)
$$

Swap the columns of $P$ as well. Each column of $AP$ must be the matching column of $P$ multiplied by the eigenvalue in that position.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

读出对角化恒等式的每一列，再将特征向量与对应特征值同步重排。

**解答**

$$
P'=[v_3\ v_2],\quad Av_3=3v_3,\ Av_2=2v_2\Rightarrow AP'=[3v_3\ 2v_2]=P'\operatorname{diag}(3,2)
$$

同时交换 $P$ 的两列。$AP$ 的每一列都必须等于 $P$ 对应列乘相同位置的特征值。

</details>

</details>

<a id="la-matrix-powers"></a>

#### Matrix powers by diagonalization / 利用对角化计算矩阵的幂

<!-- site:lesson {"id":"la-matrix-powers","status":"deep","phase":1,"prerequisites":["la-diagonalize"],"aliases":["Compute repeated actions using a diagonal basis","在特征基下计算矩阵幂"]} -->

<!-- site:block why -->

##### Motivation

A state is updated by the same matrix each day. How can you predict the state after many steps without multiplying the matrix by itself repeatedly?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一个状态每天都乘同一个矩阵。怎样预测很多步之后的状态，免去连续的矩阵乘法？

</details>

<!-- site:block rule -->

##### Concepts and results

If $A=PDP^{-1}$, then $A^k=PD^kP^{-1}$ for nonnegative integers $k$. Adjacent factors $P^{-1}P$ cancel, and each diagonal entry of $D^k$ is the corresponding eigenvalue to the $k$th power. For $k=0$ use the identity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $A=PDP^{-1}$，则对非负整数 $k$ 有 $A^k=PD^kP^{-1}$。相邻因子 $P^{-1}P$ 抵消，$D^k$ 的对角元是对应特征值的 $k$ 次幂。$k=0$ 时整体取单位矩阵。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ write $x=(0,1)=-(1,0)+(1,1)$ in the eigenbasis. After $k$ updates, $A^kx=-2^k(1,0)+3^k(1,1)=(3^k-2^k,3^k)$. At $k=2$ this gives $(5,9)$, matching two direct multiplications.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$，把初值分解为特征基组合 $x=(0,1)=-(1,0)+(1,1)$。经过 $k$ 步，$A^kx=-2^k(1,0)+3^k(1,1)=(3^k-2^k,3^k)$。取 $k=2$ 得 $(5,9)$，与直接乘两次相符。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Negative powers require an invertible matrix. A zero eigenvalue disappears after one positive step but prevents running that direction backward uniquely.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

负整数次幂要求矩阵可逆。零特征值方向走一步就被消去，也就不能唯一倒推。

</details>

<!-- site:block check -->

##### Self-check

With the same matrix, what is $A^{10}(1,0)^T$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

沿用这个矩阵，$A^{10}(1,0)^T$ 等于多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Iterate along the input’s eigendirection to avoid multiplying ten full matrices.

**Solution**

$Av=2v\Rightarrow A^{k+1}v=A(2^kv)=2^{k+1}v,\qquad v=(1,0)^T.$

The input is already an eigenvector for two. Each update doubles it, so the answer is $(2^{10},0)^T=(1024,0)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

直接沿输入所在的特征方向迭代，避免进行十次完整矩阵乘法。

**解答**

$Av=2v\Rightarrow A^{k+1}v=A(2^kv)=2^{k+1}v,\qquad v=(1,0)^T.$

输入本身就是特征值二的特征向量。每步翻倍，故结果为 $(2^{10},0)^T=(1024,0)^T$。

</details>

</details>
