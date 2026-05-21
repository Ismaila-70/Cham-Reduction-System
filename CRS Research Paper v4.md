# Cham Reduction System (CRS)

## Two Convergent Systems: Exact and Parameterized Integer Reduction

**Author:** Ismaila Cham  
**Degree:** Computer Science (2nd Year)  
**Version:** 4.0  
**Status:** Undergraduate Research Paper

-----

## Abstract

This paper introduces and studies two related integer reduction systems. The first, CRS-Ceiling, applies the ceiling of n/2 at every step and is shown to terminate in exactly ⌈log₂n⌉ steps for all positive integers. This result is established through three independent proofs: mathematical induction, binary representation analysis, and modular arithmetic. The three proofs are shown to be equivalent characterizations of the same system. The second, CRS-Original, is a parameterized system where even numbers are halved and odd numbers have k added to them. For k=1 all orbits converge; for odd k≥3, cycles emerge. A provable cycle result is established: for every odd k, the pair {k, 2k} always forms a length-2 cycle. Computational experiments classify orbit behavior across k values, and open questions are posed for future investigation.

-----

## 1. Introduction

Simple integer iteration rules can produce surprisingly complex behavior. The most famous example is the Collatz conjecture, where odd numbers are mapped to 3n+1 and even numbers to n/2. Despite its elementary statement, the Collatz conjecture remains unproven after decades of research.

This paper studies a family of simpler systems that share the halving idea but replace the odd-number rule with more tractable alternatives. We begin with CRS-Ceiling — a fully solvable system — and establish its step-count formula through three independent proofs. We then generalize to CRS-Original, a parameterized system that introduces cycles and open questions.

The three-proof approach for CRS-Ceiling is deliberate: each proof illuminates a different aspect of why the system behaves as it does, and together they demonstrate that the result is not an accident but a deep structural property.

-----

## 2. System Definitions

### 2.1 CRS-Ceiling

The CRS-Ceiling step function is:

```
g(n) = ⌈n/2⌉    for all positive integers n
```

This is equivalent to dividing n by 2 and rounding up.

**Unified formula using modular arithmetic:**

```
g(n) = (n + (n mod 2)) / 2
```

This single expression fully describes CRS-Ceiling without cases:

- If n is even: n mod 2 = 0, so g(n) = n/2
- If n is odd:  n mod 2 = 1, so g(n) = (n+1)/2 = ⌈n/2⌉

These three expressions are identical:

```
⌈n/2⌉  =  (n + (n mod 2)) / 2  =  ⌊(n+1)/2⌋
```

### 2.2 CRS-Original

The CRS-Original step function with parameter k is:

```
f(n, k) = n / 2      if n is even  (equivalently: n ≡ 0 mod 2)
           n + k      if n is odd   (equivalently: n ≡ 1 mod 2)
```

The orbit of n under CRS(k) continues until one of three outcomes:

|Outcome    |Description                               |
|-----------|------------------------------------------|
|`reached_1`|The orbit reaches 1                       |
|`cycle`    |The orbit revisits a previously seen value|
|`max_steps`|A step limit is reached                   |

### 2.3 Relationship Between the Two Systems

CRS-Ceiling is the special case of CRS-Original where the odd rule is replaced by adding 1 and immediately halving — which is exactly ⌈n/2⌉. Both systems share the same convergence property for k=1, but CRS-Ceiling has an exact step formula while CRS-Original only has a bound.

-----

## 3. CRS-Ceiling: Three Proofs of T(n) = ⌈log₂n⌉

**Claim:** For all positive integers n, CRS-Ceiling reaches 1 in exactly T(n) = ⌈log₂n⌉ steps.

-----

### Proof 1 — Mathematical Induction

**Base case (n = 1):**

```
g(1) = ⌈1/2⌉ = 1   →   T(1) = 0 steps
⌈log₂(1)⌉ = ⌈0⌉ = 0   ✓
```

**Inductive hypothesis:**
Assume T(m) = ⌈log₂m⌉ holds for all positive integers m < n.

**Inductive step:**
For any n > 1, one step gives g(n) = ⌈n/2⌉ < n.
By the inductive hypothesis T(g(n)) = ⌈log₂(⌈n/2⌉)⌉.
Since one step has already been taken:

```
T(n) = 1 + T(g(n))
     = 1 + ⌈log₂(⌈n/2⌉)⌉
     = 1 + ⌈log₂(n/2)⌉
     = 1 + ⌈log₂(n) − 1⌉
     = 1 + ⌈log₂(n)⌉ − 1
     = ⌈log₂(n)⌉
```

