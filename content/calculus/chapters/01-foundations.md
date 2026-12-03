# Chapter 1 Foundations of Calculus / 微积分基础知识

[Course index / 课程总目录](../outline.md)

The value of a function at a point and the values it approaches nearby can be different. Sets and intervals specify which inputs are admissible. Limits of sequences and functions then make precise what it means to approach a value. Continuity brings these ideas together and explains, for example, why opposite signs at the endpoints of an interval can guarantee a zero inside.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

函数在一点的取值与它在附近所趋近的值可能不同。集合与区间先确定允许考察哪些自变量，数列极限与函数极限则给出“趋近”的精确定义。连续性把极限与点值联系起来，并说明在什么条件下，区间两端的函数值异号足以保证内部存在零点。

</details>

## Topics / 本章知识点

- **1.1 Sets and Functions / 集合与函数**
  - [Set notation and membership / 集合表示与元素归属](#set-notation)
  - [Subsets and set equality / 子集与集合相等](#set-inclusion)
  - [Set operations / 集合运算](#set-operations)
  - [Set identities / 集合恒等式](#set-identities)
  - [Cartesian products / 笛卡儿积](#set-cartesian-product)
  - [Interval notation / 区间表示法](#real-intervals)
  - [Neighborhoods and punctured neighborhoods / 邻域与去心邻域](#real-neighborhoods)
  - [Domain and range / 定义域与值域](#function-domain-range)
  - [Equality of functions / 函数相等](#function-equality)
  - [Piecewise-defined functions / 分段函数](#function-piecewise)
  - [Boundedness / 函数的有界性](#function-boundedness)
  - [Monotonicity / 函数的单调性](#function-monotonicity)
  - [Even and odd functions / 函数的奇偶性](#function-parity)
  - [Periodicity / 函数的周期性](#function-periodicity)
  - [Composition of functions / 函数复合](#function-composition)
  - [Inverse functions / 反函数](#function-inverse)
  - [Basic elementary functions / 基本初等函数](#function-basic-elementary)
  - [Construction of elementary functions / 初等函数的构造](#function-elementary-construction)
  - [Hyperbolic identities / 双曲函数恒等式](#function-hyperbolic-identities)
  - [Inverse hyperbolic functions / 反双曲函数](#function-inverse-hyperbolic)
- **1.2 Limits of Sequences / 数列的极限**
  - [Geometric interpretation of sequence convergence / 数列收敛的几何意义](#sequence-limit-intuition)
  - [Explicit and recursive formulas for sequences / 数列的通项公式与递推公式](#sequence-read-terms)
  - [The $\varepsilon$–$N$ definition of a sequence limit / 数列极限的 $\varepsilon$–$N$ 定义](#sequence-limit-definition)
  - [Uniqueness of the limit of a sequence / 数列极限的唯一性](#sequence-limit-uniqueness)
  - [Boundedness of convergent sequences / 收敛数列的有界性](#sequence-limit-boundedness)
  - [Preservation of sign and order for convergent sequences / 数列极限的保号性与保序性](#sequence-limit-order)
  - [Subsequences and divergence / 子列与发散判别](#sequence-subsequence)
  - [Arithmetic of sequence limits / 数列极限的四则运算](#sequence-limit-arithmetic)
  - [Squeeze theorem for sequences / 数列的夹逼准则](#sequence-squeeze)
  - [The monotone convergence theorem for sequences / 数列的单调有界收敛准则](#sequence-monotone-convergence)
  - [The Cauchy criterion for convergence of real sequences / 实数列的柯西收敛准则](#sequence-cauchy)
- **1.3 Limits of Functions / 函数的极限**
  - [Finite limits at infinity / 无穷远处的有限极限](#limit-at-infinity)
  - [The $\varepsilon$–$\delta$ definition of a limit at a point / 函数极限的 $\varepsilon$–$\delta$ 定义](#limit-at-point-definition)
  - [One-sided limits / 单侧极限](#limit-one-sided)
  - [Local consequences of a finite function limit / 有限函数极限的局部性质](#limit-function-local)
  - [Squeeze theorem for functions / 函数极限的夹逼准则](#limit-function-squeeze)
  - [One-sided limits of bounded monotone functions / 有界单调函数的单侧极限](#limit-function-monotone)
  - [Sequential criterion for function limits / 函数极限的数列判别准则（海涅定理）](#limit-sequential-criterion)
  - [Arithmetic of function limits / 函数极限的四则运算](#limit-function-arithmetic)
  - [Limits of composite functions and change of variable / 复合函数的极限与换元](#limit-composition)
  - [Sine and tangent inequalities / 正弦与正切的不等式](#limit-trig-inequalities)
  - [The limit of $\sin t/t$ as $t$ tends to zero / 当 $t\to0$ 时 $\sin t/t$ 的极限](#limit-sine-ratio)
  - [The exponential limit defining $e$ / 定义 $e$ 的指数型极限](#limit-exponential-e)
- **1.4 Infinitesimals and Quantities of Infinite Magnitude / 无穷小量与无穷大量**
  - [Infinitesimals and the characterization of finite limits / 无穷小量与有限极限的刻画](#limit-infinitesimal)
  - [Infinite limits / 无穷极限](#limit-infinite-quantity)
  - [Reciprocals of infinitesimals and infinite quantities / 无穷小量与无穷大量的倒数关系](#limit-infinite-reciprocal)
  - [Arithmetic with infinite quantities / 无穷大量的运算](#limit-infinite-arithmetic)
  - [Orders of infinitesimals / 无穷小量的阶](#limit-infinitesimal-order)
  - [Substitution of asymptotically equivalent infinitesimals / 等价无穷小量替换](#limit-equivalent-substitution)
  - [Relative rates of growth at infinity / 无穷大量的增长阶比较](#limit-infinite-order)
- **1.5 Continuous Functions / 连续函数**
  - [Continuity at a point / 函数在一点的连续性](#continuity-at-point)
  - [One-sided continuity and continuity on intervals / 单侧连续与区间上的连续性](#continuity-on-interval)
  - [Arithmetic of continuous functions / 连续函数的四则运算](#continuity-arithmetic)
  - [Continuity of inverse functions / 反函数的连续性](#continuity-inverse)
  - [Continuity of composite functions / 复合函数的连续性](#continuity-composition)
  - [Continuity of elementary functions and direct substitution / 初等函数的连续性与直接代入](#continuity-elementary)
  - [Types of discontinuity / 间断点分类](#continuity-discontinuity-types)
  - [Continuous extension at a removable discontinuity / 可去间断点的连续延拓](#continuity-removable-extension)
  - [Boundedness and the extreme value theorem on a closed, bounded interval / 闭区间上连续函数的有界性与最值定理](#continuity-extreme-value)
  - [The intermediate value theorem and the existence of zeros / 介值定理与零点存在定理](#continuity-intermediate-value)

<a id="section-1-1"></a>

## 1.1 Sets and Functions / 集合与函数


<a id="section-1-1-1"></a>

### 1.1.1 Sets / 集合

<a id="set-notation"></a>

#### Set notation and membership / 集合表示与元素归属

<!-- site:lesson {"id":"set-notation","status":"deep","phase":1,"prerequisites":[]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read a set in either form and decide whether a proposed element belongs to it.**

Suppose a locker accepts an integer code only if its square is less than $5$. You can give someone the accepted codes as a list, or tell them the rule. Which is easier for deciding whether $-2$ works? Which makes clear why $1.5$ is rejected even though its square is small enough? Both descriptions refer to the same collection.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能读懂两种集合表示法，并判断一个给定元素是否属于该集合。**

假设一个储物柜只接受平方小于 $5$ 的整数密码。你可以把可用密码列成一张清单，也可以直接告诉别人规则。判断 $-2$ 能不能用，哪种写法更方便？要解释为什么 $1.5$ 的平方虽然够小，仍不被接受，哪种写法更直接？两种写法说的是同一批数。

</details>

<!-- site:block rule -->

##### Definitions and notation

A **set** is a collection of distinct elements. $x\in A$ means that $x$ is an element of $A$, and $x\notin A$ means it is not an element of $A$. Roster notation lists members in braces. Set-builder notation gives an ambient set and a condition, as in $\{x\in\mathbb Z:x^2<5\}$. Read $\mathbb Z$ as “the integers” and the colon inside the braces as “such that”. Reordering or repeating members does not change the set.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

**集合**是由不同元素组成的整体。$x\in A$ 表示 $x$ 属于 $A$，$x\notin A$ 表示不属于。列举法在花括号里列出元素。描述法给出元素来自哪个集合以及须满足什么条件，例如 $\{x\in\mathbb Z:x^2<5\}$。$\mathbb Z$ 表示整数集，花括号内的冒号读成「使得」。调换排列顺序或重复书写某个元素都不会改变集合。

</details>

<!-- site:block steps -->

##### Worked example

For $A=\{x\in\mathbb Z:x^2<5\}$, keep both tests in view.

1. The square test is equivalent to $-\sqrt5<x<\sqrt5$. Both negative and positive numbers may pass.
2. The integer test keeps just the integers in that interval, so $A=\{-2,-1,0,1,2\}$.
3. Check the boundary of the list. The integer $-2$ passes because $(-2)^2=4<5$. The next integer on the left is $-3$, with square $9$. The number $1.5$ fails the integer test regardless of its square.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $A=\{x\in\mathbb Z:x^2<5\}$，要同时保留两个条件。

1. 平方条件等价于 $-\sqrt5<x<\sqrt5$。负数和正数都可能通过。
2. 整数条件只保留该区间内的整数，因此 $A=\{-2,-1,0,1,2\}$。
3. 检查清单边缘。整数 $-2$ 通过，因为 $(-2)^2=4<5$。左边再往外的整数是 $-3$，平方为 $9$。而 $1.5$ 无论平方多少，都通不过整数条件。

</details>

<!-- site:block check -->

##### Self-check

If the ambient set in $\{x\in\mathbb Z:x^2<5\}$ is changed to $\mathbb R$, does $1.5$ belong to the resulting set? Is that set finite?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

将 $\{x\in\mathbb Z:x^2<5\}$ 的取值范围从 $\mathbb Z$ 改为 $\mathbb R$ 后，$1.5$ 是否属于新集合？新集合是有限集吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check the ambient number system and the square inequality separately, then describe the whole solution set.

**Solution**

$1.5=3/2\in\mathbb R,\qquad (3/2)^2=9/4<5.$

Yes. The ambient set now allows real numbers, and $1.5^2<5$. The new set is the open interval $(-\sqrt5,\sqrt5)$, which contains infinitely many real numbers.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别检查元素所在的数系和平方不等式，再判断解集含有多少点。

**解答**

$1.5=3/2\in\mathbb R,\qquad (3/2)^2=9/4<5.$

属于。现在允许实数，而且 $1.5^2<5$。新集合是开区间 $(-\sqrt5,\sqrt5)$，其中包含无穷多个实数。

</details>

</details>


<a id="set-inclusion"></a>

#### Subsets and set equality / 子集与集合相等

<!-- site:lesson {"id":"set-inclusion","status":"deep","phase":1,"prerequisites":["set-notation"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to check inclusion in both directions and justify when two sets are equal.**

Take $A=\{1,2\}$ and $B=\{1,2,3\}$. Imagine going through $A$ one item at a time and checking whether each item is on the list for $B$. Then reverse the roles. Does passing the first check make the second one automatic?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能检查两个方向的包含关系，并说明什么时候两个集合相等。**

取 $A=\{1,2\}$ 和 $B=\{1,2,3\}$。想象逐个检查 $A$ 的元素，看看它们是否也出现在 $B$ 的清单上。然后把两边交换。第一次检查全通过，第二次也必然全通过吗？

</details>

<!-- site:block rule -->

##### Definitions and notation

$A\subseteq B$ means every element of $A$ also belongs to $B$. To disprove it, find one element that is in $A$ but outside $B$. The sets are equal precisely when $A\subseteq B$ and $B\subseteq A$. If $A\subseteq B$ and $A\ne B$, then $A$ is a **proper subset of $B$**. The empty set is a subset of every set because there is no element in it that can fail the membership check.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

$A\subseteq B$ 表示 $A$ 的每个元素也属于 $B$。要否定它，只需找出一个属于 $A$ 却不属于 $B$ 的元素。两个集合相等当且仅当 $A\subseteq B$ 且 $B\subseteq A$。若 $A\subseteq B$ 且 $A\ne B$，则 $A$ 是 **$B$ 的真子集**。空集是任意集合的子集，因为它没有任何元素可以成为检查不通过的反例。

</details>

<!-- site:block steps -->

##### Worked example

In the opening pair, both elements of $A$ occur in $B$, so $A\subseteq B$. When you reverse the check, the element $3$ fails. Therefore $A$ is a proper subset of $B$. When a set is described by a rule, you can check an arbitrary member instead of listing all the elements. For example, every real number greater than $2$ is greater than $0$, so $\{x\in\mathbb R:x>2\}\subseteq\{x\in\mathbb R:x>0\}$. The number $1$ disproves the reverse inclusion.

Use $\in$ to compare an element with a set and $\subseteq$ to compare two sets. For the list $B$, both $1\in B$ and $\{1\}\subseteq B$ are true, but they make different claims.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

回到开头，$A$ 的两个元素都出现在 $B$ 中，所以 $A\subseteq B$。反过来检查时，元素 $3$ 不能通过。因此 $A$ 是 $B$ 的真子集。若集合由规则描述，可以检查任意一个元素，无需列出全部元素。例如，大于 $2$ 的实数一定大于 $0$，所以 $\{x\in\mathbb R:x>2\}\subseteq\{x\in\mathbb R:x>0\}$。数 $1$ 可否定反向包含。

比较一个元素与一个集合时用 $\in$，比较两个集合时用 $\subseteq$。对清单 $B$，$1\in B$ 和 $\{1\}\subseteq B$ 都成立，但表达的是不同的判断。

</details>

<!-- site:block check -->

##### Self-check

Must $A=B$ if every element of $A$ lies in $B$? What else would make that conclusion valid?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $A$ 的每个元素都在 $B$ 中，一定有 $A=B$ 吗？还需要什么才能得出相等？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Test equality by mutual inclusion. A proper subset tests whether one direction alone suffices.

**Solution**

$A=\{1\},\ B=\{1,2\}:\quad A\subseteq B,\quad 2\in B\setminus A.$

That proves $A\subseteq B$. You also need $B\subseteq A$, meaning every element of $B$ belongs to $A$. Together they guarantee that any element belongs to one set exactly when it belongs to the other.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用双向包含判定相等；可用一个真子集检验单向条件。

**解答**

$A=\{1\},\ B=\{1,2\}:\quad A\subseteq B,\quad 2\in B\setminus A.$

这只证明了 $A\subseteq B$。还需 $B\subseteq A$，即 $B$ 的每个元素也属于 $A$。两条合在一起，才保证同一个元素属于任意一边时必然也属于另一边。

</details>

</details>


<a id="set-operations"></a>

#### Set operations / 集合运算

<!-- site:lesson {"id":"set-operations","status":"deep","phase":1,"prerequisites":["set-notation","set-inclusion"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn “either,” “both,” and “only one side” into the right set operation.**

Take $A=\{1,2\}$ and $B=\{2,3\}$. Start with the element $2$. It passes the membership test for both groups. The element $1$ passes only the test for $A$. Before writing a result, ask what combination of these two yes-or-no answers should qualify an element.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据「至少一边」「两边都要」「只在指定一边」选择恰当的集合运算。**

取 $A=\{1,2\}$ 和 $B=\{2,3\}$。先看元素 $2$，它通过两个集合的归属检查。元素 $1$ 只通过 $A$ 的检查。在写结果之前，先问自己：这两个「是或否」要怎样组合，元素才应当入选？

</details>

<!-- site:block rule -->

##### Definitions and notation

- In $A\cup B$ (**union**), an element must belong to at least one set. Belonging to both is allowed.
- In $A\cap B$ (**intersection**), it must belong to both.
- In $A\setminus B$ (**difference**), it must belong to $A$ and be outside $B$. Reversing the order can change the result.
- In $A^c$ (**complement relative to $U$**), it must lie in the given universal set $U$ and be outside $A$. Thus $A^c=U\setminus A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

- 在 $A\cup B$（**并集**）里，元素必须属于至少一个集合，同时属于两边也允许。
- 在 $A\cap B$（**交集**）里，元素必须同时属于两个集合。
- 在 $A\setminus B$（**差集**）里，元素必须属于 $A$ 且不属于 $B$。交换顺序可能改变结果。
- 在 $A^c$（**相对于 $U$ 的补集**）里，元素必须在给定全集 $U$ 中并且不属于 $A$。所以 $A^c=U\setminus A$。

</details>

<!-- site:block steps -->

##### Worked example

With the opening sets, union keeps $1,2,3$, and intersection keeps just $2$. For $A\setminus B$, start with $A$ and remove its shared element $2$, leaving $\{1\}$. Starting instead with $B$ gives $B\setminus A=\{3\}$. If the universal set is $U=\{1,2,3,4\}$, the complement of $A$ is $\{3,4\}$. Notice that $4$ is eligible for this complement because it lies in the universal set even though neither of the original two lists contains it.

<!-- site:component
{"id":"set-operations-membership","kind":"interactive-membership","mount":"after-current-paragraph","data":{"universe":[1,2,3,4],"A":[1,2],"B":[2,3],"initialOperation":"union","options":["union","intersection","A-minus-B","B-minus-A","A-complement"],"expected":[[1,2,3],[2],[1],[3],[3,4]]},"behavior":["Reuse one diagram or membership table as the operation changes.","Keep 2 in the overlap and 4 inside the universal rectangle but outside both circles.","Show active membership using a text or shape cue as well as color. The operation selectors must be keyboard accessible."],"a11y":{"en":"Select a set operation to see which of the four elements qualifies.","zh":"选择集合运算，查看四个元素中哪些符合条件。"},"fallback":"A shared table of elements 1 through 4 and results for the five indicated operations."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

用开头的两个集合，并集保留 $1,2,3$，交集只保留 $2$。对 $A\setminus B$，从 $A$ 开始去掉共有元素 $2$，剩下 $\{1\}$。反过来从 $B$ 开始，得到 $B\setminus A=\{3\}$。若全集为 $U=\{1,2,3,4\}$，$A$ 的补集是 $\{3,4\}$。注意，虽然原来的两张清单都没有 $4$，但它在全集里，因而有资格进入这个补集。

</details>

<!-- site:block check -->

##### Self-check

In the same example, enlarge $U$ by adding $5$ without changing $A$ and $B$. Compare what happens to $A\setminus B$ and to $A^c$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在同一个例子里，把 $5$ 加进 $U$，保持 $A$ 和 $B$ 原样。比较 $A\setminus B$ 和 $A^c$ 分别怎样变化。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the membership test for each of the two sets and apply it to the new element.

**Solution**

$$
5\notin A\ \Longrightarrow\ 5\notin A\setminus B;\qquad 5\in U,\ 5\notin A\ \Longrightarrow\ 5\in A^c
$$

The difference remains $\{1\}$ because it starts from $A$ and uses only the membership test for $B$. The complement becomes $\{3,4,5\}$ because the new $5$ lies in $U$ and outside $A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

对新元素分别写出差集与补集的成员条件。

**解答**

$$
5\notin A\ \Longrightarrow\ 5\notin A\setminus B;\qquad 5\in U,\ 5\notin A\ \Longrightarrow\ 5\in A^c
$$

差集仍是 $\{1\}$，因为它从 $A$ 出发，只检查是否属于 $B$。补集成为 $\{3,4,5\}$，因为新加的 $5$ 属于 $U$ 且不属于 $A$。

</details>

</details>


<a id="set-identities"></a>

#### Set identities / 集合恒等式

<!-- site:lesson {"id":"set-identities","status":"deep","phase":1,"prerequisites":["set-operations","set-inclusion"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to prove a set identity by translating membership on both sides into matching conditions.**

When an identity is supposed to hold for any three sets, testing a few concrete lists is a good way to guess. To prove it, pick a completely arbitrary element $x$ and follow the membership instructions on either side. If both sides accept exactly the same elements, the sets are equal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把等式两侧的元素归属翻成条件，通过条件等价来证明集合恒等式。**

如果一个等式声称对任意三个集合都成立，试几张具体的清单可以帮助猜测。要证明它，可以任取一个元素 $x$，分别按左右两边的归属规则判断。如果两边接受的元素完全一样，两个集合就相等。

</details>

<!-- site:block rule -->

##### Algebraic properties

$S=T$ exactly when $x\in S$ is equivalent to $x\in T$ for every $x$. In membership tests, $\cap$ means “and”, $\cup$ means inclusive “or”, and $\setminus$ introduces “and outside”. Keep parentheses when translating so you know which conditions are grouped together.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**代数性质**

$S=T$ 当且仅当对每个 $x$，$x\in S$ 与 $x\in T$ 等价。在归属判断里，$\cap$ 表示「且」，$\cup$ 表示包含两者同时成立的「或」，$\setminus$ 表示「且不在另一边」。翻译时保留括号对应的分组。

</details>

<!-- site:block steps -->

##### Worked example

To prove
$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C),
$$
start on the left. It accepts $x$ if the element belongs to $A$ and also belongs to at least one of $B$ and $C$. Thus an accepted point belongs either to $A$ together with $B$, or to $A$ together with $C$. Those are precisely the two ways to enter the right side. Conversely, either of the two right-side groups guarantees membership in $A$ and in at least one of $B,C$, so it also qualifies on the left. The element was arbitrary, so this proves equality.

A quick way to detect a misplaced parenthesis is to check an element outside $A$ but inside $C$. It fails both sides of this identity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

要证明
$$
A\cap(B\cup C)=(A\cap B)\cup(A\cap C),
$$
从左边开始。要接受 $x$，它必须属于 $A$，而且至少属于 $B$、$C$ 之一。因此它要么同时属于 $A$ 和 $B$，要么同时属于 $A$ 和 $C$。这正是进入右边的两条路。反过来，属于右边任意一组，就保证它属于 $A$ 且至少属于 $B,C$ 中一个，所以左边也接受。由于元素任取，这就证明了相等。

若怀疑括号摆错，可以检查一个不在 $A$ 却在 $C$ 中的元素。对这个恒等式，两边都会拒绝它。

</details>

<!-- site:block check -->

##### Self-check

What goes wrong if you change the right side to $(A\cap B)\cup C$? Think of an element in $C$ but outside $A$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

如果把右边改为 $(A\cap B)\cup C$，哪里出了问题？试想一个在 $C$ 中却不在 $A$ 中的元素。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Choose an element satisfying only the union's second alternative, then test the intersection on the left.

**Solution**

$$
t\in C\setminus A\ \Longrightarrow\ t\in(A\cap B)\cup C,\quad t\notin A\cap(B\cup C)
$$

That element qualifies for $(A\cap B)\cup C$ because it is in $C$. It does not qualify for $A\cap(B\cup C)$ because the left side still requires membership in $A$. One such element is enough to disprove the changed identity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

让元素只满足并集右支，检查左式是否仍要求它属于 A。

**解答**

$$
t\in C\setminus A\ \Longrightarrow\ t\in(A\cap B)\cup C,\quad t\notin A\cap(B\cup C)
$$

这个元素因为属于 $C$，会进入 $(A\cap B)\cup C$。它进不了 $A\cap(B\cup C)$，因为左边仍要求属于 $A$。只要找到一个这样的元素，就能否定改过的恒等式。

</details>

</details>


<a id="set-cartesian-product"></a>

#### Cartesian products / 笛卡儿积

<!-- site:lesson {"id":"set-cartesian-product","status":"deep","phase":1,"prerequisites":["set-notation","real-intervals"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to build an ordered-pair set and translate interval factors into a region on the plane.**

Imagine an address with two fields: a horizontal coordinate and a vertical coordinate. The first field has its own list of possible values, and the second field has a different list. For every choice in the first field, try every choice in the second. Reading the fields in the wrong order can send you to a different point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能构造有序对集合，并把两个区间因子翻成平面上的区域。**

想象用横坐标和纵坐标两个位置填写一个地址。第一个位置有一张可选值清单，第二个位置有另一张。对第一个位置的每个选择，都试遍第二个位置的所有选择。把两个位置读反，可能会到达不同的点。

</details>

<!-- site:block rule -->

##### Definitions and notation

For sets $A,B$, their **Cartesian product** is
$$
A\times B=\{(x,y):x\in A,\ y\in B\}.
$$
Membership requires both coordinate checks, in order. In general $(x,y)$ and $(y,x)$ are different ordered pairs. In the plane, the first factor controls the horizontal coordinate and the second factor controls the vertical coordinate.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

两个集合 $A,B$ 的**笛卡儿积**是
$$
A\times B=\{(x,y):x\in A,\ y\in B\}.
$$
判断归属时要按顺序检查两个坐标。一般来说，$(x,y)$ 与 $(y,x)$ 是不同的有序对。在平面上，第一个因子控制横坐标，第二个因子控制纵坐标。

</details>

<!-- site:block steps -->

##### Worked example

If $A=\{0,2\}$ and $B=\{1,3\}$, attach both $1$ and $3$ to each first coordinate. You obtain $(0,1),(0,3),(2,1),(2,3)$. The coordinates $1$ and $0$ both occur in the inputs, but $(1,0)$ fails because its first coordinate is not in $A$.

Now let $A=[0,2]$ and $B=[1,3]$. Each horizontal coordinate between $0$ and $2$ can be combined with every vertical coordinate between $1$ and $3$. This fills a closed rectangle. The boundary is included because the two coordinate ranges include their endpoints.

<!-- site:component
{"id":"cartesian-product-rectangle","kind":"annotated-plot","mount":"after-current-paragraph","data":{"horizontal":[0,2],"vertical":[1,3],"corners":[[0,1],[0,3],[2,1],[2,3]],"boundary":"included"},"behavior":["Show the coordinate ranges on the axes and shade the rectangle. Outline all four included edges.","Use both coordinate labels and shading so membership does not depend on color."],"a11y":{"en":"All horizontal coordinates from 0 through 2 can be paired with all vertical coordinates from 1 through 3. The boundary is included.","zh":"横坐标 0 到 2 与纵坐标 1 到 3 可以任意搭配，边界包含在内。"},"fallback":"A shared static rectangle with labeled corners and explicit closed edges."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

若 $A=\{0,2\}$、$B=\{1,3\}$，给每个第一坐标都配上 $1$ 和 $3$，就得到 $(0,1),(0,3),(2,1),(2,3)$。虽然 $1$ 和 $0$ 都在原来的清单中出现过，但 $(1,0)$ 仍不符合要求，因为它的第一坐标不在 $A$ 内。

现在令 $A=[0,2]$、$B=[1,3]$。从 $0$ 到 $2$ 的每个横坐标都可以搭配从 $1$ 到 $3$ 的任意纵坐标，得到一个填满的闭矩形。两个坐标区间都包含端点，所以矩形的边界也包含在内。

</details>

<!-- site:block check -->

##### Self-check

Keep $A=[0,2]$ but change $B$ to $(1,3]$. Is $(2,1)$ included? Which edge disappears?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保留 $A=[0,2]$，把 $B$ 改为 $(1,3]$。$(2,1)$ 还在积里吗？哪条边被排除了？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

An ordered pair belongs to a Cartesian product exactly when each coordinate meets its own interval condition.

**Solution**

$(x,y)\in A\times B\iff 0\le x\le2,\quad 1<y\le3.$

The vertical coordinate $1$ is excluded. Thus $(2,1)$ is excluded and the entire bottom edge at height $1$ disappears. The other edges keep their points whose vertical coordinates satisfy $1<y\le3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

有序对属于积当且仅当两个坐标分别满足对应区间的条件。

**解答**

$(x,y)\in A\times B\iff 0\le x\le2,\quad 1<y\le3.$

纵坐标 $1$ 被排除。因此 $(2,1)$ 不在积里，高度为 $1$ 的整条底边也被排除。其余三条边保留其中满足 $1<y\le3$ 的点。

</details>

</details>


<a id="real-intervals"></a>

#### Interval notation / 区间表示法

<!-- site:lesson {"id":"real-intervals","status":"deep","phase":1,"prerequisites":["set-notation","set-operations"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a real inequality into intervals and verify the endpoints.**

The condition $1\le x<3$ gives two different answers at the ends. The input $1$ passes, and $3$ fails. An interval notation must record both answers. A solution set might also have more than one piece, so you may need a union of intervals.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把实数不等式写成区间，并检验端点是否包含。**

条件 $1\le x<3$ 在两端有不同的答案。输入 $1$ 通过，$3$ 不通过。用区间表示时，必须把这两个判断都记下来。有时解集还有不相连的几块，这时需要用并集。

</details>

<!-- site:block rule -->

##### Definitions and notation

A square bracket includes that endpoint and a parenthesis excludes it. Thus $[1,3)$ contains $1$ but excludes $3$. The symbols $-\infty$ and $+\infty$ indicate an unbounded direction rather than an input, so use parentheses next to them. On the number line, use a filled dot for an included finite endpoint and an open dot for an excluded one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

方括号包含该端点，圆括号排除该端点。因此 $[1,3)$ 包含 $1$，但不包含 $3$。$-\infty$ 和 $+\infty$ 表示无界方向，并非可代入的实数，所以它们旁边总用圆括号。数轴上，包含的有限端点画实心点，排除的有限端点画空心点。

</details>

<!-- site:block steps -->

##### Worked example

For $x^2\ge4$, think of $|x|$ as distance from $0$. The condition means that distance is at least $2$. You can be at least $2$ units to the left or at least $2$ units to the right, giving $x\le-2$ or $x\ge2$. Thus the answer is $(-\infty,-2]\cup[2,+\infty)$. Substitute $-2$ and $2$ into the original inequality to check the brackets. Both give equality, so both are included. The test value $0$ confirms that the middle is excluded.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x^2\ge4$，把 $|x|$ 想成到 $0$ 的距离。条件要求距离至少为 $2$。向左至少走 $2$ 个单位，或向右至少走 $2$ 个单位，得到 $x\le-2$ 或 $x\ge2$。所以答案是 $(-\infty,-2]\cup[2,+\infty)$。把 $-2$ 和 $2$ 代回原不等式检查括号，两者都取到等号，因此都包含。用 $0$ 检查，可确认中间一段被排除。

</details>

<!-- site:block check -->

##### Self-check

If the condition changes to $x^2>4$, what exactly changes in the interval notation?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若条件改为 $x^2>4$，区间写法里具体要改哪里？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Solve the absolute-value inequality, then test the two finite endpoints.

**Solution**

$x^2>4\iff |x|>2\iff x\in(-\infty,-2)\cup(2,\infty).$

The direction and the two pieces are the same, but $-2$ and $2$ now fail the strict inequality. Change the two square brackets to parentheses, giving $(-\infty,-2)\cup(2,+\infty)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先解绝对值不等式，再决定两个有限端点能否取到。

**解答**

$x^2>4\iff |x|>2\iff x\in(-\infty,-2)\cup(2,\infty).$

两个方向和两段区间都相同，但 $-2$ 和 $2$ 不满足严格不等式。把两个方括号改成圆括号，得到 $(-\infty,-2)\cup(2,+\infty)$。

</details>

</details>


<a id="real-neighborhoods"></a>

#### Neighborhoods and punctured neighborhoods / 邻域与去心邻域

<!-- site:lesson {"id":"real-neighborhoods","status":"deep","phase":1,"prerequisites":["real-intervals"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read a distance bound as an interval and identify which points are removed by a puncture.**

Imagine being told to stand less than $1$ unit away from position $3$ on a number line. You could stand on either side or at position $3$ itself. Now add a second instruction: do not stand exactly at position $3$. The outer boundary did not move. Only the center was removed.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把距离条件读成区间，并找出「去心」排除的点。**

想象有人让你站在数轴上离位置 $3$ 不到 $1$ 个单位的地方。你可以站在两侧，也可以就站在 $3$。现在多加一个要求：不能恰好站在 $3$。外边界没有移动，只去掉了中间这一个点。

</details>

<!-- site:block rule -->

##### Definitions and notation

For a center $a$ and a radius $\delta>0$, the neighborhood is $(a-\delta,a+\delta)$, equivalently $|x-a|<\delta$. The punctured neighborhood satisfies
$$
0<|x-a|<\delta,
$$
so it is $(a-\delta,a)\cup(a,a+\delta)$. The two pieces are the left and right neighborhoods. The inequality on the left removes the center. The inequality on the right removes the outer endpoints.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对中心 $a$ 和半径 $\delta>0$，邻域为 $(a-\delta,a+\delta)$，等价条件是 $|x-a|<\delta$。去心邻域满足
$$
0<|x-a|<\delta,
$$
因此是 $(a-\delta,a)\cup(a,a+\delta)$。两段分别称为左邻域和右邻域。左边的不等式排除中心，右边的不等式排除外侧端点。

</details>

<!-- site:block steps -->

##### Worked example

With $a=3$ and $\delta=1$, the ordinary neighborhood is $(2,4)$. The punctured version is $(2,3)\cup(3,4)$. Test a few positions using distance. The point $2$ has distance $1$, so it lies outside both. The point $2.5$ has distance $0.5$ and belongs to both. The point $3$ has distance $0$ and belongs only to the ordinary neighborhood. That last distinction will matter when the definition of a limit deliberately skips the function value at its center.

<!-- site:component
{"id":"punctured-number-line","kind":"interactive-number-line","mount":"after-current-paragraph","data":{"center":3,"radiusOptions":[0.5,1,1.5],"initialRadius":1,"initialPunctured":false,"testPoints":[2,2.5,3]},"behavior":["Use a radius selector and an ordinary/punctured switch.","Changing the radius moves only the outside endpoints. Puncturing changes only the center dot and the corresponding interval notation.","Show strict exclusion at both outside endpoints and announce selected test-point membership."],"a11y":{"en":"Compare an open neighborhood and its punctured form on the same number line. Puncturing removes only the center.","zh":"在同一数轴上比较开邻域和去心邻域。去心只排除中心。"},"fallback":"Two shared labeled number lines at center 3 and radius 1, one including the center and the other excluding it."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $a=3$、$\delta=1$，普通邻域为 $(2,4)$，去心邻域是 $(2,3)\cup(3,4)$。用距离检验几个位置。点 $2$ 的距离为 $1$，在两种邻域之外。点 $2.5$ 的距离为 $0.5$，两种邻域都包括它。点 $3$ 的距离为 $0$，只属于普通邻域。后来定义极限时，正要用这个区别特意跳过中心处的函数值。

</details>

<!-- site:block check -->

##### Self-check

The center is $3$ and the radius is reduced to $0.5$. Is $2.5$ still in the punctured neighborhood? Is $3$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

中心仍为 $3$，半径缩小到 $0.5$。$2.5$ 还在去心邻域内吗？$3$ 呢？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Substitute the distance of each candidate from the center into the punctured-neighborhood inequality.

**Solution**

$0<|x-3|<1/2,\qquad |2.5-3|=1/2,\quad |3-3|=0.$

Neither point qualifies. The distance from $2.5$ to the center is exactly $0.5$. Membership requires a distance strictly less than the radius. The distance of $3$ is zero, so it remains excluded by puncturing. The punctured neighborhood is $(2.5,3)\cup(3,3.5)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把两个候选点到中心的距离代进去心邻域的双重不等式。

**解答**

$0<|x-3|<1/2,\qquad |2.5-3|=1/2,\quad |3-3|=0.$

两点都不在其中。$2.5$ 的距离恰好为 $0.5$，不能通过严格的外侧限制。$3$ 的距离为零，仍被去心条件排除。去心邻域为 $(2.5,3)\cup(3,3.5)$。

</details>

</details>


<a id="section-1-1-2"></a>

### 1.1.2 Definition of a Function / 函数的定义

<a id="function-domain-range"></a>

#### Domain and range / 定义域与值域

<!-- site:lesson {"id":"function-domain-range","status":"deep","phase":2,"prerequisites":["real-intervals"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to decide which inputs are allowed and which outputs can actually occur.**

Think of $f(x)=\sqrt{x-1}$ as two instructions: subtract $1$, then take the nonnegative square root. Try $x=0$, $x=1$, and $x=5$. The first input cannot produce a real output, while the other two give $0$ and $2$. Asking what can go in and asking what can come out are two different questions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能分别判断哪些输入允许使用，以及哪些输出确实能取到。**

把 $f(x)=\sqrt{x-1}$ 看成两条指令：先减 $1$，再取非负平方根。试试 $x=0$、$x=1$ 和 $x=5$。第一个输入得不到实数输出，另外两个分别得到 $0$ 和 $2$。能输入什么和能输出什么，要分别判断。

</details>

<!-- site:block rule -->

##### Definitions and notation

A function assigns exactly one value $f(x)$ to each input $x$ in its domain $D$. Its range is $\{f(x):x\in D\}$. The range can be a proper subset of the specified codomain. If only a real formula is given, its natural domain consists of the inputs for which every operation makes sense. A problem can also specify a smaller domain, which then controls the range.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

函数为定义域 $D$ 中每个输入 $x$ 指定唯一的值 $f(x)$。值域是 $\{f(x):x\in D\}$，它可以是指定陪域（目标集合）的真子集。若只给出一个实数公式，自然定义域包括所有运算都有意义的输入。题目也可以指定一个更小的定义域，此时应从这个指定范围求值域。

</details>

<!-- site:block steps -->

##### Worked example

1. **Check the input.** A real square root needs $x-1\ge0$, so the natural domain is $[1,+\infty)$.
2. **Bound the output.** A principal square root is always nonnegative, so every output lies in $[0,+\infty)$.
3. **Show that possible outputs really occur.** Given any $y\ge0$, choose $x=y^2+1$. This is in the domain and yields $\sqrt{x-1}=\sqrt{y^2}=y$. So the range is all of $[0,+\infty)$.

For a new formula, check restrictions together before computing the range. A denominator must be nonzero, a real even root requires a nonnegative radicand, and a real logarithm requires a positive argument.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

1. **检查输入。** 实数平方根要求 $x-1\ge0$，所以自然定义域是 $[1,+\infty)$。
2. **限制输出。** 算术平方根总是非负的，因此每个输出都落在 $[0,+\infty)$。
3. **证明候选输出确实能取到。** 任给 $y\ge0$，取 $x=y^2+1$。这个输入属于定义域，且有 $\sqrt{x-1}=\sqrt{y^2}=y$。所以整个 $[0,+\infty)$ 都是值域。

换一个公式时，先同时核对各处限制，再求值域。分母要非零，实数偶次根要求被开方数非负，实对数要求真数为正。

</details>

<!-- site:block check -->

##### Self-check

If the given domain of $f(x)=\sqrt{x-1}$ is restricted to $[1,5]$, what is the range? Does the range contain $3$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若把 $f(x)=\sqrt{x-1}$ 的定义域限制在 $[1,5]$，值域是什么？还能输出 $3$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use monotonicity for the endpoint values, then solve for the input to verify that the entire interval is attained.

**Solution**

$$
1\le x\le5\ \Longrightarrow\ 0\le x-1\le4\ \Longrightarrow\ 0\le\sqrt{x-1}\le2
$$

The range is $[0,2]$. For each $y$ in this interval, $x=y^2+1$ belongs to $[1,5]$. The output $3$ would require $x=10$, which is outside the assigned domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先由单调性取得端点值，再反解输入以验证中间每个输出均能取得。

**解答**

$$
1\le x\le5\ \Longrightarrow\ 0\le x-1\le4\ \Longrightarrow\ 0\le\sqrt{x-1}\le2
$$

值域是 $[0,2]$。其中每个 $y$ 对应的 $x=y^2+1$ 都在 $[1,5]$。若输出 $3$，就需要 $x=10$，超出了指定定义域。

</details>

</details>


<a id="function-equality"></a>

#### Equality of functions / 函数相等

<!-- site:lesson {"id":"function-equality","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to tell whether a simplification preserves the whole function.**

Consider $f(x)=(x^2-1)/(x-1)$ and $g(x)=x+1$. They give the same answer at inputs such as $0$ and $2$. Now try $x=1$. One expression still gives a value, while the other cannot accept that input. This is worth noticing before calling two formulas the same function.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断一次化简是否保留了整个函数。**

比较 $f(x)=(x^2-1)/(x-1)$ 和 $g(x)=x+1$。代入 $0$、$2$ 这样的输入，两式结果相同。现在试试 $x=1$。一个式子仍有值，另一个却不能接受该输入。这一区别决定了能否称它们为同一个函数。

</details>

<!-- site:block rule -->

##### Concepts and results

Two real-valued functions are equal if they have the same domain and their outputs agree at every point of that domain. Check the domains first. When an algebraic manipulation divides by a factor, it establishes agreement only at points where that factor is nonzero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

两个实值函数相等，需要定义域相同，并且对公共定义域内的每个输入都给出相同的值。先检查定义域。若变形中除去了一个因子，所得相等关系只在该因子非零处得到保证。

</details>

<!-- site:block steps -->

##### Worked example

With the natural real domains, $f$ is defined on $\mathbb R\setminus\{1\}$ and $g$ on $\mathbb R$. For $x\ne1$,
$$
\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1.
$$
The factorization shows agreement away from $1$. It gives no value to the original fraction at $1$, while $g(1)=2$. Thus the two functions differ. On a graph, the fraction has a hole at $(1,2)$, while the line includes that point. If you deliberately restrict $g$ to $\mathbb R\setminus\{1\}$, the restricted function is equal to $f$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

按自然实数定义域，$f$ 的定义域为 $\mathbb R\setminus\{1\}$，而 $g$ 的定义域为 $\mathbb R$。当 $x\ne1$ 时，
$$
\frac{x^2-1}{x-1}=\frac{(x-1)(x+1)}{x-1}=x+1.
$$
因式分解说明两式在 $1$ 以外取值一致。它没有给原分式在 $1$ 处赋值，而 $g(1)=2$。所以两个函数不同。图上，原分式在 $(1,2)$ 处有一个空点，直线则包括该点。若主动把 $g$ 的定义域限制为 $\mathbb R\setminus\{1\}$，限制后的函数才与 $f$ 相等。

</details>

<!-- site:block check -->

##### Self-check

With natural domains, is $(\sqrt{x})^2$ the same function as $x$? What domain restriction would make them equal?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

按自然定义域，$(\sqrt{x})^2$ 与 $x$ 是同一个函数吗？怎样限制定义域，才能使它们相等？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the natural domains first. A single negative input distinguishes the original functions.

**Solution**

$x=-1:\quad x\in\mathbb R,\quad \sqrt{x}\notin\mathbb R.$

The square-root expression requires $x\ge0$, but $x$ alone is defined on all of $\mathbb R$. Restrict the second function to $[0,+\infty)$. There the domains match and squaring the real square root gives the same output.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

比较函数前先比较自然定义域，一个负输入即可区分原来的两者。

**解答**

$x=-1:\quad x\in\mathbb R,\quad \sqrt{x}\notin\mathbb R.$

含平方根的式子要求 $x\ge0$，但单独的 $x$ 在整个 $\mathbb R$ 上有定义。把第二个函数限制在 $[0,+\infty)$ 后，定义域一致，平方根再平方也会给出相同的输出。

</details>

</details>


<a id="function-piecewise"></a>

#### Piecewise-defined functions / 分段函数

<!-- site:lesson {"id":"function-piecewise","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a branch and draw the correct endpoint marks.**

Suppose a rule changes at $x=1$. To evaluate the function right there, check which branch includes equality. That single symbol determines the value at the breakpoint. The nearby branch formulas tell you how points approach it from either side.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能选对分支，并在图上正确标出分界点。**

假设某条规则在 $x=1$ 改变。就在分界点求值时，先检查哪一条分支带等号。这个符号决定分界点的实际值；附近两条分支的公式则告诉你点怎样从左右靠近。

</details>

<!-- site:block rule -->

##### Concepts and results

In a piecewise-defined function, each formula applies only on its stated set of inputs. First test the input against the conditions, then substitute into the selected formula. On a graph, a filled dot marks a value actually taken at a boundary. An open dot marks an endpoint of an arc that is excluded.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

分段函数中的每条公式只适用于列出的输入范围。先判断输入满足哪一条条件，再代入选中的公式。图上的实心点表示边界处实际取到的值，空心点表示该段曲线排除的端点。

</details>

<!-- site:block steps -->

##### Worked example

Use
$$
f(x)=
\begin{cases}
x+1,&x<1,\\
3-x,&x\ge1.
\end{cases}
$$
For $x=0$, the left condition wins and gives $f(0)=1$. For $x=1$, only $x\ge1$ applies and gives $f(1)=2$. For $x=2$, use the same right formula to get $f(2)=1$.

To sketch it, restrict each line to its own half of the axis. Both line formulas would give $2$ at $1$, so the left arc reaches toward $(1,2)$ without including it, and the right arc includes exactly that location. Draw a filled dot there in the final graph. To see the distinction more clearly, replace the right formula by $4-x$. Then the left arc has an open dot at $(1,2)$, while the actual point is the filled dot $(1,3)$.

<!-- site:component
{"id":"piecewise-breakpoint-ownership","kind":"interactive-plot","mount":"after-current-paragraph","data":{"breakpoint":1,"left":"x+1 for x<1","rightOptions":["3-x","4-x"],"initialRight":"3-x","rightDomain":"x>=1","samples":[0,1,2]},"behavior":["Switch only the right formula. Fixed x and y scales preserve the comparison.","When the two endpoint coordinates coincide, render the actual filled point in front. When they differ, show the open left point and filled right point separately.","Read out the formula chosen at x=1 and its output, in either language."],"a11y":{"en":"The condition x ≥ 1 includes the breakpoint. Changing the formula for the right-hand branch changes f(1).","zh":"右分支的条件 x ≥ 1 包含分界点。改变右分支的表达式，会改变函数值 f(1)。"},"fallback":"Two shared static plots for right branches 3-x and 4-x, with the open and filled endpoints labeled."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

看下面的例子：
$$
f(x)=
\begin{cases}
x+1,&x<1,\\
3-x,&x\ge1.
\end{cases}
$$
取 $x=0$，满足左边条件，得到 $f(0)=1$。取 $x=1$，只满足 $x\ge1$，所以 $f(1)=2$。取 $x=2$，仍用右边公式，得到 $f(2)=1$。

作图时，将两条直线各自限制在对应半边。两个公式若在 $1$ 处计算都会给 $2$，所以左段靠近 $(1,2)$ 但不包括它，右段恰好包括同一个位置，合成图上画一个实心点。为了更清楚地看出区别，可以把右式改为 $4-x$。此时左段在 $(1,2)$ 处是空心点，实际函数值对应实心点 $(1,3)$。

</details>

<!-- site:block check -->

##### Self-check

The right-hand branch is changed to $4-x$. Someone extends the left-hand line to $x=1$ and reports $f(1)=2$. Which condition on the domain of that branch has been overlooked?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

右式改为 $4-x$ 后，有人延长左边的直线，说 $f(1)=2$。他漏掉了什么条件？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Locate the branch whose inequality includes equality before substituting the breakpoint.

**Solution**

$1\ge1,\qquad 4-1=3.$

The left formula requires $x<1$ and cannot be used at the breakpoint. The right condition $x\ge1$ includes it, so $f(1)=3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

观察分段条件中等号属于哪一边，再代入分界点。

**解答**

$1\ge1,\qquad 4-1=3.$

左式要求 $x<1$，在分界点不能用。右边条件 $x\ge1$ 包含该点，所以 $f(1)=3$。

</details>

</details>


<a id="section-1-1-3"></a>

### 1.1.3 Basic Properties of Functions / 函数的初等性质

<a id="function-boundedness"></a>

#### Boundedness / 函数的有界性

<!-- site:lesson {"id":"function-boundedness","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to show that a horizontal bound works for the entire domain, or produce inputs that defeat it.**

Look at $f(x)=1/x$ on $(0,1]$. At $x=1$, the output is $1$. As you move toward the open endpoint $0$, outputs grow larger. The input interval is short, but that says little about the height of its graph.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能证明一条水平界对整个定义域有效，或者找出超出任意候选界的输入。**

看 $(0,1]$ 上的 $f(x)=1/x$。当 $x=1$，输出为 $1$。越靠近不包含的端点 $0$，输出越大。输入区间很短，图形在竖直方向却未必有界。

</details>

<!-- site:block rule -->

##### Definitions and notation

On a set $D$, an upper bound is a real number $M$ such that $f(x)\le M$ for every $x\in D$. A lower bound is a real number $m$ such that $m\le f(x)$ for every $x\in D$. If both bounds exist, the function is bounded on $D$. An equivalent test is $|f(x)|\le K$ for all $x\in D$ for some $K\ge0$. A bound does not have to be attained.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

在集合 $D$ 上，若对所有 $x\in D$ 都有 $f(x)\le M$，实数 $M$ 就是上界。若对所有 $x\in D$ 有 $m\le f(x)$，实数 $m$ 就是下界。上下界都存在时，函数在 $D$ 上有界。等价地，存在 $K\ge0$ 使所有 $x\in D$ 都满足 $|f(x)|\le K$。界不一定会被取到。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=1/x$ on $(0,1]$, we have $f(x)\ge1$, so $1$ is a lower bound. To show there is no upper bound, start with any proposed real $M$. Choose a positive integer $n>M$ and let $x=1/n$. This input is allowed, and $f(x)=n>M$. Since we can defeat any proposed bound, the function is unbounded above.

If the domain is changed to $[1/2,1]$, both $1\le f(x)$ and $f(x)\le2$ hold. The same formula has different boundedness on the new domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $(0,1]$ 上的 $f(x)=1/x$，有 $f(x)\ge1$，所以 $1$ 是下界。要证明无上界，从任意候选实数 $M$ 开始。取正整数 $n>M$，令 $x=1/n$。这是允许的输入，并且 $f(x)=n>M$。任意候选界都能被超出，因此函数无上界。

若定义域改为 $[1/2,1]$，则同时有 $1\le f(x)$ 和 $f(x)\le2$。公式相同，换一个定义域，有界性就不同了。

</details>

<!-- site:block check -->

##### Self-check

For $f(x)=x$ on $(0,1)$, is $1$ an upper bound? Is it a maximum value?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $(0,1)$ 上的 $f(x)=x$，$1$ 是上界吗？它是最大值吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

An upper bound bounds every output. A maximum must also be attained at an admissible input.

**Solution**

$0<x<1\ \Longrightarrow\ x<(x+1)/2<1.$

It is an upper bound because every output is below $1$. It is not a maximum because the input $1$ is excluded. For any allowed input $x$, the next input $(x+1)/2$ is still allowed and produces a larger output.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

上界只要求不被超过，最大值还必须是某个实取函数值。

**解答**

$0<x<1\ \Longrightarrow\ x<(x+1)/2<1.$

它是上界，因为每个输出都小于 $1$。它不是最大值，因为输入 $1$ 被排除。对任意允许的输入 $x$，$(x+1)/2$ 仍是允许的，并且会产生更大的输出。

</details>

</details>


<a id="function-monotonicity"></a>

#### Monotonicity / 函数的单调性

<!-- site:lesson {"id":"function-monotonicity","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to prove the direction of change on a specified interval.**

For $f(x)=x^2$, moving from $0$ to $2$ increases the height. Moving from $-2$ to $0$ decreases it. Before calling a graph increasing, ask which part of the input axis the statement refers to.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能证明函数在一个指定区间上的变化方向。**

对 $f(x)=x^2$，从 $0$ 移到 $2$ 时图形升高，从 $-2$ 移到 $0$ 时图形降低。说函数递增之前，先问清楚讨论的是输入轴上的哪一段。

</details>

<!-- site:block rule -->

##### Definitions and notation

On an interval $I$, a function is nondecreasing if $x_1<x_2$ in $I$ always implies $f(x_1)\le f(x_2)$. Strict increase uses $f(x_1)<f(x_2)$. Reverse the respective inequalities to define a nonincreasing or a strictly decreasing function. Comparing just a few points can suggest the direction. A proof must handle an arbitrary pair.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

在区间 $I$ 上，若 $I$ 内任意 $x_1<x_2$ 都能推出 $f(x_1)\le f(x_2)$，函数就单调不减。严格递增要求 $f(x_1)<f(x_2)$。单调不增或严格递减则将相应的输出不等号反向。试几个点可以帮助猜走势，证明要处理任意一对点。

</details>

<!-- site:block steps -->

##### Worked example

Compare $f(x_2)-f(x_1)$ rather than the two squares separately:
$$
f(x_2)-f(x_1)=(x_2-x_1)(x_2+x_1).
$$
The first factor is positive when $x_1<x_2$. On $[0,+\infty)$ the second factor is positive as well, so the function strictly increases there. On $(-\infty,0]$ the second factor is negative, so the function strictly decreases there. On all of $\mathbb R$, a pair from the negative half defeats global increase, and a pair from the positive half defeats global decrease.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

比较 $f(x_2)-f(x_1)$，比把两个平方各算一遍更能看出符号：
$$
f(x_2)-f(x_1)=(x_2-x_1)(x_2+x_1).
$$
当 $x_1<x_2$ 时，第一个因子为正。在 $[0,+\infty)$ 上，第二个因子也为正，因此函数严格递增。在 $(-\infty,0]$ 上，第二个因子为负，因此函数严格递减。放到整个 $\mathbb R$ 上，两侧各能找到点对，分别否定两个全局单调方向。

</details>

<!-- site:block check -->

##### Self-check

Can $f(x)=x^2$ be nondecreasing on $[-1,2]$ just because $f(-1)<f(2)$? Give a pair of inputs that justifies your conclusion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

仅因为 $f(-1)<f(2)$，就能说 $f(x)=x^2$ 在 $[-1,2]$ 上单调不减吗？找一对能作出判断的点。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Monotonicity quantifies over every ordered pair. Look for a pair whose outputs reverse that order.

**Solution**

$-1<0,\qquad (-1)^2=1>0^2=0.$

No. Take $x_1=-1$ and $x_2=0$. Then $x_1<x_2$ but $f(x_1)>f(x_2)$. One failing pair disproves the universal claim.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

区间单调性涉及所有有序输入对，找一对违反次序的输入即可。

**解答**

$-1<0,\qquad (-1)^2=1>0^2=0.$

不能。取 $x_1=-1$、$x_2=0$，就有 $x_1<x_2$，但 $f(x_1)>f(x_2)$。一个不符合条件的点对足以否定这条全称判断。

</details>

</details>


<a id="function-parity"></a>

#### Even and odd functions / 函数的奇偶性

<!-- site:lesson {"id":"function-parity","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to test symmetry by pairing each input with its opposite.**

If you know a graph on the right of the vertical axis, can you reconstruct its left half? A node at $(x,y)$ might produce $(-x,y)$ by reflection, or $(-x,-y)$ by a half-turn about the origin. The algebra records which kind of pairing the function follows.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把每个输入与它的相反数配对，检验函数的对称性。**

如果已知图形在纵轴右边的样子，能否据此画出左半边？点 $(x,y)$ 可以关于纵轴反射到 $(-x,y)$，也可以绕原点转半圈到 $(-x,-y)$。函数是否遵循这种配对，可以用代数式检验。

</details>

<!-- site:block rule -->

##### Definitions and notation

Begin by checking that the domain is symmetric about $0$, so $x$ in the domain always implies $-x$ is also in it. On such a domain, $f$ is even if $f(-x)=f(x)$ for all inputs, and $f$ is odd if $f(-x)=-f(x)$ for all inputs. If an odd function is defined at $0$, these equations force $f(0)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

先检查定义域是否关于 $0$ 对称。也就是说，定义域包含 $x$ 就要包含 $-x$。在这种定义域上，对所有输入有 $f(-x)=f(x)$ 时，$f$ 为偶函数；恒有 $f(-x)=-f(x)$ 时，$f$ 为奇函数。若奇函数在 $0$ 有定义，就必须满足 $f(0)=0$。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x^2+1$ on $\mathbb R$, the domain passes the symmetry check. Now compute $f(-x)=(-x)^2+1=x^2+1=f(x)$, so the graph reflects about the vertical axis. For $g(x)=x^3$, $g(-x)=-x^3=-g(x)$, so the graph has origin symmetry. If the first formula is restricted to $[0,+\infty)$, the inputs no longer come in opposite pairs and the parity test breaks at the domain step.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $\mathbb R$ 上的 $f(x)=x^2+1$，定义域通过对称性检查。再计算 $f(-x)=(-x)^2+1=x^2+1=f(x)$，可知图形关于纵轴对称。对 $g(x)=x^3$，有 $g(-x)=-x^3=-g(x)$，所以它关于原点对称。若把第一个公式限制在 $[0,+\infty)$，输入不再成对出现，检验在定义域这一步就不成立。

</details>

<!-- site:block check -->

##### Self-check

Can a real function on a symmetric domain be both even and odd? What must it look like?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在对称定义域上的实值函数，能既是奇函数又是偶函数吗？它必须长什么样？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Combine the parity identities at the same pair of inputs, then verify the candidate.

**Solution**

$f(x)=f(-x)=-f(x)\ \Longrightarrow\ 2f(x)=0.$

Yes. The two equations give $f(x)=-f(x)$ for every input, which forces $f(x)=0$. The zero function on any symmetric domain satisfies both.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把奇性和偶性对同一对输入给出的等式相连，再检验所得候选。

**解答**

$f(x)=f(-x)=-f(x)\ \Longrightarrow\ 2f(x)=0.$

可以。两个等式合起来给出对每个输入都有 $f(x)=-f(x)$，从而只能有 $f(x)=0$。任意对称定义域上的零函数都满足两条要求。

</details>

</details>


<a id="function-periodicity"></a>

#### Periodicity / 函数的周期性

<!-- site:lesson {"id":"function-periodicity","status":"deep","phase":2,"prerequisites":["function-equality"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish a repeating shift from an accidental repeated value.**

The sine graph contains many pairs of equal values. One pair alone cannot tell you why the entire wave repeats. A period must shift every input by the same amount while preserving its output.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能区分整段图形的重复平移与两个点碰巧取到相同的值。**

正弦图形上有许多两两相等的函数值。仅有一对点取值相同，不能说明整个波形为何重复。周期要求统一平移每个输入，输出都保持相同。

</details>

<!-- site:block rule -->

##### Definitions and notation

For a function on $\mathbb R$, a positive number $T$ is a period if $f(x+T)=f(x)$ for every $x$. On a smaller domain $D$, the shift must preserve the domain as well, meaning $x\in D$ exactly when $x+T\in D$. For example, a shift by $\pi$ carries the excluded points of $\tan x$ onto the same set of excluded points and preserves every defined value. The smallest positive period, when it exists, is the fundamental period. Every positive shift is a period of a constant function on $\mathbb R$, so there is no smallest one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对定义在 $\mathbb R$ 上的函数，若对每个 $x$ 都有 $f(x+T)=f(x)$，则正数 $T$ 是一个周期。若定义域是较小的集合 $D$，平移还要使定义域与原来重合，即 $x\in D$ 当且仅当 $x+T\in D$。例如，平移 $\pi$ 后，$\tan x$ 无定义的点仍重合，有定义处的函数值也逐点重合。所有正周期中最小的叫作最小正周期。定义在 $\mathbb R$ 上的常函数以任意正数为周期，因此没有最小正周期。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=\sin(2x)$, an input shift $T$ changes the angle inside the sine by $2T$. Choose $T=\pi$ so that the angle increases by $2\pi$. Then $\sin(2(x+\pi))=\sin(2x+2\pi)=\sin(2x)$ for every $x$. To rule out any smaller positive period, recall that $\sin$ has fundamental period $2\pi$. Since the inner angle $2x$ runs through all real values, a smaller period of $f$ would give a sine period strictly between $0$ and $2\pi$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=\sin(2x)$，输入平移 $T$ 后，正弦中的角度改变 $2T$。取 $T=\pi$，让角度增加 $2\pi$。于是对任意 $x$，都有 $\sin(2(x+\pi))=\sin(2x+2\pi)=\sin(2x)$。要排除更小的正周期，可以利用正弦函数 $\sin$ 的最小正周期为 $2\pi$。内层角度 $2x$ 遍历全体实数，若 $f$ 有更小的周期，就会得到一个严格介于 $0$ 和 $2\pi$ 之间的正弦周期。

</details>

<!-- site:block check -->

##### Self-check

For the same $f$, $f(0)=f(\pi/2)$. Does that make $\pi/2$ a period? Check at $x=\pi/4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对同一个 $f$，有 $f(0)=f(\pi/2)$。这能说明 $\pi/2$ 是周期吗？用 $x=\pi/4$ 检查。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Periodicity requires agreement at every input and its translate. Test a point besides zero.

**Solution**

$\pi/4+\pi/2=3\pi/4,\qquad 1\ne-1.$

No. At $x=\pi/4$ the output is $1$, while adding the proposed shift gives $f(3\pi/4)=-1$. One pair of unequal outputs rules out the period.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

检验周期需要比较每个输入与其平移后的输出，不能只看零处。

**解答**

$\pi/4+\pi/2=3\pi/4,\qquad 1\ne-1.$

不能。$x=\pi/4$ 时的输出为 $1$，平移建议的距离后却有 $f(3\pi/4)=-1$。一对不相等的输出就能排除这个周期。

</details>

</details>


<a id="section-1-1-4"></a>

### 1.1.4 Composite and Inverse Functions / 复合函数与反函数

<a id="function-composition"></a>

#### Composition of functions / 函数复合

<!-- site:lesson {"id":"function-composition","status":"deep","phase":2,"prerequisites":["function-domain-range"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to put two rules in the right order and find which inputs can pass through both.**

Suppose one machine turns $x$ into $2-x$, and the next takes the square root. Both machines have their own input restrictions. The second machine will only receive what the first produces, so its restriction must be checked on that intermediate value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能按正确顺序串联两条规则，并找出能通过两步的输入。**

假设第一台机器把 $x$ 变成 $2-x$，第二台再开平方。每台都有各自的输入要求。第二台只能收到第一台的输出，所以它的限制要用在这个中间值上。

</details>

<!-- site:block rule -->

##### Definitions and notation

For $(f\circ g)(x)=f(g(x))$, apply $g$ first. The domain is
$$
\{x:x\in D_g\ \text{and}\ g(x)\in D_f\}.
$$
The original input must belong to $D_g$, and the intermediate value must belong to $D_f$. Changing the order changes which value must pass the second restriction. The two compositions can therefore have different formulas and different domains.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对于 $(f\circ g)(x)=f(g(x))$，先用 $g$。它的定义域是
$$
\{x:x\in D_g\ \text{且}\ g(x)\in D_f\}.
$$
也就是既要求输入属于 $D_g$，又要求中间值属于 $D_f$。交换运算顺序，就会改变第二步检验的值，因此两个复合的公式和定义域都可能不同。

</details>

<!-- site:block steps -->

##### Worked example

Take $g(x)=2-x$ and $f(u)=\sqrt{u}$. First compute $u=2-x$, which is available for every real input. Then require $u\ge0$, so $x\le2$. Thus $(f\circ g)(x)=\sqrt{2-x}$ on $(-\infty,2]$.

For the reverse order, the first step is $\sqrt{x}$, requiring $x\ge0$. The second rule simply subtracts the result from $2$, so $(g\circ f)(x)=2-\sqrt{x}$ on $[0,+\infty)$. Even at the common input $x=0$, the outputs $\sqrt2$ and $2$ differ.

<!-- site:component
{"id":"composition-input-flow","kind":"interactive-flow","mount":"after-current-paragraph","data":{"inner":"2-x","outer":"sqrt(u)","orders":["f-after-g","g-after-f"],"initialOrder":"f-after-g","inputs":[-1,0,2,3],"initialInput":0},"behavior":["Display input, intermediate value and output as separate labeled states.","If a square-root stage receives a negative value, stop at that stage and show its unmet condition instead of a numerical output.","Preserve the chosen input when switching order."],"a11y":{"en":"Trace the same input through two rules in either order and identify which condition stops an invalid input.","zh":"追踪同一输入按两种顺序经过两条规则，并指出无效输入在哪一步被拦下。"},"fallback":"A shared bilingual table comparing the two orders at x=-1,0,2,3 with the failing stage marked."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $g(x)=2-x$、$f(u)=\sqrt{u}$。先算 $u=2-x$，这一步允许所有实数输入。再要求 $u\ge0$，得到 $x\le2$。因此 $(f\circ g)(x)=\sqrt{2-x}$，定义域为 $(-\infty,2]$。

反过来，第一步是 $\sqrt{x}$，要求 $x\ge0$。第二步只需用 $2$ 减去前一步结果，所以 $(g\circ f)(x)=2-\sqrt{x}$，定义域为 $[0,+\infty)$。即使在共同输入 $x=0$，两个输出 $\sqrt2$ 和 $2$ 也不同。

</details>

<!-- site:block check -->

##### Self-check

For $f(u)=1/u$ and $g(x)=x^2-1$, why are both $x=1$ and $x=-1$ excluded from $f\circ g$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $f(u)=1/u$、$g(x)=x^2-1$，为什么 $x=1$ 和 $x=-1$ 都要从 $f\circ g$ 的定义域里排除？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Find the input excluded by the outer function, then find its preimages under the inner function.

**Solution**

$g(x)=0\iff (x-1)(x+1)=0.$

Both inputs pass the first stage but produce $g(x)=0$. The second stage requires $u\ne0$. The domain is therefore $\mathbb R\setminus\{-1,1\}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先列出外函数禁止的输入，再反求哪些原输入会产生它。

**解答**

$g(x)=0\iff (x-1)(x+1)=0.$

两个输入都通过第一步，但都得到 $g(x)=0$。第二步要求 $u\ne0$，所以定义域是 $\mathbb R\setminus\{-1,1\}$。

</details>

</details>


<a id="function-inverse"></a>

#### Inverse functions / 反函数

<!-- site:lesson {"id":"function-inverse","status":"deep","phase":2,"prerequisites":["function-composition","function-monotonicity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to undo a function without losing track of the branch.**

If a machine squares every real input, an output of $9$ could have come from $3$ or $-3$. There is no unique way to run it backward. If the original inputs are all nonnegative, the same output determines exactly one original input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能反向还原一个函数，同时分清应该用哪条分支。**

如果机器把任意实数平方，输出 $9$ 可能来自 $3$，也可能来自 $-3$，因此反向没有唯一答案。若原输入都非负，同样的输出就只对应一个原输入。

</details>

<!-- site:block rule -->

##### Definitions and notation

A function has an inverse from its range back to its domain when it is one-to-one. That means different inputs never share an output. Strict monotonicity is one way to ensure this on an interval. Writing the inverse as $f^{-1}$, the defining identities are
$$
f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y.
$$
Use the first for inputs in the original domain and the second for inputs in the original range. The superscript in $f^{-1}$ means inverse function, not reciprocal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

若函数是一一对应到其值域的，它就有从值域返回定义域的反函数。这里的要求是不同输入不会得到同一输出。在区间上严格单调可以保证这一点。反函数记为 $f^{-1}$，两条反向验证式为
$$
f^{-1}(f(x))=x,\qquad f(f^{-1}(y))=y.
$$
第一式用于原定义域内的输入，第二式用于原值域内的输入。$f^{-1}$ 中的上标表示反函数，无需取倒数。

</details>

<!-- site:block steps -->

##### Worked example

Restrict $f(x)=x^2$ to $x\ge0$. Its range is $y\ge0$. Solve $y=x^2$ using the original branch restriction to obtain $x=\sqrt y$. Then $\sqrt{x^2}=x$ for $x\ge0$, and $(\sqrt y)^2=y$ for $y\ge0$. Both identities hold on the intended inputs.

If you restrict the original function to $x\le0$ instead, $y=x^2$ leads to $x=-\sqrt y$. The output range stays the same, but the sign of the inverse records which original branch you chose.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

把 $f(x)=x^2$ 限制在 $x\ge0$，值域是 $y\ge0$。解 $y=x^2$ 时带上原分支条件，得到 $x=\sqrt y$。验证时，$x\ge0$ 保证 $\sqrt{x^2}=x$，$y\ge0$ 保证 $(\sqrt y)^2=y$。两式在各自允许的输入上都成立。

若改为把原函数限制在 $x\le0$，同一个 $y=x^2$ 要解成 $x=-\sqrt y$。原函数的值域相同，但反函数的符号记录了你选的原分支。

</details>

<!-- site:block check -->

##### Self-check

Why does checking only $(\sqrt y)^2=y$ fail to prove that the square function on all of $\mathbb R$ has an inverse?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么只验证 $(\sqrt y)^2=y$，不能证明定义在整个 $\mathbb R$ 上的平方函数有反函数？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

An inverse must recover a unique input. Examine what happens to the sign after squaring.

**Solution**

$(-2)^2=2^2=4,\qquad \sqrt4=2.$

The other composition is $\sqrt{x^2}=|x|$. It gives $-x$ for $x<0$, so it does not recover the original negative input. The fact that two inputs share an output prevents an inverse on the whole domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

反函数要能从输出唯一还原输入，检查平方后丢失的符号。

**解答**

$(-2)^2=2^2=4,\qquad \sqrt4=2.$

另一方向得到 $\sqrt{x^2}=|x|$。当 $x<0$ 时，它给出 $-x$，不能还原原来的负数输入。两个输入共用一个输出，导致整个定义域上无法定义反函数。

</details>

</details>


<a id="section-1-1-5"></a>

### 1.1.5 Basic Elementary Functions and Elementary Functions / 基本初等函数和初等函数

<a id="function-basic-elementary"></a>

#### Basic elementary functions / 基本初等函数

<!-- site:lesson {"id":"function-basic-elementary","status":"deep","phase":2,"prerequisites":["function-domain-range","function-inverse"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize the basic families and choose the right domain check for each.**

In $2^x$ and $x^2$, the symbol $x$ moves from the exponent to the base. That small change affects how the expression behaves and even which inputs are allowed in more general cases. Recognizing the family tells you which restriction to check first.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别基本函数族，并选择相应的定义域检验。**

在 $2^x$ 与 $x^2$ 之间，符号 $x$ 从指数换到了底数。这个小变化会影响函数行为；在更一般的情形中，甚至会改变允许的输入。先认出函数族，才能知道应优先检查什么。

</details>

<!-- site:block rule -->

##### Concepts and results

- **Constants** $f(x)=c$ and positive integer **powers** such as $x^2$ have all real inputs. For a general real power $x^\alpha$, positive bases always work. At zero or negative bases, check the exponent and the real interpretation separately.
- An **exponential** $a^x$ with $a>0$, $a\ne1$ is defined for all real $x$. Its inverse **logarithm** $\log_a x$ takes only $x>0$.
- **Trigonometric functions** such as $\sin x$ and $\cos x$ accept all real angles. A quotient such as $\tan x=\sin x/\cos x$ excludes zeros of its denominator.
- **Inverse trigonometric functions** use a specified one-to-one branch of the original function. For $\arcsin x$, the input must lie in $[-1,1]$ because that is the range of sine on its chosen branch.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

- **常值函数** $f(x)=c$ 和 $x^2$ 这样的正整数**幂函数**可以取任意实数输入。对一般实指数幂 $x^\alpha$，正底数总可用，零或负底数是否可用，要结合指数和所采用的实数解释判断。
- **指数函数** $a^x$ 在 $a>0$、$a\ne1$ 时对所有实数 $x$ 有定义。它的反函数**对数函数** $\log_a x$ 只接受 $x>0$。
- $\sin x$、$\cos x$ 等**三角函数**接受任意实数角。$\tan x=\sin x/\cos x$ 这样的商要排除分母的零点。
- **反三角函数**取原函数的一一对应分支。对 $\arcsin x$，输入必须在 $[-1,1]$ 内，因为这是正弦在所选分支上的值域。

</details>

<!-- site:block steps -->

##### Worked example

Compare $\sqrt x=x^{1/2}$, $2^x$, and $\log_2 x$. For the first, the exponent is fixed and the real square root needs $x\ge0$. For the second, the base is positive and fixed, so negative $x$ gives a positive reciprocal power. For the third, the input must be a possible output of $2^x$, so $x>0$. In particular $0$ is allowed by the first two formulas but excluded by the logarithm.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

比较 $\sqrt x=x^{1/2}$、$2^x$ 和 $\log_2 x$。第一式的指数固定，实数平方根要求 $x\ge0$。第二式的底数固定且为正，负的 $x$ 会得到正的倒数幂。第三式的输入必须是 $2^x$ 能取到的输出，所以 $x>0$。特别地，前两式允许输入 $0$，对数却排除它。

</details>

<!-- site:block check -->

##### Self-check

Which of $\arcsin x$ and $\log_2 x$ is defined at $x=0$? Which is defined at $x=2$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\arcsin x$ 与 $\log_2 x$ 中，哪个能接受 $x=0$？哪个能接受 $x=2$？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the ranges of sine and of the exponential function to obtain the domains of their inverses.

**Solution**

$$
\operatorname{dom}(\arcsin)=[-1,1],\qquad \operatorname{dom}(\log_2)=(0,\infty)
$$

At $x=0$, only $\arcsin x$ is defined. At $x=2$, only $\log_2 x$ is defined. Their domains are determined by the ranges of the corresponding one-to-one functions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别从正弦的值域和正指数函数的值域确定反函数的定义域。

**解答**

$$
\operatorname{dom}(\arcsin)=[-1,1],\qquad \operatorname{dom}(\log_2)=(0,\infty)
$$

$x=0$ 时只有 $\arcsin x$ 有定义；$x=2$ 时只有 $\log_2 x$ 有定义。它们接受输入的范围来自不同的反函数关系。

</details>

</details>


<a id="function-elementary-construction"></a>

#### Construction of elementary functions / 初等函数的构造

<!-- site:lesson {"id":"function-elementary-construction","status":"deep","phase":2,"prerequisites":["function-basic-elementary","function-composition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read an elementary formula as a sequence of operations and propagate the domain restrictions.**

Consider $\ln(1-x^2)$. To compute it, you square the input, subtract that square from one, and only then take the logarithm. If you look just at the outside logarithm, the question is which intermediate values it receives.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把初等函数公式拆成运算步骤，并把每一步的限制传回原输入。**

看 $\ln(1-x^2)$。计算时先把输入平方，用一减去这个平方，最后才取对数。遇到最外层的对数，真正要检查的是传到这一步的中间值。

</details>

<!-- site:block rule -->

##### Concepts and results

An elementary function is formed from basic elementary functions using finitely many compositions and arithmetic operations. To find a natural domain, inspect the inner expressions first. Combine all imposed conditions, including nonzero denominators, permitted root inputs, and positive logarithm arguments.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

初等函数由基本初等函数经有限次复合和四则运算构成。求自然定义域时，先查看内层表达式，再合并所有限制，包括分母非零、根式允许的输入，以及对数真数为正。

</details>

<!-- site:block steps -->

##### Worked example

For $\ln(1-x^2)$, the operation $x^2$ has no real restriction. The subtraction also works for all real inputs. The logarithm adds $1-x^2>0$, equivalent to $-1<x<1$. Thus the domain is $(-1,1)$. At $x=1$ or $x=-1$, the preceding operations still produce a number, but that number is $0$, so the final stage fails.

For $\sqrt{1-x^2}$, the inner steps are the same. The final condition becomes $1-x^2\ge0$, so the endpoints are included. Comparing those two formulas isolates which operation changes the domain.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $\ln(1-x^2)$，$x^2$ 没有实数输入限制，减法也适用于所有实数。对数加入条件 $1-x^2>0$，等价于 $-1<x<1$，所以定义域是 $(-1,1)$。在 $x=1$ 或 $x=-1$，前面的运算仍能算出数，但得到的是 $0$，最后一步失败。

改为 $\sqrt{1-x^2}$ 时，内层步骤相同，最后的条件变为 $1-x^2\ge0$，端点也就包含在内。比较这两个公式，可以看清是哪一步改变了定义域。

</details>

<!-- site:block check -->

##### Self-check

Find the domain of $1/\sqrt{1-x^2}$. Is the condition on the radicand the same as for a square root on its own?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

求 $1/\sqrt{1-x^2}$ 的定义域。被开方数的条件与单独的平方根一样吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Intersect the real-square-root condition with the nonzero-denominator condition.

**Solution**

$1-x^2\ge0,\ \sqrt{1-x^2}\ne0\iff x^2<1.$

Here the square root is also the denominator, so it must exist and be nonzero. Together these require $1-x^2>0$, giving $(-1,1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把实平方根的存在条件与分母非零条件求交。

**解答**

$1-x^2\ge0,\ \sqrt{1-x^2}\ne0\iff x^2<1.$

这里平方根还作分母，所以它既要有定义，又必须非零。两条合起来要求 $1-x^2>0$，得到 $(-1,1)$。

</details>

</details>


<a id="function-hyperbolic-identities"></a>

#### Hyperbolic identities / 双曲函数恒等式

<!-- site:lesson {"id":"function-hyperbolic-identities","status":"deep","phase":2,"prerequisites":["function-basic-elementary"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recover a hyperbolic identity from exponentials.**

The terms $e^x$ and $e^{-x}$ swap when $x$ changes sign. Their average therefore stays the same, while half their difference reverses sign. That observation predicts the symmetry of the two functions before you do any algebra.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从指数表达式推导双曲函数恒等式。**

$x$ 变号时，$e^x$ 与 $e^{-x}$ 交换位置。因此它们的平均值保持不变，半差则会变号。用这个观察，在计算前就能猜出两个函数的对称性。

</details>

<!-- site:block rule -->

##### Concepts and results

The basic definitions are
$$
\sinh x=\frac{e^x-e^{-x}}2,\qquad
\cosh x=\frac{e^x+e^{-x}}2,\qquad
\tanh x=\frac{\sinh x}{\cosh x}.
$$
The first is odd, the second is even, and $\cosh x$ is positive because both exponentials are positive. Thus the quotient $\tanh x$ is defined for every real input.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

基本定义为
$$
\sinh x=\frac{e^x-e^{-x}}2,\qquad
\cosh x=\frac{e^x+e^{-x}}2,\qquad
\tanh x=\frac{\sinh x}{\cosh x}.
$$
第一个是奇函数，第二个是偶函数。两个指数项都为正，所以 $\cosh x$ 为正，商 $\tanh x$ 在所有实数上都有定义。

</details>

<!-- site:block steps -->

##### Worked example

To find $\cosh^2 x-\sinh^2 x$, look for a difference of squares rather than expanding both squares. The definitions give $\cosh x+\sinh x=e^x$ and $\cosh x-\sinh x=e^{-x}$. Multiplying them gives
$$
\cosh^2 x-\sinh^2 x=e^x e^{-x}=1.
$$
This also shows $\cosh x\ge1$, since $\cosh^2 x=1+\sinh^2 x$ and $\cosh x>0$. The minus sign in the identity follows from the factorization.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

求 $\cosh^2 x-\sinh^2 x$ 时，先找平方差结构。由定义得到 $\cosh x+\sinh x=e^x$ 和 $\cosh x-\sinh x=e^{-x}$。把两式相乘：
$$
\cosh^2 x-\sinh^2 x=e^x e^{-x}=1.
$$
这还说明 $\cosh x\ge1$，因为 $\cosh^2 x=1+\sinh^2 x$ 且 $\cosh x>0$。恒等式中的减号来自平方差分解。

</details>

<!-- site:block check -->

##### Self-check

Can $\tanh x$ ever equal $1$ for finite real $x$? Use the identity to decide.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在有限的实数 $x$ 处，$\tanh x$ 能等于 $1$ 吗？用刚才的恒等式判断。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Divide the hyperbolic identity by a positive square and check whether the remaining term can vanish.

**Solution**

$\cosh^2x-\sinh^2x=1,\qquad \cosh x=(e^x+e^{-x})/2>0.$

No. Dividing the identity by $\cosh^2 x$ gives $1-\tanh^2 x=1/\cosh^2 x>0$. Hence $|\tanh x|<1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

从双曲恒等式除以正的平方，判断所得余项能否为零。

**解答**

$\cosh^2x-\sinh^2x=1,\qquad \cosh x=(e^x+e^{-x})/2>0.$

不能。恒等式两边除以 $\cosh^2 x$，得到 $1-\tanh^2 x=1/\cosh^2 x>0$，所以 $|\tanh x|<1$。

</details>

</details>


<a id="function-inverse-hyperbolic"></a>

#### Inverse hyperbolic functions / 反双曲函数

<!-- site:lesson {"id":"function-inverse-hyperbolic","status":"deep","phase":2,"prerequisites":["function-inverse","function-hyperbolic-identities"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to solve an inverse hyperbolic equation and justify the chosen root.**

In $x=\sinh y$, the unknown $y$ appears in two exponents. Set $u=e^y$ so that the other exponential becomes $1/u$. Now you can solve an algebraic equation first. The crucial extra information is that $u$ must be positive.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能解反双曲函数方程，并说明为什么选中某个根。**

在 $x=\sinh y$ 中，未知量 $y$ 出现在两个指数里。令 $u=e^y$，另一个指数项就成了 $1/u$。这样可以先解一个代数方程。关键的额外信息是 $u$ 必须为正。

</details>

<!-- site:block rule -->

##### Concepts and results

For the usual real branches,
$$
\begin{aligned}
\operatorname{arsinh}x&=\ln(x+\sqrt{x^2+1}) &&(x\in\mathbb R),\\
\operatorname{arcosh}x&=\ln(x+\sqrt{x^2-1}) &&(x\ge1),\\
\operatorname{artanh}x&=\tfrac12\ln\frac{1+x}{1-x} &&(|x|<1).
\end{aligned}
$$
The first inverts $\sinh$ on all real inputs. The second uses the branch $y\ge0$ of $\cosh$, since $\cosh$ is even. The third uses the range $(-1,1)$ of $\tanh$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

通常采用下列实数分支：
$$
\begin{aligned}
\operatorname{arsinh}x&=\ln(x+\sqrt{x^2+1}) &&(x\in\mathbb R),\\
\operatorname{arcosh}x&=\ln(x+\sqrt{x^2-1}) &&(x\ge1),\\
\operatorname{artanh}x&=\tfrac12\ln\frac{1+x}{1-x} &&(|x|<1).
\end{aligned}
$$
第一式反解整个实轴上的 $\sinh$。第二式选 $\cosh$ 的 $y\ge0$ 分支，因为 $\cosh$ 是偶函数。第三式使用 $\tanh$ 的值域 $(-1,1)$。

</details>

<!-- site:block steps -->

##### Worked example

For $x=\sinh y$, write $2x=u-1/u$. Multiply by the positive $u$ to obtain $u^2-2xu-1=0$. Its roots are $x+\sqrt{x^2+1}$ and $x-\sqrt{x^2+1}$. Since $\sqrt{x^2+1}>|x|$, only the first is positive. Taking $\ln u$ gives the first formula.

For $x=\cosh y$, the sign in $2x=u+1/u$ changes the quadratic. For $x>1$ both roots $x\pm\sqrt{x^2-1}$ are positive, so positivity alone no longer selects one. The branch $y\ge0$ requires $u\ge1$, which picks the plus sign. At $x=1$ the roots coincide.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x=\sinh y$，写成 $2x=u-1/u$。乘上正数 $u$，得到 $u^2-2xu-1=0$。两根为 $x+\sqrt{x^2+1}$ 和 $x-\sqrt{x^2+1}$。由 $\sqrt{x^2+1}>|x|$ 可知仅第一根为正。取 $\ln u$ 就得到第一式。

对 $x=\cosh y$，方程 $2x=u+1/u$ 的符号会改变二次方程。当 $x>1$ 时，两根 $x\pm\sqrt{x^2-1}$ 都是正的，只看正负已不能选出一根。分支 $y\ge0$ 要求 $u\ge1$，因此取加号。$x=1$ 时两根重合。

</details>

<!-- site:block check -->

##### Self-check

Why is there no real value of $\operatorname{arcosh}(1/2)$, regardless of the branch?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么无论选哪个分支，$\operatorname{arcosh}(1/2)$ 都没有实数值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Bound the real hyperbolic cosine from below before testing the proposed inverse argument.

**Solution**

$\cosh y-1=(e^{y/2}-e^{-y/2})^2/2\ge0.$

Every real output of $\cosh$ satisfies $\cosh y\ge1$, so no real input can map to $1/2$. The inverse input must lie in the original range.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先求双曲余弦在实轴上的下界，再检查可能的反函数输入。

**解答**

$\cosh y-1=(e^{y/2}-e^{-y/2})^2/2\ge0.$

$\cosh$ 的每个实数输出都满足 $\cosh y\ge1$，所以找不到映到 $1/2$ 的实数输入。反函数的输入必须来自原值域。

</details>

</details>


<a id="section-1-2"></a>

## 1.2 Limits of Sequences / 数列的极限


<a id="section-1-2-1"></a>

### 1.2.1 The Idea of a Limit / 极限思想

<a id="sequence-limit-intuition"></a>

#### Geometric interpretation of sequence convergence / 数列收敛的几何意义

<!-- site:lesson {"id":"sequence-limit-intuition","status":"deep","phase":2,"prerequisites":[],"aliases":["Intuition for sequence limits","数列极限的直观判断"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to use a table of terms to guess a limit and tell what still needs proof.**

A sequence is an ordered list indexed by positive integers. For $a_n=(n+1)/n$, the first few terms are easy to calculate. The useful question is what remains true far down the list, when $n$ keeps increasing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用数列表猜测极限，并说明哪些判断还需要证明。**

数列是一列按正整数编号的数。对 $a_n=(n+1)/n$，容易算出前几项。更值得问的是：当 $n$ 一直增大、走到数列很靠后的位置时，有什么规律能始终成立？

</details>

<!-- site:block rule -->

##### Concepts and results

To say that a sequence tends to $L$ means its terms eventually stay within any chosen positive distance of $L$. A table or a graph helps you guess $L$, but the word “stay” refers to the entire tail. It takes an argument about all sufficiently large indices to establish that claim.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

数列趋于 $L$，指的是无论指定多小的一段正距离，从某一项起，每一项到 $L$ 的距离都比它小。表格和图像能帮助猜出 $L$，要验证「以后一直如此」，就要处理所有充分大的下标。

</details>

<!-- site:block steps -->

##### Worked example

Rewrite $a_n=(n+1)/n$ as $1+1/n$. At $n=1,10,100$, the values are $2,1.1,1.01$. The useful part of the rewrite is the exact distance from $1$: it is $1/n$, which gets small as the index grows. That explains the pattern beyond the three displayed rows.

Now compare $1+(-1)^n/n$. Its terms alternate sides, but the distance from $1$ is still $1/n$. It can converge without moving in one fixed direction. In contrast the values of $(-1)^n$ remain at the same distance from $0$ and keep alternating between two separated heights.

<!-- site:component
{"id":"sequence-tail-distance","kind":"calculation-table","mount":"after-current-paragraph","data":{"indices":[1,2,9,10,99,100],"sequences":["1+1/n","1+(-1)^n/n","(-1)^n"],"comparisonTargets":[1,1,0]},"behavior":["Show values and absolute distance from each listed target in the same table. Use a sign or position cue to distinguish alternating sides from shrinking distance.","Use one set of indices and matching precision in both languages."],"a11y":{"en":"The first two sequences get closer to one, while the third keeps the same distance from zero.","zh":"前两个数列到 1 的距离越来越小，第三个数列到 0 的距离不变。"},"fallback":"The same table with six rows and labeled values and distances."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

将 $a_n=(n+1)/n$ 写成 $1+1/n$。当 $n=1,10,100$ 时，取值分别为 $2,1.1,1.01$。改写的关键是看出了它到 $1$ 的精确距离：$1/n$。下标越大，这个距离越小。这才解释了表中三行以外的规律。

再看 $1+(-1)^n/n$。各项在两侧交替出现，但到 $1$ 的距离仍为 $1/n$。即使不沿同一个方向移动，也可以收敛。相比之下，$(-1)^n$ 到 $0$ 的距离不变，并始终在两个分开的高度之间交替。

</details>

<!-- site:block check -->

##### Self-check

If the first ten terms of a sequence are exactly $1$, does that prove that its limit is $1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

如果一个数列的前十项都恰好是 $1$，能由此证明极限也是 $1$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Keep the same ten initial terms and construct two continuations with different limits.

**Solution**

$a_n=1\ (n\ge1);\qquad b_n=1\ (n\le10),\quad b_n=4\ (n>10).$

No. The later terms could all be $4$, in which case the limit is $4$. To prove a limit you need information about the tail, however convincing the first ten values look.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

固定前十项后可以自由构造尾部；试造两个极限不同的延拓。

**解答**

$a_n=1\ (n\ge1);\qquad b_n=1\ (n\le10),\quad b_n=4\ (n>10).$

不能。后面的项可以全部等于 $4$，此时极限为 $4$。无论前十项看起来多么一致，证明极限都需要了解尾部。

</details>

</details>


<a id="section-1-2-2"></a>

### 1.2.2 Definition of the Limit of a Sequence / 数列极限的定义

<a id="sequence-read-terms"></a>

#### Explicit and recursive formulas for sequences / 数列的通项公式与递推公式

<!-- site:lesson {"id":"sequence-read-terms","status":"deep","phase":2,"prerequisites":[],"aliases":["Terms of a sequence","数列的项"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read a sequence formula and use a starting value to follow a recurrence.**

The symbol $a_3$ means “the value at position $3$.” To find it, first look for how the rule is written. A formula in the index lets you jump straight to that position. A relation between consecutive terms tells you how to move from one position to the next.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能读懂数列通项，也能从初值出发按递推式逐项计算。**

符号 $a_3$ 表示「第 $3$ 个位置的数」。要求它，先看规则怎样给出。若公式直接含下标，就能跳到该位置。若给的是相邻两项的关系，就得知道怎样从当前位置走到下一个。

</details>

<!-- site:block rule -->

##### Concepts and results

A real sequence assigns a real number $a_n$ to each positive integer $n$. An explicit formula computes $a_n$ directly from $n$. A recurrence such as $a_{n+1}=2a_n$ needs an initial value such as $a_1$, because the recurrence by itself does not tell you where to start.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

实数列为每个正整数 $n$ 指定一个实数 $a_n$。通项公式直接用 $n$ 算出 $a_n$。像 $a_{n+1}=2a_n$ 这样的递推式还要给初值，例如 $a_1$，因为递推关系本身没有给出起点。

</details>

<!-- site:block steps -->

##### Worked example

Start with $a_1=1$ and $a_{n+1}=2a_n$. Substituting $n=1$ gives $a_2=2$. Carry that result forward to get $a_3=4$, then $a_4=8$. The first four terms suggest $a_n=2^{n-1}$. Check the index at the start. At $n=1$ this is $1$, and multiplying by $2$ gives $2^n$, exactly the formula at the next index. These two checks show the explicit rule agrees with the recurrence.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

从 $a_1=1$ 和 $a_{n+1}=2a_n$ 出发。令 $n=1$，得 $a_2=2$。带着结果继续算，得到 $a_3=4$、$a_4=8$。前四项提示通项可能是 $a_n=2^{n-1}$。先核对起点：$n=1$ 时结果为 $1$。再核对递推：乘以 $2$ 后变成 $2^n$，恰好是下一个下标对应的值。两步合起来，说明这个通项与递推一致。

</details>

<!-- site:block check -->

##### Self-check

With $b_1=2$ and $b_{n+1}=b_n+3$, what are the first three terms? How many additions are needed to get to index $n$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $b_1=2$、$b_{n+1}=b_n+3$，前三项是什么？走到下标 $n$ 一共要加几次？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Iterate twice, then count the increments between the first index and the requested index.

**Solution**

$b_2=2+3,\qquad b_3=(2+3)+3,\qquad b_n-b_1=\sum_{k=1}^{n-1}3.$

The terms are $2,5,8$. From index $1$ to index $n$ there are $n-1$ moves, so $b_n=2+3(n-1)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先迭代两次，再数从第一个下标到目标下标之间的间隔。

**解答**

$b_2=2+3,\qquad b_3=(2+3)+3,\qquad b_n-b_1=\sum_{k=1}^{n-1}3.$

前三项为 $2,5,8$。从下标 $1$ 到下标 $n$ 一共走 $n-1$ 步，所以 $b_n=2+3(n-1)$。

</details>

</details>


<a id="sequence-limit-definition"></a>

#### The $\varepsilon$–$N$ definition of a sequence limit / 数列极限的 $\varepsilon$–$N$ 定义

<!-- site:lesson {"id":"sequence-limit-definition","status":"deep","phase":2,"prerequisites":["sequence-limit-intuition","sequence-read-terms"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a demanded accuracy into a tail cutoff and prove the limit.**

For $a_n=1/n$, seeing that $a_{100}=0.01$ suggests closeness to $0$. Now suppose you want all following terms within $0.001$, and then someone asks for an even smaller error. You need a general rule for how far to go, rather than a single large index that happens to look convincing.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从要求的精度出发选出一个下标阈值，并证明极限。**

对 $a_n=1/n$，看到 $a_{100}=0.01$，可以猜测它接近 $0$。现在要求之后所有项的误差小于 $0.001$，接着又可能要求更小的误差。你需要的是一个通用的下标选择方法，而非某个看起来足够大的下标。

</details>

<!-- site:block rule -->

##### Definitions and notation

The statement $\lim_{n\to\infty}a_n=L$ means
$$
\forall\varepsilon>0,\quad \exists N\in\mathbb N,\quad \forall n\in\mathbb N,\quad
n>N\ \Longrightarrow\ |a_n-L|<\varepsilon.
$$
The tolerance $\varepsilon$ is given first. You then pick a cutoff $N$ that may depend on it. Every index beyond your cutoff must pass the same test. The first $N$ terms are irrelevant to this particular test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

$\lim_{n\to\infty}a_n=L$ 的含义是
$$
\forall\varepsilon>0,\quad \exists N\in\mathbb N,\quad \forall n\in\mathbb N,\quad
n>N\ \Longrightarrow\ |a_n-L|<\varepsilon.
$$
先给出误差要求 $\varepsilon$，再选一个可以依赖它的阈值 $N$。超过阈值的每个下标都要通过同一个检验。前 $N$ 项不在这次检验范围内。

</details>

<!-- site:block steps -->

##### Worked example

For $a_n=1/n$ and candidate limit $L=0$, the error is $1/n$. Work backward by solving $1/n<\varepsilon$, which gives $n>1/\varepsilon$. Now work forward. For a given $\varepsilon>0$, choose $N=\lceil1/\varepsilon\rceil$, where the ceiling rounds up to an integer. Whenever $n>N$, we have $n>1/\varepsilon$ and therefore $1/n<\varepsilon$. This also handles strictness when $1/\varepsilon$ is itself an integer. At tolerance $0.001$, the choice is $N=1000$ and the guarantee begins at $n=1001$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $a_n=1/n$ 和候选极限 $L=0$，误差为 $1/n$。先倒推，解 $1/n<\varepsilon$ 得 $n>1/\varepsilon$。再正向验证。对给定的 $\varepsilon>0$，取 $N=\lceil1/\varepsilon\rceil$，上取整符号表示向上取整数。只要 $n>N$，就有 $n>1/\varepsilon$，因此 $1/n<\varepsilon$。即使 $1/\varepsilon$ 本身是整数，严格不等号也成立。若误差要求为 $0.001$，可取 $N=1000$，从 $n=1001$ 开始得到保证。

</details>

<!-- site:block check -->

##### Self-check

For $b_n=2-1/(n+1)$, use the same idea to choose a cutoff proving $b_n\to2$. Does reusing $N=\lceil1/\varepsilon\rceil$ work?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $b_n=2-1/(n+1)$，用同一个思路选阈值证明 $b_n\to2$。沿用 $N=\lceil1/\varepsilon\rceil$ 可以吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The definition asks for a strict error bound at every index beyond the threshold.

**Solution**

$$
n>N=\lceil1/\varepsilon\rceil\ \Longrightarrow\ |b_n-2|=1/(n+1)<1/n<\varepsilon
$$

Yes. The distance is $1/(n+1)$, which is smaller than $1/n$. For $n>N$, the old guarantee $1/n<\varepsilon$ still works. A valid cutoff need not be the smallest.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

极限定义要求所有阈值之后的误差严格小于给定容差。

**解答**

$$
n>N=\lceil1/\varepsilon\rceil\ \Longrightarrow\ |b_n-2|=1/(n+1)<1/n<\varepsilon
$$

可以。距离是 $1/(n+1)$，它比 $1/n$ 更小。当 $n>N$ 时，之前的保证 $1/n<\varepsilon$ 仍然有效。定义不要求选最小的阈值。

</details>

</details>


<a id="section-1-2-3"></a>

### 1.2.3 Properties of Convergent Sequences / 数列极限的性质

<a id="sequence-limit-uniqueness"></a>

#### Uniqueness of the limit of a sequence / 数列极限的唯一性

<!-- site:lesson {"id":"sequence-limit-uniqueness","status":"deep","phase":2,"prerequisites":["sequence-limit-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to rule out two distinct limits using the distance between them.**

Suppose two people propose different target values for the same sequence. For a while, a broad tolerance around each target might include the same terms. The key is that both proposed limits have to survive arbitrarily narrow tolerances.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能利用两个目标之间的距离，排除同一数列有两个不同极限。**

假设两个人给同一个数列提出了不同的目标值。若各自允许的误差很大，一些项可能同时落在两个范围内。关键在于：若两者都是极限，无论把误差缩得多小，两个要求都要成立。

</details>

<!-- site:block rule -->

##### Uniqueness of the limit

A convergent sequence has exactly one real limit. A proof uses the same sufficiently late term for both limit guarantees. If one condition starts after one cutoff and the other starts after another, use an index greater than both.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**极限的唯一性**

收敛数列的实数极限唯一。证明时要让同一个足够靠后的项同时满足两个极限要求。若两个要求分别从不同的阈值后开始，就选一个比两个阈值都大的下标。

</details>

<!-- site:block steps -->

##### Worked example

Suppose $A$ and $B$ are distinct limits. Their distance is $d=|A-B|>0$. Choose $\varepsilon=d/3$ so that two intervals of this radius cannot overlap. Pick one $n$ beyond both cutoffs. By the two guarantees,
$$
d=|A-B|\le |A-a_n|+|a_n-B|<2\varepsilon=\frac{2d}{3}.
$$
The inequality contradicts $d>0$. The fraction $1/3$ is convenient because twice that radius is strictly less than the distance separating the targets.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

假设 $A$ 和 $B$ 是两个不同的极限。它们的距离是 $d=|A-B|>0$。取 $\varepsilon=d/3$，让以两者为中心的误差区间无法重叠。选同一个 $n$，比两个阈值都大。由两个极限的保证，
$$
d=|A-B|\le |A-a_n|+|a_n-B|<2\varepsilon=\frac{2d}{3}.
$$
这与 $d>0$ 矛盾。取 $1/3$ 只是方便，因为这个半径的两倍严格小于两个目标间的距离。

</details>

<!-- site:block check -->

##### Self-check

If the proposed limits are $0$ and $2$, could you run the same contradiction with $\varepsilon=0.9$? What happens if you try $\varepsilon=2$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若候选极限为 $0$ 和 $2$，用 $\varepsilon=0.9$ 能得到相同的矛盾吗？若取 $\varepsilon=2$ 呢？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

If a tail term is close to both candidates, the triangle inequality bounds the distance between them.

**Solution**

$2=|2-0|\le|2-a_n|+|a_n-0|<2\varepsilon.$

The first choice works because $2(0.9)<2$. The second does not provide a contradiction from the distance bound, since $2(2)>2$. A limit must satisfy every positive tolerance, so you are free to choose one that separates the proposed targets.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

若尾项同时靠近两候选极限，用三角不等式限制候选极限的间距。

**解答**

$2=|2-0|\le|2-a_n|+|a_n-0|<2\varepsilon.$

第一个选择可以，因为 $2(0.9)<2$。第二个不能靠距离界得到矛盾，因为 $2(2)>2$。极限必须满足每个正误差要求，因此你可以选一个足以分开两个候选值的误差。

</details>

</details>


<a id="sequence-limit-boundedness"></a>

#### Boundedness of convergent sequences / 收敛数列的有界性

<!-- site:lesson {"id":"sequence-limit-boundedness","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","function-boundedness"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to bound a convergent sequence without overlooking its first few terms.**

A sequence may begin with a very large term and then settle close to its limit. Convergence tells you about the tail. To bound the whole sequence, you need one argument for the tail and another for the finite beginning.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能给收敛数列找一个覆盖全体项的界，并且考虑到开头的几项。**

数列可能以一个很大的数开头，之后才逐渐稳定在极限附近。收敛给的是尾部信息。要给整个数列找界，需要分别处理尾部和有限的开头。

</details>

<!-- site:block rule -->

##### Boundedness of convergent sequences

If $a_n\to L$ for a finite $L$, there is a real $K$ such that $|a_n|\le K$ for every index $n$. Thus an unbounded sequence cannot converge to a finite limit. The converse fails: values can stay in a fixed interval forever without approaching one point.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**收敛数列的有界性**

若 $a_n\to L$ 且 $L$ 有限，则存在实数 $K$，使每个下标 $n$ 都满足 $|a_n|\le K$。因此无界数列不可能收敛到有限极限。反过来不成立：各项可以一直留在一个固定区间里，却不靠近同一个点。

</details>

<!-- site:block steps -->

##### Worked example

Use the limit definition with the tolerance $1$. Beyond some $N$, $|a_n-L|<1$, and the triangle inequality gives $|a_n|\le|L|+1$. Enlarge this tail bound if needed by putting
$$
K=\max\{|a_1|,\dots,|a_N|,\ |L|+1\}.
$$
The maximum exists because the list is finite. The single number $K$ now handles either region. To see why boundedness alone is insufficient, $(-1)^n$ stays in $[-1,1]$ but keeps returning to both separated endpoint values.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在极限定义中取误差 $1$。超过某个 $N$ 后，$|a_n-L|<1$，用三角不等式得到 $|a_n|\le|L|+1$。必要时把尾部的界扩大，取
$$
K=\max\{|a_1|,\dots,|a_N|,\ |L|+1\}.
$$
因为只有有限个数，最大值存在。同一个 $K$ 现在能管住前后两段。反过来看为什么有界不够：$(-1)^n$ 一直在 $[-1,1]$ 内，却反复回到两个分开的端点。

</details>

<!-- site:block check -->

##### Self-check

A convergent sequence has limit $0$, its first term is $100$, and all remaining terms have magnitude below $1$. Which bound includes every term?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

一个收敛数列的极限为 $0$，首项为 $100$，其余项绝对值均小于 $1$。哪个界能覆盖所有项？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Bound the initial term and the tail separately, then take the larger bound.

**Solution**

$\max\{|a_1|,1\}=\max\{100,1\}=100.$

Use $K=100$. The bound $1$ describes the tail but misses the first term. Changing that one term would not alter the limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把有限的首项与已受控的尾部分别估计，再取两个界中较大的一个。

**解答**

$\max\{|a_1|,1\}=\max\{100,1\}=100.$

取 $K=100$。界 $1$ 能描述尾部，但漏掉首项。改变这个首项不会改变极限。

</details>

</details>


<a id="sequence-limit-order"></a>

#### Preservation of sign and order for convergent sequences / 数列极限的保号性与保序性

<!-- site:lesson {"id":"sequence-limit-order","status":"deep","phase":2,"prerequisites":["sequence-limit-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to reason about signs and inequalities that hold eventually.**

If $a_n$ approaches a positive number, it must eventually stay on the positive side of zero. The same picture works for two different limits. Find two disjoint neighborhoods that are separated in the same order as the limits, and late terms cannot reverse that order.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能推断数列尾部的符号和大小关系。**

若 $a_n$ 趋于一个正数，它最终必须留在零的正侧。两个不同极限的情形也可以这样想：给各自的极限选两个互不相交且顺序分明的邻域，足够靠后的项就无法颠倒顺序。

</details>

<!-- site:block rule -->

##### Concepts and results

If $a_n\to A>0$, then $a_n>0$ eventually. A negative limit gives eventual negativity. If $a_n\to A$, $b_n\to B$, and $a_n\le b_n$ eventually, then $A\le B$. Conversely, if $A<B$, then $a_n<b_n$ eventually. The word “eventually” allows finitely many early exceptions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $a_n\to A>0$，则最终有 $a_n>0$。负极限则推出尾部为负。若 $a_n\to A$、$b_n\to B$，且最终有 $a_n\le b_n$，则 $A\le B$。反过来，若 $A<B$，则最终有 $a_n<b_n$。「最终」允许开头有有限个例外。

</details>

<!-- site:block steps -->

##### Worked example

To prove the positive case, set $\varepsilon=A/2$, so late terms satisfy $a_n>A/2>0$. For $A<B$, use the same radius $\varepsilon=(B-A)/3$ around both limits. Once both conditions hold,
$$
a_n<A+\varepsilon<B-\varepsilon<b_n.
$$
The gap between the middle bounds is what makes the ordering strict. This also proves the earlier weak-order rule: if $a_n\le b_n$ eventually, assuming $A>B$ would force the reverse strict ordering on the tail.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

要证明正值的情形，取 $\varepsilon=A/2$，从而尾项满足 $a_n>A/2>0$。当 $A<B$，给两个极限取同一个半径 $\varepsilon=(B-A)/3$。两个条件同时成立后，
$$
a_n<A+\varepsilon<B-\varepsilon<b_n.
$$
中间两个界有间隔，所以能得到严格顺序。这也证明了前面的弱不等式规则：若最终有 $a_n\le b_n$，假设 $A>B$ 会迫使尾部出现相反的严格顺序。

</details>

<!-- site:block check -->

##### Self-check

Suppose $a_n\to A$ and $b_n\to B$. If $a_n<b_n$ for every $n$, must $A<B$? Try $a_n=0$ and $b_n=1/n$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $a_n\to A$ 且 $b_n\to B$。若对每个 $n$ 都有 $a_n<b_n$，一定有 $A<B$ 吗？试试 $a_n=0$、$b_n=1/n$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Take the two limits separately and test whether their positive difference can shrink to zero.

**Solution**

$b_n-a_n=1/n>0,\qquad \lim_{n\to\infty}(b_n-a_n)=0.$

Both limits are $0$ despite the strict comparison at each index. The weak inequality $A\le B$ is what survives in general.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别取极限，观察两个数列之间的严格差能否趋于零。

**解答**

$b_n-a_n=1/n>0,\qquad \lim_{n\to\infty}(b_n-a_n)=0.$

尽管每一项的比较都是严格的，两者的极限都为 $0$。一般只能保证 $A\le B$。

</details>

</details>


<a id="sequence-subsequence"></a>

#### Subsequences and divergence / 子列与发散判别

<!-- site:lesson {"id":"sequence-subsequence","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","sequence-limit-uniqueness"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to use two different patterns in the same sequence to prove divergence.**

Keep only the terms with even indices, or only those with odd indices. Each selection remains an infinite ordered list from the original sequence. If the whole sequence eventually stays close to one number, both selected tails have to stay close to that same number.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能利用同一个数列中的两种规律证明发散。**

只保留偶数下标的项，或只保留奇数下标的项。每种选择仍是从原数列按顺序挑出的无限多项。如果原数列最终始终接近同一个数，这两条挑出的尾部也必须都接近那个数。

</details>

<!-- site:block rule -->

##### Concepts and results

A subsequence $a_{n_k}$ has positive integer indices $n_1<n_2<\cdots$. If $a_n\to L$, then every subsequence also tends to $L$. Indeed, $n_k\ge k$, so the selected indices eventually pass any cutoff used for the original sequence. Finding two subsequences with different limits therefore disproves convergence of the original sequence.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

子列 $a_{n_k}$ 的正整数下标满足 $n_1<n_2<\cdots$。若 $a_n\to L$，每条子列也趋于 $L$。因为 $n_k\ge k$，所以挑出的下标最终会超过原数列证明中的任意阈值。因此，只要找到两条极限不同的子列，就能证明原数列不收敛。

</details>

<!-- site:block steps -->

##### Worked example

For $a_n=(-1)^n+1/n$, use indices that keep the alternating sign fixed. With $n=2k$, the terms are $1+1/(2k)$ and tend to $1$. With $n=2k-1$, they are $-1+1/(2k-1)$ and tend to $-1$. The shrinking correction does not remove the two different targets. If the full sequence converged, both targets would have to equal its limit, which is impossible.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $a_n=(-1)^n+1/n$，挑出能让交替符号保持不变的下标。当 $n=2k$，各项为 $1+1/(2k)$，趋于 $1$。当 $n=2k-1$，各项为 $-1+1/(2k-1)$，趋于 $-1$。逐渐缩小的修正项无法消掉两个不同的目标。若原数列收敛，两者都必须等于原数列的极限，这是不可能的。

</details>

<!-- site:block check -->

##### Self-check

A learner shows that the subsequence of even-indexed terms tends to $1$ and stops. Why does this alone neither prove convergence nor prove divergence of the whole sequence?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

有人证明了偶数下标子列趋于 $1$ 就停下来。为什么这既不能证明整个数列收敛，也不能证明它发散？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare an odd-indexed tail tending to 1 with one fixed at a different constant.

**Solution**

Let $a_{2k}=b_{2k}=1$, with $a_{2k-1}=1$ but $b_{2k-1}=3$. The first sequence converges to $1$, whereas the even and odd subsequences of the second have different limits.

The remaining terms could also tend to $1$, or could follow a different pattern. The proof for convergence must control all sufficiently late terms. For this divergence method, a second subsequence with a different limit is decisive.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分别构造一个奇数项也趋于 1 的数列和一个奇数项恒为其他常数的数列。

**解答**

设两个数列都有 $a_{2k}=b_{2k}=1$，但 $a_{2k-1}=1,\ b_{2k-1}=3$。前者收敛到 $1$，后者的奇、偶子列极限不同。

尚未检查的项可能也趋于 $1$，也可能按另一种规律变化。要证明收敛，必须控制所有充分靠后的项。用这里的方法证明发散时，关键是找出极限不同的第二条子列。

</details>

</details>


<a id="section-1-2-4"></a>

### 1.2.4 Limit Laws for Sequences / 数列极限的四则运算

<a id="sequence-limit-arithmetic"></a>

#### Arithmetic of sequence limits / 数列极限的四则运算

<!-- site:lesson {"id":"sequence-limit-arithmetic","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","sequence-limit-boundedness"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to combine known limits and recognize when a quotient needs more work.**

In $(2n+1)/(n+2)$, the numerator and denominator both grow. Dividing both by $n$ reveals what remains at the same scale. The resulting denominator tends to a nonzero number, which is the fact that makes the quotient rule usable.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能组合已知极限，并辨认什么时候商还需要化简。**

在 $(2n+1)/(n+2)$ 中，分子与分母都在增长。同除以 $n$，就能看出在同一尺度下各自留下了什么。化简后的分母趋于非零数，这才使商的极限法则可以使用。

</details>

<!-- site:block rule -->

##### Concepts and results

If $a_n\to A$ and $b_n\to B$ are finite, then the limits of $a_n+b_n$, $a_n-b_n$, and $a_nb_n$ are $A+B$, $A-B$, and $AB$, respectively. If $B\ne0$, then $b_n$ is eventually nonzero and $a_n/b_n\to A/B$. A zero denominator limit requires a separate argument.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $a_n\to A$、$b_n\to B$ 且极限有限，则 $a_n+b_n$、$a_n-b_n$、$a_nb_n$ 分别趋于 $A+B$、$A-B$、$AB$。若 $B\ne0$，则尾部的 $b_n$ 非零，且 $a_n/b_n\to A/B$。分母极限为零时，要另作分析。

</details>

<!-- site:block steps -->

##### Worked example

Divide through by $n$ to obtain
$$
\frac{2n+1}{n+2}=\frac{2+1/n}{1+2/n}.
$$
The numerator tends to $2$ and the denominator tends to $1$, so the answer is $2$. For the reasoning behind the restriction, if $b_n\to B\ne0$, choose an error below $|B|/2$. Then eventually $|b_n|>|B|/2$, so dividing cannot amplify errors without bound. For the product rule, the identity $a_nb_n-AB=a_n(b_n-B)+B(a_n-A)$ makes the error small because the convergent sequence $a_n$ is bounded and both differences tend to zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

同除以 $n$ 得
$$
\frac{2n+1}{n+2}=\frac{2+1/n}{1+2/n}.
$$
分子趋于 $2$，分母趋于 $1$，所以结果为 $2$。来看限制的理由。若 $b_n\to B\ne0$，把误差取到小于 $|B|/2$，就可保证尾部有 $|b_n|>|B|/2$，除法不会把误差无界放大。对乘法法则，恒等式 $a_nb_n-AB=a_n(b_n-B)+B(a_n-A)$ 将误差拆成两部分。收敛数列 $a_n$ 有界，而两个差均趋于零，因此乘积的误差趋于零。

</details>

<!-- site:block check -->

##### Self-check

Both numerator and denominator tend to $0$ in $(1/n)/(1/n^2)$. What does simplifying first show?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $(1/n)/(1/n^2)$ 中，分子分母都趋于 $0$。先化简能看出什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Every denominator is nonzero, so simplify the expression before taking its limit.

**Solution**

$\dfrac{1/n}{1/n^2}=\dfrac{n^2}{n}=n\quad(n\ge1).$

The quotient is $n$, which grows without bound. A zero denominator limit does not determine the behavior of the quotient.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

分母每项非零，可以在取极限前做代数化简。

**解答**

$\dfrac{1/n}{1/n^2}=\dfrac{n^2}{n}=n\quad(n\ge1).$

原商等于 $n$，它无界增长。分母极限为零时，不能据此确定商的行为。

</details>

</details>


<a id="section-1-2-5"></a>

### 1.2.5 Convergence Criteria for Sequences / 数列极限存在准则

<a id="sequence-squeeze"></a>

#### Squeeze theorem for sequences / 数列的夹逼准则

<!-- site:lesson {"id":"sequence-squeeze","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","sequence-limit-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to contain an awkward sequence between two simpler ones.**

The sign of $\sin n$ varies, so directly describing its limit is not the right task for $\sin n/n$. Instead, ask how far the quotient can get from zero even at the largest possible numerator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用两个更容易求极限的数列夹住一个难处理的数列。**

$\sin n$ 的符号不断变化，直接去描述它的极限并不能解决 $\sin n/n$ 的问题。可以改问：分子取到最大可能幅度时，整个商最多离零多远？

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $u_n\le a_n\le v_n$ eventually and $u_n,v_n\to L$, then $a_n\to L$. The two bounds must approach the same target. For any prescribed $\varepsilon>0$, choose an index beyond the cutoffs of both bounding sequences and beyond the start of the inequalities. Both bounds then lie within $\varepsilon$ of $L$, forcing the middle term into the same interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若最终有 $u_n\le a_n\le v_n$ 且 $u_n,v_n\to L$，则 $a_n\to L$。上下界必须趋于同一个值。任给 $\varepsilon>0$，将下标取到超出两个界数列的阈值，也超过夹逼不等式开始成立的位置。此时两界到 $L$ 的距离都小于 $\varepsilon$，中间项只能落在同一个区间里。

</details>

<!-- site:block steps -->

##### Worked example

Start with $-1\le\sin n\le1$. Since $n>0$, dividing preserves both directions:
$$
-\frac1n\le\frac{\sin n}{n}\le\frac1n.
$$
Both outer sequences tend to $0$, so the middle sequence tends to $0$. A useful equivalent way to find the bounds is $|\sin n/n|\le1/n$. The numerator may oscillate as much as it wants within the given bound, but its contribution is shrunk by the increasing denominator.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

先用 $-1\le\sin n\le1$。因为 $n>0$，同除后两个不等号方向都保持：
$$
-\frac1n\le\frac{\sin n}{n}\le\frac1n.
$$
两边都趋于 $0$，故中间数列也趋于 $0$。也可从同一个绝对值界 $|\sin n/n|\le1/n$ 找出两侧。分子在给定范围内可以振荡，但不断增大的分母会缩小它的影响。

</details>

<!-- site:block check -->

##### Self-check

If $-1\le a_n\le1$ for every $n$, can you use the squeeze theorem to conclude that $a_n\to0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若对每个 $n$ 都有 $-1\le a_n\le1$，能用夹逼准则推出 $a_n\to0$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check that the bounding sequences have the same limit. If not, test the claim using a constant sequence within the bounds.

**Solution**

$-1\le1\le1,\qquad \lim_{n\to\infty}1=1.$

No. These bounds tend to $-1$ and $1$, which are different. For instance the constant sequence $a_n=1$ also stays between them. You need tighter bounds that tend to the same value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

夹逼时核对两界是否趋于同一值；否则用满足原界的常数列检验结论。

**解答**

$-1\le1\le1,\qquad \lim_{n\to\infty}1=1.$

不能。这两个界分别趋于 $-1$、$1$，极限不同。例如常数列 $a_n=1$ 也夹在其中。要用夹逼准则，需找到趋于同一个值的更紧的界。

</details>

</details>


<a id="sequence-monotone-convergence"></a>

#### The monotone convergence theorem for sequences / 数列的单调有界收敛准则

<!-- site:lesson {"id":"sequence-monotone-convergence","status":"deep","phase":2,"prerequisites":["function-monotonicity","sequence-limit-boundedness","sequence-limit-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to prove convergence of a recurrence before solving its limit equation.**

Start with $a_1=0$ and compute each new value by averaging the previous one with $2$. The beginning is $0,1,1.5,1.75$. The terms move upward, yet each new value still stays at or below $2$. Those two observations together suggest convergence.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能先证明递推数列收敛，再解极限方程。**

从 $a_1=0$ 出发，把前一项与 $2$ 取平均得到下一项。开头是 $0,1,1.5,1.75$。各项向上走，但还是不超过 $2$。两个现象合在一起，提示数列会收敛。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

A nondecreasing real sequence bounded above converges to the supremum of its values, meaning their least upper bound. A nonincreasing real sequence bounded below converges to their greatest lower bound. For the first case, if the supremum is $S$, there is a term above $S-\varepsilon$ for every $\varepsilon>0$. All later terms stay above that term and at or below $S$. The decreasing case reverses the bounds and uses the infimum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

单调不减且有上界的实数列收敛于各项的上确界，即最小上界。单调不增且有下界的实数列收敛于各项的最大下界。对第一种情形，设上确界为 $S$，则任给 $\varepsilon>0$，都有一项高于 $S-\varepsilon$。后续各项不会低于这一项，也不会超过 $S$。递减情形把界的方向反过来，并使用下确界。

</details>

<!-- site:block steps -->

##### Worked example

For $a_{n+1}=(a_n+2)/2$, begin with $0\le a_1\le2$. Whenever $0\le a_n\le2$, their average with $2$ lies in $[0,2]$. Induction supplies an upper bound for all indices. Also
$$
a_{n+1}-a_n=\frac{2-a_n}{2}\ge0.
$$
Now the monotone convergence theorem gives a finite limit $L$. The shifted sequence $a_{n+1}$ has the same limit, so passing to the limit in the recurrence gives $L=(L+2)/2$ and hence $L=2$. The limit equation is used only after existence is established.

<!-- site:component
{"id":"recurrence-toward-two","kind":"calculation-table","mount":"after-current-paragraph","data":{"rule":"a_{n+1}=(a_n+2)/2","starts":[0,3],"initialStart":0,"indices":[1,2,3,4,5,6],"referenceValue":2},"behavior":["Use one switch for the starting value, and share the table across languages.","Plot or list the direction of successive change and the exact distance from 2. With start 0 the terms increase, and with start 3 they decrease."],"a11y":{"en":"Changing the starting value changes the direction of the terms, while both sequences stay on their initial side of 2.","zh":"改变初值会改变数列的单调方向，两种数列都始终留在 2 的初始一侧。"},"fallback":"A shared two-column comparison of the iterates from 0 and 3, with both initial terms included."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $a_{n+1}=(a_n+2)/2$，从 $0\le a_1\le2$ 开始。只要 $0\le a_n\le2$，它和 $2$ 的平均数就属于 $[0,2]$。用归纳得到对所有下标有效的上界。并且
$$
a_{n+1}-a_n=\frac{2-a_n}{2}\ge0.
$$
现在单调有界准则保证有限极限 $L$ 存在。移位数列 $a_{n+1}$ 有相同极限，所以递推式两边取极限得到 $L=(L+2)/2$，从而 $L=2$。先有收敛的证明，才能把这个方程作为极限方程使用。

</details>

<!-- site:block check -->

##### Self-check

Let $a_1=3$ and $a_{n+1}=(a_n+2)/2$. Determine whether the sequence is increasing or decreasing, give a bound, and find its limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $a_1=3$ 且 $a_{n+1}=(a_n+2)/2$。判断数列的单调方向，给出一个界，并求其极限。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Track the distance from the fixed point to see the lower bound and direction of motion together.

**Solution**

$a_{n+1}-2=(a_n-2)/2,\quad a_1-2=1\ \Longrightarrow\ a_n=2+2^{1-n}.$

Averaging with $2$ keeps every term at least $2$. Then $a_{n+1}-a_n=(2-a_n)/2\le0$, so the sequence is nonincreasing and bounded below. It converges, and the same limit equation gives $L=2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先写出每步到不动点的距离，这同时给出下界与逼近方向。

**解答**

$a_{n+1}-2=(a_n-2)/2,\quad a_1-2=1\ \Longrightarrow\ a_n=2+2^{1-n}.$

和 $2$ 取平均，使每一项都不低于 $2$。于是 $a_{n+1}-a_n=(2-a_n)/2\le0$，数列单调不增且有下界。它收敛，同一个极限方程仍给出 $L=2$。

</details>

</details>


<a id="sequence-cauchy"></a>

#### The Cauchy criterion for convergence of real sequences / 实数列的柯西收敛准则

<!-- site:lesson {"id":"sequence-cauchy","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","sequence-monotone-convergence"],"aliases":["Cauchy convergence criterion","柯西收敛准则"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to test whether a real sequence converges without guessing its limit first.**

A limit proof usually starts with a candidate $L$. Sometimes you do not know it, but can still ask whether any two sufficiently late terms are close to each other. This compares values you already have instead of comparing each one with an unknown target.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在不知道候选极限时，判断实数列是否收敛。**

极限证明通常从候选值 $L$ 开始。有时不知道它，却能问任意两项足够靠后的数是否彼此接近。这样比较的是已经有的数，而不是与一个未知目标逐个比较。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

A real sequence converges if and only if for every $\varepsilon>0$ there is an integer $N$ such that
$$
m,n>N\ \Longrightarrow\ |a_m-a_n|<\varepsilon.
$$
The same threshold $N$ must work for every pair of indices $m,n>N$. Checking just consecutive terms allows small changes to accumulate and does not establish the Cauchy property.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

实数列收敛当且仅当对每个 $\varepsilon>0$，都存在整数 $N$，使得
$$
m,n>N\ \Longrightarrow\ |a_m-a_n|<\varepsilon.
$$
同一个阈值 $N$ 必须适用于所有满足 $m,n>N$ 的下标对。若只检查相邻两项，小变化仍可能不断累积，无法得出柯西条件。

</details>

<!-- site:block steps -->

##### Worked example

If $a_n\to L$, make each late term lie within $\varepsilon/2$ of $L$. The triangle inequality then guarantees $|a_m-a_n|<\varepsilon$. Conversely, the Cauchy condition with tolerance $1$ bounds one tail by keeping it within distance $1$ of a fixed term from that tail. The finite prefix is bounded too.

For each tail, take its infimum $s_N$ and supremum $t_N$. When the cutoff grows, the tail shrinks, so $s_N$ is nondecreasing and $t_N$ is nonincreasing. Both are bounded. For large $N$, the Cauchy condition makes $0\le t_N-s_N\le\varepsilon$, since any two terms of that tail differ by less than $\varepsilon$. The two bounds therefore converge to the same value. Each $a_{N+1}$ lies between them, so it converges to that value too. This direction uses completeness of the real numbers through the supremum and infimum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

若 $a_n\to L$，让尾部每一项到 $L$ 的距离小于 $\varepsilon/2$。三角不等式就保证 $|a_m-a_n|<\varepsilon$。反之，取容差 $1$，柯西条件能把某段尾部限制在距其中一个固定项 $1$ 以内。有限的前缀也有界。

对每段尾部取下确界 $s_N$ 与上确界 $t_N$。阈值增大后尾部缩小，因此 $s_N$ 单调不减，$t_N$ 单调不增，并且两者都有界。足够大的 $N$ 下，尾部任意两项的差小于 $\varepsilon$，所以 $0\le t_N-s_N\le\varepsilon$。两个界因此趋于同一值。每个 $a_{N+1}$ 都夹在相应两界之间，所以也趋于该值。这个方向通过上下确界用到了实数的完备性。

</details>

<!-- site:block check -->

##### Self-check

Let $a_n=1+1/2+\cdots+1/n$. The difference between consecutive terms is $a_{n+1}-a_n=1/(n+1)\to0$. Check $a_{2n}-a_n$ to decide if the sequence is Cauchy.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

设 $a_n=1+1/2+\cdots+1/n$。相邻两项之差为 $a_{n+1}-a_n=1/(n+1)\to0$。检查 $a_{2n}-a_n$，判断它是否是柯西数列。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The Cauchy condition controls every pair of sufficiently large indices, including nonconsecutive ones.

**Solution**

$a_{2n}-a_n=\sum_{k=n+1}^{2n}1/k\ge n/(2n)=1/2.$

The difference contains $n$ summands, each at least $1/(2n)$, so $a_{2n}-a_n\ge1/2$. You can take both indices beyond every proposed cutoff and still fail a tolerance of $1/2$. The sequence is not Cauchy.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

柯西条件控制任意两个足够靠后的下标，不限于相邻项。

**解答**

$a_{2n}-a_n=\sum_{k=n+1}^{2n}1/k\ge n/(2n)=1/2.$

这个差含有 $n$ 项，每项至少为 $1/(2n)$，所以 $a_{2n}-a_n\ge1/2$。任意阈值之后都能找出这两个下标，却仍通不过 $1/2$ 的误差要求。因此数列不是柯西数列。

</details>

</details>


<a id="section-1-3"></a>

## 1.3 Limits of Functions / 函数的极限


<a id="section-1-3-1"></a>

### 1.3.1 Definition of the Limit of a Function / 函数极限的定义

<a id="limit-at-infinity"></a>

#### Finite limits at infinity / 无穷远处的有限极限

<!-- site:lesson {"id":"limit-at-infinity","status":"deep","phase":1,"prerequisites":["sequence-limit-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose a cutoff beyond which every output is within a given distance of its limit.**

Imagine that a readout is given by $f(x)=2+1/x$ for $x>0$. At $x=10$ it reads $2.1$, and at $x=100$ it reads $2.01$. Both readings suggest $2$. Suppose you need an error of **less than** $0.05$ from then on. Checking a few large inputs gives you a guess. To make a guarantee, look for a number $M$ such that **every** input with $x>M$ satisfies the error requirement.

Recall that $|f(x)-L|$ measures distance from the actual output to the target $L$. Here the distance is $1/x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能为给定误差选出一个阈值，保证超过阈值后的每个输出都足够接近极限。**

想象一个读数由 $f(x)=2+1/x$ 给出，其中 $x>0$。当 $x=10$ 时读数为 $2.1$，当 $x=100$ 时读数为 $2.01$。两个读数都提示目标可能是 $2$。假如你要求此后的误差都**小于** $0.05$，试几个较大的输入可以帮助猜测。要给出保证，需要找一个 $M$，使**每个**满足 $x>M$ 的输入都达到误差要求。

先复习一下，$|f(x)-L|$ 表示实际输出到目标 $L$ 的距离。本例中的距离就是 $1/x$。

</details>

<!-- site:block rule -->

##### Definitions and notation

Assume the function is defined for all sufficiently large positive $x$. The statement $\lim_{x\to+\infty}f(x)=L$ means
$$
\forall\,\varepsilon>0,\quad \exists\,M>0,\quad x>M\ \Longrightarrow\ |f(x)-L|<\varepsilon.
$$
Read it in order. First the required output tolerance $\varepsilon$ is given. Then you are allowed to choose a sufficiently large cutoff $M$. The guarantee must hold for every input beyond that cutoff. You may use different cutoffs for different tolerances.

For $x\to-\infty$, the function must be defined sufficiently far to the left, and the input condition is $x<-M$. For $|x|\to\infty$, it must be defined on both tails, where the condition is $|x|>M$. Both tails must give the same $L$. If you have one cutoff for each tail, take the larger one to make a common guarantee.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

假设函数对充分大的正数 $x$ 都有定义。$\lim_{x\to+\infty}f(x)=L$ 表示
$$
\forall\,\varepsilon>0,\quad \exists\,M>0,\quad x>M\ \Longrightarrow\ |f(x)-L|<\varepsilon.
$$
按顺序读这句话。先给出输出允许的误差 $\varepsilon$，再由你选一个足够大的输入阈值 $M$。只要输入超过阈值，就必须满足误差要求。误差要求改变时，阈值可以跟着改变。

若 $x\to-\infty$，要求函数在充分靠左处有定义，输入条件改为 $x<-M$。若 $|x|\to\infty$，要求两端都有定义，输入条件为 $|x|>M$，两端必须趋于同一个 $L$。如果两端各得到一个阈值，就取较大的那个，使两端同时满足要求。

</details>

<!-- site:block steps -->

##### Worked example

For this walkthrough, use the formula $f(x)=2+1/x$ on all $x\ne0$, so both tails are available.

1. **Write the error before looking for the cutoff.** Here $|f(x)-2|=1/|x|$.
2. **Work backward to choose an input condition.** For $\varepsilon>0$, the inequality $1/|x|<\varepsilon$ is equivalent to $|x|>1/\varepsilon$. If the tolerance is $0.05$, this gives $|x|>20$.
3. **Check your choice in the forward direction.** Take $M=1/\varepsilon$. Whenever $|x|>M$, taking reciprocals gives $1/|x|<\varepsilon$. Thus the limit is $2$ on both tails. The point $|x|=M$ can lie exactly on the error boundary. The definition asks about $|x|>M$.

The tolerance controls the height of an output band. The cutoff controls how far along the input axis you have to go.

<!-- site:component
{"id":"infinity-error-band","kind":"interactive-plot","mount":"after-current-paragraph","data":{"function":"2+1/x for x != 0","target":2,"epsilonOptions":[0.5,0.25,0.1,0.05],"initialEpsilon":0.25,"cutoff":"M=1/epsilon","intervals":"x<-M or x>M"},"behavior":["Show the horizontal band 2-epsilon<y<2+epsilon and guides at x=-M and x=M.","Compute the readout and adaptive horizontal bounds from epsilon.","Draw the two branches separately and mark the cutoff boundaries as excluded."],"a11y":{"en":"Both tails approach y=2. A smaller output tolerance increases the magnitude of the cutoff.","zh":"两端均趋于 y=2。输出容许误差越小，阈值的绝对大小越大。"},"fallback":"A shared bilingual table with columns epsilon and M and rows (0.5,2),(0.25,4),(0.1,10),(0.05,20)."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

这一遍推导把同一公式 $f(x)=2+1/x$ 用在全部 $x\ne0$ 上，因此可以同时观察两端。

1. **先写误差，再找阈值。** 本例中 $|f(x)-2|=1/|x|$。
2. **从误差要求倒推输入条件。** 对 $\varepsilon>0$，不等式 $1/|x|<\varepsilon$ 等价于 $|x|>1/\varepsilon$。若允许误差为 $0.05$，就得到 $|x|>20$。
3. **把选出的阈值带回去，沿正方向检验。** 取 $M=1/\varepsilon$。只要 $|x|>M$，取倒数即有 $1/|x|<\varepsilon$。因此两端的极限都是 $2$。当 $|x|=M$ 时，误差可能恰好在边界上。定义考察的是 $|x|>M$。

误差要求控制输出带的高度，阈值控制需要沿输入轴走多远。

</details>

<!-- site:block check -->

##### Self-check

You have proved both tail limits for $f(x)=2+1/x$. Suppose the allowed error drops from $0.1$ to $0.01$. Which cutoff works now, and why would the previous one be insufficient?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

你已经证明了 $f(x)=2+1/x$ 两端的极限。若允许误差从 $0.1$ 降到 $0.01$，现在可以取哪个阈值？为什么先前的阈值不够？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Convert the output tolerance into a lower bound on the input magnitude, then test the old threshold.

**Solution**

$|f(x)-2|=1/|x|<1/100\iff |x|>100.$

Use $M=100$. Then $|x|>100$ guarantees $1/|x|<0.01$. The previous choice $M=10$ would still allow $x=20$, whose error $0.05$ exceeds $0.01$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先把输出容差改写为输入绝对值的下界，再用反例检验旧阈值。

**解答**

$|f(x)-2|=1/|x|<1/100\iff |x|>100.$

取 $M=100$。此时 $|x|>100$ 能保证 $1/|x|<0.01$。若仍取 $M=10$，$x=20$ 仍算在内，但误差 $0.05$ 超过 $0.01$。

</details>

</details>


<a id="limit-at-point-definition"></a>

#### The $\varepsilon$–$\delta$ definition of a limit at a point / 函数极限的 $\varepsilon$–$\delta$ 定义

<!-- site:lesson {"id":"limit-at-point-definition","status":"deep","phase":1,"prerequisites":["real-neighborhoods","limit-at-infinity"],"aliases":["The $\\varepsilon$–$\\delta$ definition of a limit at a point","函数在一点的 $\\varepsilon$–$\\delta$ 定义"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn a required output accuracy into an input radius and use it to prove a limit.**

Take $f(x)=3x+1$. As $x$ gets close to $2$, the output should get close to $7$. Suppose you need the output to be within $0.3$ of $7$. How close should you ask someone to put $x$ to $2$?

A **neighborhood** of radius $\delta$ around $a$ is the interval $(a-\delta,a+\delta)$. The **punctured** neighborhood skips its center. The distance condition $0<|x-a|<\delta$ says exactly that $x$ is near $a$ while excluding $a$ itself.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把给定的输出精度换成输入半径，并用它证明极限。**

取 $f(x)=3x+1$。当 $x$ 靠近 $2$ 时，输出应该靠近 $7$。假如你要求输出与 $7$ 的距离小于 $0.3$，那么应该请别人把 $x$ 选在离 $2$ 多近的地方？

以 $a$ 为中心、半径为 $\delta$ 的**邻域**是区间 $(a-\delta,a+\delta)$。**去心**邻域跳过中心点。距离条件 $0<|x-a|<\delta$ 恰好表示 $x$ 在 $a$ 的附近，且与 $a$ 不同。

</details>

<!-- site:block rule -->

##### Definitions and notation

Suppose $f$ is defined on some punctured neighborhood of $a$. We write $\lim_{x\to a}f(x)=L$ when
$$
\forall\,\varepsilon>0,\quad \exists\,\delta>0,\quad 0<|x-a|<\delta\ \Longrightarrow\ |f(x)-L|<\varepsilon.
$$
The number $\varepsilon$ is the permitted distance on the **output** axis, while $\delta$ is a radius on the **input** axis. Choose $\delta$ after $\varepsilon$ is given, and keep the input neighborhood inside the region where the formula is defined. Once chosen, that same $\delta$ has to work for all the input points in the punctured neighborhood.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

设 $f$ 在 $a$ 的某个去心邻域上有定义。若
$$
\forall\,\varepsilon>0,\quad \exists\,\delta>0,\quad 0<|x-a|<\delta\ \Longrightarrow\ |f(x)-L|<\varepsilon,
$$
就记作 $\lim_{x\to a}f(x)=L$。$\varepsilon$ 是**输出**轴上允许的距离，$\delta$ 是**输入**轴上的半径。先给 $\varepsilon$，再选 $\delta$，并确保输入邻域落在公式有定义的范围内。选定后，同一个 $\delta$ 必须适用于去心邻域里的所有输入。

</details>

<!-- site:block steps -->

##### Worked example

**Discover the radius by working backward.** For $f(x)=3x+1$, moving $x$ away from $2$ by a certain distance moves the output away from $7$ by three times that distance:
$$
|f(x)-7|=|3x+1-7|=3|x-2|.
$$
To make this less than $\varepsilon$, it is enough to require $|x-2|<\varepsilon/3$. When $\varepsilon=0.3$, this means $\delta=0.1$.

**Then prove it going forward.** Given any $\varepsilon>0$, choose $\delta=\varepsilon/3$. Take an arbitrary $x$ satisfying $0<|x-2|<\delta$. Substituting the bound gives $|f(x)-7|=3|x-2|<3\delta=\varepsilon$. The argument did not depend on which allowed $x$ you picked, so it establishes the limit.

**Try a radius when the slope varies.** To prove $x^2\to4$ as $x\to2$, factor the error as $|x-2||x+2|$. First ask for $|x-2|<1$. This puts $x$ between $1$ and $3$, so $|x+2|<5$. Now choose $\delta=\min\{1,\varepsilon/5\}$. Every $0<|x-2|<\delta$ satisfies both restrictions, giving $|x^2-4|<5\delta\le\varepsilon$.

<!-- site:component
{"id":"epsilon-delta-window","kind":"interactive-plot","mount":"after-current-paragraph","data":{"function":"y=3x+1","a":2,"L":7,"epsilonOptions":[0.3,0.6,1.2],"initialEpsilon":0.6,"delta":"epsilon/3"},"behavior":["Draw x=a±delta and y=L±epsilon using different labeled styles.","Mark x=a as excluded from the domain under test, without implying the original function is undefined there.","Read out epsilon and delta with the same precision in both languages."],"a11y":{"en":"The input strip of radius delta maps into the output band of radius epsilon. The center is excluded from the test.","zh":"半径为 delta 的输入带映入半径为 epsilon 的输出带。检验时排除中心点。"},"fallback":"A paired annotated graph, or three shared rows using (epsilon,delta)=(0.3,0.1),(0.6,0.2),(1.2,0.4)."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

**先从目标倒推半径。** 对 $f(x)=3x+1$，输入 $x$ 离开 $2$ 多远，输出离开 $7$ 的距离就是它的三倍：
$$
|f(x)-7|=|3x+1-7|=3|x-2|.
$$
为了使误差小于 $\varepsilon$，只需令 $|x-2|<\varepsilon/3$。取 $\varepsilon=0.3$ 时，这意味着 $\delta=0.1$。

**再沿正方向证明。** 给定任意 $\varepsilon>0$，取 $\delta=\varepsilon/3$。任取满足 $0<|x-2|<\delta$ 的 $x$，代入这个界，就有 $|f(x)-7|=3|x-2|<3\delta=\varepsilon$。上述推理与选的是哪一个符合条件的 $x$ 无关，因此证明了极限。

**斜率变化时，怎么选半径？** 要证明 $x\to2$ 时 $x^2\to4$，先把误差写成 $|x-2||x+2|$。先要求 $|x-2|<1$，就有 $1<x<3$，于是第二个因子 $|x+2|<5$。再取 $\delta=\min\{1,\varepsilon/5\}$。任意满足 $0<|x-2|<\delta$ 的输入都同时满足这两个限制，因此 $|x^2-4|<5\delta\le\varepsilon$。

</details>

<!-- site:block boundary -->

##### Scope and cautions

Now keep $f(x)=3x+1$ for $x\ne2$, but redefine $f(2)=100$. The proof concerns $0<|x-2|$, so none of its steps uses $100$. The limit is still $7$, even though the value at the point has changed. This is why the condition must be punctured when describing a limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**适用范围与易错点**

现在让 $x\ne2$ 时仍有 $f(x)=3x+1$，但重新定义 $f(2)=100$。证明只考察 $0<|x-2|$ 的点，所以没有任何一步用到了 $100$。虽然这个点的函数值改了，极限仍为 $7$。这就是为什么定义极限时要用去心条件。

</details>

<!-- site:block check -->

##### Self-check

For $g(x)=5x-1$, prove that $\lim_{x\to2}g(x)=9$. Given $\varepsilon>0$, choose a radius $\delta$ and give an inequality that verifies the definition.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $g(x)=5x-1$，证明 $\lim_{x\to2}g(x)=9$。给定 $\varepsilon>0$，选择半径 $\delta$，并写出验证极限定义所需的不等式。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Express the output error as an exact multiple of the input error and solve backward for the radius.

**Solution**

$5x-1-9=5(x-2).$

Take $\delta=\varepsilon/5$. For $0<|x-2|<\delta$, the inequality $|g(x)-9|=5|x-2|<5\delta=\varepsilon$ gives the required guarantee.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把输出误差精确写成输入误差的倍数，从目标不等式倒推半径。

**解答**

$5x-1-9=5(x-2).$

取 $\delta=\varepsilon/5$。当 $0<|x-2|<\delta$ 时，有 $|g(x)-9|=5|x-2|<5\delta=\varepsilon$，这就是所需的保证。

</details>

</details>


<a id="limit-one-sided"></a>

#### One-sided limits / 单侧极限

<!-- site:lesson {"id":"limit-one-sided","status":"deep","phase":1,"prerequisites":["function-piecewise","limit-at-point-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the correct branch on each side of a breakpoint, compute both one-sided limits, and decide whether a finite two-sided limit exists.**

Evaluate the left- and right-hand limits at $3$ and determine whether the two-sided limit exists for the following piecewise function.
$$
f(x)=
\begin{cases}
\dfrac{x^2-x-6}{x-3},& x<3,\\
8,& x=3,\\
x+1,& x>3.
\end{cases}
$$
Write $h=|x-3|$. Choose the left branch and reduce $h$ from $0.1$ to $0.01$. The sample moves from $(2.9,4.9)$ to $(2.99,4.99)$. Now switch sides at the same distance. Which open circle does the sample approach? Use the branch formulas to explain the two limiting heights and distinguish them from the value marked at $x=3$.

<!-- site:component
{"id":"one-sided-branch-approach","kind":"interactive-plot","mount":"after-current-paragraph","data":{"breakpoint":3,"left":"x+2 for x<3","right":"x+1 for x>3","pointValue":8,"distanceOptions":[0.1,0.01,0.001],"initialDistance":0.1,"initialSide":"left"},"behavior":["Use separate paths and open dots at (3,5) and (3,4). Draw the filled point at (3,8) with a distinct shape or label.","Let the learner choose the side and reduce distance to 3. Show both x and f(x) of the selected sample.","Keep opposite-side samples accessible with a side toggle and in the static fallback. Keep the graph scale fixed across side switches."],"a11y":{"en":"The two branches approach different heights at x=3. A separate filled point shows f(3)=8.","zh":"两条分支在 x=3 处趋于不同高度。单独的实心点表示 f(3)=8。"},"fallback":"A shared bilingual sample table showing x=2.9,2.99,3.01,3.1 and outputs 4.9,4.99,4.01,4.1, plus a separate labeled row for (3,8)."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在分界点左右各选对一条分支，求两个单侧极限，并判断有限双侧极限是否存在。**

求下列分段函数在 $3$ 处的左极限和右极限，并判断双侧极限是否存在。
$$
f(x)=
\begin{cases}
\dfrac{x^2-x-6}{x-3},& x<3,\\
8,& x=3,\\
x+1,& x>3.
\end{cases}
$$
记 $h=|x-3|$。选择左支，把 $h$ 从 $0.1$ 缩到 $0.01$，取样点从 $(2.9,4.9)$ 移到 $(2.99,4.99)$。保持距离，切换到右侧，取样点现在靠近哪个空心点？分别用两支的表达式解释这两个极限，并与 $x=3$ 处标出的函数值比较。

</details>

<!-- site:block rule -->

##### One-sided limits and the two-sided limit criterion

Let $a$ be approached by points of the domain of $f$ from the left. The statement $\lim_{x\to a^-}f(x)=L_-$ means that for every $\varepsilon>0$ there is a $\delta_->0$ such that every domain point $x$ satisfies
$$
0<a-x<\delta_-\quad\Longrightarrow\quad |f(x)-L_-|<\varepsilon.
$$
For approach from the right, the corresponding condition is
$$
0<x-a<\delta_+\quad\Longrightarrow\quad |f(x)-L_+|<\varepsilon.
$$
If the domain approaches $a$ from both sides, $\lim_{x\to a}f(x)=L$ holds exactly when $L_-=L_+=L$. A radius that works for the two-sided limit works on either side. Conversely, given $\varepsilon$ and a common $L$, taking $\delta=\min(\delta_-,\delta_+)$ covers every domain point with $0<|x-a|<\delta$. Neither definition uses $f(a)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**单侧极限的定义与双侧极限存在准则**

设函数 $f$ 的定义域中有点可以从左侧任意逼近 $a$。左极限 $\lim_{x\to a^-}f(x)=L_-$ 是指，对任意 $\varepsilon>0$，存在 $\delta_->0$，使定义域中每个 $x$ 都满足
$$
0<a-x<\delta_-\quad\Longrightarrow\quad |f(x)-L_-|<\varepsilon.
$$
从右侧趋近时，右极限的相应条件为
$$
0<x-a<\delta_+\quad\Longrightarrow\quad |f(x)-L_+|<\varepsilon.
$$
若定义域中的点可以从两侧任意逼近 $a$，则 $\lim_{x\to a}f(x)=L$ 当且仅当 $L_-=L_+=L$。双侧极限对应的半径在每一侧都适用。反过来，给定 $\varepsilon$ 且两侧极限同为 $L$ 时，取 $\delta=\min(\delta_-,\delta_+)$，即可涵盖定义域中所有满足 $0<|x-a|<\delta$ 的点。两个定义都不涉及 $f(a)$。

</details>

<!-- site:block steps -->

##### Worked example

1. **Use only the left branch for the left-hand limit.** The denominator vanishes at $3$, so substituting $3$ into the original fraction gives no value. For $x<3$, however, $x-3\ne0$, and
   $$
   \frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}=x+2.
   $$
   The simplified expression tends to $5$ from the left. The cancellation is valid at every input used in this limit.
2. **Use only the right branch for the right-hand limit.** From the right the formula is $x+1$. It tends to $4$.
3. **Compare the two results.** Since $5\ne4$, there is no finite two-sided limit. The separate value $f(3)=8$ belongs to neither approach.

If you need to justify the one-sided limits with the definition, note that the left error is $|(x+2)-5|=|x-3|$ and the right error is $|(x+1)-4|=|x-3|$. Thus $\delta=\varepsilon$ works for both of these **separate** targets. It gives no common target when the two numbers differ.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

1. **求左极限只用左分支。** 分母在 $3$ 处为零，因此把 $3$ 直接代入原分式得不到一个数。但对 $x<3$，有 $x-3\ne0$，可以写成
   $$
   \frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}=x+2.
   $$
   化简后的式子从左侧趋于 $5$。求这个极限时所用的每个输入，都允许这次约分。
2. **求右极限只用右分支。** 右边的公式为 $x+1$，它趋于 $4$。
3. **比较两个结果。** 因为 $5\ne4$，有限双侧极限不存在。单独的值 $f(3)=8$ 不属于任何一侧的趋近过程。

若要用定义验证，左侧误差为 $|(x+2)-5|=|x-3|$，右侧误差为 $|(x+1)-4|=|x-3|$。因此 $\delta=\varepsilon$ 对各自的目标分别有效。但这两个目标不同，所以没有共同的极限。

</details>

<!-- site:block check -->

##### Self-check

Keep the left-hand branch. Replace the right-hand branch $x+1$ with $x+2$, and set $f(3)=0$. Which one-sided limit at $3$ changes? Evaluate the new two-sided limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

保留左分支，把右分支由 $x+1$ 改为 $x+2$，并令 $f(3)=0$。判断 $3$ 处哪个单侧极限发生改变，并求新的双侧极限。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the respective branch formulas on the two punctured sides, then compare their limits.

**Solution**

$\lim_{x\to3^-}(x+2)=5,\qquad \lim_{x\to3^+}(x+2)=5.$

The right-hand limit changes from $4$ to $5$. The left-hand limit remains $5$, so the two-sided limit equals $5$. Neither one-sided limit uses the assigned value $f(3)=0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

单侧极限只读对应一侧的公式，最后再比较两侧结果。

**解答**

$\lim_{x\to3^-}(x+2)=5,\qquad \lim_{x\to3^+}(x+2)=5.$

右极限由 $4$ 变成 $5$。左极限仍是 $5$，因此双侧极限现在等于 $5$。点值 $f(3)=0$ 未进入任何一侧的计算。

</details>

</details>


<a id="section-1-3-2"></a>

### 1.3.2 Properties of Function Limits, Existence Criteria, and Limit Laws / 函数极限的性质、存在准则和运算法则

<a id="limit-function-local"></a>

#### Local consequences of a finite function limit / 有限函数极限的局部性质

<!-- site:lesson {"id":"limit-function-local","status":"deep","phase":2,"prerequisites":["limit-at-point-definition","sequence-limit-order"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to read three local guarantees from a finite limit.**

If $f(x)$ approaches $2$ near $a$, zooming in eventually puts the nearby outputs in a small band around $2$. That band can exclude zero and place a bound on the outputs. It can also show why the same nearby outputs cannot simultaneously approach a different value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从有限极限读出三个关于附近点的保证。**

若 $f(x)$ 在 $a$ 附近趋于 $2$，把输入范围缩小后，附近输出最终会进入 $2$ 周围的一条窄带。窄带可以排除零并限制输出大小，也能解释为什么同一批附近输出不能同时趋于另一个值。

</details>

<!-- site:block rule -->

##### Concepts and results

A finite function limit is unique. If $\lim_{x\to a}f(x)=L$, then $f$ is bounded on some punctured neighborhood of $a$. If $L>0$ or $L<0$, then $f$ has that strict sign on a possibly smaller punctured neighborhood. If $f\le g$ on a punctured neighborhood and both limits exist, their limits satisfy the same weak inequality.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

有限函数极限是唯一的。若 $\lim_{x\to a}f(x)=L$，则 $f$ 在 $a$ 的某个去心邻域内有界。若 $L>0$ 或 $L<0$，则在可能更小的去心邻域内，$f$ 严格保持该符号。若在去心邻域内 $f\le g$ 且两者极限都存在，则极限仍满足同方向的弱不等式。

</details>

<!-- site:block steps -->

##### Worked example

For boundedness, take $\varepsilon=1$. Then $|f(x)|\le |L|+|f(x)-L|<|L|+1$ on the resulting punctured neighborhood. For a positive limit, take $\varepsilon=L/2$. Then $f(x)>L/2$ nearby. The negative case uses $\varepsilon=|L|/2$.

For uniqueness, suppose $L$ and $K$ are different limits. Choose $\varepsilon=|L-K|/3$ for each one and take the smaller input radius so the two guarantees hold at the same point. The triangle inequality gives $|L-K|<2\varepsilon$, a contradiction. Comparison uses the same idea: if the lower function had the larger limit, sufficiently narrow disjoint bands would reverse the assumed order.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

要得到有界性，取 $\varepsilon=1$。在相应去心邻域内有 $|f(x)|\le |L|+|f(x)-L|<|L|+1$。若极限为正，取 $\varepsilon=L/2$，便有附近 $f(x)>L/2$。负极限的情形取 $\varepsilon=|L|/2$。

要证明唯一性，假设 $L$ 和 $K$ 是两个不同极限。对两个极限都取 $\varepsilon=|L-K|/3$，再取较小的输入半径，使两个保证能在同一点使用。三角不等式给出 $|L-K|<2\varepsilon$，产生矛盾。比较法则也是这个思路：若较低函数的极限反而较大，取足够窄、互不重叠的误差带，附近两函数的顺序就会与已知条件相反。

</details>

<!-- site:block check -->

##### Self-check

If $f(x)>0$ for all sufficiently small nonzero $x$, must $\lim_{x\to0}f(x)$ be strictly positive whenever it exists?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若所有足够小的非零 $x$ 都满足 $f(x)>0$，一旦 $\lim_{x\to0}f(x)$ 存在，它一定严格为正吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Look for a positive function that can come arbitrarily close to zero.

**Solution**

$$
0<|x|<\sqrt\varepsilon\ \Longrightarrow\ 0<x^2<\varepsilon\qquad(\varepsilon>0)
$$

No. The comparison only gives a nonnegative limit. For example, $f(x)=x^2$ is strictly positive at every nonzero input and has limit $0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

寻找始终为正但可以任意接近零的函数。

**解答**

$$
0<|x|<\sqrt\varepsilon\ \Longrightarrow\ 0<x^2<\varepsilon\qquad(\varepsilon>0)
$$

不一定。比较只能推出极限非负。例如 $f(x)=x^2$ 在每个非零输入处都严格为正，极限却是 $0$。

</details>

</details>


<a id="limit-function-squeeze"></a>

#### Squeeze theorem for functions / 函数极限的夹逼准则

<!-- site:lesson {"id":"limit-function-squeeze","status":"deep","phase":2,"prerequisites":["limit-at-point-definition","sequence-squeeze"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to bound a function whose values are hard to follow directly.**

In $x\sin(1/x)$, points closer to $0$ can make the sine oscillate more rapidly. What happens to the vertical size of those oscillations? That is easier to control than the sign of each individual value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用上下界控制一个难以直接跟踪的函数。**

在 $x\sin(1/x)$ 中，点越靠近 $0$，正弦可能振荡得越快。但振荡的竖直幅度会怎样？它比单个函数值的正负更容易控制。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $g(x)\le f(x)\le h(x)$ sufficiently close to the approach point and both bounds tend to the same finite $L$, then $f(x)\to L$ along that approach. For a given tolerance, choose a common input neighborhood in which both bounds are inside the prescribed output band. The inequalities then place $f(x)$ within the same band.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若充分靠近趋近点时有 $g(x)\le f(x)\le h(x)$，且两界都趋于同一有限值 $L$，则沿该趋近方式有 $f(x)\to L$。任给误差，取一个共同邻域，使上下界都进入要求的输出带，中间项就会跟着进入。

</details>

<!-- site:block steps -->

##### Worked example

Use $|\sin(1/x)|\le1$ for $x\ne0$. This gives
$$
-|x|\le x\sin(1/x)\le |x|.
$$
Working with $|x|$ avoids having to reverse inequalities when $x<0$. Both outer functions tend to $0$, so the squeeze theorem gives limit $0$. The bound does not assign a value to the original formula at $x=0$.

<!-- site:component
{"id":"function-squeeze-sine-envelope","kind":"annotated-plot","mount":"after-current-paragraph","data":{"middle":"x*sin(1/x) for x!=0","lower":"-abs(x)","upper":"abs(x)","window":[-0.25,0.25],"target":[0,0]},"behavior":["Draw the upper and lower envelopes as different labeled line styles.","Sample branches separately and do not join the curve across x=0. If rendering resolution cannot show the inner oscillations faithfully, taper or omit the unresolved segment while keeping the envelopes visible.","Mark that the middle expression is undefined at x=0."],"a11y":{"en":"The oscillating graph is contained between two envelopes that both approach zero.","zh":"振荡图形始终夹在两条都趋于零的包络线之间。"},"fallback":"A shared labeled envelope diagram with the formula and the same excluded center, or an equivalent absolute-value inequality."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x\ne0$ 使用 $|\sin(1/x)|\le1$，得到
$$
-|x|\le x\sin(1/x)\le |x|.
$$
用 $|x|$ 可以避免在 $x<0$ 时单独反转不等号。两边都趋于 $0$，夹逼给出极限 $0$。这个界并没有为原式在 $x=0$ 处赋值。

</details>

<!-- site:block check -->

##### Self-check

Can you use the same bounds to evaluate the limit of $4+x\sin(1/x)$ at zero?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

能否用同样的界求出 $4+x\sin(1/x)$ 在零处的极限？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Estimate the absolute error from the candidate using the global bound on sine.

**Solution**

$-\,|x|\le x\sin(1/x)\le |x|\quad(x\ne0).$

Yes. Its error from $4$ equals $|x\sin(1/x)|\le|x|$, which tends to $0$. Thus the requested limit is $4$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把求极限化为估计到目标值的绝对误差，利用正弦的全局界。

**解答**

$-\,|x|\le x\sin(1/x)\le |x|\quad(x\ne0).$

能。它到 $4$ 的距离就是 $|x\sin(1/x)|\le|x|$，而这个界趋于 $0$，故极限为 $4$。

</details>

</details>


<a id="limit-function-monotone"></a>

#### One-sided limits of bounded monotone functions / 有界单调函数的单侧极限

<!-- site:lesson {"id":"limit-function-monotone","status":"deep","phase":2,"prerequisites":["limit-one-sided","function-monotonicity","function-boundedness","sequence-monotone-convergence"],"aliases":["One-sided limits of bounded monotone functions","单侧函数极限的单调有界准则"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the relevant upper or lower bound for a monotone one-sided limit.**

Walk toward the left endpoint of an interval along an increasing graph. As the horizontal coordinate decreases, the function values move down. If the graph stays bounded, the natural candidate at that endpoint is the greatest lower bound of the heights on the interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能为单调函数的单侧极限选对上确界或下确界。**

沿一条递增的图线走向区间左端，横坐标越来越小，函数值也就向下走。若高度有界，这个端点处的自然候选值就是区间内所有高度的最大下界。

</details>

<!-- site:block rule -->

##### Concepts and results

Let $f$ be nondecreasing on $(a,b)$. If $f$ is bounded below there, its right-hand limit at $a$ exists as a finite number. If $f$ is bounded above there, its left-hand limit at $b$ exists as a finite number. The respective formulas are
$$
\lim_{x\to a^+} f(x)=\inf_{a<x<b} f(x),\qquad
\lim_{x\to b^-} f(x)=\sup_{a<x<b} f(x).
$$
For a nonincreasing function, use the supremum at the left endpoint and the infimum at the right endpoint, with the corresponding upper and lower bounds. Thus a bounded monotone function has both one-sided endpoint limits.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设 $f$ 在 $(a,b)$ 上单调不减。若 $f$ 在该区间上有下界，则它在 $a$ 处有有限右极限。若 $f$ 在该区间上有上界，则它在 $b$ 处有有限左极限。相应地，
$$
\lim_{x\to a^+} f(x)=\inf_{a<x<b} f(x),\qquad
\lim_{x\to b^-} f(x)=\sup_{a<x<b} f(x).
$$
若 $f$ 单调不增，则在左端点用上界及上确界，在右端点用下界及下确界。因此单调有界函数在两个端点都存在相应的有限单侧极限。

</details>

<!-- site:block steps -->

##### Worked example

For the right-hand limit of a nondecreasing function at $a$, write $m$ for the infimum. Given $\varepsilon>0$, choose one input $u>a$ whose value is $f(u)<m+\varepsilon$. This is possible by the meaning of infimum. For $a<x<u$, monotonicity gives
$$
m\le f(x)\le f(u)<m+\varepsilon.
$$
Thus every point closer to the endpoint than $u$ lies within the required tolerance. No value at the endpoint itself is needed.

For example, $f(x)=x/(1+x)$ is increasing and bounded on $(0,1)$. To see the increase, write $f(x)=1-1/(1+x)$ and notice that the subtracted reciprocal decreases. Its values are positive and $0<f(x)<x$, so its infimum there is $0$. The right-hand limit at $0$ is $0$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对单调不减函数在 $a$ 处的右极限，记下确界为 $m$。给定 $\varepsilon>0$，选一个 $u>a$，使 $f(u)<m+\varepsilon$。按下确界的意义，总能选到这样的点。对 $a<x<u$，由单调性，
$$
m\le f(x)\le f(u)<m+\varepsilon.
$$
于是比 $u$ 更靠近端点的每个点都满足误差要求。整个推理不需要端点自己的函数值。

例如 $f(x)=x/(1+x)$ 在 $(0,1)$ 上递增且有界。要看出递增，可写成 $f(x)=1-1/(1+x)$：被减去的倒数在递减。由于它为正且 $0<f(x)<x$，在区间上的下确界是 $0$，故 $0$ 处的右极限为 $0$。

</details>

<!-- site:block check -->

##### Self-check

The function $1/x$ is decreasing on $(0,1)$. Why does the criterion not give a finite right-hand limit at $0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$1/x$ 在 $(0,1)$ 上递减。为什么这条准则不能在 $0$ 处给出有限右极限？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For a decreasing function approaching the left endpoint, test the required upper bound along a sequence inside the interval.

**Solution**

$x_n=1/n\downarrow0,\qquad f(x_n)=n\to+\infty.$

At the left endpoint of a nonincreasing graph, the candidate would be the supremum. But values at $x=1/n$ for $n>1$ are $n$, so there is no finite upper bound. The required boundedness fails.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

递减函数靠近左端时要控制上界，用区间内一列输入试探它的函数值。

**解答**

$x_n=1/n\downarrow0,\qquad f(x_n)=n\to+\infty.$

对单调不增的图形，左端相应的候选是上确界。但 $n>1$ 时，$x=1/n$ 对应的函数值为 $n$，所以没有有限上界，无法满足有界性条件。

</details>

</details>


<a id="limit-sequential-criterion"></a>

#### Sequential criterion for function limits / 函数极限的数列判别准则（海涅定理）

<!-- site:lesson {"id":"limit-sequential-criterion","status":"deep","phase":2,"prerequisites":["sequence-limit-definition","limit-at-point-definition"],"aliases":["Sequential criterion for function limits","函数极限的海涅定理"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to turn an approach to a point into sequences of test inputs and use them to detect incompatible limits.**

Approaching a point does not prescribe a single order of input values. If a function really has a limit there, sampling it along any sequence approaching the point must give the same target. To disprove a proposed behavior, it can be easier to design particular sequences than to analyze every possible input at once.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能把趋向一点转成数列取样，并用不同取样发现互不相容的极限。**

趋近一点并没有指定唯一的取点顺序。若函数确有极限，那么沿任何趋近点的数列取样都应得到同一目标。要否定某个候选行为，有时特意构造几个数列，比一次处理全部可能输入更容易。

</details>

<!-- site:block rule -->

##### Criterion and hypotheses

For $f$ defined on a punctured neighborhood of $a$, $\lim_{x\to a}f(x)=L$ if and only if $f(x_n)\to L$ for every sequence with $x_n\to a$, $x_n\ne a$, and $x_n$ in the domain. The forward direction follows by applying the input radius from the function limit to sufficiently late terms. Conversely, if the limit statement fails, some $\varepsilon>0$ remains violated arbitrarily close to $a$. For each $n$, choose a violating point within distance $1/n$ of $a$. The resulting sequence disproves the sequence condition.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**判据及其条件**

设 $f$ 在 $a$ 的某个去心邻域有定义。$\lim_{x\to a}f(x)=L$ 当且仅当对每个满足 $x_n\to a$、$x_n\ne a$ 且 $x_n$ 属于定义域的数列，都有 $f(x_n)\to L$。正向是把函数极限给出的输入半径用于足够靠后的项。反过来，若极限条件失败，就有某个 $\varepsilon>0$ 在任意靠近 $a$ 时仍会被违反。对每个 $n$，从距 $a$ 小于 $1/n$ 的范围选一个违反条件的点，所得数列就会否定数列条件。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=\sin(1/x)$, choose inputs that make the sine angle reach its top and bottom repeatedly:
$$
u_n=\frac1{\pi/2+2\pi n},\qquad
v_n=\frac1{3\pi/2+2\pi n}.
$$
Both sequences approach $0$ from the right and avoid zero. Their outputs are constantly $1$ and $-1$, respectively. Even from the right, no single limit can fit both samples. Therefore the two-sided limit is absent as well.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=\sin(1/x)$，特意选输入，让正弦角度反复落在波峰和波谷：
$$
u_n=\frac1{\pi/2+2\pi n},\qquad
v_n=\frac1{3\pi/2+2\pi n}.
$$
两列都从右侧趋于 $0$，且避开零。函数值分别恒为 $1$ 和 $-1$。即使只看右边，也没有一个极限能同时符合这两种取样，双侧极限因此也不存在。

</details>

<!-- site:block check -->

##### Self-check

If $f(1/n)\to0$, is that alone enough to prove $\lim_{x\to0}f(x)=0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $f(1/n)\to0$，单凭这一条能证明 $\lim_{x\to0}f(x)=0$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

The sequential criterion quantifies over all admissible sequences. Test one approaching from the opposite direction.

**Solution**

$x_n=1/n\to0,\qquad y_n=-1/n\to0.$

No. One sequence checks only selected inputs. For example, take $f(x)=0$ for $x>0$ and $f(x)=1$ for $x<0$. The chosen inputs are all on the right, while the left side has a different limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

数列判别法量化的是所有合格的数列；另取一条从相反方向靠近的数列。

**解答**

$x_n=1/n\to0,\qquad y_n=-1/n\to0.$

不能。一条数列只检查选中的输入。例如 $x>0$ 时令 $f(x)=0$，$x<0$ 时令 $f(x)=1$。选中的输入都在右侧，而左侧极限不同。

</details>

</details>


<a id="limit-function-arithmetic"></a>

#### Arithmetic of function limits / 函数极限的四则运算

<!-- site:lesson {"id":"limit-function-arithmetic","status":"deep","phase":2,"prerequisites":["limit-at-point-definition","sequence-limit-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to decide when to substitute and when to simplify first.**

In $(x^2-4)/(x-2)$ near $x=2$, substituting into the numerator and denominator produces two zeros. That does not tell you how their rates of approach compare. The expression matters at nearby inputs, where there may be an algebraic simplification.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断什么时候可以代入，什么时候需要先化简。**

对 $x=2$ 附近的 $(x^2-4)/(x-2)$，直接分别代入分子分母都会得到零。但这并没有告诉你它们趋零的速度怎样比较。极限看的是附近值，原式可能在这些点上可以化简。

</details>

<!-- site:block rule -->

##### Concepts and results

If $f\to A$ and $g\to B$ are finite for the same approach, then $f+g\to A+B$, $f-g\to A-B$, and $fg\to AB$. Also $f/g\to A/B$ if $B\ne0$. Under that last condition, $g$ stays away from zero near the approach point. Replacing an expression by an equal one on a punctured neighborhood preserves the limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若在同一种趋近方式下 $f\to A$、$g\to B$ 且两者有限，则 $f+g\to A+B$、$f-g\to A-B$、$fg\to AB$。若 $B\ne0$，还有 $f/g\to A/B$，因为此时 $g$ 在趋近点附近与零保持距离。在去心邻域内用相等表达式替换原式，会保留极限。

</details>

<!-- site:block steps -->

##### Worked example

For $x\ne2$, factor $x^2-4=(x-2)(x+2)$ and cancel the common factor. The quotient equals $x+2$ at each input used in the limit. Then
$$
\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}(x+2)=4.
$$
The reasoning is “cancel on nearby allowed inputs, then take the limit.” The original fraction need not acquire a value at $2$. A quotient law applied before simplification would have a zero denominator limit and would give no conclusion.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x\ne2$，利用 $x^2-4=(x-2)(x+2)$，约去公因子。极限所使用的所有输入上，原商都等于 $x+2$。于是
$$
\lim_{x\to2}\frac{x^2-4}{x-2}=\lim_{x\to2}(x+2)=4.
$$
理由是先在允许的附近点上约分，再取极限。原分式在 $2$ 处仍可以没有值。若化简前就直接使用商法则，分母极限为零，无法得出结论。

</details>

<!-- site:block check -->

##### Self-check

Compare $(x-2)^2/(x-2)$ and $(x-2)/(x-2)^2$ at $2$. Both produce the same symbolic form $0/0$ before simplification. Do they have the same finite limit?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

比较 $(x-2)^2/(x-2)$ 和 $(x-2)/(x-2)^2$ 在 $2$ 处的极限。化简前两者都出现 $0/0$ 的形式。它们的有限极限相同吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Cancel on the punctured neighborhood, then check whether the remaining factor is in the numerator or denominator.

**Solution**

$x=2+1/n:\qquad x-2=1/n,\quad 1/(x-2)=n.$

For $x\ne2$, the first reduces to $x-2$ and tends to $0$. The second reduces to $1/(x-2)$, which grows in magnitude without bound and changes sign across the point. It has no finite limit there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

在去心邻域内约分，再判断剩余因子是在分子还是分母。

**解答**

$x=2+1/n:\qquad x-2=1/n,\quad 1/(x-2)=n.$

对 $x\ne2$，第一个约成 $x-2$，趋于 $0$。第二个约成 $1/(x-2)$，绝对值无界增长，而且过该点会变号，所以在此处没有有限极限。

</details>

</details>


<a id="limit-composition"></a>

#### Limits of composite functions and change of variable / 复合函数的极限与换元

<!-- site:lesson {"id":"limit-composition","status":"deep","phase":2,"prerequisites":["function-composition","limit-at-point-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to check that an inner function really feeds the inputs used by an outer limit.**

An outer limit describes values close to a target input. If the inner function reaches that target exactly, the composite can read the outer function’s value at the center instead. The two quantities can differ, so it is worth asking where the inner outputs actually land.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断内层函数的输出是否真正进入外层极限所考察的范围。**

外层极限描述的是靠近某个目标输入时的值。若内层函数恰好到达那个目标，复合函数可能直接读到外层函数的中心值。中心值与极限可能不同，因此要问内层输出到底落在哪里。

</details>

<!-- site:block rule -->

##### Concepts and results

Suppose $g(x)\to b$ as $x\to a$ and $f(u)\to L$ as $u\to b$. Assume that for every $x$ sufficiently close to $a$ in the punctured domain, $g(x)$ belongs to the domain of $f$ and $g(x)\ne b$. Then $f(g(x))\to L$. To see how the two limits fit together, fix $\varepsilon>0$. Choose $\eta>0$ so that $0<|u-b|<\eta$ implies $|f(u)-L|<\varepsilon$. Next choose $\delta>0$ so that $0<|x-a|<\delta$ implies $|g(x)-b|<\eta$ and $g(x)\ne b$. Setting $u=g(x)$ gives the required estimate. If $f$ is continuous at $b$, then $f(b)=L$ and the same conclusion holds even when $g(x)=b$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

设当 $x\to a$ 时 $g(x)\to b$，当 $u\to b$ 时 $f(u)\to L$。若在 $a$ 的某个去心邻域内，对定义域中的每个 $x$，$g(x)$ 都属于 $f$ 的定义域且 $g(x)\ne b$，则 $f(g(x))\to L$。具体地，给定 $\varepsilon>0$，先由外层极限选取 $\eta>0$，使 $0<|u-b|<\eta$ 时有 $|f(u)-L|<\varepsilon$。再由内层极限取 $\delta>0$，且将它限制在上述邻域内，使 $0<|x-a|<\delta$ 时有 $|g(x)-b|<\eta$ 且 $g(x)\ne b$。代入 $u=g(x)$ 即得所需估计。若 $f$ 在 $b$ 处连续，则 $f(b)=L$，即使 $g(x)$ 取到 $b$，结论也成立。

</details>

<!-- site:block steps -->

##### Worked example

Let $f(u)=(u^2-1)/(u-1)$ for $u\ne1$, so $f(u)=u+1$ there and the outer limit at $1$ is $2$. Put $g(x)=1+x^2$ and let $x\to0$. For $x\ne0$, $g(x)>1$, so the inner output is allowed and never hits the excluded center. Substituting gives $f(g(x))=2+x^2$, which tends to $2$. Here even the right-hand outer limit would have been enough, because the inner values always approach from the right.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

令 $u\ne1$ 时 $f(u)=(u^2-1)/(u-1)$。在这个范围内 $f(u)=u+1$，所以外层在 $1$ 处的极限为 $2$。再令 $g(x)=1+x^2$，考察 $x\to0$。对 $x\ne0$，有 $g(x)>1$，所以内层输出既被允许，也不会取到排除的中心。代入得 $f(g(x))=2+x^2$，趋于 $2$。本例只用外层右极限也够，因为内层始终从右侧靠近。

</details>

<!-- site:block check -->

##### Self-check

Let $f(0)=1$, let $f(u)=0$ for $u\ne0$, and take $g(x)=0$ for every $x$. Is the limit of $f(g(x))$ at zero equal to the limit of $f(u)$ as $u\to0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

令 $f(0)=1$，$u\ne0$ 时 $f(u)=0$，并对每个 $x$ 取 $g(x)=0$。$f(g(x))$ 在零处的极限，等于 $u\to0$ 时 $f(u)$ 的极限吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check whether the inner function actually takes the exceptional input of the outer function.

**Solution**

$f(g(x))=f(0)=1\quad(\forall x),\qquad f(u)=0\quad(u\ne0).$

No. The composite constantly reads $f(0)=1$, while the outer limit is $0$. The inner values never reach the punctured neighborhood used by the outer limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

判断内函数输出是否碰到了外函数定义中的特殊点。

**解答**

$f(g(x))=f(0)=1\quad(\forall x),\qquad f(u)=0\quad(u\ne0).$

不等于。复合函数始终读到 $f(0)=1$，外层极限却为 $0$。内层输出始终没有进入外层极限考察的去心邻域。

</details>

</details>


<a id="section-1-3-3"></a>

### 1.3.3 Two Trigonometric Inequalities and Two Fundamental Limits / 两个常用不等式和两个重要极限

<a id="limit-trig-inequalities"></a>

#### Sine and tangent inequalities / 正弦与正切的不等式

<!-- site:lesson {"id":"limit-trig-inequalities","status":"deep","phase":2,"prerequisites":["function-basic-elementary"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to explain where the small-angle inequalities come from.**

On the unit circle, compare a chord-based triangle, a sector, and a larger triangle touching the circle at its rightmost point. They share the same angle but cover different areas. The three areas express the sine, the angle, and the tangent in comparable units.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能解释小角度不等式从哪里来。**

在单位圆上，比较用弦围成的小三角形、一个扇形，以及在圆的最右端与圆相切的较大三角形。它们共用同一个角，却覆盖不同的面积。三个面积正好用同一尺度表达正弦、角度与正切。

</details>

<!-- site:block rule -->

##### Concepts and results

For $0<t<\pi/2$, with $t$ measured in radians,
$$
0<\sin t<t<\tan t.
$$
For real $t$ one also has $|\sin t|\le|t|$. For $|t|<\pi/2$, $|t|\le|\tan t|$. Equality in the local bounds occurs at zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

当 $t$ 用弧度计且 $0<t<\pi/2$，
$$
0<\sin t<t<\tan t.
$$
对实数 $t$ 还有 $|\sin t|\le|t|$。在 $|t|<\pi/2$ 时，$|t|\le|\tan t|$。局部的界在零处取到等号。

</details>

<!-- site:block steps -->

##### Worked example

Put the center at $O=(0,0)$, let $A=(1,0)$, and let $B=(\cos t,\sin t)$. Extend the ray $OB$ to the vertical tangent at $A$ to meet it at $C=(1,\tan t)$. Triangle $OAB$ lies inside sector $OAB$, which lies inside triangle $OAC$. All three areas can be read:
$$
\frac{\sin t}{2}<\frac t2<\frac{\tan t}{2}.
$$
The sector formula uses radians and radius $1$. Multiply by two. Using the oddness of sine and tangent extends the absolute-value comparison to negative small angles. For $|t|\ge\pi/2$, the separate bound $|\sin t|\le1$ keeps $|\sin t|\le|t|$ valid.

<!-- site:component
{"id":"unit-circle-sine-sector","kind":"interactive-geometry","mount":"after-current-paragraph","data":{"radius":1,"angleUnit":"radians","angleOptions":[0.2,0.4,0.8],"initialAngle":0.4,"points":{"O":"(0,0)","A":"(1,0)","B":"(cos(t),sin(t))","C":"(1,tan(t))"},"areas":["sin(t)/2","t/2","tan(t)/2"]},"behavior":["Keep x and y units equal. Label the shared angle and the three nested regions with shape or line style cues.","The sector uses the arc from A to B, not the chord. Update the three numerical areas together from one angle."],"a11y":{"en":"The inner triangle, unit-circle sector and outer tangent triangle have areas in strictly increasing order.","zh":"内三角形、单位圆扇形和外侧切线三角形的面积依次严格增大。"},"fallback":"One static shared diagram at 0.4 radians showing the three nested regions and their area expressions."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取圆心 $O=(0,0)$，令 $A=(1,0)$、$B=(\cos t,\sin t)$。延长射线 $OB$，与 $A$ 处的竖直切线相交于 $C=(1,\tan t)$。三角形 $OAB$ 在扇形 $OAB$ 内，后者又在三角形 $OAC$ 内。三个面积依次为
$$
\frac{\sin t}{2}<\frac t2<\frac{\tan t}{2}.
$$
扇形公式用了弧度和半径 $1$。乘以二即得结论。利用正弦和正切的奇性，可将绝对值比较推广到负的小角。对 $|t|\ge\pi/2$，另用 $|\sin t|\le1$，仍能保证 $|\sin t|\le|t|$。

</details>

<!-- site:block check -->

##### Self-check

If the angle is measured in degrees, can the sector area on the unit circle be computed as $t/2$ with the numerical degree value $t$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若角度使用度数，单位圆扇形面积能直接把度数值 $t$ 代入 $t/2$ 吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Use the fraction of a full circle to compute the sector area and check the angular unit.

**Solution**

$A=\pi\cdot t/360=\tfrac12(t\pi/180).$

No. Convert it first to $t\pi/180$ radians. The area formula uses the radian numerical value, which is why the lesson specifies the unit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用整圆的角度比例计算扇形面积，核对公式要求的角度单位。

**解答**

$A=\pi\cdot t/360=\tfrac12(t\pi/180).$

不能。先换算成 $t\pi/180$ 弧度。面积公式使用的是弧度数值，所以讲解必须明确角度单位。

</details>

</details>


<a id="limit-sine-ratio"></a>

#### The limit of $\sin t/t$ as $t$ tends to zero / 当 $t\to0$ 时 $\sin t/t$ 的极限

<!-- site:lesson {"id":"limit-sine-ratio","status":"deep","phase":2,"prerequisites":["limit-trig-inequalities","limit-function-squeeze","limit-composition"],"aliases":["The limit of $\\sin t/t$ as $t$ tends to zero","正弦比值的重要极限"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to prove the basic sine ratio limit and recognize it inside a scaled angle.**

For a small positive radian angle, the unit-circle comparison puts its sine below the angle and close to it. A ratio answers how close the two quantities are on the same scale. The goal is to squeeze that ratio toward one.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能证明正弦比值的重要极限，并在缩放后的角度中识别它。**

对一个很小的正弧度角，单位圆比较说明它的正弦比角度小，而且两者很接近。比值衡量的是在同一个尺度下接近到什么程度。目标是用夹逼让这个比值趋于一。

</details>

<!-- site:block rule -->

##### Concepts and results

With angles in radians,
$$
\lim_{t\to0}\frac{\sin t}{t}=1.
$$
The ratio is considered only at $t\ne0$. You may replace $t$ with another expression tending to zero as long as the ratio is defined at the inputs used in the limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

角度用弧度时，
$$
\lim_{t\to0}\frac{\sin t}{t}=1.
$$
只在 $t\ne0$ 处讨论这个比值。可以用另一个趋于零的式子替换 $t$，但要保证极限所用的输入上比值有意义。

</details>

<!-- site:block steps -->

##### Worked example

For $0<t<\pi/2$, the inequality $\sin t<t$ gives $\sin t/t<1$. Also $t<\tan t=\sin t/\cos t$ gives $\cos t<\sin t/t$ because both $t$ and $\cos t$ are positive. The identity $1-\cos t=2\sin^2(t/2)$ and the bound $|\sin(t/2)|\le|t/2|$ show that $\cos t\to1$, so the squeeze theorem gives the limit from the right. The ratio is even in $t$, so the left gives the same limit.

For a new expression, match the denominator to the entire angle. In $\sin(3x)/x$, rewrite it as $3\,\sin(3x)/(3x)$. The matched ratio tends to $1$ as $x\to0$, leaving $3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $0<t<\pi/2$，由 $\sin t<t$ 得 $\sin t/t<1$。又由 $t<\tan t=\sin t/\cos t$，且 $t$、$\cos t$ 都为正，得到 $\cos t<\sin t/t$。恒等式 $1-\cos t=2\sin^2(t/2)$ 与界 $|\sin(t/2)|\le|t/2|$ 说明 $\cos t\to1$，所以夹逼给出右极限。这个比值关于 $t$ 为偶函数，因此左极限相同。

遇到新表达式时，让分母与整个角度配对。对 $\sin(3x)/x$，改写为 $3\,\sin(3x)/(3x)$。当 $x\to0$，配对的比值趋于 $1$，留下 $3$。

</details>

<!-- site:block check -->

##### Self-check

Evaluate $\lim_{x\to0}\sin(5x)/(2x)$ with angles measured in radians.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

用弧度度量角，求 $\lim_{x\to0}\sin(5x)/(2x)$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Match the denominator to the entire argument of sine, then apply the standard radian limit.

**Solution**

$u=5x\to0,\qquad 2x=2u/5.$

For nonzero $x$, write $\sin(5x)/(2x)=(5/2)\sin(5x)/(5x)$. Its limit is $5/2$. The coefficient comes from matching the angle rather than dropping it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

让分母与正弦的整个自变量一致，再使用弧度制的基本极限。

**解答**

$u=5x\to0,\qquad 2x=2u/5.$

对非零 $x$，写成 $\sin(5x)/(2x)=(5/2)\sin(5x)/(5x)$。极限是 $5/2$。这个系数来自配对整个角度，不能把它省掉。

</details>

</details>


<a id="limit-exponential-e"></a>

#### The exponential limit defining $e$ / 定义 $e$ 的指数型极限

<!-- site:lesson {"id":"limit-exponential-e","status":"deep","phase":2,"prerequisites":["sequence-monotone-convergence","limit-at-infinity","limit-composition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to recognize repeated small relative changes and convert them to the exponential limit.**

Start at one and increase it by a relative fraction $1/n$ each time for $n$ steps. The multiplier is $(1+1/n)^n$. The size of each step tends to zero, but the number of steps grows. You need to analyze both pieces together.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能识别反复累积的小比例变化，并把它转成指数型重要极限。**

从一开始，每次按比例 $1/n$ 增加，一共做 $n$ 次，得到倍数 $(1+1/n)^n$。每一步增幅趋于零，但步数在增大。需要把两个变化放在一起分析。

</details>

<!-- site:block rule -->

##### Concepts and results

The number $e$ is the limit of $(1+1/n)^n$ as $n\to\infty$ over positive integers. The real-variable forms are
$$
\lim_{|t|\to\infty}(1+1/t)^t=e,\qquad
\lim_{u\to0}(1+u)^{1/u}=e.
$$
The two forms are related by $u=1/t$. The real powers are considered sufficiently close to these approaches, where the base is positive.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

$e$ 是正整数 $n\to\infty$ 时 $(1+1/n)^n$ 的极限。实变量形式为
$$
\lim_{|t|\to\infty}(1+1/t)^t=e,\qquad
\lim_{u\to0}(1+u)^{1/u}=e.
$$
两式通过 $u=1/t$ 联系起来。在足够接近所考察的趋近情形时，底数为正，实数幂才按这里的方式计算。

</details>

<!-- site:block steps -->

##### Worked example

For $(1+3x)^{2/x}$ near $x=0$, the small change in the base is $u=3x$. The exponent is $2/x=6/u$. Therefore
$$
(1+3x)^{2/x}=\bigl[(1+u)^{1/u}\bigr]^6\longrightarrow e^6.
$$
Read the multiplier $6$ from the adjusted exponent. Replacing the original expression by the standard limit without this adjustment would lose the factor in the exponent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x=0$ 附近的 $(1+3x)^{2/x}$，底数的小改变量是 $u=3x$。此时指数 $2/x=6/u$，所以
$$
(1+3x)^{2/x}=\bigl[(1+u)^{1/u}\bigr]^6\longrightarrow e^6.
$$
从改写后的指数读出倍数 $6$。若直接把原式套成标准极限，就会丢掉指数里的这个倍数。

</details>

<!-- site:block proof -->

##### Justification

Here is why the integer limit exists and why the real version has the same value. In the binomial sum for $(1+1/n)^n$, the coefficient contribution at index $j\le n$ is $(1/j!)\prod_{k=0}^{j-1}(1-k/n)$, with the empty product equal to one. For any fixed $j$, increasing $n$ increases or preserves every factor, and the new terms are nonnegative. The sum is nondecreasing. Each contribution is at most $1/j!$, and for $j\ge1$ this is at most $2^{-(j-1)}$. The sum is therefore at most $3$, so it converges.

For real $t\to+\infty$, choose the integer $m$ with $m\le t<m+1$. Comparing bases and exponents, all on bases greater than one, gives
$$
\bigl(1+1/(m+1)\bigr)^m
\ \le\ (1+1/t)^t\ \le\
\bigl(1+1/m\bigr)^{m+1}.
$$
Each bound differs from an integer form by one factor tending to one, so both tend to $e$. For negative $t=-s$ with $s>1$, rewrite $(1-1/s)^{-s}$ as $(1+1/(s-1))^{s-1}(1+1/(s-1))$. The positive-tail result and the remaining factor give $e$ again.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

下面解释整数极限为什么存在，以及实变量为什么得到同一个值。二项展开 $(1+1/n)^n$ 时，第 $j\le n$ 项为 $(1/j!)\prod_{k=0}^{j-1}(1-k/n)$，空乘积取一。固定 $j$ 后，增大 $n$ 会让每个因子不减，且新增项非负，因此总和单调不减。每项至多为 $1/j!$，对 $j\ge1$ 这又至多为 $2^{-(j-1)}$。所以总和至多为 $3$，必定收敛。

对实数 $t\to+\infty$，选整数 $m$ 使 $m\le t<m+1$。底数均大于一，分别比较底数和指数可得
$$
\bigl(1+1/(m+1)\bigr)^m
\ \le\ (1+1/t)^t\ \le\
\bigl(1+1/m\bigr)^{m+1}.
$$
上下界都与对应的整数形式只相差一个趋于一的因子，故都趋于 $e$。对负数 $t=-s$ 且 $s>1$，把 $(1-1/s)^{-s}$ 写成 $(1+1/(s-1))^{s-1}(1+1/(s-1))$。由正向无穷远的结果和剩余因子，仍得到 $e$。

</details>

<!-- site:block check -->

##### Self-check

What is the limit of $(1-2x)^{1/x}$ as $x\to0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

当 $x\to0$ 时，$(1-2x)^{1/x}$ 的极限是什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write the base as one plus a small increment and express the exponent as a multiple of the standard exponent.

**Solution**

$$
u=-2x\quad\Longrightarrow\quad 1/x=-2/u,\qquad (1-2x)^{1/x}=\big[(1+u)^{1/u}\big]^{-2}
$$

Use $u=-2x$, so $1/x=-2/u$. Near zero the base is positive and the expression equals $[(1+u)^{1/u}]^{-2}$, giving $e^{-2}$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先把底数写成一加一个无穷小，再把指数改成标准极限指数的倍数。

**解答**

$$
u=-2x\quad\Longrightarrow\quad 1/x=-2/u,\qquad (1-2x)^{1/x}=\big[(1+u)^{1/u}\big]^{-2}
$$

取 $u=-2x$，则 $1/x=-2/u$。零附近底数为正，原式等于 $[(1+u)^{1/u}]^{-2}$，所以结果为 $e^{-2}$。

</details>

</details>


<a id="section-1-4"></a>

## 1.4 Infinitesimals and Quantities of Infinite Magnitude / 无穷小量与无穷大量


<a id="section-1-4-1"></a>

### 1.4.1 Infinitesimal Quantities / 无穷小量

<a id="limit-infinitesimal"></a>

#### Infinitesimals and the characterization of finite limits / 无穷小量与有限极限的刻画

<!-- site:lesson {"id":"limit-infinitesimal","status":"deep","phase":2,"prerequisites":["limit-function-arithmetic","limit-function-squeeze"],"aliases":["Infinitesimals and limit errors","无穷小量与极限误差"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to isolate a vanishing error from a finite target.**

In $5+x^2\cos(1/x)$, the cosine can change rapidly near zero while the whole function approaches $5$. Separate the fixed target from the part that can move. Only the size of that moving part matters for the error.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能从函数中分离出固定目标和趋于零的误差。**

在 $5+x^2\cos(1/x)$ 中，余弦在零附近可能变化很快，整个函数却趋于 $5$。先把固定目标与会变化的部分分开。对于误差，要控制的是那部分的大小。

</details>

<!-- site:block rule -->

##### Concepts and results

An infinitesimal is a quantity tending to zero under a specified approach. For that same approach, $f\to L$ exactly when $f=L+\alpha$ with $\alpha\to0$. Finite sums and products of infinitesimals tend to zero. A bounded factor times an infinitesimal also tends to zero, because its absolute value is bounded by a fixed multiple of the vanishing error.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在指定趋近方式下趋于零的量叫作无穷小量。在同一种趋近中，$f\to L$ 当且仅当可写成 $f=L+\alpha$，且 $\alpha\to0$。有限个无穷小量的和与积仍趋于零。有界量乘无穷小量也趋于零，因为其绝对值不超过趋零误差的固定倍数。

</details>

<!-- site:block steps -->

##### Worked example

For $x\to0$, write the error as $\alpha(x)=x^2\cos(1/x)$. For $x\ne0$,
$$
|\alpha(x)|\le x^2.
$$
The bound tends to zero, so $\alpha\to0$ and $5+\alpha\to5$. The conclusion is tied to the approach. For example, $x^2$ is infinitesimal as $x\to0$, but not as $x\to1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $x\to0$ 时，把误差写成 $\alpha(x)=x^2\cos(1/x)$。对 $x\ne0$，
$$
|\alpha(x)|\le x^2.
$$
这个界趋于零，所以 $\alpha\to0$，从而 $5+\alpha\to5$。是否为无穷小与趋近方式有关。例如 $x^2$ 在 $x\to0$ 时是无穷小，在 $x\to1$ 时则不是。

</details>

<!-- site:block check -->

##### Self-check

If $f(x)-3\to0$ as $x\to a$, do you need the value of $f(a)$ to recover the limit?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $x\to a$ 时 $f(x)-3\to0$，还需要知道 $f(a)$ 才能得出极限吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Express the distance from the candidate as the absolute value of the given vanishing error.

**Solution**

$|f(x)-3|=|[f(x)-3]-0|\longrightarrow0.$

No. The error form $f(x)=3+[f(x)-3]$ gives the limit $3$ from the nearby values. The value at the center can be different or absent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

直接把函数到候选极限的距离写成已知趋零量的绝对值。

**解答**

$|f(x)-3|=|[f(x)-3]-0|\longrightarrow0.$

不需要。由误差形式 $f(x)=3+[f(x)-3]$，从附近值就能得到极限 $3$。中心值可以不同，也可以没有定义。

</details>

</details>


<a id="section-1-4-2"></a>

### 1.4.2 Quantities of Infinite Magnitude / 无穷大量

<a id="limit-infinite-quantity"></a>

#### Infinite limits / 无穷极限

<!-- site:lesson {"id":"limit-infinite-quantity","status":"deep","phase":2,"prerequisites":["limit-one-sided","limit-at-infinity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish large magnitude from a definite direction of divergence.**

Near zero, $1/x^2$ rises on both sides. The graph of $1/x$ instead rises on one side and drops on the other. Both grow in magnitude, but the signs tell two different stories.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能区分绝对值无界增大与沿固定符号方向趋于无穷。**

在零附近，$1/x^2$ 的左右两侧都升高；$1/x$ 却是一侧上升、一侧下降。两者的绝对值都不断增大，但符号表达的是不同的趋向。

</details>

<!-- site:block rule -->

##### Definitions and notation

For a prescribed approach, $f\to+\infty$ means that for every $M>0$, eventually $f>M$. The definition of $f\to-\infty$ uses $f<-M$, and $|f|\to+\infty$ uses $|f|>M$. The cutoff or neighborhood must work for all subsequent inputs in the specified approach. An unbounded function takes values of arbitrarily large absolute value. This property alone does not imply divergence to positive or negative infinity along the specified approach.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定义与记号**

对指定的趋近方式，$f\to+\infty$ 指任给 $M>0$，足够靠近后恒有 $f>M$。$f\to-\infty$ 改用 $f<-M$，而 $|f|\to+\infty$ 改用 $|f|>M$。所选阈值或邻域必须管住这种趋近方式下以后的所有输入。无界性表示函数值的绝对值可以任意大。仅凭这个性质，无法断定函数沿指定方式趋于正无穷或负无穷。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=1/x^2$, start with a target $M>0$. The requirement $1/x^2>M$ is equivalent to $0<|x|<1/\sqrt M$, so choose $\delta=1/\sqrt M$. Both sides then give $+\infty$.

For $1/x$, use $0<|x|<1/M$ to control its magnitude. On the right the value is positive and tends to $+\infty$, whereas on the left it is negative and tends to $-\infty$. The two-sided magnitude statement holds, but neither signed two-sided limit holds.

<!-- site:component
{"id":"signed-infinite-thresholds","kind":"interactive-plot","mount":"after-current-paragraph","data":{"functions":["1/x","1/x^2"],"initialFunction":"1/x","thresholds":[2,4,9],"initialThreshold":4,"center":0},"behavior":["Show y=M and y=-M with separately drawn branches. The input radius is 1/M for 1/x and 1/sqrt(M) for 1/x^2.","Label the sign on each side and never connect the graph across zero.","If values exceed the plotting window, indicate continuation and keep threshold readouts visible."],"a11y":{"en":"Near zero, 1/x is negative on the left and positive on the right. On both sides, 1/x² exceeds the selected positive threshold sufficiently close to zero.","zh":"在零附近，1/x 左侧为负、右侧为正。对 1/x²，只要充分靠近零，两侧的函数值都超过所选正阈值。"},"fallback":"A shared sign-and-threshold table for the two functions at M=4."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $f(x)=1/x^2$，先给任意目标 $M>0$。要求 $1/x^2>M$ 等价于 $0<|x|<1/\sqrt M$，所以取 $\delta=1/\sqrt M$。两侧都趋于 $+\infty$。

对 $1/x$，用 $0<|x|<1/M$ 控制绝对值。右侧为正，趋于 $+\infty$；左侧为负，趋于 $-\infty$。双侧的绝对值趋于无穷，但双侧没有单一符号的无穷极限。

</details>

<!-- site:block check -->

##### Self-check

Does $(-1)^n n$ eventually stay above every positive threshold? What does its magnitude do?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$(-1)^n n$ 最终会始终超过每一个正阈值吗？它的绝对值怎样变化？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Tending to positive infinity requires every sufficiently late term to exceed the threshold. Separate the odd and even terms.

**Solution**

$a_{2k}=2k,\qquad a_{2k-1}=-(2k-1).$

The signs alternate, so it does not tend to $+\infty$. Its magnitude is $n$, which tends to $+\infty$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

趋于正无穷要求所有充分靠后的项都超过阈值，分开看奇偶项。

**解答**

$a_{2k}=2k,\qquad a_{2k-1}=-(2k-1).$

符号交替，所以它不趋于 $+\infty$。它的绝对值为 $n$，趋于 $+\infty$。

</details>

</details>


<a id="limit-infinite-reciprocal"></a>

#### Reciprocals of infinitesimals and infinite quantities / 无穷小量与无穷大量的倒数关系

<!-- site:lesson {"id":"limit-infinite-reciprocal","status":"deep","phase":2,"prerequisites":["limit-infinitesimal","limit-infinite-quantity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to use reciprocals to switch between small errors and large magnitudes.**

If a positive denominator is halved repeatedly, its reciprocal doubles. The same reasoning works with magnitudes for a negative denominator, but you still need to check the sign separately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能用倒数在小误差和大绝对值之间转换。**

若一个正分母反复减半，它的倒数就反复加倍。负分母的绝对值也有同样的规律，不过结果的符号仍要另行判断。

</details>

<!-- site:block rule -->

##### Concepts and results

If $\alpha\to0$ and $\alpha$ is eventually nonzero, then $|1/\alpha|\to+\infty$. If its sign is eventually positive or negative, the reciprocal tends to the corresponding signed infinity. Conversely, $|g|\to+\infty$ implies $1/g\to0$. In both directions, reciprocation relates the two bounds $M$ and $1/M$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $\alpha\to0$ 且 $\alpha$ 最终非零，则 $|1/\alpha|\to+\infty$。若最终严格保持正号或负号，倒数就趋于对应符号的无穷。反过来，若 $|g|\to+\infty$，则 $1/g\to0$。两个方向都是用倒数联系 $M$ 和 $1/M$。

</details>

<!-- site:block steps -->

##### Worked example

Given $M>0$, use the smallness of $\alpha$ to ensure $0<|\alpha|<1/M$. Taking reciprocals gives $|1/\alpha|>M$. Conversely, given $\varepsilon>0$, use $|g|>1/\varepsilon$ to obtain $|1/g|<\varepsilon$.

For $\alpha(x)=x^3$ near $0$, it is nonzero off the center and has the sign of $x$. Thus $1/x^3$ has positive right-hand and negative left-hand infinite limits. If a candidate denominator actually vanishes at nearby inputs, the reciprocal is undefined there. Say which domain you are considering before applying the rule.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

任给 $M>0$，利用 $\alpha$ 趋零保证 $0<|\alpha|<1/M$，取倒数得到 $|1/\alpha|>M$。反过来，任给 $\varepsilon>0$，先保证 $|g|>1/\varepsilon$，就得到 $|1/g|<\varepsilon$。

对 $0$ 附近的 $\alpha(x)=x^3$，除中心外均非零，而且与 $x$ 同号。所以 $1/x^3$ 的右极限为正无穷，左极限为负无穷。如果分母在某些附近输入处实际为零，倒数在那些点无定义。使用法则前，先说明考察的是哪个定义域。

</details>

<!-- site:block check -->

##### Self-check

If $|g(x)|\to+\infty$ but $g(x)$ does not keep one sign, must $1/g(x)$ still tend to zero?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若 $|g(x)|\to+\infty$，而 $g(x)$ 没有始终保持一个符号，$1/g(x)$ 仍会趋于零吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

For a given error tolerance, rewrite the bound on the reciprocal as a lower bound on the original magnitude.

**Solution**

$|g(x)|>1/\varepsilon\ \Longrightarrow\ |1/g(x)|<\varepsilon.$

Yes. Eventually $g(x)\ne0$ and $|1/g(x)|=1/|g(x)|\to0$. The sign may vary without affecting this bound.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

给定误差后，把倒数误差的上界变为原函数绝对值的下界。

**解答**

$|g(x)|>1/\varepsilon\ \Longrightarrow\ |1/g(x)|<\varepsilon.$

会。尾部有 $g(x)\ne0$，且 $|1/g(x)|=1/|g(x)|\to0$。符号可以变化，但不影响这个绝对值界。

</details>

</details>


<a id="limit-infinite-arithmetic"></a>

#### Arithmetic with infinite quantities / 无穷大量的运算

<!-- site:lesson {"id":"limit-infinite-arithmetic","status":"deep","phase":2,"prerequisites":["limit-infinite-quantity","limit-function-local"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish combinations whose growth is predictable from those that require an actual calculation.**

A growing positive quantity still grows after adding something bounded. Two growing quantities can also nearly cancel if you subtract them. The operation and the relative sizes matter more than the shared symbol for infinity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能辨认哪些无穷量运算可以直接判断，哪些必须比较具体表达式。**

一个向正方向增大的量，加上一个有界项后仍向正方向增大。但若两个都在增大的量相减，也可能几乎抵消。真正起作用的是运算类型和相对大小，不能只看两个无穷符号。

</details>

<!-- site:block rule -->

##### Concepts and results

Adding a bounded term to a function tending to signed infinity preserves that signed infinity. A product of two factors tending to signed infinities has the sign from multiplying their signs. A factor tending to a finite nonzero number also preserves divergent magnitude, since it stays bounded away from zero. A difference of two positive infinite quantities, or a product of an infinitesimal and an infinite quantity, needs further analysis.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

给趋于带符号无穷的量加上有界项，仍趋于同符号无穷。两个趋于带符号无穷的因子相乘，结果的符号由两符号相乘决定。极限有限且非零的因子也会保留无界增长的绝对值，因为该因子在附近与零保持距离。两个正无穷量相减，或无穷小量与无穷大量相乘，则需要再分析。

</details>

<!-- site:block steps -->

##### Worked example

For $x\to+\infty$, $x+\sin x\ge x-1$, so it tends to $+\infty$. Here a bounded perturbation cannot cancel the growth. In contrast, $x-x=0$, $x-(x-3)=3$, and $2x-x=x$ give different outcomes even though each expression subtracts two quantities tending to $+\infty$.

For a product, compare $x(1/x^2)$, $x(1/x)$, and $x(1/\sqrt x)$. Simplification gives $1/x$, $1$, and $\sqrt x$, which respectively tend to zero, a finite nonzero value, and positive infinity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $x\to+\infty$，$x+\sin x\ge x-1$，所以它趋于 $+\infty$。这里有界扰动无法抵消增长。相比之下，$x-x=0$、$x-(x-3)=3$、$2x-x=x$ 的结果各不相同，虽然它们都在对两个趋于 $+\infty$ 的量做减法。

再比较乘积 $x(1/x^2)$、$x(1/x)$ 和 $x(1/\sqrt x)$。化简得到 $1/x$、$1$ 和 $\sqrt x$，分别趋于零、有限非零值和正无穷。

</details>

<!-- site:block check -->

##### Self-check

At $+\infty$, $x$ grows without bound and $\sin x/x$ tends to zero. Does their product have a limit?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $+\infty$，$x$ 无界增大，$\sin x/x$ 趋于零。两者的乘积有极限吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Cancel the common factor and evaluate on two sequences tending to positive infinity.

**Solution**

$\sin(\pi/2+2n\pi)=1,\qquad \sin(3\pi/2+2n\pi)=-1.$

The product simplifies to $\sin x$, which keeps oscillating. The separate behaviors of the factors do not settle such a product.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

约去公共因子，在两列趋向正无穷的输入上比较结果。

**解答**

$\sin(\pi/2+2n\pi)=1,\qquad \sin(3\pi/2+2n\pi)=-1.$

乘积化简为 $\sin x$，它一直振荡。仅凭两个因子各自的行为，不能确定这种乘积的极限。

</details>

</details>


<a id="section-1-4-3"></a>

### 1.4.3 Orders of Vanishing and Growth / 无穷小量和无穷大量的阶

<a id="limit-infinitesimal-order"></a>

#### Orders of infinitesimals / 无穷小量的阶

<!-- site:lesson {"id":"limit-infinitesimal-order","status":"deep","phase":2,"prerequisites":["limit-infinitesimal","limit-sine-ratio"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compare how quickly two quantities become small.**

Both $x^2$ and $x^3$ tend to zero as $x\to0$. Compare them by expressing one as a multiple of the other at nearby nonzero inputs. If that multiple also tends to zero, one quantity is getting small substantially faster.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能比较两个量趋零的速度。**

当 $x\to0$，$x^2$ 和 $x^3$ 都趋于零。可在附近的非零输入处把一个量写成另一个量的倍数。若倍数本身也趋于零，说明其中一个量的趋零速度明显更快。

</details>

<!-- site:block rule -->

##### Concepts and results

For infinitesimals $\alpha,\beta$ under the same approach, compare $\alpha/\beta$ on a region where $\beta\ne0$. The notation $\alpha=o(\beta)$ means the ratio tends to zero. If the ratio tends to a finite nonzero limit, the infinitesimals are of the same order. The special case $\alpha\sim\beta$ means the ratio tends to one. If $|\alpha/\beta|\to\infty$, then $\alpha$ tends to zero more slowly than $\beta$ and is an infinitesimal of lower order.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对同一种趋近下的无穷小 $\alpha,\beta$，在 $\beta\ne0$ 的范围比较 $\alpha/\beta$。$\alpha=o(\beta)$ 表示比值趋于零。比值趋于有限非零数表示同阶。其中 $\alpha\sim\beta$ 特指比值趋于一。若 $|\alpha/\beta|\to\infty$，则 $\alpha$ 比 $\beta$ 趋于零更慢，是较低阶的无穷小。

</details>

<!-- site:block steps -->

##### Worked example

At $x\to0$, the ratio $x^3/x^2=x$ shows $x^3=o(x^2)$. The phrase “higher order” here describes the smaller quantity. For $\sin x$ and $x$, the basic sine ratio tends to one, so they are equivalent. For $2x$ and $x$, the ratio is two, giving the same order but not equivalence.

The identity $1-\cos x=2\sin^2(x/2)$ gives another comparison. Since $\sin(x/2)/(x/2)\to1$, squaring shows $(1-\cos x)/(x^2/2)\to1$. Always record the approach and the comparison quantity together.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $x\to0$，比值 $x^3/x^2=x$ 表明 $x^3=o(x^2)$。这里「高阶」描述的反而是较小的量。$\sin x$ 与 $x$ 的比值趋于一，因此等价；$2x$ 与 $x$ 的比值为二，因此同阶但不等价。

恒等式 $1-\cos x=2\sin^2(x/2)$ 给出另一个比较。由 $\sin(x/2)/(x/2)\to1$，平方可得 $(1-\cos x)/(x^2/2)\to1$。判断时，总要同时记录趋近方式与比较对象。

</details>

<!-- site:block check -->

##### Self-check

As $x\to0$, are $1-\cos x$ and $x^2$ asymptotically equivalent? Are they of the same order?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在零处，$1-\cos x$ 与 $x^2$ 等价吗？它们同阶吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compute the ratio limit with the half-angle identity and compare it with the two definitions.

**Solution**

$$
\dfrac{1-\cos x}{x^2}=\tfrac12\left(\dfrac{\sin(x/2)}{x/2}\right)^2\longrightarrow\tfrac12
$$

Their ratio tends to $1/2$. They are of the same order, but equivalence would require a limit of $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用半角恒等式算出商的极限，再分别对照同阶和等价的定义。

**解答**

$$
\dfrac{1-\cos x}{x^2}=\tfrac12\left(\dfrac{\sin(x/2)}{x/2}\right)^2\longrightarrow\tfrac12
$$

比值趋于 $1/2$，所以同阶。要等价，比值的极限必须为 $1$。

</details>

</details>


<a id="limit-equivalent-substitution"></a>

#### Substitution of asymptotically equivalent infinitesimals / 等价无穷小量替换

<!-- site:lesson {"id":"limit-equivalent-substitution","status":"deep","phase":2,"prerequisites":["limit-infinitesimal-order","limit-sine-ratio"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to replace equivalent factors in a product or quotient and spot cancellation where that shortcut is unsafe.**

Two expressions can be almost the same relative to their size. Replacing one by the other in a factor changes the whole expression by a ratio close to one. Subtracting two close quantities is different, because the small difference can be exactly what the problem is asking about.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在积或商中进行等价替换，并发现抵消使这种捷径不再适用的情形。**

两个表达式相对于自身大小可以非常接近。把其中一个因子替换成另一个，整体只相差一个接近一的倍数。两个接近量相减时情况不同：它们之间那点小差别，恰好可能是题目要考察的量。

</details>

<!-- site:block rule -->

##### Concepts and results

If $\alpha/\beta\to1$ with both factors nonzero near the approach, replacing $\alpha$ by $\beta$ as a factor of a product or quotient preserves an existing finite or signed infinite limit. The replacement multiplies the whole expression by a factor tending to one. In sums or differences, first inspect possible cancellation and simplify or factor instead of applying this rule term by term.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $\alpha/\beta\to1$，且两因子在趋近点附近非零，则在积或商中把 $\alpha$ 换成 $\beta$，会保留原本存在的有限或带符号无穷极限。替换相当于给整体乘一个趋于一的因子。遇到和或差，先检查会不会抵消，再化简或因式分解，不能逐项硬套。

</details>

<!-- site:block steps -->

##### Worked example

At zero, $\sin(3x)\sim3x$ and $\tan(2x)\sim2x$, the latter because $\tan(2x)=\sin(2x)/\cos(2x)$ and $\cos(2x)\to1$. Each occupies an entire factor in the quotient, so $\sin(3x)/\tan(2x)\to3/2$.

Now consider $[(x+x^2)-x]/x^2$. Although $x+x^2\sim x$, replacing it inside the difference would make the numerator appear to vanish identically. Simplifying the actual difference first gives $x^2$, so the quotient equals $1$ for nonzero $x$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在零处，$\sin(3x)\sim3x$，且 $\tan(2x)\sim2x$。后一式来自 $\tan(2x)=\sin(2x)/\cos(2x)$ 且 $\cos(2x)\to1$。两者在商里都各占一个完整因子，所以 $\sin(3x)/\tan(2x)\to3/2$。

再看 $[(x+x^2)-x]/x^2$。虽然 $x+x^2\sim x$，但若在差式内部直接替换，就会误以为分子恒为零。先化简实际的差，得到 $x^2$，所以整个商在非零 $x$ 处等于 $1$。

</details>

<!-- site:block check -->

##### Self-check

For $(1-\cos x)/\sin^2x$ near zero, may you replace the whole numerator by $x^2/2$ and denominator by $x^2$? Why?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在零附近求 $(1-\cos x)/\sin^2x$ 的极限时，能否把整个分子换成 $x^2/2$、整个分母换成 $x^2$？为什么？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Write each equivalence as a ratio tending to one and factor the original quotient.

**Solution**

$$
\dfrac{1-\cos x}{\sin^2x}=\dfrac{1-\cos x}{x^2/2}\,\dfrac12\,\dfrac{x^2}{\sin^2x}
$$

Yes. The established equivalences compare each whole factor of the quotient. No new cancellation is introduced by replacing those factors, and the limit is $1/2$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把两个等价关系分别写成比值趋于一，再将原商分解。

**解答**

$$
\dfrac{1-\cos x}{\sin^2x}=\dfrac{1-\cos x}{x^2/2}\,\dfrac12\,\dfrac{x^2}{\sin^2x}
$$

可以。已证明的等价关系作用在商的整个分子和整个分母上。替换这两个因子没有引入新的抵消，极限为 $1/2$。

</details>

</details>


<a id="limit-infinite-order"></a>

#### Relative rates of growth at infinity / 无穷大量的增长阶比较

<!-- site:lesson {"id":"limit-infinite-order","status":"deep","phase":2,"prerequisites":["limit-infinite-quantity","limit-function-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to compare divergent magnitudes without assuming their difference is small.**

Both $x$ and $\sqrt{x^2+x}$ grow for large positive $x$. Their quotient tends to one, so they are close relative to their size. Whether one can be subtracted from the other to get a small difference is a separate calculation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能比较无穷大量的增长速度，同时分清比值接近一与差接近零。**

当 $x$ 为很大的正数，$x$ 与 $\sqrt{x^2+x}$ 都增大。它们的比值趋于一，说明在相对尺度上接近。两者相减是否很小，还需要单独计算。

</details>

<!-- site:block rule -->

##### Concepts and results

For quantities with magnitudes tending to infinity along the same approach, $|f/g|\to0$ means the magnitude of $f$ grows more slowly than that of $g$. If $f/g$ tends to a finite nonzero limit, the functions have the same order of growth. If $f/g\to1$, they are asymptotically equivalent. The sign of a ratio matters for equivalence, even if the magnitudes match.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

对同一种趋近下绝对值都趋于无穷的两个量，若 $|f/g|\to0$，则 $f$ 的绝对值增长比 $g$ 慢。比值趋于有限非零数说明同阶，比值 $f/g\to1$ 则说明等价。即使绝对值相同，要判断等价也必须考虑比值的符号。

</details>

<!-- site:block steps -->

##### Worked example

For $x\to+\infty$, divide $\sqrt{x^2+x}$ by $x$ to get $\sqrt{1+1/x}\to1$. To study the difference instead, rationalize and use the same positive tail:
$$
\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}
=\frac1{\sqrt{1+1/x}+1}\longrightarrow\frac12.
$$
The ratio tends to one, but the difference tends to a nonzero constant. For $x\to-\infty$, extracting $\sqrt{x^2}$ produces $|x|$, so the original signed ratio tends to $-1$ rather than $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

当 $x\to+\infty$，将 $\sqrt{x^2+x}$ 除以 $x$ 得到 $\sqrt{1+1/x}\to1$。若改问差，就在同一正向尾部做有理化：
$$
\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}
=\frac1{\sqrt{1+1/x}+1}\longrightarrow\frac12.
$$
比值虽趋于一，差却趋于一个非零常数。当 $x\to-\infty$ 时，提出 $\sqrt{x^2}$ 得到的是 $|x|$，所以原来的带符号比值趋于 $-1$，而非 $1$。

</details>

<!-- site:block check -->

##### Self-check

As $x\to+\infty$, compare the growth rates of $x^2+1$ and $2x^2$. Are the two functions asymptotically equivalent?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

当 $x\to+\infty$，比较 $x^2+1$ 与 $2x^2$ 的增长阶。两者等价吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Normalize by the highest power and distinguish a positive finite ratio from a ratio of one.

**Solution**

$\dfrac{x^2+1}{2x^2}=\dfrac12+\dfrac{1}{2x^2}.$

The ratio tends to $1/2$ after dividing numerator and denominator by $x^2$. The quantities are of the same order but are not equivalent.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

用最高次幂归一化，区分比值为正常数和比值为一。

**解答**

$\dfrac{x^2+1}{2x^2}=\dfrac12+\dfrac{1}{2x^2}.$

分子分母同除以 $x^2$ 后，比值趋于 $1/2$。两者同阶，但不等价。

</details>

</details>


<a id="section-1-5"></a>

## 1.5 Continuous Functions / 连续函数


<a id="section-1-5-1"></a>

### 1.5.1 Definition of Continuity / 连续函数的定义

<a id="continuity-at-point"></a>

#### Continuity at a point / 函数在一点的连续性

<!-- site:lesson {"id":"continuity-at-point","status":"deep","phase":2,"prerequisites":["limit-one-sided","limit-at-point-definition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to check whether nearby behavior agrees with the value at the point.**

Imagine a graph with a straight line approaching height $2$ at $x=1$, but the point at that input has been moved to height $0$. The neighboring points still converge to the old height. Continuity asks whether putting the actual point back into the picture agrees with that nearby behavior.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断函数在一点的附近行为是否与该点的实际值一致。**

想象一条直线在 $x=1$ 附近趋向高度 $2$，但这个输入对应的点被移到高度 $0$。附近的点仍趋于原来的高度。连续性问的是把实际点放回图中后，它是否与附近的走势一致。

</details>

<!-- site:block rule -->

##### Concepts and results

At an interior point $a$ of the domain, a function is continuous if
$$
\lim_{x\to a}f(x)=f(a).
$$
For a direct check, confirm that $f(a)$ exists, confirm that the finite limit exists, and compare them. Equivalently, for every $\varepsilon>0$ there is $\delta>0$ such that $|x-a|<\delta$ implies $|f(x)-f(a)|<\varepsilon$. Including the center causes no difficulty here, since its error is zero.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在定义域内点 $a$，函数连续的条件是
$$
\lim_{x\to a}f(x)=f(a).
$$
可分三步直接检查：确认 $f(a)$ 有值，确认有限极限存在，再比较两者。等价地，任给 $\varepsilon>0$，存在 $\delta>0$，使 $|x-a|<\delta$ 推出 $|f(x)-f(a)|<\varepsilon$。这里允许中心参与，因为中心的误差为零。

</details>

<!-- site:block steps -->

##### Worked example

Suppose $f(x)=x+1$ for $x\ne1$ and $f(1)=0$. The point value exists. Along either side, the formula near $1$ tends to $2$, so the two-sided limit exists. But $2\ne0$, so the equality needed for continuity fails. If you put $f(1)=2$ instead, the nearby behavior stays the same and the continuity equality now holds.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

设 $x\ne1$ 时 $f(x)=x+1$，而 $f(1)=0$。点值有定义。从左右任一侧靠近 $1$，附近公式都趋于 $2$，所以双侧极限存在。但 $2\ne0$，连续所需的等式不成立。若改为 $f(1)=2$，附近行为并不改变，而连续等式现在就成立了。

</details>

<!-- site:block check -->

##### Self-check

If the left-hand and right-hand limits at a point are $2$ and $4$, can you make the function continuous by setting its value to $3$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若某点的左右极限分别为 $2$ 和 $4$，把函数值设成 $3$ 能使它连续吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check for a two-sided limit before comparing it with the point value.

**Solution**

$f(a^-)=2\ne4=f(a^+).$

No. Different one-sided limits mean there is no two-sided limit at that point. Any change at the point leaves the one-sided limits unchanged.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先检查双侧极限是否存在，再把极限与点值比较。

**解答**

$f(a^-)=2\ne4=f(a^+).$

不能。左右极限不同，意味着该点没有双侧极限。无论怎样改变点值，两侧极限都不会变。

</details>

</details>


<a id="continuity-on-interval"></a>

#### One-sided continuity and continuity on intervals / 单侧连续与区间上的连续性

<!-- site:lesson {"id":"continuity-on-interval","status":"deep","phase":2,"prerequisites":["continuity-at-point","limit-one-sided"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to choose the appropriate side when testing an endpoint.**

For a graph given only on $[0,1]$, you can approach $0$ from inside the interval only from the right. Asking for values on the left would go outside the assigned inputs. The continuity test should follow the domain you actually have.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能在检验区间端点时选对趋近方向。**

一张只在 $[0,1]$ 上给出的图，若从区间内靠近 $0$，只能从右边来。去问它左方的值，会超出给定输入。连续性检验应当沿着实际拥有的定义域进行。

</details>

<!-- site:block rule -->

##### Concepts and results

Continuity on an interval means continuity at every interior point and the corresponding one-sided continuity at each included endpoint. At an included left endpoint $a$, require $\lim_{x\to a^+}f(x)=f(a)$. At an included right endpoint $b$, require $\lim_{x\to b^-}f(x)=f(b)$. An excluded endpoint creates no continuity requirement for that interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

在区间上连续，要求每个内点连续，也要求每个包含的端点按相应方向单侧连续。含左端点 $a$ 时要求 $\lim_{x\to a^+}f(x)=f(a)$。含右端点 $b$ 时要求 $\lim_{x\to b^-}f(x)=f(b)$。被排除的端点不是该区间连续性的检验对象。

</details>

<!-- site:block steps -->

##### Worked example

Use $f(x)=\sqrt x$ on $[0,1]$. At $0$, the right-hand error is $\sqrt x$ and choosing $\delta=\varepsilon^2$ makes it less than $\varepsilon$ whenever $0<x<\delta$. Thus the right-hand limit equals $f(0)=0$. At a positive input $a$, rationalizing gives
$$
|\sqrt x-\sqrt a|=\frac{|x-a|}{\sqrt x+\sqrt a}\le\frac{|x-a|}{\sqrt a}.
$$
The right-hand side tends to zero as $x\to a$. Use this estimate on both available sides for an interior $a$, and on the left only at $a=1$.

<!-- site:component
{"id":"interval-continuity-one-sided","kind":"annotated-plot","mount":"after-current-paragraph","data":{"function":"sqrt(x)","domain":[0,1],"locations":[0,0.5,1],"allowedDirections":[["right"],["left","right"],["left"]]},"behavior":["Indicate valid approaches from inside the domain. Use a filled dot at each included endpoint.","Share one data set for the graph and the direction labels."],"a11y":{"en":"The square-root graph on its assigned interval can be approached from only the inside at either endpoint.","zh":"平方根图形在给定区间的端点处只能从区间内一侧靠近。"},"fallback":"A shared plot with arrows toward 0 from the right, toward 1/2 from both sides, and toward 1 from the left."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

取 $[0,1]$ 上的 $f(x)=\sqrt x$。在 $0$ 处，右侧的误差为 $\sqrt x$，取 $\delta=\varepsilon^2$ 就能保证 $0<x<\delta$ 时误差小于 $\varepsilon$。所以右极限等于 $f(0)=0$。在正的输入 $a$ 处，有理化得到
$$
|\sqrt x-\sqrt a|=\frac{|x-a|}{\sqrt x+\sqrt a}\le\frac{|x-a|}{\sqrt a}.
$$
当 $x\to a$，右侧趋于零。对内点 $a$，这个估计可用于两侧；到 $a=1$ 时，只用左侧。

</details>

<!-- site:block check -->

##### Self-check

The function $1/x$ is defined on $(0,1]$. Does failure to have a finite right-hand limit at $0$ prevent continuity on that assigned interval?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$1/x$ 在 $(0,1]$ 上有定义。$0$ 处没有有限右极限，会妨碍它在这个给定区间上连续吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Identify the points belonging to the interval and the approach direction required at its included endpoint.

**Solution**

At any interior point $a\in(0,1)$ the denominator is nonzero, so the reciprocal is continuous there. At the included endpoint it suffices that $\lim_{x\to1^-}1/x=1=f(1)$.

No. The point $0$ is excluded. Continuity on this interval concerns its interior points and the left-hand approach at $1$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先确定哪些点属于给定区间，再决定端点需要从哪一侧检查。

**解答**

任一内点 $a\in(0,1)$ 满足 $a\ne0$，故倒数函数在 $a$ 连续。在所含端点只需检验 $\lim_{x\to1^-}1/x=1=f(1)$。

不会。$0$ 不在区间内。这里的连续性只考察内点以及 $1$ 处从左侧的趋近。

</details>

</details>


<a id="section-1-5-2"></a>

### 1.5.2 Properties of Continuous Functions and Operations That Preserve Continuity / 连续函数的性质和运算

<a id="continuity-arithmetic"></a>

#### Arithmetic of continuous functions / 连续函数的四则运算

<!-- site:lesson {"id":"continuity-arithmetic","status":"deep","phase":2,"prerequisites":["continuity-at-point","limit-function-arithmetic"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to build continuous expressions and locate the points where a quotient rule stops working.**

If two quantities respond continuously as the input changes, their sum and product can inherit that behavior. A division can amplify small changes near a zero denominator. That is the one place to check separately.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能组合出连续的表达式，并找出商的法则不能直接用在哪些点。**

如果两个量随输入连续变化，它们的和与积可以保留这种行为。但除法在分母接近零时可能放大微小变化，所以分母的零点要单独检查。

</details>

<!-- site:block rule -->

##### Concepts and results

If $f$ and $g$ are continuous at $a$, then $f+g$, $f-g$, and $fg$ are continuous at $a$. The quotient $f/g$ is continuous at $a$ provided $g(a)\ne0$. For the proof, replace the component limits by their point values in the corresponding limit laws. In the quotient case the denominator limit equals $g(a)$, so the nonzero condition is satisfied.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $f$、$g$ 在 $a$ 连续，则 $f+g$、$f-g$ 和 $fg$ 也在 $a$ 连续。若 $g(a)\ne0$，则 $f/g$ 在 $a$ 连续。证明是在相应极限运算法则中，把各部分的极限换成各自的点值。对商，分母极限等于 $g(a)$，所以满足非零条件。

</details>

<!-- site:block steps -->

##### Worked example

For $F(x)=(2+\cos x)/(x^2-4)$, the numerator and denominator are built from continuous functions. The denominator is nonzero except at $x=\pm2$. Hence $F$ is continuous at every point of its natural domain, which excludes those two points. At $x=0$, continuity allows direct substitution:
$$
\lim_{x\to0}F(x)=\frac{2+1}{0-4}=-\frac34.
$$
The argument uses two facts together: the component functions are continuous at zero and their quotient has a nonzero denominator there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $F(x)=(2+\cos x)/(x^2-4)$，分子分母都由连续函数组成。只有在 $x=\pm2$ 时分母为零。因此 $F$ 在排除这两个点的自然定义域上处处连续。在 $x=0$，连续性允许直接代入：
$$
\lim_{x\to0}F(x)=\frac{2+1}{0-4}=-\frac34.
$$
这里同时使用了两个事实：各部分在零处连续，且此处商的分母非零。

</details>

<!-- site:block check -->

##### Self-check

For $G(x)=(x-2)^2/(x-2)$, does the failure of the quotient continuity rule at $2$ prevent the limit from existing?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $G(x)=(x-2)^2/(x-2)$，商的连续性法则不能在 $2$ 使用。这会妨碍极限存在吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Distinguish the value at the center from the behavior of the quotient on its punctured neighborhood.

**Solution**

$0<|x-2|<\delta\ \Longrightarrow\ |G(x)|=|x-2|<\delta.$

No. Off $2$, cancellation gives $G(x)=x-2$. The limit is $0$, even though the original quotient is not defined at the point. A limit can exist when direct continuity of the original formula cannot be invoked.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

区分原分式在中心处的定义与它在去心邻域内的行为。

**解答**

$0<|x-2|<\delta\ \Longrightarrow\ |G(x)|=|x-2|<\delta.$

不会。在 $2$ 以外约分得到 $G(x)=x-2$，极限为 $0$，而原分式在该点没有定义。即使不能对原公式直接使用连续性，极限仍可能存在。

</details>

</details>


<a id="continuity-inverse"></a>

#### Continuity of inverse functions / 反函数的连续性

<!-- site:lesson {"id":"continuity-inverse","status":"deep","phase":2,"prerequisites":["continuity-on-interval","function-inverse"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to explain why reversing a continuous strictly monotone function keeps nearby values nearby.**

Picture a strictly increasing graph and choose an interior input. Pick one nearby input on each side. Their images sit on opposite sides of the chosen output. If another output stays between those images, its inverse input is trapped between the two nearby inputs.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能解释为什么连续严格单调函数反过来仍能让接近的输入对应接近的输出。**

想象一条严格递增的图线，先选一个内点，再在左右各取一个附近的输入。它们的像落在原输出两侧。只要新输出留在这两个像之间，它对应的反函数值就被夹在这两个附近的输入之间。

</details>

<!-- site:block rule -->

##### Concepts and results

If a function is continuous and strictly monotone on an interval, its inverse is continuous on the image interval. Use the appropriate one-sided condition at included endpoints. Strict monotonicity makes the inverse single-valued. Original continuity ensures that there are no gaps between the images of two points in the interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若函数在区间上连续且严格单调，则反函数在对应的值域区间上连续。含端点时用相应的单侧条件。严格单调保证反函数的输出唯一，原函数的连续性保证区间内两点的像之间没有缺口。

</details>

<!-- site:block steps -->

##### Worked example

For an increasing branch at an interior input $a$, choose $u<a<v$ with both inputs within a desired distance $\varepsilon$ of $a$. If the output stays between $f(u)$ and $f(v)$, its inverse lies between $u$ and $v$. Choose the output tolerance as the smaller of the two positive gaps from $f(a)$ to $f(u)$ and $f(v)$. This gives the inverse continuity guarantee. A decreasing branch reverses the order of the images.

For example, $x^2$ on $[0,+\infty)$ has inverse $\sqrt y$ on $[0,+\infty)$. At the included endpoint $y=0$, staying in $0\le y<\varepsilon^2$ ensures $0\le\sqrt y<\varepsilon$. Only the right approach occurs there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对递增分支上的内点 $a$，选 $u<a<v$，使两个输入到 $a$ 的距离都小于要求的 $\varepsilon$。若输出留在 $f(u)$ 与 $f(v)$ 之间，它的反函数值就会留在 $u$ 与 $v$ 之间。取 $f(a)$ 到 $f(u)$、$f(v)$ 两个正距离中较小者作为容差，就得到了反函数的连续性保证。递减分支只需反转像的顺序。

例如，$[0,+\infty)$ 上的 $x^2$ 有反函数 $\sqrt y$，其定义域为 $[0,+\infty)$。在包含的端点 $y=0$，用 $0\le y<\varepsilon^2$ 可保证 $0\le\sqrt y<\varepsilon$。这里只有右侧趋近。

</details>

<!-- site:block check -->

##### Self-check

Why can you not apply the theorem to $x^2$ on all of $\mathbb R$ even though the formula is continuous everywhere?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

为什么即使 $x^2$ 处处连续，也不能在整个 $\mathbb R$ 上用这条反函数定理？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Check injectivity first. Continuity alone cannot recover the sign lost under squaring.

**Solution**

$(-1)^2=1^2,\qquad -1\ne1.$

It is not strictly monotone on the whole line and has different inputs with the same output, for instance $-1$ and $1$. A branch must be chosen before an inverse function exists.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先核对反函数存在所需的单射性，连续性本身不能恢复丢失的符号。

**解答**

$(-1)^2=1^2,\qquad -1\ne1.$

它在整个实轴上不严格单调，而且有不同输入取相同输出，例如 $-1$ 与 $1$。先选定分支，才可能有反函数。

</details>

</details>


<a id="continuity-composition"></a>

#### Continuity of composite functions / 复合函数的连续性

<!-- site:lesson {"id":"continuity-composition","status":"deep","phase":2,"prerequisites":["continuity-at-point","function-composition","limit-composition"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to follow continuity through two linked rules.**

A composite sends the output of one function into another. If a small change at the original input gives a small change in the intermediate value, and that small intermediate change also gives a small output change, the two guarantees can be joined.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能沿着两条串联的规则，判断复合函数的连续性。**

复合函数把第一条规则的输出送进第二条。若原输入的微小变化只带来微小的中间变化，而中间的小变化又只带来小的最终变化，就能把两个保证接在一起。

</details>

<!-- site:block rule -->

##### Concepts and results

If $g$ is continuous at $a$ and $f$ is continuous at $g(a)$, then $f\circ g$ is continuous at $a$ on its domain. To see why, let the final tolerance be $\varepsilon$. Continuity of $f$ gives a tolerance for the intermediate input around $g(a)$. Then continuity of $g$ gives a radius around $a$ that meets that intermediate tolerance. The composite is also safe at nearby inputs where $g(x)=g(a)$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若 $g$ 在 $a$ 连续且 $f$ 在 $g(a)$ 连续，则 $f\circ g$ 在其定义域内的 $a$ 处连续。先给最终输出容差 $\varepsilon$。由 $f$ 的连续性，确定中间输入在 $g(a)$ 周围允许偏离多少。再由 $g$ 的连续性，选出 $a$ 周围能满足中间容差的半径。若附近恰有 $g(x)=g(a)$，复合仍可正常使用。

</details>

<!-- site:block steps -->

##### Worked example

For $\sqrt{1-x^2}$ on $[-1,1]$, let $g(x)=1-x^2$ and $f(u)=\sqrt u$. The inner function is continuous and sends the assigned interval into $[0,1]$. On that image interval, the square root is continuous, with right continuity at $u=0$. At $x=1$, we approach from the left and $g(x)\to0$ through nonnegative values. Applying the outer continuity gives limit $0$, equal to the actual endpoint value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $[-1,1]$ 上的 $\sqrt{1-x^2}$，取 $g(x)=1-x^2$、$f(u)=\sqrt u$。内层连续，并把给定区间映入 $[0,1]$。外层平方根在这个值域区间上连续，其中在 $u=0$ 处右连续。在 $x=1$ 从左侧靠近时，$g(x)\to0$ 且取非负值。由外层的连续性得到极限 $0$，等于实际端点值。

</details>

<!-- site:block check -->

##### Self-check

Does the same reasoning make $\ln(x^2)$ continuous at $x=0$? Start by checking the intermediate value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

同样的推理能说明 $\ln(x^2)$ 在 $x=0$ 连续吗？先检查中间值。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the inner value at the point with the domain of the outer function.

**Solution**

$0^2=0\notin(0,\infty)=\operatorname{dom}\ln.$

The inner value is $0$ at the proposed point, but the logarithm accepts only positive inputs. The composite is not defined at that point, so the continuity theorem cannot be applied there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把内函数在考察点的值与外函数定义域直接比较。

**解答**

$0^2=0\notin(0,\infty)=\operatorname{dom}\ln.$

在所考察点，内层值为 $0$，但对数只接受正输入。复合函数在该点没有定义，因此不能在那里使用连续性定理。

</details>

</details>


<a id="section-1-5-3"></a>

### 1.5.3 Continuity of Elementary Functions / 初等函数的连续性

<a id="continuity-elementary"></a>

#### Continuity of elementary functions and direct substitution / 初等函数的连续性与直接代入

<!-- site:lesson {"id":"continuity-elementary","status":"deep","phase":2,"prerequisites":["continuity-arithmetic","continuity-composition","function-elementary-construction"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to tell when a limit can be evaluated by direct substitution.**

A long formula often looks harder than it is. If every stage is continuous at the input and each stage is allowed there, the expression’s nearby values approach its actual value. A denominator that vanishes changes the problem, even when algebra can later remove the obstruction.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能判断一个极限能否直接代入。**

长公式常常看起来比实际更难。若每一步都在相关输入处连续，而且每一步都能执行，原式的附近值就趋于实际函数值。分母为零时情况改变，即使后续可以通过代数化简消除障碍。

</details>

<!-- site:block rule -->

##### Concepts and results

Basic elementary functions are continuous on their usual domains, taking the appropriate available side at included endpoints of their domain intervals. Arithmetic and composition preserve continuity under their individual domain conditions. To evaluate a limit by substitution, verify the relevant continuity at the target first, including all domain restrictions.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

基本初等函数在通常定义域上连续；若包含定义区间的端点，就取可用的一侧。四则运算和复合在各自的定义域条件下保持连续。要用代入求极限，必须先核对目标点的相应连续性，包括各处定义域限制。

</details>

<!-- site:block steps -->

##### Worked example

For $\ln(1+x^2)$ near $x=1$, the inner value is $2>0$. Both stages are continuous and allowed there, so the limit is $\ln2$.

For $(\sqrt x-1)/(x-1)$ near $x=1$, the original quotient has a zero denominator at the target. On nearby allowed inputs $x\ne1$, rationalization gives
$$
\frac{\sqrt x-1}{x-1}=\frac1{\sqrt x+1}.
$$
The new expression has nonzero denominator at $1$ and is continuous there. The limit is $1/2$. The substitution was made after switching to a formula that agrees on the inputs used in the limit.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x=1$ 附近的 $\ln(1+x^2)$，内层值为 $2>0$。两步在相应输入处都连续且有定义，所以极限为 $\ln2$。

对 $x=1$ 附近的 $(\sqrt x-1)/(x-1)$，原商在目标处分母为零。在附近允许的 $x\ne1$ 处，有理化得到
$$
\frac{\sqrt x-1}{x-1}=\frac1{\sqrt x+1}.
$$
新表达式在 $1$ 处分母非零且连续，因此极限为 $1/2$。这里先改成在极限所考察输入上相等的公式，再代入。

</details>

<!-- site:block check -->

##### Self-check

Can you directly substitute $x=0$ in $\ln(1-x^2)$? Why is the same method not available at $x=1$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

$\ln(1-x^2)$ 能直接代入 $x=0$ 吗？为什么在 $x=1$ 用不了这个方法？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Find the real domain by imposing strict positivity of the logarithm's argument.

**Solution**

$1-x^2>0\iff -1<x<1.$

At $x=0$ the logarithm receives $1$, so substitution gives $\ln1=0$. At $x=1$ it would receive $0$, which is outside its real domain. Direct substitution is unavailable there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

先从对数真数严格为正解出复合函数的实定义域。

**解答**

$1-x^2>0\iff -1<x<1.$

$x=0$ 时对数收到 $1$，直接代入得 $\ln1=0$。$x=1$ 时它会收到 $0$，超出实数定义域，所以不能直接代入。

</details>

</details>


<a id="section-1-5-4"></a>

### 1.5.4 Discontinuities and Their Classification / 间断点及其类型

<a id="continuity-discontinuity-types"></a>

#### Types of discontinuity / 间断点分类

<!-- site:lesson {"id":"continuity-discontinuity-types","status":"deep","phase":2,"prerequisites":["continuity-at-point","limit-infinite-quantity","limit-sequential-criterion"],"aliases":["跳跃间断点","jump discontinuity","无穷间断点","infinite discontinuity","振荡间断点","oscillatory discontinuity"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to classify a break in a graph by testing what both sides do.**

A missing point, a jump, and a graph that shoots upward can all look like breaks. Their fixes are different. Before deciding what kind of break it is, inspect the left and right approaches separately, then check the actual value.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能根据左右两侧的行为给间断点分类。**

少了一个图点、有一次跳变、图形突然向上冲，看起来都像断开了，处理方法却不同。先分别检查左右怎样趋近，再看实际点值，最后才判断间断类型。

</details>

<!-- site:block rule -->

##### Concepts and results

Suppose a function is defined on a punctured neighborhood of a point. A **discontinuity of the first kind** has two finite one-sided limits. If they agree and the function is undefined at the point or has a different value there, the discontinuity is **removable**. If they differ, it is a **jump discontinuity**. At a **discontinuity of the second kind**, at least one finite one-sided limit fails to exist, for example because of divergence to infinity or persistent oscillation.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

考察点的去心邻域有定义时，**第一类间断点**的左右极限都有限。若两者相等，但点值缺失或不相等，则为可去间断；若两者不等，则为跳跃间断。只要至少一侧没有有限极限，就是**第二类间断点**。趋于无穷与持续振荡是其中两种常见机制。

</details>

<!-- site:block steps -->

##### Worked example

Classify four examples at $0$ by asking the same question each time.

- For $f(x)=x+1$ when $x\ne0$ and $f(0)=5$, both sides tend to $1$, while the function value at $0$ is $5$. The discontinuity is removable.
- For $f(x)=0$ when $x<0$ and $f(x)=1$ when $x\ge0$, the one-sided limits are $0$ and $1$. It is a jump.
- For $f(x)=1/x$, the two sides diverge with opposite signs. There is no finite one-sided limit, so it is an infinite discontinuity.
- For $f(x)=\sin(1/x)$, even inputs on one side can be chosen to give constant outputs $1$ or $-1$. This is an oscillatory discontinuity.

<!-- site:component
{"id":"discontinuity-examples-compare","kind":"annotated-plot","mount":"after-current-paragraph","data":{"center":0,"cases":[{"kind":"removable","sides":"x+1","point":5},{"kind":"jump","left":0,"right":1,"point":1},{"kind":"infinite","sides":"1/x","point":null},{"kind":"oscillatory","sides":"sin(1/x)","point":null}]},"behavior":["Match each case to the stated one-sided behavior. Show points as open, filled or absent as specified.","Do not join separate branches across zero. If oscillations become too fine to plot, show their range or selected interleaved samples and describe the resolution limit.","At small screen widths show one selected case and preserve bilingual case labels."],"a11y":{"en":"The four graphs illustrate removable, jump, infinite, and oscillatory discontinuities at zero.","zh":"四个例子分别展示零处的可去间断、跳跃间断、无穷间断和振荡间断。"},"fallback":"A shared bilingual comparison table of side behavior, value at zero and classification, using exactly the four stated examples."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

在 $0$ 处分类四个例子，每次都问同一组问题。

- 若 $x\ne0$ 时 $f(x)=x+1$，且 $f(0)=5$，两侧都趋于 $1$，点值却为 $5$，所以是可去间断。
- 若 $x<0$ 时 $f(x)=0$，$x\ge0$ 时 $f(x)=1$，左右极限分别为 $0$、$1$，所以是跳跃间断。
- 对 $f(x)=1/x$，两侧趋于异号无穷，都没有有限极限，所以是无穷间断。
- 对 $f(x)=\sin(1/x)$，即使在同一侧也能分别选点，让函数值恒为 $1$ 或 $-1$，所以是振荡间断。

</details>

<!-- site:block check -->

##### Self-check

A function is undefined at a point, but both one-sided limits there equal $6$. Is this a jump discontinuity? Classify the discontinuity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

某图形的左右极限都等于 $6$，但该点没有定义。这个缺口属于跳跃间断吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Compare the one-sided limits, then determine what point value would make the function continuous.

**Solution**

$f(a^-)=f(a^+)=6\ \Longrightarrow\ \lim_{x\to a}f(x)=6.$

No. The equal finite one-sided limits make the discontinuity removable. A jump discontinuity has unequal finite one-sided limits.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

比较两侧极限，再判断补上哪个点值能恢复连续性。

**解答**

$f(a^-)=f(a^+)=6\ \Longrightarrow\ \lim_{x\to a}f(x)=6.$

不是。两侧有共同的有限极限，属于可去间断。跳跃间断要求两侧有限极限不同。

</details>

</details>


<a id="continuity-removable-extension"></a>

#### Continuous extension at a removable discontinuity / 可去间断点的连续延拓

<!-- site:lesson {"id":"continuity-removable-extension","status":"deep","phase":2,"prerequisites":["continuity-discontinuity-types","limit-sine-ratio"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to fill a hole with the only value that makes the function continuous.**

Suppose a curve approaches one particular height from both sides, but its point at the center is missing. You can fill the hole by reading that common height. There is no freedom to pick a different height if continuity is the goal.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能给缺口填上唯一能使函数连续的值。**

如果曲线从两侧都趋于同一个高度，但中心点缺失，就可以把共同高度读出来填进去。若目标是连续，就没有任意挑选其他高度的余地。

</details>

<!-- site:block rule -->

##### Concepts and results

If a finite limit $\lim_{x\to a}f(x)=L$ exists, extending or redefining the function by $f(a)=L$ makes it continuous at $a$, while preserving all nearby values. If the finite two-sided limit does not exist, changing a single point cannot create continuity there.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**概念与结论**

若有限极限 $\lim_{x\to a}f(x)=L$ 存在，则通过延拓或重定义令 $f(a)=L$，即可在保持附近值不变的同时使函数在 $a$ 连续。若没有有限双侧极限，只改一点无法使该点连续。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=\sin x/x$ at $x\ne0$, direct substitution at zero is unavailable. The important sine ratio limit nevertheless gives $L=1$. Define $f(0)=1$ and leave the other values alone. Now the limit at zero equals the newly assigned value, which is the continuity test. Assigning any number different from $1$ leaves the limit unchanged and fails the test.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $x\ne0$ 时的 $f(x)=\sin x/x$，在零处不能直接代入，但正弦比值的重要极限给出 $L=1$。令 $f(0)=1$，其他点保持原样。现在零处极限等于新赋值，通过连续性检验。如果改填任何不同于 $1$ 的数，极限仍不变，检验便会失败。

</details>

<!-- site:block check -->

##### Self-check

What value should fill the hole at $0$ in $g(x)=2+\sin x/x$ for $x\ne0$?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

对 $x\ne0$ 时的 $g(x)=2+\sin x/x$，应当给 $0$ 处填什么值？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A continuous extension must assign the limiting value of the punctured function at the missing input.

**Solution**

$\displaystyle\lim_{x\to0}g(x)=2+\lim_{x\to0}\frac{\sin x}{x}=3.$

The ratio tends to $1$, so the whole function tends to $2+1=3$. Fill it with $g(0)=3$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

连续延拓必须把缺口处的点值取成原函数在那里的极限。

**解答**

$\displaystyle\lim_{x\to0}g(x)=2+\lim_{x\to0}\frac{\sin x}{x}=3.$

比值趋于 $1$，所以整个函数趋于 $2+1=3$。应填 $g(0)=3$。

</details>

</details>


<a id="section-1-5-5"></a>

### 1.5.5 Continuous Functions on Closed, Bounded Intervals / 闭有界区间上连续函数的性质

<a id="continuity-extreme-value"></a>

#### Boundedness and the extreme value theorem on a closed, bounded interval / 闭区间上连续函数的有界性与最值定理

<!-- site:lesson {"id":"continuity-extreme-value","status":"deep","phase":2,"prerequisites":["continuity-on-interval","function-boundedness","sequence-subsequence"],"aliases":["Boundedness and the extreme value theorem on a closed, bounded interval","闭区间上的有界性与最值性"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to distinguish a bound from a value the graph actually attains.**

The graph $f(x)=x$ on $(0,1)$ gets arbitrarily close to $1$, but never reaches it. Including the endpoint and asking for continuity there changes that behavior. On a closed bounded interval, a continuous graph has actual highest and lowest points.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能区分一个界与图形真正取到的最值。**

$(0,1)$ 上的图形 $f(x)=x$ 可以任意接近 $1$，却永远不能到达它。把端点包含进来并要求在那里连续，就改变了这种情形。在有界闭区间上，连续图形会有实际到达的最高点与最低点。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

The **extreme value theorem** says that if $f$ is continuous on a closed bounded interval $[a,b]$, it is bounded and attains a maximum and a minimum at points of that interval. The theorem guarantees existence. A separate calculation can locate those points, which may be at endpoints.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

**最值定理**说，若 $f$ 在有界闭区间 $[a,b]$ 上连续，则它在该区间有界，并分别在区间某些点取得最大值与最小值。定理保证存在；要找出位置，还需另算。最值点也可能在端点。

</details>

<!-- site:block steps -->

##### Worked example

For $f(x)=x(2-x)$ on $[0,2]$, continuity and the closed bounded domain verify the hypotheses. To locate the top, write $f(x)=1-(x-1)^2$. The maximum $1$ occurs at $x=1$. To locate the bottom, note that $0\le(x-1)^2\le1$ on this interval. The minimum is $0$ at $x=0$ and $x=2$. Comparing with the open interval $(0,2)$ shows why the endpoints matter: the same formula approaches zero but no longer takes it.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**例题分析**

对 $[0,2]$ 上的 $f(x)=x(2-x)$，连续性与有界闭区间验证了定理条件。要找最高处，可配方为 $f(x)=1-(x-1)^2$。最大值 $1$ 在 $x=1$ 取得。要找最低处，注意区间上 $0\le(x-1)^2\le1$，所以最小值为 $0$，在 $x=0$ 和 $x=2$ 取得。与开区间 $(0,2)$ 对比就知道端点为何重要：同一公式仍趋近零，却不再取到零。

</details>

<!-- site:block proof -->

##### Justification

One proof uses a fact about real closed bounded intervals: every sequence of points in $[a,b]$ has a subsequence converging to a point of $[a,b]$. If the function were unbounded above, choose $x_n$ with $f(x_n)>n$. A subsequence of the inputs converges inside the interval, so continuity makes its outputs converge to a finite value, a contradiction. Apply the same reasoning to $-f$ for a lower bound.

Let $S$ be the supremum of the function values. Choose inputs with outputs greater than $S-1/n$, so those outputs tend to $S$. Again some subsequence of the inputs converges inside the interval, and continuity makes the output at its limit equal to $S$. Thus the upper bound is attained. Applying this to $-f$ establishes the minimum.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

一种证明用到实数有界闭区间的性质：$[a,b]$ 中任意点列都有一条收敛子列，且其极限仍在 $[a,b]$ 内。若函数无上界，就选 $x_n$ 使 $f(x_n)>n$。输入的一条子列在区间内收敛，于是连续性会使对应输出收敛到有限值，产生矛盾。对 $-f$ 同样处理，即得下界。

设函数值的上确界为 $S$。选取输出大于 $S-1/n$ 的输入，使输出趋于 $S$。输入仍有一条在区间内收敛的子列，由连续性，该子列极限点的输出就是 $S$。上界因此被取到。对 $-f$ 应用同一结论，就得到最小值。

</details>

<!-- site:block check -->

##### Self-check

On $[0,1]$, define $f(x)=x$ for $x<1$ and $f(1)=0$. Does the closed interval alone guarantee a maximum?

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

在 $[0,1]$ 上，令 $x<1$ 时 $f(x)=x$，并定义 $f(1)=0$。只凭区间是闭区间，能保证有最大值吗？

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

Treat the right endpoint separately and check the continuity hypothesis of the extreme value theorem.

**Solution**

$\lim_{x\to1^-}f(x)=1\ne f(1),\qquad f([0,1])=[0,1).$

No. The function is not left-continuous at $1$. Its outputs have supremum $1$ and never attain it, so a maximum does not exist.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

把右端点与内点分别考察，核对最值定理的连续性假设。

**解答**

$\lim_{x\to1^-}f(x)=1\ne f(1),\qquad f([0,1])=[0,1).$

不能。函数在 $1$ 处不左连续。输出的上确界是 $1$，却从未被取到，所以没有最大值。

</details>

</details>


<a id="continuity-intermediate-value"></a>

#### The intermediate value theorem and the existence of zeros / 介值定理与零点存在定理

<!-- site:lesson {"id":"continuity-intermediate-value","status":"deep","phase":2,"prerequisites":["continuity-on-interval"]} -->

<!-- site:block why -->

##### Motivation

**You will be able to prove that a target height is reached and locate a root by narrowing the interval.**

If a graph moves continuously from a negative height to a positive one, it must cross height zero somewhere. That argument can show an equation has a solution even before you have any exact formula for that solution.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**问题引入**

**学完后，你能证明目标高度会被取到，并通过缩小区间来定位零点。**

如果图形从负的高度连续移动到正的高度，中间就必须经过高度零。即使还没有根的精确表达式，也可以用这个思路先证明方程有解。

</details>

<!-- site:block rule -->

##### Theorem and hypotheses

If $f$ is continuous on $[a,b]$ and $u$ lies strictly between $f(a)$ and $f(b)$, the intermediate value theorem gives some $c\in(a,b)$ with $f(c)=u$. In particular, opposite endpoint signs imply a zero inside. The theorem guarantees existence and leaves uniqueness to other information, such as strict monotonicity.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**定理及其条件**

若 $f$ 在 $[a,b]$ 上连续，且 $u$ 严格介于 $f(a)$ 与 $f(b)$ 之间，则介值定理保证存在 $c\in(a,b)$ 满足 $f(c)=u$。特别地，端点异号能保证内部有零点。唯一性还要另用条件，例如严格单调性。

</details>

<!-- site:block steps -->

##### Locating a unique zero by bisection

Locate the zeros of $f(x)=x^3+x-1$ in $[0,1]$. Since $f$ is a polynomial, it is continuous. The endpoint values $f(0)=-1$ and $f(1)=1$ give at least one zero in $(0,1)$. To determine whether there is more than one, take $0\le u<v\le1$. Then
$$
f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0.
$$
Thus $f$ is strictly increasing on $[0,1]$ and the zero is unique. Two bisection steps locate it more precisely. Since $f(1/2)=-3/8<0$ and $f(3/4)=11/64>0$, the unique zero lies in $(1/2,3/4)$.

<!-- site:component
{"id":"intermediate-value-bisection","kind":"interactive-plot","mount":"after-current-paragraph","data":{"function":"x^3+x-1","initialInterval":[0,1],"initialValues":[-1,1],"firstMidpoints":[0.5,0.75],"firstMidValues":["-3/8","11/64"],"stepLimit":8},"behavior":["Each step tests the midpoint and keeps a half with opposite endpoint signs, or stops if a midpoint is an exact zero.","Show the bracket on both axes as appropriate and label endpoint signs with text; maintain a fixed plot scale.","Show the numerical bracket width. Do not mark a nonzero midpoint as the exact root."],"a11y":{"en":"Test successive midpoints of an opposite-sign bracket and retain a smaller interval that still contains a zero.","zh":"逐步检查异号区间的中点，保留一个更小且仍含零点的区间。"},"fallback":"A shared three-step table of intervals [0,1], [1/2,1], [1/2,3/4] with endpoint signs."}
-->

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**用二分法定位唯一零点**

求 $f(x)=x^3+x-1$ 在 $[0,1]$ 内的零点个数，并缩小零点的取值范围。多项式 $f$ 连续，且 $f(0)=-1$、$f(1)=1$，由介值定理知 $(0,1)$ 内至少有一个零点。为判断其唯一性，任取 $0\le u<v\le1$，有
$$
f(v)-f(u)=(v-u)(v^2+uv+u^2+1)>0.
$$
因此 $f$ 在 $[0,1]$ 上严格递增，零点唯一。再作两次二分，由 $f(1/2)=-3/8<0$、$f(3/4)=11/64>0$，可将这个零点定位在 $(1/2,3/4)$ 内。

</details>

<!-- site:block proof -->

##### Justification

To see why the theorem works, set $F=f-u$ and start with opposite signs. Bisect repeatedly. If a midpoint is zero, you are done. Otherwise one half still has opposite endpoint signs. The resulting intervals are nested and their lengths tend to zero, so the left and right endpoints converge to the same $c$. By continuity, their values converge to $F(c)$. One sequence of values is nonpositive and the other nonnegative, forcing $F(c)=0$. The original endpoint signs are strict, so $c$ is inside the original interval.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**论证**

要看定理为什么成立，先令 $F=f-u$，使两端异号，再反复二分。如果某个中点为零，已经找到所求点；否则至少一半仍保持端点异号。得到的区间依次嵌套，长度趋零，故左右端点趋于同一个 $c$。由连续性，两列函数值都趋于 $F(c)$。其中一列非正，另一列非负，所以只能有 $F(c)=0$。原来的端点严格异号，所以 $c$ 位于原区间内部。

</details>

<!-- site:block check -->

##### Self-check

If two endpoint values are both positive, can you conclude that there is no zero inside? Try $f(x)=(x-1/2)^2$ on $[0,1]$.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**随读自检**

若两个端点值都为正，能否断定里面没有零点？试试 $[0,1]$ 上的 $f(x)=(x-1/2)^2$。

</details>

<details class="lesson-answer">
<summary>Show solution / 查看解析</summary>

**Approach**

A sign change is one guarantee of a zero. Evaluate the proposed same-sign example in the interior.

**Solution**

$f(0)=f(1)=1/4,\qquad f(1/2)=0.$

No. That example is positive at both endpoints and zero at $x=1/2$. For a continuous function on a closed interval, opposite signs at the endpoints are sufficient for an interior zero, but are not necessary.

<details class="lesson-chinese">
<summary>Show Chinese / 显示中文</summary>

**思路**

端点异号是存在零点的一种保证；试算同号例子的内点值。

**解答**

$f(0)=f(1)=1/4,\qquad f(1/2)=0.$

不能。这个例子在两个端点都为正，却在 $x=1/2$ 处等于零。对闭区间上的连续函数，两端函数值异号是区间内有零点的充分条件，并非必要条件。

</details>

</details>

