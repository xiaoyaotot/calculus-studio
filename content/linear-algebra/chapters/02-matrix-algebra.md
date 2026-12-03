# Chapter 2 Matrix Algebra / 矩阵代数

[Course outline / 课程目录](../outline.md)

The columns of a matrix record the images of the standard basis vectors. This observation explains both matrix multiplication as composition and the inverse as the matrix of the inverse transformation. For a square matrix, the determinant detects invertibility. In two dimensions its absolute value is the area scale factor.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

矩阵的各列记录标准基向量的像。由此可以理解为什么矩阵乘法表示变换的复合，以及逆变换为什么由逆矩阵表示。对于方阵，行列式可用来判定可逆性。在二维情形下，其绝对值还有面积伸缩因子的几何意义。

</details>

## Topics / 本章知识点

- **2.1 Matrix Notation and Operations / 矩阵的记号与运算**
  - [Matrix dimensions, entries, and equality / 矩阵的行列数、元素与相等条件](#la-matrix-entries)
  - [Matrix addition, scalar multiplication, and matrix multiplication / 矩阵加法、数乘与乘法](#la-matrix-arithmetic)
  - [Algebraic laws of matrix operations / 矩阵的运算律](#la-matrix-laws)
- **2.2 Inverse and Transpose of Matrices / 逆矩阵与转置**
  - [The identity matrix / 单位矩阵](#la-identity)
  - [Invertible matrices and the inverse of a product / 可逆矩阵与乘积的逆矩阵](#la-inverse)
  - [Matrix transposition and the transpose of a product / 矩阵转置与乘积的转置](#la-transpose)
  - [Triangular and diagonal matrices / 三角矩阵与对角矩阵](#la-triangular-diagonal)
- **2.3 Partitioned Matrices / 分块矩阵**
  - [Matrix partitions and block dimensions / 矩阵的分块与子块的行列数](#la-block-notation)
  - [Addition and scalar multiplication of block matrices / 分块矩阵的加法与数乘](#la-block-addition)
  - [Block matrix multiplication / 分块矩阵的乘法](#la-block-product)
- **2.4 Linear Combinations of Vectors / 向量的线性组合**
  - [Matrix equations and linear combinations of columns / 矩阵方程与列向量的线性组合](#la-column-combination)
  - [Equivalent systems of linear equations / 同解线性方程组](#la-equivalent-systems)
  - [Elementary matrices and row operations / 初等矩阵与初等行变换](#la-elementary-matrix)
  - [Matrix inversion by row reduction / 矩阵求逆的初等行变换法](#la-inverse-row-reduction)
- **2.5 The Determinant of a Matrix / 行列式**
  - [The determinant in one dimension and signed scaling / 一阶行列式与有向伸缩](#la-det-one)
  - [Two-by-two determinants and oriented area / 二阶行列式与有向面积](#la-det-area)
  - [Cofactor expansion of a three-by-three determinant / 三阶行列式的代数余子式展开](#la-det-three)
  - [The permutation formula for the determinant / 行列式的排列展开式](#la-det-permutations)
- **2.6 Properties of Determinants / 行列式的性质**
  - [Invariance of the determinant under transposition / 行列式的转置不变性](#la-det-transpose)
  - [The determinant of a triangular matrix / 三角矩阵的行列式](#la-det-triangular)
  - [Determinants with a zero row or column / 含零行或零列的行列式](#la-det-zero-row)
  - [Alternation of the determinant and proportional rows or columns / 行列式的交错性与成比例的行或列](#la-det-equal-rows)
  - [Minors, cofactors, and expansion along a row or column / 余子式、代数余子式与按行或列展开](#la-laplace)
  - [Laplace expansion along several rows / 行列式按多行的拉普拉斯展开](#la-laplace-minors)
  - [Row operation and product rules for determinants / 行列式的行变换法则与乘法公式](#la-det-rules)
  - [The determinant criterion for invertibility / 矩阵可逆的行列式判据](#la-det-singular)
- **2.7 Cramer's Rule / 克拉默法则**
  - [The adjugate matrix and the formula for the inverse / 伴随矩阵与逆矩阵公式](#la-adjugate)
  - [Cramer’s rule for nonsingular linear systems / 非奇异线性方程组的克拉默法则](#la-cramer)

<a id="section-2-1"></a>

## 2.1 Matrix Notation and Operations / 矩阵的记号与运算


<a id="section-2-1-1"></a>

### 2.1.1 Matrix Notation / 矩阵的阶数、元素与相等

<a id="la-matrix-entries"></a>

#### Matrix dimensions, entries, and equality / 矩阵的行列数、元素与相等条件

<!-- site:lesson {"id":"la-matrix-entries","status":"deep","phase":1,"prerequisites":["la-augmented-matrix"],"aliases":["Read a matrix by shape, row, and column","按形状、行、列读矩阵"]} -->

<!-- site:block why -->

##### Motivation

A table gives the scores of two students in three subjects. Which index changes when you move to the next subject?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

把两位同学的三门成绩排成表。沿一位同学的成绩读下去，变化的是哪个下标？

</details>

<!-- site:block rule -->

##### Definitions and notation

In $A=(a_{ij})\in\mathbb R^{m\times n}$, $i$ selects a row and $j$ a column. Two matrices are equal when their shapes agree and every pair of corresponding entries agrees.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

写 $A=(a_{ij})\in\mathbb R^{m\times n}$ 时，$i$ 是行号，$j$ 是列号。两个矩阵相等要求形状相同，且对应位置的元素分别相等。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&0&5\\4&1&-1\end{pmatrix}$ the second row is $(4,1,-1)$ and the third column is $(5,-1)^T$. Thus $a_{23}=-1$. Keeping the indices in order distinguishes a list of scores from a list of students.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&0&5\\4&1&-1\end{pmatrix}$，第二行为 $(4,1,-1)$，第三列为 $(5,-1)^T$，故 $a_{23}=-1$。行列顺序对应两种不同的分类方式。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A row and a column containing the same numbers generally have different shapes. Addition and equality both require matching shapes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

同样几个数排成一行和排成一列，通常形状不同。矩阵加法和相等都要先检查形状。

</details>

<!-- site:block check -->

##### Self-check

If $B=(i-2j)_{2\times3}$, find $b_{12}$ and $b_{21}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

给定 $B=(i-2j)_{2\times3}$，求 $b_{12}$ 与 $b_{21}$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Substitute the first index for the row and the second for the column.

**Solution**

$$
(i,j)=(1,2)\Rightarrow i-2j=1-4,\quad (i,j)=(2,1)\Rightarrow i-2j=2-2
$$

$b_{12}=1-2\cdot2=-3$ and $b_{21}=2-2\cdot1=0$. Substituting the two indices in the opposite order changes the entry.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把第一个下标代进行号，第二个下标代进列号，分别计算。

**解答**

$$
(i,j)=(1,2)\Rightarrow i-2j=1-4,\quad (i,j)=(2,1)\Rightarrow i-2j=2-2
$$

$b_{12}=1-2\cdot2=-3$，$b_{21}=2-2\cdot1=0$。交换代入的行列下标，得到的值也变了。

</details>

</details>


<a id="section-2-1-2"></a>

### 2.1.2 Matrix Operations / 矩阵运算

<a id="la-matrix-arithmetic"></a>

#### Matrix addition, scalar multiplication, and matrix multiplication / 矩阵加法、数乘与乘法

<!-- site:lesson {"id":"la-matrix-arithmetic","status":"deep","phase":1,"prerequisites":["la-matrix-entries"],"aliases":["Add arrays and compose them by multiplication","矩阵加法、数乘与乘法"]} -->

<!-- site:block why -->

##### Motivation

Two stores have the same item list. Adding their inventories combines like entries. How would you combine quantities with a price list to get totals?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两家商店的货品按同一顺序排列，库存可以逐项相加。若要用价格表算各店总价，该怎样组合？

</details>

<!-- site:block rule -->

##### Concepts and results

Addition and scalar multiplication operate entry by entry. If $A$ is $m\times n$ and $B$ is $n\times p$, the product is $m\times p$ and $(AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}$. The summed index matches an output of one table with the corresponding input of the other.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

加法和数乘都逐项进行。若 $A$ 为 $m\times n$、$B$ 为 $n\times p$，则乘积的大小为 $m\times p$，元素满足 $(AB)_{ij}=\sum_{k=1}^n a_{ik}b_{kj}$。求和下标把两张表中指向同一项的数据配起来。

</details>

<!-- site:block steps -->

##### Worked example

Let $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ list quantities and $p=(4,5)^T$ list unit prices. The first total is $2\cdot4+1\cdot5=13$ and the second is $0\cdot4+3\cdot5=15$. Doubling all quantities doubles both totals.

$$
\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix}=\begin{pmatrix}13\\15\end{pmatrix}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令库存为 $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$，单价为 $p=(4,5)^T$。第一家总价为 $2\cdot4+1\cdot5=13$，第二家为 $0\cdot4+3\cdot5=15$。若每种库存都翻倍，两个总价也都翻倍。

$$
\begin{pmatrix}2&1\\0&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix}=\begin{pmatrix}13\\15\end{pmatrix}
$$

</details>

<!-- site:block boundary -->

##### Scope and cautions

Entrywise multiplication of two arrays computes a different operation. Equal shapes suffice for addition but the inner dimensions govern a matrix product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

两张表逐项相乘给出另一种运算。加法要求形状相同，矩阵乘法需要中间的维度相等。

</details>

<!-- site:block check -->

##### Self-check

If $A$ is $2\times3$ and $B$ is $3\times4$, give the shape of $AB$ and decide whether $BA$ exists.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $A$ 为 $2\times3$、$B$ 为 $3\times4$，求 $AB$ 的大小，并判断 $BA$ 是否有定义。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Match the left factor’s columns to the right factor’s rows for each order separately.

**Solution**

$$
(2\times3)(3\times4)\mapsto2\times4,\qquad (3\times4)(2\times3):\quad4\ne2
$$

The shared dimension is $3$, leaving $AB$ of size $2\times4$. For $BA$ the inner sizes would be $4$ and $2$, so the product is undefined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

有定义的矩阵乘积要求左因子的列数等于右因子的行数。

**解答**

$$
(2\times3)(3\times4)\mapsto2\times4,\qquad (3\times4)(2\times3):\quad4\ne2
$$

第一个乘法的中间维度同为 $3$，故 $AB$ 的形状为 $2\times4$。对于 $BA$，中间维度为 $4$ 和 $2$，无法相乘。

</details>

</details>


<a id="section-2-1-3"></a>

### 2.1.3 Algebraic Rules of Matrix Operations / 矩阵运算律

<a id="la-matrix-laws"></a>

#### Algebraic laws of matrix operations / 矩阵的运算律

<!-- site:lesson {"id":"la-matrix-laws","status":"deep","phase":1,"prerequisites":["la-matrix-arithmetic"],"aliases":["Which algebra rules survive for matrices?","矩阵运算中哪些律成立？"]} -->

<!-- site:block why -->

##### Motivation

Scale horizontal distances and shear a grid. Does changing the order move a point to the same place?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

先把水平方向拉伸，再把网格错切。交换两个操作的顺序，一个点还会落在同一位置吗？

</details>

<!-- site:block rule -->

##### Algebraic properties

With compatible dimensions, $(AB)C=A(BC)$, $A(B+C)=AB+AC$, and $(A+B)C=AC+BC$. Addition commutes. Multiplication can depend on the order, since the rightmost map acts first.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

维度相容时，$(AB)C=A(BC)$、$A(B+C)=AB+AC$、$(A+B)C=AC+BC$。矩阵加法可交换。矩阵乘法对应先执行最右边的变换，交换次序可能改变结果。

</details>

<!-- site:block steps -->

##### Worked example

Use $A=\begin{pmatrix}2&0\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$. Take $e_2=(0,1)^T$. First $B$ then $A$ gives $(2,1)^T$. The reverse order gives $(1,1)^T$. One differing input proves $AB\ne BA$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $A=\begin{pmatrix}2&0\\0&1\end{pmatrix}$、$B=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，输入 $e_2=(0,1)^T$。先用 $B$ 再用 $A$ 得 $(2,1)^T$，交换次序得 $(1,1)^T$。存在一个输入给出不同结果就证明 $AB\ne BA$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Cancellation requires a suitable inverse or an injectivity condition. A nonzero matrix can send a nonzero column to zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

矩阵消去律需要适当的逆或单射条件。非零矩阵也可能把非零列向量送到零。

</details>

<!-- site:block check -->

##### Self-check

Expand $(A+B)^2$ for square matrices. When can the middle terms be collected as $2AB$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对同阶方阵展开 $(A+B)^2$。何时能把中间两项合为 $2AB$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Distribute across both factors, preserving the order of each cross term.

**Solution**

$(A+B)(A+B)=A(A+B)+B(A+B),\qquad AB+BA=2AB\Longleftrightarrow BA=AB.$

Distributing gives $A^2+AB+BA+B^2$. The middle terms equal $2AB$ precisely when $BA=AB$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按原先次序把左右两侧分别分配，保留两个交叉项的乘法顺序。

**解答**

$(A+B)(A+B)=A(A+B)+B(A+B),\qquad AB+BA=2AB\Longleftrightarrow BA=AB.$

分配律给出 $A^2+AB+BA+B^2$。仅当 $BA=AB$，中间两项才等于 $2AB$。

</details>

</details>


<a id="section-2-2"></a>

## 2.2 Inverse and Transpose of Matrices / 逆矩阵与转置


<a id="section-2-2-1"></a>

### 2.2.1 Identity Matrix / 单位矩阵

<a id="la-identity"></a>

#### The identity matrix / 单位矩阵

<!-- site:lesson {"id":"la-identity","status":"deep","phase":1,"prerequisites":["la-matrix-arithmetic"],"aliases":["The matrix that leaves every input fixed","让所有输入保持原样的矩阵"]} -->

<!-- site:block why -->

##### Motivation

Which entries of a matrix would copy the second input coordinate into the second output without mixing in any others?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

想把第二个输入分量原样送到第二个输出位置，并排除其他分量，这一行该怎样写？

</details>

<!-- site:block rule -->

##### Definitions and notation

$I_n$ has ones on its main diagonal and zeros elsewhere. Its $j$th column is the standard basis vector $e_j$, with a one in position $j$. If $A$ has size $m\times n$, then $I_m A=A=AI_n$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

$I_n$ 的主对角线上全为一，其余位置为零。第 $j$ 列是标准基向量 $e_j$，它在位置 $j$ 取一。若 $A$ 的大小为 $m\times n$，则 $I_m A=A=AI_n$。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&-1&4\\0&3&2\end{pmatrix}$, multiplying on the right by $e_2=(0,1,0)^T$ picks its second column $(-1,3)^T$. Doing this with all three columns of $I_3$ reconstructs $A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&-1&4\\0&3&2\end{pmatrix}$，右乘 $e_2=(0,1,0)^T$ 恰好选出第二列 $(-1,3)^T$。依次对 $I_3$ 的三列这样计算，就重新得到 $A$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The left and right identities can have different sizes. A rectangular matrix with ones on a diagonal cannot fix all possible inputs and outputs in both directions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

左、右单位矩阵可能不同阶。长方形矩阵即使某条对角线上都是一，也不能在两个方向上同时充当单位阵。

</details>

<!-- site:block check -->

##### Self-check

For a $3\times2$ matrix, which identity selects its rows by left multiplication?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $3\times2$ 矩阵，要从左侧逐行取出原来的行，应用哪个单位阵？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Choose the order of the left identity from the number of rows it must select.

**Solution**

$$
\displaystyle (I_3A)_{ij}=\sum_{k=1}^3\delta_{ik}a_{kj}=a_{ij}\qquad(j=1,2)
$$

Use $I_3$. Each row of $I_3$ picks the corresponding row of the matrix, yielding all three rows unchanged.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

左乘单位阵时，根据被乘矩阵的行数选择阶数。

**解答**

$$
\displaystyle (I_3A)_{ij}=\sum_{k=1}^3\delta_{ik}a_{kj}=a_{ij}\qquad(j=1,2)
$$

用 $I_3$。$I_3$ 的每一行选出原矩阵相应的一行，三行依次排好即为原矩阵。

</details>

</details>


<a id="section-2-2-2"></a>

### 2.2.2 Matrix Inverse / 逆矩阵

<a id="la-inverse"></a>

#### Invertible matrices and the inverse of a product / 可逆矩阵与乘积的逆矩阵

<!-- site:lesson {"id":"la-inverse","status":"deep","phase":1,"prerequisites":["la-identity"],"aliases":["Undo a square matrix","怎样撤销一个方阵的作用"]} -->

<!-- site:block why -->

##### Motivation

If a shear sends $(x,y)$ to $(x+y,y)$, what information do you need to recover the original input?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

若错切把 $(x,y)$ 送到 $(x+y,y)$，要怎样用输出找回输入？

</details>

<!-- site:block rule -->

##### Concepts and results

A square matrix $A$ is invertible if there is a matrix $B$ with $AB=BA=I$. This inverse is unique and denoted $A^{-1}$. For invertible matrices, $(AB)^{-1}=B^{-1}A^{-1}$ because the last operation must be undone first.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对方阵 $A$，若存在 $B$ 满足 $AB=BA=I$，则称其可逆。逆唯一，记为 $A^{-1}$。对可逆矩阵有 $(AB)^{-1}=B^{-1}A^{-1}$，因为必须先撤销最后执行的操作。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, an output $(u,v)$ came from $(u-v,v)$. Thus $A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$. On multiplying in either order the off-diagonal entries cancel.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$，输出 $(u,v)$ 对应的输入为 $(u-v,v)$，故 $A^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}$。双向验乘，两种次序下非对角元都相消。

</details>

<!-- site:block proof -->

##### Justification

If both $B$ and $C$ are inverses of $A$, then $B=B(AC)=(BA)C=C$. Associativity allows the same triple product to identify both candidates.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

若 $B$ 和 $C$ 都是 $A$ 的逆，则 $B=B(AC)=(BA)C=C$。用结合律从两边计算同一个三因子乘积，就得到唯一性。

</details>

<!-- site:block boundary -->

##### Scope and cautions

If two distinct inputs have the same output, a reverse rule could not recover both. A repeated or proportional pair of columns in a square matrix is a warning sign.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若两个不同输入得到同一输出，逆映射就无法分辨两者。方阵中有相同列或成比例的列时，可以这样检验。

</details>

<!-- site:block check -->

##### Self-check

Can $A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ have an inverse? Find a nonzero input it loses.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$A=\begin{pmatrix}1&2\\2&4\end{pmatrix}$ 是否可逆？找一个被它消去的非零输入。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Cancel the proportional columns to obtain a nonzero vector in the null space.

**Solution**

$$
\begin{pmatrix}1&2\\2&4\end{pmatrix}\binom{-2}{1}=\binom{-2+2}{-4+4}=\binom00
$$

$A(-2,1)^T=0$. An inverse would give $(-2,1)^T=A^{-1}0=0$, a contradiction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

两列成比例时可用相反系数令其抵消，找出非零零空间向量。

**解答**

$$
\begin{pmatrix}1&2\\2&4\end{pmatrix}\binom{-2}{1}=\binom{-2+2}{-4+4}=\binom00
$$

$A(-2,1)^T=0$。若逆存在，则 $(-2,1)^T=A^{-1}0=0$，产生矛盾。

</details>

</details>


<a id="section-2-2-3"></a>

### 2.2.3 The Transpose of a Matrix / 矩阵的转置

<a id="la-transpose"></a>

#### Matrix transposition and the transpose of a product / 矩阵转置与乘积的转置

<!-- site:lesson {"id":"la-transpose","status":"deep","phase":1,"prerequisites":["la-matrix-laws"],"aliases":["Transpose a matrix and reverse a product","转置矩阵与乘积的次序"]} -->

<!-- site:block why -->

##### Motivation

Suppose a table is indexed by students first and subjects second. How can you exchange the two indexing roles?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

原表按“学生、科目”索引，怎样改为按“科目、学生”索引？

</details>

<!-- site:block rule -->

##### Concepts and results

$(A^T)_{ij}=a_{ji}$. Transposition exchanges rows and columns, distributes over addition, and satisfies $(AB)^T=B^TA^T$ and $(A^T)^T=A$. A real matrix satisfying $A^T=A$ is symmetric.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$(A^T)_{ij}=a_{ji}$。转置交换行与列，对加法可分配，并满足 $(AB)^T=B^TA^T$、$(A^T)^T=A$。满足 $A^T=A$ 的实矩阵称为对称矩阵。

</details>

<!-- site:block steps -->

##### Worked example

Take $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $b=(1,-1)^T$. Then $Ab=(-1,-1)^T$. Computing the row $b^TA^T$ subtracts row two of $A^T$ from row one and yields $(-1,-1)$, precisely $(Ab)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$、$b=(1,-1)^T$，则 $Ab=(-1,-1)^T$。计算行向量 $b^TA^T$ 时，将 $A^T$ 的第一行减去第二行，结果是 $(-1,-1)$，恰好为 $(Ab)^T$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

For rectangular factors the product in the original order after transposition may fail even the dimension test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若因子是长方形矩阵，把各因子转置后仍按原次序相乘，维度都可能无法匹配。

</details>

<!-- site:block check -->

##### Self-check

If $A$ is invertible, what is the inverse of $A^T$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $A$ 可逆，$A^T$ 的逆是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Transpose both inverse identities, reversing the factors each time.

**Solution**

$A^T(A^{-1})^T=(A^{-1}A)^T=I,\quad (A^{-1})^TA^T=(AA^{-1})^T=I.$

$(A^{-1})^T$ works. Transposing $A^{-1}A=I$ and $AA^{-1}=I$ supplies the two required products.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

转置乘积时次序反转，利用原矩阵的左右逆等式。

**解答**

$A^T(A^{-1})^T=(A^{-1}A)^T=I,\quad (A^{-1})^TA^T=(AA^{-1})^T=I.$

答案是 $(A^{-1})^T$。将 $A^{-1}A=I$ 和 $AA^{-1}=I$ 分别转置，就能验明两种次序的乘积均为单位阵。

</details>

</details>


<a id="section-2-2-4"></a>

### 2.2.4 Triangular and Diagonal Matrices / 三角矩阵与对角矩阵

<a id="la-triangular-diagonal"></a>

#### Triangular and diagonal matrices / 三角矩阵与对角矩阵

<!-- site:lesson {"id":"la-triangular-diagonal","status":"deep","phase":1,"prerequisites":["la-inverse","la-back-substitution"],"aliases":["Exploit zeros in triangular and diagonal matrices","利用三角矩阵和对角矩阵中的零"]} -->

<!-- site:block why -->

##### Motivation

If each output uses only its own input coordinate, how many multiplications are needed to apply the matrix?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

若每个输出只依赖同一位置的输入，矩阵乘法会简化成什么？

</details>

<!-- site:block rule -->

##### Concepts and results

An upper triangular matrix has zeros below the main diagonal. A lower triangular matrix has zeros above it. A diagonal matrix satisfies both patterns. A diagonal matrix is invertible precisely when every diagonal entry is nonzero, and its inverse takes their reciprocals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

上三角矩阵在主对角线下方全为零，下三角矩阵在其上方全为零。对角矩阵同时满足两种形式。对角矩阵可逆当且仅当每个对角元非零，求逆时逐个取倒数。

</details>

<!-- site:block steps -->

##### Worked example

For $D=\operatorname{diag}(2,-3,1)$, the vector $(1,2,4)$ goes to $(2,-6,4)$. Undo those three scalings with $D^{-1}=\operatorname{diag}(1/2,-1/3,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $D=\operatorname{diag}(2,-3,1)$，向量 $(1,2,4)$ 变为 $(2,-6,4)$。分别撤销三个方向的伸缩可得 $D^{-1}=\operatorname{diag}(1/2,-1/3,1)$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Off-diagonal nonzero entries in a triangular matrix couple coordinates. Taking just the reciprocals of its diagonal omits the coupling.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

三角矩阵的非对角元可以使一个输出依赖多个输入，只对它的对角元取倒数会漏掉这一部分作用。

</details>

<!-- site:block check -->

##### Self-check

For $U=\begin{pmatrix}2&1\\0&3\end{pmatrix}$, solve $Ux=(1,3)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

给定 $U=\begin{pmatrix}2&1\\0&3\end{pmatrix}$，求解 $Ux=(1,3)^T$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Solve the last row of the upper triangular system and substitute its value into the preceding row.

**Solution**

$3x_2=3,\quad 2x_1=1-x_2,\qquad U\binom01=\binom13.$

The second row gives $x_2=1$. The first becomes $2x_1+1=1$, so $x_1=0$. The off-diagonal entry contributes the term $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

上三角系统从最末一行开始，已解出的分量再代回前一行。

**解答**

$3x_2=3,\quad 2x_1=1-x_2,\qquad U\binom01=\binom13.$

第二行给出 $x_2=1$。第一行变为 $2x_1+1=1$，故 $x_1=0$。其中常数项 $1$ 来自非对角元。

</details>

</details>


<a id="section-2-3"></a>

## 2.3 Partitioned Matrices / 分块矩阵


<a id="section-2-3-1"></a>

### 2.3.1 Block Matrix Notation / 分块矩阵的记号

<a id="la-block-notation"></a>

#### Matrix partitions and block dimensions / 矩阵的分块与子块的行列数

<!-- site:lesson {"id":"la-block-notation","status":"deep","phase":1,"prerequisites":["la-matrix-entries"],"aliases":["Divide a matrix into compatible blocks","给矩阵分块并读出块的尺寸"]} -->

<!-- site:block why -->

##### Motivation

Can a large table keep two groups of rows and three groups of columns visibly separate? Place cuts between complete rows or columns.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

大表中有两类行、三类列，怎样标出分组？在整行或整列之间画分界线。

</details>

<!-- site:block rule -->

##### Definitions and notation

A partition records row heights and column widths. Block $A_{ij}$ has height from row group $i$ and width from column group $j$. Reassembling the blocks in order recovers every original entry.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

分块记录每个块行的高度和每个块列的宽度。子块 $A_{ij}$ 的高度由块行 $i$ 决定，宽度由块列 $j$ 决定。按原次序拼回即可恢复各元素。

</details>

<!-- site:block steps -->

##### Worked example

Cut a $5\times6$ matrix after row $2$ and after columns $1$ and $4$. Heights are $(2,3)$ and widths $(1,3,2)$. Block $A_{22}$ uses rows $3$ through $5$ and columns $2$ through $4$, so its shape is $3\times3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $5\times6$ 矩阵，在第 $2$ 行之后及第 $1$、$4$ 列之后分割。行高为 $(2,3)$，列宽为 $(1,3,2)$。$A_{22}$ 对应第 $3$ 至 $5$ 行与第 $2$ 至 $4$ 列，故为 $3\times3$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Block indices count groups. An entry such as $a_{22}$ counts individual rows and columns and can lie in a different block.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

分块下标数的是组。普通元素 $a_{22}$ 的下标数的是单行单列，它可能落在另一个块里。

</details>

<!-- site:block check -->

##### Self-check

For the same cuts, what size is the bottom-right block?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

沿用上例的分割，右下块有多大？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A block inherits its height from its block row and its width from its block column.

**Solution**

$\operatorname{rows}(A_{23})=3,\qquad \operatorname{cols}(A_{23})=2.$

It uses the second row group of height $3$ and third column group of width $2$, giving $3\times2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分块矩阵中，每个块的高度由块行决定、宽度由块列决定。

**解答**

$\operatorname{rows}(A_{23})=3,\qquad \operatorname{cols}(A_{23})=2.$

它占第二个块行，其高度为 $3$，又占第三个块列，宽度为 $2$，故为 $3\times2$。

</details>

</details>


<a id="section-2-3-2"></a>

### 2.3.2 Block Addition and Scalar Multiplication / 分块加法与数乘

<a id="la-block-addition"></a>

#### Addition and scalar multiplication of block matrices / 分块矩阵的加法与数乘

<!-- site:lesson {"id":"la-block-addition","status":"deep","phase":1,"prerequisites":["la-block-notation","la-matrix-arithmetic"],"aliases":["Add or scale a partitioned matrix","分块相加与逐块数乘"]} -->

<!-- site:block why -->

##### Motivation

When two tables are grouped differently, which entries represent the same positions? Align the cuts before adding blocks.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

两张同形表分组不同，哪些数才对应同一位置？按块加法之前要先对齐分界线。

</details>

<!-- site:block rule -->

##### Algebraic properties

For identical partitions, $(A+B)_{ij}=A_{ij}+B_{ij}$ in block notation, and $(cA)_{ij}=cA_{ij}$. This follows entry by entry because the two blocks cover exactly the same index rectangle.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

当两个矩阵采用相同分块，块记号下有 $(A+B)_{ij}=A_{ij}+B_{ij}$ 和 $(cA)_{ij}=cA_{ij}$。每对对应块覆盖完全相同的行列范围，因此逐项相加就得到结论。

</details>

<!-- site:block steps -->

##### Worked example

Write $A=[I_2\mid u]$, $B=[2I_2\mid v]$, $u=(1,0)^T$, $v=(-1,3)^T$. The first block of $2A+B$ is $4I_2$ and the last column is $2u+v=(1,3)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

写成 $A=[I_2\mid u]$、$B=[2I_2\mid v]$，其中 $u=(1,0)^T$、$v=(-1,3)^T$。$2A+B$ 的第一个块为 $4I_2$，末列为 $2u+v=(1,3)^T$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Two arrays may have the same full shape but incompatible cuts. Either refine both partitions or add their individual entries.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

整体形状相同，分块也可能错位。可先作共同的细分，也可先逐项相加。

</details>

<!-- site:block check -->

##### Self-check

Keeping the blocks above, what is the last column of $B-A$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

沿用上例，$B-A$ 的末列是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Subtract corresponding blocks in the specified order, starting with the column of the minuend.

**Solution**

$\binom{-1}{3}-\binom10=\binom{-1-1}{3-0}=\binom{-2}{3}.$

The last block is $v-u=(-2,3)^T$. The first block is $I_2$, a separate part of the result.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在相同分块位置做减法，尤其注意先写被减矩阵的列。

**解答**

$\binom{-1}{3}-\binom10=\binom{-1-1}{3-0}=\binom{-2}{3}.$

末块为 $v-u=(-2,3)^T$。第一块另算为 $I_2$。

</details>

</details>


<a id="section-2-3-3"></a>

### 2.3.3 Block Multiplication / 分块乘法

<a id="la-block-product"></a>

#### Block matrix multiplication / 分块矩阵的乘法

<!-- site:lesson {"id":"la-block-product","status":"deep","phase":1,"prerequisites":["la-block-addition","la-matrix-laws"],"aliases":["Match inner block boundaries in a product","对齐分块乘法的内部边界"]} -->

<!-- site:block why -->

##### Motivation

How can you multiply in pieces without losing any term of a dot product? Split the summed index in the same places in both factors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

能把一串很长的乘积求和拆开算吗？要让两个因子在求和下标的同一位置分段。

</details>

<!-- site:block rule -->

##### Algebraic properties

If the column widths of $A$ match the row heights of $B$, then $(AB)_{ij}=\sum_k A_{ik}B_{kj}$. Each product is itself a matrix product. The outer partitions determine the output blocks.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

若 $A$ 的各块列宽依次等于 $B$ 的各块行高，则 $(AB)_{ij}=\sum_k A_{ik}B_{kj}$。求和中的每个乘积仍是矩阵乘法。结果各块的外部尺寸由两个因子的外侧分块决定。

</details>

<!-- site:block steps -->

##### Worked example

Let $A=[I_2\mid u]$, $B=\begin{pmatrix}C\\v^T\end{pmatrix}$, $u=(1,2)^T$, $v=(3,0)^T$, $C=I_2$. Then $AB=C+uv^T=\begin{pmatrix}4&0\\6&1\end{pmatrix}$. The last column of the first factor contributes a whole rank-one correction.

$$
\begin{aligned}AB&=I_2+\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}3&0\end{pmatrix}\\&=\begin{pmatrix}1&0\\0&1\end{pmatrix}+\begin{pmatrix}3&0\\6&0\end{pmatrix}=\begin{pmatrix}4&0\\6&1\end{pmatrix}.\end{aligned}
$$

**Compare the values.** The bottom-left entry is 0 from the first block and 6 from the second, giving 6.

<!-- site:visual
{"id":"la-visual-block-product","lessonId":"la-block-product","kind":"block-product-inspector","mountBlock":"steps","data":{"A":[[1,0,1],[0,1,2]],"B":[[1,0],[0,1],[3,0]],"innerCuts":[2],"output":[[4,0],[6,1]]},"behavior":"选择结果的一个格子，同时框出由前两项和末项分别贡献的乘积。","staticText":{"en":"The bottom-left entry is 0 from the first block and 6 from the second, giving 6.","zh":"结果左下角来自前块的 0 和后块的 6，合计为 6。"},"a11y":{"en":"The bottom-left entry is 0 from the first block and 6 from the second, giving 6.","zh":"结果左下角来自前块的 0 和后块的 6，合计为 6。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $A=[I_2\mid u]$、$B=\begin{pmatrix}C\\v^T\end{pmatrix}$，其中 $u=(1,2)^T$、$v=(3,0)^T$、$C=I_2$。于是 $AB=C+uv^T=\begin{pmatrix}4&0\\6&1\end{pmatrix}$。第一个因子的最后一列与另一因子的最后一行相乘，给整个结果加上一个秩一矩阵。

$$
\begin{aligned}AB&=I_2+\begin{pmatrix}1\\2\end{pmatrix}\begin{pmatrix}3&0\end{pmatrix}\\&=\begin{pmatrix}1&0\\0&1\end{pmatrix}+\begin{pmatrix}3&0\\6&0\end{pmatrix}=\begin{pmatrix}4&0\\6&1\end{pmatrix}.\end{aligned}
$$

**数值对照。** 结果左下角来自前块的 0 和后块的 6，合计为 6。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Block factors have a fixed order. In particular, $uv^T$ is a matrix, whereas $v^Tu$ is a scalar.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

块因子的先后次序有意义。例如 $uv^T$ 是矩阵，而 $v^Tu$ 是标量。

</details>

<!-- site:block check -->

##### Self-check

Change $v$ in the example to $(0,1)^T$. Which column of $C$ changes?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

上例中将 $v$ 改为 $(0,1)^T$，$C$ 的哪一列会改变？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Express the block product as the original matrix plus an outer product and inspect its columns.

**Solution**

$$
uv^T=\binom12\begin{pmatrix}0&1\end{pmatrix}=\begin{pmatrix}0&1\\0&2\end{pmatrix},\quad AB=I_2+uv^T
$$

$uv^T$ has zero first column and second column $u$. Thus only the second column changes, and $AB=\begin{pmatrix}1&1\\0&3\end{pmatrix}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把分块乘积写为原矩阵加上一个外积，检查外积各列。

**解答**

$$
uv^T=\binom12\begin{pmatrix}0&1\end{pmatrix}=\begin{pmatrix}0&1\\0&2\end{pmatrix},\quad AB=I_2+uv^T
$$

$uv^T$ 第一列为零，第二列为 $u$。仅第二列改变，积为 $AB=\begin{pmatrix}1&1\\0&3\end{pmatrix}$。

</details>

</details>


<a id="section-2-4"></a>

## 2.4 Linear Combinations of Vectors / 向量的线性组合


<a id="section-2-4-1"></a>

### 2.4.1 Linear Combinations of Vectors / 用列向量表示线性组合

<a id="la-column-combination"></a>

#### Matrix equations and linear combinations of columns / 矩阵方程与列向量的线性组合

<!-- site:lesson {"id":"la-column-combination","status":"deep","phase":1,"prerequisites":["la-matrix-arithmetic"],"aliases":["Read a matrix equation as a sum of columns","把矩阵方程读成列向量的组合"]} -->

<!-- site:block why -->

##### Motivation

Which targets are reachable by mixing the columns of a matrix in arbitrary proportions?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

给定几个列向量，任意调节它们的倍数，能凑出哪些目标？

</details>

<!-- site:block rule -->

##### Concepts and results

For $A=[a_1\ \cdots\ a_n]$, the equation $Ax=b$ says $x_1a_1+\cdots+x_na_n=b$. It is solvable exactly when the target is a linear combination of the columns. The coefficients may be any real numbers.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对 $A=[a_1\ \cdots\ a_n]$，方程 $Ax=b$ 表示 $x_1a_1+\cdots+x_na_n=b$。目标能表示成各列的线性组合时，方程就有解，反之亦然。组合系数可以取任意实数。

</details>

<!-- site:block steps -->

##### Worked example

To form $b=(4,1)^T$ from $a_1=(1,1)^T$ and $a_2=(2,0)^T$, inspect the second coordinate first. It forces $x_1=1$, then the first gives $1+2x_2=4$, so $x_2=3/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

用 $a_1=(1,1)^T$、$a_2=(2,0)^T$ 凑出 $b=(4,1)^T$。第二个分量只从第一列得到，故 $x_1=1$。再看第一分量，$1+2x_2=4$，得 $x_2=3/2$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A target can admit many coefficient lists when one column can be made from the others. The target itself stays fixed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

当一列可以由其他列得到时，同一目标可能有许多种系数组合。

</details>

<!-- site:block check -->

##### Self-check

Can $(1,1)^T$ be formed from $(1,2)^T$ and $(2,4)^T$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

能用 $(1,2)^T$ 与 $(2,4)^T$ 凑出 $(1,1)^T$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write down a general linear combination and test the resulting coordinate relation on the target.

**Solution**

$a\binom12+b\binom24=\binom{a+2b}{2(a+2b)},\qquad 1\ne2(1).$

Every combination is $(s,2s)^T$ for some $s$. Taking the first coordinate to be one forces the second to be two, so the target is unreachable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

写出一般线性组合，检验目标分量是否满足它必有的比例关系。

**解答**

$a\binom12+b\binom24=\binom{a+2b}{2(a+2b)},\qquad 1\ne2(1).$

两列的任何组合都形如 $(s,2s)^T$，其中 $s$ 为实数。第一分量为一时第二分量必为二，所以到不了目标。

</details>

</details>


<a id="section-2-4-2"></a>

### 2.4.2 Equivalent Systems / 同解方程组

<a id="la-equivalent-systems"></a>

#### Equivalent systems of linear equations / 同解线性方程组

<!-- site:lesson {"id":"la-equivalent-systems","status":"deep","phase":1,"prerequisites":["la-row-operations","la-column-combination"],"aliases":["Compare systems by their complete solution sets","用完整解集判断两组方程是否同解"]} -->

<!-- site:block why -->

##### Motivation

How much can the equations change while describing exactly the same points?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

方程的外观可以改变多少，才仍然描述同一批点？

</details>

<!-- site:block rule -->

##### Concepts and results

Two systems in the same unknowns are equivalent if their solution sets coincide. A sequence of reversible row operations on the augmented array is a certificate of equivalence. Redundant equations can also be added or removed when they follow from those retained.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对同一组未知量，解集相同的方程组称为同解。对增广矩阵的一串可逆行变换可以证明同解。若某行能由其余各行推出，也可增删这一冗余约束。

</details>

<!-- site:block steps -->

##### Worked example

From $x+y=3$ and $x-y=1$, keep the first and replace the second by their sum $2x=4$. Subtracting the retained first equation from the sum recovers the old second, so there is an implication in each direction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

从 $x+y=3$ 和 $x-y=1$ 出发，保留第一式，用两式之和 $2x=4$ 替换第二式。从和式减去保留的第一式又能找回原第二式，两个方向都可推出。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Keeping only the sum may enlarge the solution set. An implication in one direction gives inclusion, while equivalence requires both directions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

只保留和式可能扩大解集。单向推出只保证包含，两边都能推出才保证同解。

</details>

<!-- site:block check -->

##### Self-check

Can you append $3x+y=7$ to the example without changing its solution set?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

上例中可以再加上 $3x+y=7$ 而保持同解吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Express the new equation as a combination of the original equations and check both inclusions of solution sets.

**Solution**

The enlarged system retains every old equation, so any new-system solution solves the old system. The following equation combination establishes the reverse inclusion.

Yes. Twice the first equation plus the second has left side $3x+y$ and right side $2\cdot3+1=7$. Every old solution satisfies the appended equation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检查新增方程是不是原方程的线性组合，并核对两方面的解集包含。

**解答**

扩充系统保留全部旧方程，所以它的解必为旧解；反向包含由下述方程组合给出。

可以。第一式的两倍加上第二式，左端是 $3x+y$，右端是 $2\cdot3+1=7$。每个旧解都会满足新增的方程。

</details>

</details>


<a id="section-2-4-3"></a>

### 2.4.3 Elementary Matrices / 初等矩阵

<a id="la-elementary-matrix"></a>

#### Elementary matrices and row operations / 初等矩阵与初等行变换

<!-- site:lesson {"id":"la-elementary-matrix","status":"deep","phase":1,"prerequisites":["la-equivalent-systems","la-identity"],"aliases":["Encode one row operation as a matrix","把一次行变换写成矩阵"]} -->

<!-- site:block why -->

##### Motivation

Can the instruction “add twice row one to row two” itself be saved as a matrix? Perform it on an identity matrix.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

能把“第二行加第一行的两倍”这条指令存成矩阵吗？先让它作用在单位阵上。

</details>

<!-- site:block rule -->

##### Definitions and notation

An elementary matrix $E$ is obtained by one elementary row operation on $I_m$. For any matrix $A$ with $m$ rows, $EA$ performs that same operation on $A$. The inverse elementary matrix undoes it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对 $I_m$ 做一次初等行变换得到初等矩阵 $E$。任取有 $m$ 行的矩阵 $A$，$EA$ 就是对 $A$ 执行同样变换的结果。相应逆初等矩阵能撤销该步。

</details>

<!-- site:block steps -->

##### Worked example

Using $E=\begin{pmatrix}1&0\\2&1\end{pmatrix}$ on $A=\begin{pmatrix}1&3\\0&4\end{pmatrix}$ gives $EA=\begin{pmatrix}1&3\\2&10\end{pmatrix}$. Replace the $2$ in $E$ by $-2$ to undo the operation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $E=\begin{pmatrix}1&0\\2&1\end{pmatrix}$、$A=\begin{pmatrix}1&3\\0&4\end{pmatrix}$，则 $EA=\begin{pmatrix}1&3\\2&10\end{pmatrix}$。把 $E$ 中的 $2$ 改为 $-2$，就得到撤销该操作的矩阵。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Left multiplication mixes rows. Right multiplication acts on columns. The order of multiple elementary operations is read from right to left in their product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

左乘组合各行，右乘作用于各列。多个操作的矩阵相乘时，最先做的操作写在最右边。

</details>

<!-- site:block check -->

##### Self-check

If you first swap two rows and then double the new first row, is the multiplier $SD$ or $DS$, with $S$ the swap and $D$ the scaling?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

先交换两行，再将新的第一行加倍。若交换矩阵为 $S$，倍乘矩阵为 $D$，左乘因子是 $SD$ 还是 $DS$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Represent each row operation by left multiplication; a later operation becomes a factor farther to the left.

**Solution**

$A_1=SA,\qquad A_2=DA_1=D(SA)=(DS)A.$

It is $DS$, since the successive states are $A$, $SA$, and $D(SA)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把每次行操作写成一次左乘，作用更晚的因子位于更左边。

**解答**

$A_1=SA,\qquad A_2=DA_1=D(SA)=(DS)A.$

是 $DS$，因为各步得到的矩阵依次为 $A$、$SA$ 和 $D(SA)$。

</details>

</details>


<a id="section-2-4-4"></a>

### 2.4.4 Finding an Inverse by Row Reduction / 用行变换求逆

<a id="la-inverse-row-reduction"></a>

#### Matrix inversion by row reduction / 矩阵求逆的初等行变换法

<!-- site:lesson {"id":"la-inverse-row-reduction","status":"deep","phase":1,"prerequisites":["la-elementary-matrix","la-inverse"],"aliases":["Find an inverse with an augmented identity","把单位阵接在右边求逆"]} -->

<!-- site:block why -->

##### Motivation

Solving $Ax=e_j$ finds one column of the inverse. How can you solve for every column in one elimination?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

解 $Ax=e_j$ 能找出逆矩阵的一列。怎样通过一次消元同时求出所有列？

</details>

<!-- site:block rule -->

##### Method and conditions

For a square matrix, reduce $[A\mid I]$ by row operations. If the left becomes $I$, the right becomes $A^{-1}$. If the left fails to have a pivot in every row and column, the matrix is singular.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方法与适用条件**

对方阵，将 $[A\mid I]$ 按行消元。左边化为 $I$ 时，右边就是 $A^{-1}$。若左边无法在每行每列都建立主元，则矩阵奇异。

</details>

<!-- site:block steps -->

##### Worked example

Use $A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$. Subtract row one from row two. On the right, row two becomes $(-1,1)$. Subtract the new row two from row one, obtaining $A^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$. Multiplying by $A$ confirms both identity columns.

$$
\left[\begin{array}{rr|rr}1&1&1&0\\1&2&0&1\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|rr}1&1&1&0\\0&1&-1&1\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|rr}1&0&2&-1\\0&1&-1&1\end{array}\right]
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $A=\begin{pmatrix}1&1\\1&2\end{pmatrix}$。第二行减第一行，右半边第二行变为 $(-1,1)$。第一行再减去新的第二行，得到 $A^{-1}=\begin{pmatrix}2&-1\\-1&1\end{pmatrix}$。乘回 $A$ 就能检验单位阵的两列。

$$
\left[\begin{array}{rr|rr}1&1&1&0\\1&2&0&1\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|rr}1&1&1&0\\0&1&-1&1\end{array}\right]\ \longrightarrow\ \left[\begin{array}{rr|rr}1&0&2&-1\\0&1&-1&1\end{array}\right]
$$

</details>

<!-- site:block proof -->

##### Why row reduction gives the inverse

Let $E_1,\ldots,E_k$ be the elementary matrices corresponding to the successive row operations. For $E=E_k\cdots E_1$, the final augmented matrix is $[EA\mid E]$. Each factor is invertible. If $EA=I_n$, then $A=E^{-1}$, so the right block equals $A^{-1}$. If the left block in echelon form has a zero row, its rank is less than $n$. Row operations preserve rank, so the original $A$ is singular.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**行变换求逆的依据**

设依次进行的行变换对应初等矩阵 $E_1,\ldots,E_k$。记 $E=E_k\cdots E_1$，最终得到的增广矩阵为 $[EA\mid E]$。各初等矩阵都可逆。若左侧为 $EA=I_n$，则 $A=E^{-1}$，右侧便是 $A^{-1}$。若左侧的阶梯形含零行，其秩小于 $n$。行变换保持秩，因此原方阵 $A$ 奇异。

</details>

<!-- site:block boundary -->

##### Scope and cautions

An operation on only the left half breaks the record of what was done. A zero row on the left cannot always be repaired by swapping it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

只对左半边动手，会使右半边漏记操作。左边出现零行时，换行也不会增加独立约束。

</details>

<!-- site:block check -->

##### Self-check

For $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$, first subtract row two from row one and then halve row one. What appears on the right?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $A=\begin{pmatrix}2&1\\0&1\end{pmatrix}$，先将第一行减去第二行，再将第一行减半。右半边变成什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Start the augmented right half as the identity and apply each row operation to both halves.

**Solution**

$$
I_2\longrightarrow\begin{pmatrix}1&-1\\0&1\end{pmatrix}\longrightarrow\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}
$$

The row subtraction gives $(1,-1)$ in the upper right row. Halving it yields $A^{-1}=\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

从增广矩阵右半边的单位阵开始，对两半同步执行同一初等行变换。

**解答**

$$
I_2\longrightarrow\begin{pmatrix}1&-1\\0&1\end{pmatrix}\longrightarrow\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}
$$

行相减后，右半边第一行为 $(1,-1)$。再减半可得 $A^{-1}=\begin{pmatrix}1/2&-1/2\\0&1\end{pmatrix}$。

</details>

</details>


<a id="section-2-5"></a>

## 2.5 The Determinant of a Matrix / 行列式


<a id="section-2-5-1"></a>

### 2.5.1 The 1 × 1 Determinant / 一阶行列式

<a id="la-det-one"></a>

#### The determinant in one dimension and signed scaling / 一阶行列式与有向伸缩

<!-- site:lesson {"id":"la-det-one","status":"deep","phase":1,"prerequisites":["la-triangular-diagonal"],"aliases":["A one-dimensional signed scale factor","一维的有向伸缩因子"]} -->

<!-- site:block why -->

##### Motivation

Multiplication by $-3$ turns a rightward unit arrow into a leftward arrow of length three. Which number records both changes?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

乘 $-3$ 后，向右的单位箭头变成长度为三、指向左边的箭头。哪个数同时记录长度变化和方向？

</details>

<!-- site:block rule -->

##### Concepts and results

The determinant of the one-by-one matrix $[a]$ is $\det[a]=a$. Its magnitude scales lengths, and its sign records orientation when $a\ne0$. This also supplies the starting value for expansion of larger determinants.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

一阶矩阵 $[a]$ 的行列式为 $\det[a]=a$。绝对值给出长度的伸缩倍率，$a\ne0$ 时其符号记录方向。这也是高阶行列式逐级展开时的起点。

</details>

<!-- site:block steps -->

##### Worked example

For $A=[-3]$ the endpoints $0$ and $2$ map to $0$ and $-6$. The length triples, the orientation reverses, and the signed scale factor is $-3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=[-3]$，端点 $0$ 和 $2$ 分别变为 $0$ 和 $-6$。长度变为三倍，方向反转，有向伸缩因子是 $-3$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The determinant is a scalar. It can be negative even though a length is always nonnegative.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

行列式是一个标量。长度总是非负，行列式则允许取负值。

</details>

<!-- site:block check -->

##### Self-check

Which scalar determinant makes every interval collapse to a point?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

哪个一阶行列式会让所有区间都压到同一个点？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test the unit interval for necessity and all inputs for sufficiency.

**Solution**

$$
T(x)=ax,\qquad T(1)-T(0)=a;\qquad a=0\Rightarrow T(x)=0\quad(\forall x)
$$

Only $a=0$ does this, because both endpoints of every interval then map to zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

取单位区间检查必要条件，再对任意输入验证充分性。

**解答**

$$
T(x)=ax,\qquad T(1)-T(0)=a;\qquad a=0\Rightarrow T(x)=0\quad(\forall x)
$$

只有 $a=0$，因为这时任一区间的两个端点都被送到零。

</details>

</details>


<a id="section-2-5-2"></a>

### 2.5.2 The 2 × 2 Determinant / 二阶行列式

<a id="la-det-area"></a>

#### Two-by-two determinants and oriented area / 二阶行列式与有向面积

<!-- site:lesson {"id":"la-det-area","status":"deep","phase":1,"prerequisites":["la-det-one","la-column-combination"],"aliases":["Read a two-by-two determinant as oriented area","把二阶行列式读作有向面积"]} -->

<!-- site:block why -->

##### Motivation

The two columns of a matrix move the unit square's edges. How much area does their parallelogram enclose, and which way do the edges turn?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

矩阵的两列是单位正方形两条边变换后的样子。它们围起多大面积？从第一条转向第二条是什么方向？

</details>

<!-- site:block rule -->

##### The determinant as signed area

Let $u=(a,c)^T$ and $v=(b,d)^T$ be the columns of a real $2\times2$ matrix $A$. In the standard orientation of the plane, $\det A=ad-bc$ is the signed area of the parallelogram determined by the ordered pair $(u,v)$. The sign is positive when the turn from $u$ to $v$ through the smaller angle is counterclockwise, and negative for a clockwise turn. The unsigned area is $|\det A|$. It is zero precisely when the two columns are linearly dependent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**行列式与有向面积**

设实二阶矩阵 $A$ 的两列分别为 $u=(a,c)^T$ 和 $v=(b,d)^T$。在具有标准定向的平面内，$\det A=ad-bc$ 是有序向量对 $(u,v)$ 所确定平行四边形的有向面积。两向量不共线时，沿较小夹角从 $u$ 逆时针转向 $v$ 取正号，顺时针取负号。通常的面积为 $|\det A|$，它等于零当且仅当两列线性相关。

</details>

<!-- site:block steps -->

##### Worked example

For columns $u=(2,1)$ and $v=(1,2)$, $\det[u\ v]=4-1=3$. Reverse the order to get $-3$. Keeping the order and changing the second edge to $v+u$ slides the top edge parallel to the bottom and preserves the area.

**Compare the values.** With the first arrow (2, 1), second arrows (1, 2), (3, 3), and (4, 2) give signed areas 3, 3, and 0.

<!-- site:visual
{"id":"la-visual-det-area","lessonId":"la-det-area","kind":"oriented-parallelogram","mountBlock":"steps","data":{"u":[2,1],"v":[1,2],"secondEndpoints":[[1,2],[3,3],[4,2]],"determinants":[3,3,0],"includeSwap":true},"behavior":"可选三个第二端点及交换两列；箭头与环绕方向同时变化；共线时报告面积零。","staticText":{"en":"With the first arrow (2, 1), second arrows (1, 2), (3, 3), and (4, 2) give signed areas 3, 3, and 0.","zh":"第一条边为 (2, 1)。第二条边依次取 (1, 2)、(3, 3)、(4, 2) 时，有向面积为 3、3、0。"},"a11y":{"en":"With the first arrow (2, 1), second arrows (1, 2), (3, 3), and (4, 2) give signed areas 3, 3, and 0.","zh":"第一条边为 (2, 1)。第二条边依次取 (1, 2)、(3, 3)、(4, 2) 时，有向面积为 3、3、0。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取列 $u=(2,1)$ 与 $v=(1,2)$，得 $\det[u\ v]=4-1=3$。交换顺序，值为 $-3$。若顺序不变，把第二条边换成 $v+u$，相当于沿底边方向平移上边，面积保持不变。

**数值对照。** 第一条边为 (2, 1)。第二条边依次取 (1, 2)、(3, 3)、(4, 2) 时，有向面积为 3、3、0。

</details>

<!-- site:block proof -->

##### Justification

Write the columns as $u=ae_1+ce_2$ and $v=be_1+de_2$. Signed area is linear in each edge with the other fixed. Parallel standard edges enclose zero, while the ordered pairs $(e_1,e_2)$ and $(e_2,e_1)$ contribute $1$ and $-1$. Expanding the four terms leaves $ad-bc$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

把两列写为 $u=ae_1+ce_2$ 与 $v=be_1+de_2$。固定一条边，有向面积对另一条边线性。平行的标准方向围成面积零，按 $(e_1,e_2)$、$(e_2,e_1)$ 的次序则分别贡献 $1$、$-1$。展开四项后只余 $ad-bc$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A negative result needs an absolute value for ordinary area. A zero result may come from two long parallel vectors.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

求通常的面积要取绝对值。即使两个向量都很长，只要平行，行列式仍可为零。

</details>

<!-- site:block check -->

##### Self-check

Let $u=(1,2)$ and $v=(3,t)$. For which $t$ does the parallelogram collapse?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

给定 $u=(1,2)$ 与 $v=(3,t)$，$t$ 取何值时平行四边形退化？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test degeneracy by the determinant of the two edge vectors.

**Solution**

$$
\displaystyle \det\begin{pmatrix}1&3\\2&t\end{pmatrix}=1\cdot t-3\cdot2,\qquad A=|t-6|
$$

Its determinant is $t-6$. At $t=6$ the second vector equals $3u$, so the whole parallelogram lies on a line.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

平行四边形退化等价于两边向量线性相关，用二维行列式检验。

**解答**

$$
\displaystyle \det\begin{pmatrix}1&3\\2&t\end{pmatrix}=1\cdot t-3\cdot2,\qquad A=|t-6|
$$

行列式为 $t-6$。取 $t=6$ 时第二个向量等于 $3u$，整个平行四边形落在一条直线上。

</details>

</details>


<a id="section-2-5-3"></a>

### 2.5.3 The 3 × 3 Determinant / 三阶行列式

<a id="la-det-three"></a>

#### Cofactor expansion of a three-by-three determinant / 三阶行列式的代数余子式展开

<!-- site:lesson {"id":"la-det-three","status":"deep","phase":1,"prerequisites":["la-det-area"],"aliases":["Expand a three-by-three determinant along a sparse row","选零多的一行计算三阶行列式"]} -->

<!-- site:block why -->

##### Motivation

When a row contains a zero, which smaller computations can you skip? Trace the signs across that row.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

一行中出现零，哪些二阶计算可以省去？先跟踪该行各位置的符号。

</details>

<!-- site:block rule -->

##### Concepts and results

For rows $(a,b,c)$, $(d,e,f)$, $(g,h,i)$, first-row expansion gives $a(ei-fh)-b(di-fg)+c(dh-eg)$. Each two-by-two determinant deletes one row and the column of its coefficient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对三行 $(a,b,c)$、$(d,e,f)$、$(g,h,i)$，沿第一行展开得 $a(ei-fh)-b(di-fg)+c(dh-eg)$。每个二阶行列式都由删去系数所在行、列得到。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&0&1\\1&3&0\\0&4&1\end{pmatrix}$, the first and third entries contribute $2(3\cdot1-0\cdot4)=6$ and $1(1\cdot4-3\cdot0)=4$. The determinant is $10$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&0&1\\1&3&0\\0&4&1\end{pmatrix}$，第一、三项的贡献分别为 $2(3\cdot1-0\cdot4)=6$ 和 $1(1\cdot4-3\cdot0)=4$。相加得行列式 $10$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The repeated-diagonal shortcut called Sarrus' rule works for order three. Extending the pattern to order four misses permutation terms.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

萨鲁斯对角线法适用于三阶。把同样的图形照搬到四阶，会漏掉排列项。

</details>

<!-- site:block check -->

##### Self-check

If the entry in the first row, third column above changes from $1$ to $-1$, what changes?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若上例第一行第三列由 $1$ 变为 $-1$，结果如何改变？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For a single-entry modification multiply its change by the corresponding cofactor.

**Solution**

$C_{13}=(-1)^{1+3}(1\cdot4-3\cdot0)=4,\qquad \Delta\det=(-1-1)4=-8.$

That cofactor remains $4$, so its contribution changes from $4$ to $-4$. The new determinant is $6-4=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

仅一项改变时，用该项的增量乘代数余子式计算行列式的改变量。

**解答**

$C_{13}=(-1)^{1+3}(1\cdot4-3\cdot0)=4,\qquad \Delta\det=(-1-1)4=-8.$

该处的代数余子式仍为 $4$，贡献从 $4$ 变为 $-4$。新行列式为 $6-4=2$。

</details>

</details>


<a id="section-2-5-4"></a>

### 2.5.4 The n × n Determinant / 一般 n 阶行列式

<a id="la-det-permutations"></a>

#### The permutation formula for the determinant / 行列式的排列展开式

<!-- site:lesson {"id":"la-det-permutations","status":"deep","phase":1,"prerequisites":["la-det-three"],"aliases":["Choose one entry from every row and every column","每行每列各取一项"]} -->

<!-- site:block why -->

##### Motivation

Why does order four require more than a few diagonal products? Count the possible assignments of distinct columns to rows.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

四阶行列式为什么用几条对角线算不完？试数每一行选择不同列的方式。

</details>

<!-- site:block rule -->

##### The permutation expansion

For a square matrix, $\det A=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{i=1}^n a_{i,\sigma(i)}$. A permutation chooses each column once. Its sign is $(-1)^k$, where $k$ counts inversions in the chosen column list.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**排列展开公式**

对方阵有 $\det A=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)\prod_{i=1}^n a_{i,\sigma(i)}$。排列使每列恰好被取一次。该项的符号为 $(-1)^k$，其中 $k$ 是所选列号序列的逆序数。

</details>

<!-- site:block steps -->

##### Worked example

For four rows the column list $(2,1,3,4)$ contributes $-a_{12}a_{21}a_{33}a_{44}$ because only $2,1$ is out of order. A diagonal matrix leaves only the identity assignment, giving the product of its diagonal entries.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

四行选择列号 $(2,1,3,4)$ 时，仅 $2,1$ 构成逆序，故贡献 $-a_{12}a_{21}a_{33}a_{44}$。对角矩阵只有按原顺序选择才可能得到非零项，结果就是对角元乘积。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A product taking two entries from the same column cannot appear even if those entries are nonzero. Expanding all $n!$ terms is usually an inefficient numerical method.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

同一列取了两次的乘积不能出现在展开式中，即使相关元素都非零。实际计算时逐一展开 $n!$ 项往往很费力。

</details>

<!-- site:block check -->

##### Self-check

What sign belongs to the column order $(3,1,2)$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

列号顺序 $(3,1,2)$ 对应的项是什么符号？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Count pairs in which a larger column index precedes a smaller one.

**Solution**

$$
\sigma=(3,1,2),\quad \operatorname{sgn}(\sigma)a_{13}a_{21}a_{32}=+a_{13}a_{21}a_{32}
$$

There are two inversions, $(3,1)$ and $(3,2)$. The sign is $(-1)^2=+1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按较大列号是否排在较小列号之前来数逆序。

**解答**

$$
\sigma=(3,1,2),\quad \operatorname{sgn}(\sigma)a_{13}a_{21}a_{32}=+a_{13}a_{21}a_{32}
$$

有 $(3,1)$ 和 $(3,2)$ 两个逆序，符号为 $(-1)^2=+1$。

</details>

</details>


<a id="section-2-6"></a>

## 2.6 Properties of Determinants / 行列式的性质


<a id="section-2-6-1"></a>

### 2.6.1 The Determinant of a Transpose / 转置的行列式

<a id="la-det-transpose"></a>

#### Invariance of the determinant under transposition / 行列式的转置不变性

<!-- site:lesson {"id":"la-det-transpose","status":"deep","phase":1,"prerequisites":["la-det-permutations","la-transpose"],"aliases":["Why transposition preserves the determinant","转置为什么不改变行列式"]} -->

<!-- site:block why -->

##### Motivation

Does making the rows into columns change a signed sum that already uses every row and every column exactly once?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

每项本来就恰好取遍各行各列，把行、列互换会改变整个有符号和吗？

</details>

<!-- site:block rule -->

##### Algebraic properties

For every square matrix, $\det(A^T)=\det A$. Any determinant statement about rows can therefore be translated into a corresponding statement about columns.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

对每个方阵都有 $\det(A^T)=\det A$。于是关于行的行列式性质，也可以转为关于列的性质。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&4\\2&3\end{pmatrix}$ the products are $1\cdot3$ and $4\cdot2$. Transposition gives the same diagonal product and reverses the factors of the other. Both answers are $-5$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&4\\2&3\end{pmatrix}$，两项的乘积为 $1\cdot3$、$4\cdot2$。转置保留第一项，第二项的两个因数互换，故两次结果都是 $-5$。

</details>

<!-- site:block proof -->

##### Justification

In a selected permutation term, the pairs $(i,\sigma(i))$ change places to $(\sigma(i),i)$. These pairs describe the inverse permutation, which has the same sign. Pairing terms proves the equality for all orders.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

某排列项的下标对 $(i,\sigma(i))$ 交换为 $(\sigma(i),i)$，正好对应逆排列。逆排列与原排列同号。这样把每项一一配对，便证明了任意阶的结论。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Keeping the determinant fixed does not force the entries or the matrix to be fixed. Many different matrices give the same scalar.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

行列式相同并不限制矩阵的各元素相同。不同矩阵可以给出同一个数。

</details>

<!-- site:block check -->

##### Self-check

If swapping two rows negates the determinant, what does swapping two columns do?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

已知交换两行使行列式变号，交换两列会怎样？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Convert a column swap into a row swap by transposition and use invariance under transpose.

**Solution**

Let $S$ be the corresponding column-swap matrix and set $B=AS$. Then $B^T=S^TA^T$ exchanges the corresponding two rows of $A^T$.

Transpose, exchange the corresponding rows, and transpose back. Only the middle step changes the determinant, so the sign reverses.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用转置把换列转成换行，再应用行列式转置不变性。

**解答**

设 $S$ 为交换这两列的置换矩阵，$B=AS$，则 $B^T=S^TA^T$ 正好交换了 $A^T$ 的相应两行。

先转置，再交换对应的两行，最后转置回来。只有中间一步改变行列式，所以结果变号。

</details>

</details>


<a id="section-2-6-2"></a>

### 2.6.2 Determinants of Triangular Matrices / 三角矩阵的行列式

<a id="la-det-triangular"></a>

#### The determinant of a triangular matrix / 三角矩阵的行列式

<!-- site:lesson {"id":"la-det-triangular","status":"deep","phase":1,"prerequisites":["la-det-permutations","la-triangular-diagonal"],"aliases":["Multiply the diagonal of a triangular matrix","三角矩阵的行列式为什么只看对角线"]} -->

<!-- site:block why -->

##### Motivation

The entries above a triangular matrix's diagonal can be enormous. Can they change its determinant while the diagonal stays fixed?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

上三角矩阵在主对角线上方的元素可以很大。固定对角元，只改变上方的数，行列式会变吗？

</details>

<!-- site:block rule -->

##### Algebraic properties

For any upper or lower triangular matrix, $\det T=\prod_i t_{ii}$. In an upper triangular matrix, expansion down the first column gives the first diagonal entry times a smaller upper triangular determinant. Repeat to obtain the product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

对任意上三角或下三角矩阵，$\det T=\prod_i t_{ii}$。上三角矩阵可沿第一列展开，得到第一个对角元乘一个较小的上三角行列式。反复展开即得乘积公式。

</details>

<!-- site:block steps -->

##### Worked example

For $T=\begin{pmatrix}2&99&-5\\0&-1&7\\0&0&3\end{pmatrix}$ the determinant is $2(-1)3=-6$. Replacing $99$ by zero keeps the same answer.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $T=\begin{pmatrix}2&99&-5\\0&-1&7\\0&0&3\end{pmatrix}$，行列式为 $2(-1)3=-6$。把 $99$ 换成零，结果相同。

</details>

<!-- site:block boundary -->

##### Scope and cautions

If you first triangularize by row operations, track the signs of swaps and factors from row scaling. The triangular product belongs to the transformed matrix.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

若先用行变换化为三角形，需要跟踪换行符号与倍乘因子。对角元乘积直接计算的是变换后的行列式。

</details>

<!-- site:block check -->

##### Self-check

A triangular matrix has diagonal $(2,0,8)$ and several nonzero off-diagonal entries. Could it be invertible?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

某三角矩阵的对角元是 $(2,0,8)$，非对角位置也有一些非零元。它可能可逆吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For a triangular matrix multiply the diagonal entries and apply the invertibility criterion.

**Solution**

$$
\det T=\prod_{i=1}^3t_{ii}=0,\qquad TT^{-1}=I\ \Longrightarrow\ (\det T)(\det T^{-1})=1
$$

Its determinant is $2\cdot0\cdot8=0$. Such a triangular matrix loses a pivot and is singular.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对三角矩阵只需沿主对角线取积，再用可逆性判据。

**解答**

$$
\det T=\prod_{i=1}^3t_{ii}=0,\qquad TT^{-1}=I\ \Longrightarrow\ (\det T)(\det T^{-1})=1
$$

行列式为 $2\cdot0\cdot8=0$。这种三角矩阵缺少主元，因而奇异。

</details>

</details>


<a id="section-2-6-3"></a>

### 2.6.3 A Zero Row or Column / 含零行或零列的行列式

<a id="la-det-zero-row"></a>

#### Determinants with a zero row or column / 含零行或零列的行列式

<!-- site:lesson {"id":"la-det-zero-row","status":"deep","phase":1,"prerequisites":["la-det-permutations","la-det-transpose"],"aliases":["Detect a zero row or column","识别零行、零列的影响"]} -->

<!-- site:block why -->

##### Motivation

If one output coordinate is always zero, can a square matrix fill the whole output space?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

某个输出分量恒为零，一个方阵还能覆盖整个输出空间吗？

</details>

<!-- site:block rule -->

##### Algebraic properties

A square matrix with a zero row or zero column has determinant zero. Every term in the permutation formula includes one entry from that row or column, so every term vanishes.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

方阵有一行或一列全零时，行列式为零。排列公式中的每一项都从该行或该列取一个元素，因此各项全为零。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&2&3\\0&0&0\\4&5&9\end{pmatrix}$ every output has zero second coordinate. Expanding along the second row yields three zero contributions immediately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&2&3\\0&0&0\\4&5&9\end{pmatrix}$，任意输出的第二分量都为零。沿第二行展开，三项都直接为零。

</details>

<!-- site:block boundary -->

##### Scope and cautions

One zero entry is insufficient. The identity matrix has many zero entries and determinant one. A zero determinant can also occur with no zero entries.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

单个零元素不足以作出判断，单位阵有许多零，但行列式为一。所有元素都非零也可能得到零行列式。

</details>

<!-- site:block check -->

##### Self-check

Give a two-by-two matrix with all entries nonzero and determinant zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

写出一个各元素均非零、行列式却为零的二阶矩阵。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Choose a row without zeros and make the other row a nonzero multiple of it.

**Solution**

$$
\det\begin{pmatrix}a&b\\ka&kb\end{pmatrix}=akb-bka=0,\qquad a,b,k\ne0
$$

$\begin{pmatrix}1&2\\2&4\end{pmatrix}$ works because $1\cdot4-2\cdot2=0$. Its second row repeats the same constraint at twice the scale.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

选取全部非零的一行，再用它的非零倍数作为另一行。

**解答**

$$
\det\begin{pmatrix}a&b\\ka&kb\end{pmatrix}=akb-bka=0,\qquad a,b,k\ne0
$$

例如 $\begin{pmatrix}1&2\\2&4\end{pmatrix}$，因为 $1\cdot4-2\cdot2=0$。第二行只把第一行的约束放大了两倍。

</details>

</details>


<a id="section-2-6-4"></a>

### 2.6.4 Identical Rows or Columns / 含相同行或列的行列式

<a id="la-det-equal-rows"></a>

#### Alternation of the determinant and proportional rows or columns / 行列式的交错性与成比例的行或列

<!-- site:lesson {"id":"la-det-equal-rows","status":"deep","phase":1,"prerequisites":["la-det-zero-row"],"aliases":["Recognize repeated or proportional rows","识别重复或成比例的行列"]} -->

<!-- site:block why -->

##### Motivation

Two rows describe the same measurement. What becomes of a signed volume when exchanging them leaves the matrix unchanged?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

若两行记录同一个测量结果，互换两行后矩阵形状不变，有向体积会怎样？

</details>

<!-- site:block rule -->

##### Algebraic properties

A determinant is alternating in its rows and in its columns. Swapping two changes its sign. With two equal rows the same number must equal its negative, hence is zero over the reals. Proportional rows give zero as well.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

行列式对行和列都具有交错性。交换两行会变号。若两行相同，同一个实数就等于自己的相反数，只能为零。两行成比例时行列式也为零。

</details>

<!-- site:block steps -->

##### Worked example

In $\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$ the second row doubles the first. Removing twice the first row from the second produces a zero row and exposes the lost constraint.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $\begin{pmatrix}1&2&3\\2&4&6\\0&1&1\end{pmatrix}$ 中，第二行是第一行的两倍。第二行减去第一行的两倍后出现零行，约束重复一目了然。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A repeated **entry** does not imply repeated rows. Linear dependence can also involve three rows without any pair being proportional.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

两个位置数值相同不能推出整行重复。三行也可能线性相关，即使其中任何两行都不成比例。

</details>

<!-- site:block check -->

##### Self-check

What if the third row is the sum of two different, nonproportional rows?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若第三行等于前两行之和，而前两行并不成比例，行列式为多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use determinant-preserving row additions to obtain a zero row.

**Solution**

$R_3\leftarrow R_3-R_1=R_2,\qquad R_3\leftarrow R_3-R_2=0.$

Subtract each of the first two rows from the third in turn. Row addition preserves the determinant and leaves a zero row. Thus the original determinant is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用不改变行列式的行加法产生零行。

**解答**

$R_3\leftarrow R_3-R_1=R_2,\qquad R_3\leftarrow R_3-R_2=0.$

从第三行先后减去前两行，各次加减都保持行列式，最后得到零行，故原行列式为零。

</details>

</details>


<a id="section-2-6-5"></a>

### 2.6.5 Laplace Expansion by Minors / 用子式作拉普拉斯展开 （教材标星）

<a id="la-laplace"></a>

#### Minors, cofactors, and expansion along a row or column / 余子式、代数余子式与按行或列展开

<!-- site:lesson {"id":"la-laplace","status":"deep","phase":1,"prerequisites":["la-det-three","la-det-transpose"],"aliases":["Compute a cofactor and expand along a chosen row","计算代数余子式并按行或列展开"]} -->

<!-- site:block why -->

##### Motivation

A matrix contains a row with only one nonzero entry. Which smaller determinant controls the whole answer?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

某一行只有一个非零元，整个行列式由哪个较小的行列式决定？

</details>

<!-- site:block rule -->

##### Cofactor expansion

Delete row $i$ and column $j$ to form minor $M_{ij}$. The cofactor is $C_{ij}=(-1)^{i+j}M_{ij}$. Expanding along a fixed row gives $\det A=\sum_j a_{ij}C_{ij}$, and expansion along a fixed column sums over $i$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数余子式展开**

删除第 $i$ 行、第 $j$ 列，所得子阵的行列式称为余子式 $M_{ij}$。代数余子式为 $C_{ij}=(-1)^{i+j}M_{ij}$。固定一行，展开为 $\det A=\sum_j a_{ij}C_{ij}$。固定一列则对 $i$ 求和。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&3&2\\0&0&4\\2&1&0\end{pmatrix}$, expand along row two. The entry $4$ lies at $(2,3)$, with minor $1\cdot1-3\cdot2=-5$ and cofactor $5$. The determinant equals $20$.

$$
\det A=4(-1)^{2+3}\begin{vmatrix}1&3\\2&1\end{vmatrix}=4(-1)(-5)=20
$$

**Compare the values.** At row 2, column 3, the minor is −5 and the cofactor is 5. Multiplication by 4 contributes 20.

<!-- site:visual
{"id":"la-visual-laplace","lessonId":"la-laplace","kind":"cofactor-grid","mountBlock":"steps","data":{"matrix":[[1,3,2],[0,0,4],[2,1,0]],"initialEntry":[2,3],"indexBase":1,"minor":-5,"cofactor":5,"term":20},"behavior":"键盘选择任一格，同时标出要删除的行、列、棋盘符号和该项数值；高亮选中行的展开。","staticText":{"en":"At row 2, column 3, the minor is −5 and the cofactor is 5. Multiplication by 4 contributes 20.","zh":"第 2 行第 3 列的余子式为 −5，代数余子式为 5，乘元素 4 对整行贡献 20。"},"a11y":{"en":"At row 2, column 3, the minor is −5 and the cofactor is 5. Multiplication by 4 contributes 20.","zh":"第 2 行第 3 列的余子式为 −5，代数余子式为 5，乘元素 4 对整行贡献 20。"}}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&3&2\\0&0&4\\2&1&0\end{pmatrix}$，沿第二行展开。元素 $4$ 位于 $(2,3)$，其余子式为 $1\cdot1-3\cdot2=-5$，代数余子式为 $5$。故行列式为 $20$。

$$
\det A=4(-1)^{2+3}\begin{vmatrix}1&3\\2&1\end{vmatrix}=4(-1)(-5)=20
$$

**数值对照。** 第 2 行第 3 列的余子式为 −5，代数余子式为 5，乘元素 4 对整行贡献 20。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The checkerboard sign depends on the original row and column. Deleting the row but the wrong column can produce a plausible number with the wrong meaning.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

棋盘符号由原来的行、列号决定。划去所在行以后，还须检查划去的是否是该元素所在的列。

</details>

<!-- site:block check -->

##### Self-check

In the example move the lone entry from $(2,3)$ to $(2,2)$, leaving the other rows fixed. What is the new determinant?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

把例子中第二行唯一非零元从 $(2,3)$ 移到 $(2,2)$，其余两行不变。新行列式是多少？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Expand along the sparse second row and recompute the sign and minor at the new position.

**Solution**

$\det A=4(-1)^{2+2}(1\cdot0-2\cdot2)=4(-4).$

The minor is $\det\begin{pmatrix}1&2\\2&0\end{pmatrix}=-4$, and the sign is positive. Multiplying by $4$ gives $-16$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

按只有一个非零元的第二行展开，重算新位置的符号和余子式。

**解答**

$\det A=4(-1)^{2+2}(1\cdot0-2\cdot2)=4(-4).$

新的余子式为 $\det\begin{pmatrix}1&2\\2&0\end{pmatrix}=-4$，符号为正。乘 $4$ 得 $-16$。

</details>

</details>

<a id="la-laplace-minors"></a>

#### Laplace expansion along several rows / 行列式按多行的拉普拉斯展开

<!-- site:lesson {"id":"la-laplace-minors","status":"deep","phase":1,"prerequisites":["la-laplace","la-det-permutations"],"aliases":["Expand along several fixed rows","固定多行的拉普拉斯展开"]} -->

<!-- site:block why -->

##### Motivation

Can an entire pair of rows be handled at once? Choose the columns used by those rows, then give all remaining columns to the complementary rows.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

能一次处理两行吗？先选定这两行使用的列，其余列就必须交给剩下的行。

</details>

<!-- site:block rule -->

##### Concepts and results

Fix a set $I$ of $k$ row indices, numbered from one. Sum over all $k$-column sets $J$ in increasing order. Each term is $(-1)^{\sum I+\sum J}\det A_{I,J}\det A_{I^c,J^c}$. Their sum is $\det A$. For $k=1$ this is ordinary cofactor expansion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

固定由 $k$ 个行号组成的集合 $I$，行列下标从一计。依次取所有含 $k$ 列的集合 $J$，子阵内部行列均保持原顺序。每项为 $(-1)^{\sum I+\sum J}\det A_{I,J}\det A_{I^c,J^c}$，各项之和即 $\det A$。$k=1$ 时退化为按一行展开。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}1&0&0&2\\0&3&0&0\\0&0&4&1\\0&0&0&5\end{pmatrix}$ take the top two rows. Choosing $J=\{1,2\}$ gives two minors $3$ and $20$ with positive sign. Choosing $\{2,4\}$ gives a nonzero top minor but a zero complementary minor. All other top minors vanish, so the answer is $60$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}1&0&0&2\\0&3&0&0\\0&0&4&1\\0&0&0&5\end{pmatrix}$ 固定前两行。选 $J=\{1,2\}$ 时，两子式为 $3$、$20$，符号为正。选 $\{2,4\}$ 时上方子式非零，但互补子式为零。其余上方子式全为零，故结果是 $60$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Every selected column must be omitted from the complementary minor. Reusing a column counts terms that a determinant cannot contain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

补子式必须删去选中的所有列。若一列被用两次，得到的项不属于行列式展开。

</details>

<!-- site:block check -->

##### Self-check

For $I=\{1,3\}$ and $J=\{2,4\}$ in order four, find the sign and the complementary rows and columns.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

四阶展开中，若 $I=\{1,3\}$、$J=\{2,4\}$，符号是什么？互补行列是哪几行、哪几列？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the sum of the selected indices for the sign and take complements in the full index set.

**Solution**

$$
(-1)^{\sum I+\sum J}=(-1)^{4+6},\qquad I^c=\{1,2,3,4\}\setminus I,\quad J^c=\{1,2,3,4\}\setminus J
$$

The exponent is $1+3+2+4=10$, so the sign is positive. Use rows $\{2,4\}$ and columns $\{1,3\}$ for the complementary minor.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用选定行列指标之和计算符号，再从全集删去选定指标。

**解答**

$$
(-1)^{\sum I+\sum J}=(-1)^{4+6},\qquad I^c=\{1,2,3,4\}\setminus I,\quad J^c=\{1,2,3,4\}\setminus J
$$

指数为 $1+3+2+4=10$，符号为正。互补子式取行 $\{2,4\}$ 与列 $\{1,3\}$。

</details>

</details>


<a id="section-2-6-6"></a>

### 2.6.6 Algebraic Rules of Determinants / 行列式的运算规则

<a id="la-det-rules"></a>

#### Row operation and product rules for determinants / 行列式的行变换法则与乘法公式

<!-- site:lesson {"id":"la-det-rules","status":"deep","phase":1,"prerequisites":["la-laplace","la-det-triangular"],"aliases":["Keep a determinant ledger during elimination","消元时跟踪行列式的变化"]} -->

<!-- site:block why -->

##### Motivation

How can you get to a triangular matrix quickly and still recover the original determinant? Write down the effect of each row operation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

如何快速消到三角形，同时保留原行列式的值？每做一次操作就记录它带来的因子。

</details>

<!-- site:block rule -->

##### Algebraic properties

A row swap multiplies the determinant by $-1$. Scaling a row by $c$ multiplies it by $c$. Adding a multiple of a different row preserves it. For square matrices of the same size $\det(AB)=\det A\det B$, so $\det(A^{-1})=1/\det A$ when the inverse exists.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

换两行乘 $-1$，一行乘 $c$ 会使行列式也乘 $c$，给一行加另一行的倍数则保持原值。对同阶方阵有 $\det(AB)=\det A\det B$，因此可逆时 $\det(A^{-1})=1/\det A$。

</details>

<!-- site:block steps -->

##### Worked example

Use $A=\begin{pmatrix}0&2&1\\1&0&3\\0&4&5\end{pmatrix}$. Swap rows one and two, then subtract twice row two from row three. The resulting diagonal is $(1,2,3)$, with product $6$. Exactly one swap was made, so $\det A=-6$.

$$
\begin{pmatrix}0&2&1\\1&0&3\\0&4&5\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}1&0&3\\0&2&1\\0&0&3\end{pmatrix}
$$

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}0&2&1\\1&0&3\\0&4&5\end{pmatrix}$，先交换第一、二行，再将第三行减去新第二行的两倍。所得对角线为 $(1,2,3)$，乘积为 $6$。共换行一次，故 $\det A=-6$。

$$
\begin{pmatrix}0&2&1\\1&0&3\\0&4&5\end{pmatrix}\ \longrightarrow\ \begin{pmatrix}1&0&3\\0&2&1\\0&0&3\end{pmatrix}
$$

</details>

<!-- site:block proof -->

##### Justification

When adding $cR_j$ to a different row $R_i$, linearity in that row splits the new determinant into the old one plus $c$ times a determinant with two identical rows. The extra term is zero. The same reasoning shows directly why scaling just one row contributes one scalar factor.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

把 $cR_j$ 加到另一行 $R_i$ 时，行列式对该行的线性使结果分成两项。第一项是原行列式，第二项是 $c$ 乘一个有两行相同的行列式，故第二项为零。只把一行乘常数时，同样的线性会提出一个常数因子。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Scaling an entire $n\times n$ matrix scales every row, hence $\det(cA)=c^n\det A$. The determinant is linear in one row with the others fixed. In general $\det(A+B)$ cannot be obtained by adding two determinants.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

把整个 $n\times n$ 矩阵乘常数，相当于每行都乘，故 $\det(cA)=c^n\det A$。行列式只有在其余行固定时才对某一行线性。一般的 $\det(A+B)$ 无法由两个行列式直接相加得到。

</details>

<!-- site:block check -->

##### Self-check

For order three and $\det A=5$, find $\det(2A^T A)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\det A=5$，且矩阵为三阶，求 $\det(2A^T A)$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Extract a factor of two from each of the three rows and expand the determinant of the product.

**Solution**

$\det(2A^TA)=2\cdot2\cdot2\ \det(A^T)\det A,\qquad \det(A^T)=5.$

Use scaling, transposition, and multiplication in that order. The value is $2^3\det(A^T)\det A=8\cdot25=200$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

三阶矩阵每一行都提取一个因子二，然后拆开矩阵乘积的行列式。

**解答**

$\det(2A^TA)=2\cdot2\cdot2\ \det(A^T)\det A,\qquad \det(A^T)=5.$

依次使用整体数乘、转置与乘积公式，可得 $2^3\det(A^T)\det A=8\cdot25=200$。

</details>

</details>


<a id="section-2-6-7"></a>

### 2.6.7 Determinant and Singularity of a Matrix / 行列式与奇异性

<a id="la-det-singular"></a>

#### The determinant criterion for invertibility / 矩阵可逆的行列式判据

<!-- site:lesson {"id":"la-det-singular","status":"deep","phase":1,"prerequisites":["la-det-rules","la-inverse-row-reduction"],"aliases":["Use a determinant to test invertibility","用行列式检验可逆性"]} -->

<!-- site:block why -->

##### Motivation

For which parameter values does a matrix stop distinguishing all inputs? Follow its determinant to the exceptional values.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

参数取什么值时，矩阵会无法区分不同输入？令行列式等于零，找出这些例外值。

</details>

<!-- site:block rule -->

##### Determinant criterion for invertibility

Let $A$ be a real $n\times n$ matrix. Row interchanges and nonzero row scalings multiply its determinant by nonzero factors. Adding a multiple of one row to another preserves the determinant. In echelon form the matrix is upper triangular, so its determinant is the product of the diagonal entries. This product is nonzero exactly when there are $n$ pivots. Thus $\det A\ne0$, $\operatorname{rank} A=n$, invertibility of $A$, and $\ker A=\{0\}$ are equivalent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**方阵可逆的行列式判据**

设 $A$ 是 $n$ 阶实方阵。换行和用非零常数乘一行会使行列式乘上非零因子，给一行加另一行的倍数则保持行列式。方阵的行阶梯形是上三角矩阵，其行列式等于对角元之积。该乘积非零当且仅当有 $n$ 个主元。因此下列四个条件等价，即 $\det A\ne0$、$\operatorname{rank}A=n$、$A$ 可逆、$\ker A=\{0\}$。

</details>

<!-- site:block steps -->

##### Worked example

For $A_t=\begin{pmatrix}1&1\\1&t\end{pmatrix}$, $\det A_t=t-1$. At $t=1$ the columns coincide and $(1,-1)^T$ goes to zero. At every other value each right-hand side has exactly one preimage.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A_t=\begin{pmatrix}1&1\\1&t\end{pmatrix}$，有 $\det A_t=t-1$。当 $t=1$，两列重合，$(1,-1)^T$ 被送到零。其余取值下，每个右端都有且仅有一个原像。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A singular coefficient matrix tells you uniqueness has failed. Whether a particular nonhomogeneous system has no solutions or many still depends on its right-hand side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

系数方阵奇异时，唯一解的可能性已被排除。具体是无解还是有无穷多解，还要看右端。

</details>

<!-- site:block check -->

##### Self-check

At $t=1$, compare right-hand sides $(2,2)^T$ and $(2,3)^T$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

取 $t=1$，分别使用右端 $(2,2)^T$ 与 $(2,3)^T$，结果如何？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

With identical coefficient rows, the reduced right-hand side distinguishes a redundant equation from a contradiction.

**Solution**

$$
R_2-R_1=(0,0\mid b_2-b_1),\qquad b_2=b_1=2\Rightarrow (x,y)=(t,2-t)
$$

Both equations have left side $x+y$. The first target repeats $x+y=2$, giving a line of solutions. The second asks for two different totals for the same quantity, so it is inconsistent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

系数行相同，消元后出现的常数决定两式是重复还是矛盾。

**解答**

$$
R_2-R_1=(0,0\mid b_2-b_1),\qquad b_2=b_1=2\Rightarrow (x,y)=(t,2-t)
$$

两式左端都是 $x+y$。第一个右端重复 $x+y=2$，有一条解直线。第二个右端要求同一数量同时取两个不同的值，故无解。

</details>

</details>


<a id="section-2-7"></a>

## 2.7 Cramer's Rule / 克拉默法则


<a id="section-2-7-1"></a>

### 2.7.1 The Classical Adjugate / 伴随矩阵

<a id="la-adjugate"></a>

#### The adjugate matrix and the formula for the inverse / 伴随矩阵与逆矩阵公式

<!-- site:lesson {"id":"la-adjugate","status":"deep","phase":1,"prerequisites":["la-laplace","la-det-singular"],"aliases":["Build an inverse from cofactors","从代数余子式构造伴随矩阵"]} -->

<!-- site:block why -->

##### Motivation

Why are cofactors transposed when they are assembled into an inverse formula? Examine what each row-column product must select.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

用代数余子式构造逆时，为什么还要转置一次？观察矩阵乘法中每一行与哪一列配对。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

The classical adjugate is $\operatorname{adj}(A)=(C_{ij})^T$. It satisfies $A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I$. Thus $A^{-1}=\operatorname{adj}(A)/\det A$ when $\det A\ne0$. The textbook heading uses “adjoint” in this classical sense.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

经典伴随矩阵为 $\operatorname{adj}(A)=(C_{ij})^T$，满足 $A\operatorname{adj}(A)=\operatorname{adj}(A)A=(\det A)I$。因此，当 $\det A\ne0$ 时有 $A^{-1}=\operatorname{adj}(A)/\det A$。此处目录中的 adjoint 指经典伴随矩阵。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\begin{pmatrix}2&1\\3&4\end{pmatrix}$ the cofactor array is $\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$. Transpose it to get $\operatorname{adj}(A)=\begin{pmatrix}4&-1\\-3&2\end{pmatrix}$. The product with $A$ is $5I$, so divide the adjugate by $5$ to obtain the inverse.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\begin{pmatrix}2&1\\3&4\end{pmatrix}$，代数余子式阵为 $\begin{pmatrix}4&-3\\-1&2\end{pmatrix}$，转置得 $\operatorname{adj}(A)=\begin{pmatrix}4&-1\\-3&2\end{pmatrix}$。与 $A$ 相乘得 $5I$，故再除以 $5$ 即得逆矩阵。

</details>

<!-- site:block proof -->

##### Justification

Diagonal entries of the product expand the original determinant. An off-diagonal entry expands a determinant in which one row has been copied over another, so that entry is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

乘积的对角元是沿某一行展开原行列式。非对角元则相当于把一行复制到另一行后再展开，因有重复行，值为零。

</details>

<!-- site:block boundary -->

##### Scope and cautions

The adjugate exists for a singular matrix too. Division by its determinant is then unavailable. The conjugate transpose used for inner products is another operation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

奇异矩阵也有经典伴随矩阵，只是不能除以它的行列式。内积理论里出现的共轭转置是另一个运算。

</details>

<!-- site:block check -->

##### Self-check

For $A=\operatorname{diag}(2,0)$ find the adjugate and check the product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $A=\operatorname{diag}(2,0)$ 求经典伴随矩阵，并检查乘积。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Transpose the cofactor matrix; the adjugate identity can be checked even for a singular matrix.

**Solution**

$$
\begin{gathered}
\operatorname{adj}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\\
A\operatorname{adj}A=\operatorname{diag}(2\cdot0,0\cdot2)
\end{gathered}
$$

$\operatorname{adj}(A)=\operatorname{diag}(0,2)$. Their product is the zero matrix, as required by $\det A=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先取代数余子式再转置；对奇异矩阵也能直接检验伴随恒等式。

**解答**

$$
\begin{gathered}
\operatorname{adj}\begin{pmatrix}a&b\\c&d\end{pmatrix}=\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\\
A\operatorname{adj}A=\operatorname{diag}(2\cdot0,0\cdot2)
\end{gathered}
$$

$\operatorname{adj}(A)=\operatorname{diag}(0,2)$。两者乘积为零矩阵，与 $\det A=0$ 相符。

</details>

</details>


<a id="section-2-7-2"></a>

### 2.7.2 Cramer's Rule / 克拉默法则的应用

<a id="la-cramer"></a>

#### Cramer’s rule for nonsingular linear systems / 非奇异线性方程组的克拉默法则

<!-- site:lesson {"id":"la-cramer","status":"deep","phase":1,"prerequisites":["la-adjugate","la-column-combination"],"aliases":["Replace one column to isolate one unknown","用替换一列的方法求一个未知量"]} -->

<!-- site:block why -->

##### Motivation

Can you solve for one selected unknown without computing every entry of an inverse? Put the target vector in that unknown's column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

只求某一个未知量，能否省去整张逆矩阵？把右端向量放到该未知量对应的列。

</details>

<!-- site:block rule -->

##### Formula and hypotheses

For a square system $Ax=b$ with $\det A\ne0$, let $A_j(b)$ replace column $j$ of $A$ by $b$. Cramer's rule gives $x_j=\det A_j(b)/\det A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**公式及其条件**

对满足 $\det A\ne0$ 的方程组 $Ax=b$，把 $A$ 的第 $j$ 列换成 $b$ 得 $A_j(b)$。克拉默法则为 $x_j=\det A_j(b)/\det A$。

</details>

<!-- site:block steps -->

##### Worked example

For $2x+y=5$ and $x-y=1$, the denominator is $-3$. Replacing column one gives $\det\begin{pmatrix}5&1\\1&-1\end{pmatrix}=-6$, so $x=2$. Replacing column two gives $\det\begin{pmatrix}2&5\\1&1\end{pmatrix}=-3$, so $y=1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $2x+y=5$ 与 $x-y=1$，分母为 $-3$。替换第一列得 $\det\begin{pmatrix}5&1\\1&-1\end{pmatrix}=-6$，故 $x=2$。替换第二列得 $\det\begin{pmatrix}2&5\\1&1\end{pmatrix}=-3$，故 $y=1$。

</details>

<!-- site:block proof -->

##### Justification

Expand the replacement column using $b=\sum_k x_k a_k$. All terms with $k\ne j$ contain two equal columns and vanish. The remaining term gives $\det A_j(b)=x_j\det A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

将被替换的列写成 $b=\sum_k x_k a_k$ 并按这一列的线性展开。凡 $k\ne j$ 的项都有两列相同，全部为零。剩下的就是 $\det A_j(b)=x_j\det A$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

A zero denominator requires a consistency test by elimination. Several zero numerator determinants do not restore the division.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

分母为零时，要通过消元判断相容性。即使多个分子行列式也为零，仍不能相除。

</details>

<!-- site:block check -->

##### Self-check

In the same system change the first right-hand side to $8$. Find $y$ by replacing only its column.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保持系数不变，将第一式右端改为 $8$。只替换对应的一列，求 $y$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For the second unknown substitute the right-hand side into the second column and retain the original determinant below.

**Solution**

$\displaystyle y=\frac{\det A_y}{\det A}=\frac{2\cdot1-8\cdot1}{-3}.$

The numerator is $\det\begin{pmatrix}2&8\\1&1\end{pmatrix}=-6$. Divide by $-3$ to obtain $y=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

求第二个未知量只替换第二列，以原系数行列式作分母。

**解答**

$\displaystyle y=\frac{\det A_y}{\det A}=\frac{2\cdot1-8\cdot1}{-3}.$

分子为 $\det\begin{pmatrix}2&8\\1&1\end{pmatrix}=-6$。除以 $-3$ 可得 $y=2$。

</details>

</details>