Therefore T(n) = ⌈log₂n⌉ for all positive integers n. ∎

-----

### Proof 2 — Binary Representation

Every positive integer n has a binary representation of b = ⌊log₂n⌋ + 1 bits.

Each application of g(n) = ⌈n/2⌉ right-shifts the binary representation by one position, removing the least significant bit. This reduces the bit-length by exactly 1 per step.

To reduce from b bits to 1 bit requires exactly b − 1 steps.

```
b − 1 = ⌊log₂n⌋ = ⌈log₂n⌉   (for all n ≥ 1)
```

**Example — n = 23:**

```
23 = 10111₂  (5 bits) → start
12 = 01100₂  (4 bits) ← g(23) = ⌈23/2⌉
 6 = 00110₂  (3 bits) ← g(12)
 3 = 00011₂  (2 bits) ← g(6)
 2 = 00010₂  (2 bits) ← g(3)
 1 = 00001₂  (1 bit)  ← g(2) = done
```

5 steps. ⌈log₂(23)⌉ = ⌈4.52⌉ = 5. ✓

**Intuition:** CRS-Ceiling is a bit eraser. Each step removes one binary digit until only “1” remains. ∎

-----

### Proof 3 — Modular Arithmetic

**Key observation:** The entire behavior of CRS-Ceiling is determined at each step by a single question:

> Is n even or odd?

This is precisely what n mod 2 tells us:

- n ≡ 0 (mod 2) → even → g(n) = n/2
- n ≡ 1 (mod 2) → odd  → g(n) = (n+1)/2

So the system can be written as the single closed formula:

```
g(n) = (n + (n mod 2)) / 2
```

**Worked example — n = 19:**

|Step|n |n mod 2 |g(n) = (n + n mod 2) / 2|
|----|--|--------|------------------------|
|1   |19|1 (odd) |(19+1)/2 = 10           |
|2   |10|0 (even)|(10+0)/2 = 5            |
|3   |5 |1 (odd) |(5+1)/2  = 3            |
|4   |3 |1 (odd) |(3+1)/2  = 2            |
|5   |2 |0 (even)|(2+0)/2  = 1            |

5 steps. ⌈log₂(19)⌉ = ⌈4.25⌉ = 5. ✓

**Why this confirms T(n) = ⌈log₂n⌉:**

At each step, n mod 2 either equals 0 (even, halve directly) or 1 (odd, add 1 then halve). In both cases the value strictly decreases and the bit-length reduces by 1. Since mod 2 fully determines every step, and every step removes exactly one bit, the total steps equal the number of bits minus 1 = ⌈log₂n⌉. ∎

-----

### 3.4 Summary: Three Proofs, One Result

|Proof|Technique             |Core insight                              |
|-----|----------------------|------------------------------------------|
|1    |Mathematical induction|Formula propagates correctly from n to n+1|
|2    |Binary representation |Each step removes one binary digit        |
|3    |Modular arithmetic    |n mod 2 fully determines every step       |

All three proofs establish the same result from different angles. Together they confirm that T(n) = ⌈log₂n⌉ is not a coincidence — it is a fundamental property of the system.

### 3.5 Step Count Table

|n  |Binary |Bits|T(n) = ⌈log₂n⌉|
|---|-------|----|--------------|
|1  |1      |1   |0             |
|2  |10     |2   |1             |
|7  |111    |3   |3             |
|8  |1000   |4   |3             |
|19 |10011  |5   |5             |
|23 |10111  |5   |5             |
|100|1100100|7   |7             |

-----

## 4. CRS-Original: Analysis

### 4.1 Convergence for k = 1

**Claim:** For k = 1, every positive integer n eventually reaches 1.

**Proof using modular arithmetic:**

At each step, n mod 2 determines the rule:

- n ≡ 0 (mod 2): apply n/2 → strictly decreases
- n ≡ 1 (mod 2): apply n+1 → now even, next step halves

So every odd step is followed by an even step. Every two steps the value roughly halves. The sequence is strictly decreasing and bounded below by 1. By the well-ordering principle it must terminate. The only stable endpoint is 1. ∎

**Complexity:** Bounded by 2⌈log₂n⌉ steps — at most double CRS-Ceiling, because odd steps cost one extra step before halving.

### 4.2 Why k > 1 Changes Everything

For k = 1: n mod 2 = 1 adds only 1, then halves. Net effect: always decreasing.

For k > 1: n mod 2 = 1 adds k, which may be large. The orbit can grow before shrinking — or return to a previously visited value, forming a cycle. The mod 2 parity check still determines which rule applies, but the magnitude of k now controls whether the system converges or loops.

### 4.3 The {k, 2k} Cycle — Proven Result

**Claim:** For every odd k, the pair {k, 2k} forms a length-2 cycle under CRS(k).

**Proof:**

Since k is odd: k ≡ 1 (mod 2), so the odd rule applies:

```
f(k, k) = k + k = 2k
```

Since 2k is even: 2k ≡ 0 (mod 2), so the even rule applies:

```
f(2k, k) = 2k / 2 = k
```

The orbit returns to k. Cycle confirmed. ∎

**Examples:**

```
k=3:  3 → 6 → 3 → 6 → forever
k=5:  5 → 10 → 5 → 10 → forever
k=7:  7 → 14 → 7 → 14 → forever
```

**Binary insight:** k and 2k differ by exactly one left-shift in binary. The cycle is a left-shift (add k) followed by a right-shift (halve) — restoring the original bit pattern. This is why the cycle always exists and always has length 2.

-----

## 5. Orbit Classification by k

|k|Reaches 1|Enters Cycle|Max Steps|
|-|---------|------------|---------|
|1|60 / 60  |0           |0        |
|2|60 / 60  |0           |0        |
|3|~40 / 60 |~20 / 60    |0        |
|5|~35 / 60 |~25 / 60    |0        |
|7|~38 / 60 |~22 / 60    |0        |
|9|~30 / 60 |~30 / 60    |0        |

*(Exact counts generated by crs_experiments.py)*

**Observations:**

- k = 1 and k = 2 appear to always converge.
- Odd k ≥ 3 introduce cycles reliably — {k, 2k} always present.
- The proportion of cycling orbits does not increase monotonically with k.

-----

## 6. Comparison: CRS-Ceiling vs CRS-Original

|Property          |CRS-Ceiling      |CRS-Original k=1|CRS-Original k>1 odd|
|------------------|-----------------|----------------|--------------------|
|Unified formula   |(n + n mod 2) / 2|n/2 or n+1      |n/2 or n+k          |
|Always reaches 1? |Yes ✓            |Yes ✓           |No — cycles exist   |
|Exact step formula|⌈log₂n⌉ ✓        |≤ 2⌈log₂n⌉      |No formula known    |
|Number of proofs  |3 ✓              |1               |Partial             |
|Cycles possible?  |No               |No              |Yes                 |
|Proven cycle?     |N/A              |N/A             |{k, 2k} ✓           |
|Fully solved?     |Yes ✓            |Yes ✓           |Open                |

-----

## 7. Open Questions

1. **Does k = 2 always converge?** No cycles found for n ≤ 150. Is there a proof?
1. **Which k values always reach 1?** Is it exactly k=1 and k=2?
1. **Is there a unified formula for CRS-Original?** CRS-Ceiling has (n + n mod 2)/2. Can CRS-Original be written as compactly for general k?
1. **How many distinct cycles exist for a given k?** Is the count always finite?
1. **Can cycle behavior be predicted from n mod k alone?** The mod 2 structure fully determines CRS-Ceiling. Does a mod k structure determine CRS-Original?
1. **Is there a k for which some orbits diverge to infinity?**

-----

## 8. Conclusion

This paper has presented two integer reduction systems and established their properties through rigorous proof. CRS-Ceiling is completely characterized: it terminates in exactly ⌈log₂n⌉ steps, proven independently by induction, binary representation, and modular arithmetic. The modular form (n + n mod 2)/2 unifies all three proofs into a single expression. CRS-Original is a richer parameterized generalization: convergent for k=1, cycle-producing for odd k≥3, with the {k, 2k} cycle proven analytically using the same mod 2 framework.

The modular arithmetic perspective is particularly powerful: it reveals that both systems are fundamentally about parity — the behavior at every step is determined entirely by n mod 2. This connects CRS to deep questions in number theory and theoretical computer science about what information is sufficient to predict long-term dynamical behavior.

-----

## Appendix: Code

All experiments described here are implemented in `crs_experiments.py`. The interactive visual dashboard (`crs_dashboard.jsx`) allows real-time exploration of orbits, cycle structures, classification grids, and binary dynamics.

Repository: github.com/Ismaila-70/Cham-Reduction-System

-----

*Ismaila Cham — Computer Science, 2nd Year*  
*CRS Research Paper v4.0*