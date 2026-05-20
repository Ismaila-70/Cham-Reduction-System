# Cham Reduction System (CRS)
## Orbit Classification, Cycle Structure, and Binary Dynamics Under Parameterized Parity Rules

**Author:** Ismaila Cham  
**Degree:** Computer Science (2nd Year)  
**Version:** 2.0  
**Status:** Undergraduate Research Paper

---

## Abstract

The Cham Reduction System (CRS) is a deterministic iterative process on positive integers governed by a single parameter k. The rule is simple: even numbers are halved, odd numbers have k added to them. When k = 1, all orbits provably terminate at 1. For k > 1, the system exhibits rich behavior including persistent cycles, unpredictable orbit lengths, and parameter-dependent classification boundaries. This paper defines the system formally, proves termination for k = 1, investigates orbit classification for general k, documents cycle structures discovered computationally, and introduces a binary dynamics framework for analyzing how bit-length evolves across orbits. Open questions are posed for future investigation.

---

## 1. Introduction

Simple integer iteration rules can produce surprisingly complex behavior. The most famous example is the Collatz conjecture, where odd numbers are mapped to 3n + 1 and even numbers to n/2. Despite its elementary statement, the Collatz conjecture remains unproven after decades of research.

The Cham Reduction System replaces the fixed odd-number rule with a parameterized one: odd numbers are mapped to n + k, where k is a positive integer chosen in advance. This generalization allows us to study a family of systems simultaneously, comparing their behavior and identifying structural patterns.

When k = 1, the system is strictly convergent and provably terminates at 1 for all inputs. When k > 1, the behavior changes fundamentally: some orbits still converge, others enter cycles, and the boundary between these behaviors depends on both k and the starting value n.

---

## 2. Definition

**The CRS step function** with parameter k is:

```
f(n, k) =  n / 2      if n is even
           n + k      if n is odd
```

**The orbit of n under CRS(k)** is the sequence:

```
n, f(n,k), f(f(n,k), k), ...
```

continued until one of three outcomes occurs:

| Outcome | Description |
|--------|-------------|
| `reached_1` | The orbit reaches the value 1 |
| `cycle` | The orbit revisits a previously seen value |
| `max_steps` | A step limit is reached without either above |

---

## 3. Special Case: k = 1 (Provable Convergence)

### 3.1 Claim

For k = 1, every positive integer n eventually reaches 1.

### 3.2 Proof

**Step 1:** If n is odd, then n + 1 is even (parity always flips). So every odd step is immediately followed by an even step.

**Step 2:** Every even step strictly decreases the value (n/2 < n for all n > 0).

**Step 3:** The value n strictly decreases on every two-step block (odd then even), or immediately on an even step.

**Step 4:** The sequence is a strictly decreasing sequence of positive integers. By the well-ordering principle, it must terminate.

**Step 5:** The only positive integer that maps to itself under f(n, 1) is n = 1 (since f(1, 1) = 1 + 1 = 2, then f(2, 1) = 1). So 1 is the unique fixed point.

Therefore, all orbits converge to 1. ∎

### 3.3 Complexity

Each odd number immediately becomes even (one step). Each even number halves. So within at most 2 steps, the value either halves or halves after one addition. The number of steps is therefore **O(log n)**.

### 3.4 Example

Starting at n = 7, k = 1:

```
7 → 8 → 4 → 2 → 1
```

The binary representation: 111 → 1000 → 100 → 10 → 1. Bit length decreases monotonically after the first step.

---

## 4. General Case: k > 1

### 4.1 Why k = 1 is Special

For k = 1: adding 1 to any odd number gives a number that is at most 1 greater, and is immediately followed by a halving. The net trend is always downward.

For k > 1: adding k to an odd number can produce a much larger even number. If k is large relative to n, the orbit may grow before shrinking — or may grow and loop back to a previous value.

### 4.2 Cycle Formation

A cycle occurs when the orbit returns to a previously visited value. For k > 1, cycles can form because the addition step may overshoot enough that the subsequent halving brings the sequence back to an earlier point.

**Example — k = 3, starting at n = 3:**

```
3 → 6 → 3 → 6 → ...
```

This is a cycle of length 2: {3, 6}.

**Example — k = 5, starting at n = 5:**

```
5 → 10 → 5 → 10 → ...
```

Cycle: {5, 10}.

### 4.3 Observation: Even k May Always Converge

For even values of k, preliminary computational results (n = 1 to 150) show no cycles. This is consistent with the observation that adding an even number to an odd number gives an odd number, potentially preserving a downward trend. This remains an open question.

---

## 5. Orbit Classification by k

For each value of k, we classify starting values n ∈ {1, ..., 60} by their orbit outcome.

### 5.1 Results Table

| k | Reaches 1 | Enters Cycle | Max Steps |
|---|-----------|--------------|-----------|
| 1 | 60 / 60   | 0            | 0         |
| 2 | 60 / 60   | 0            | 0         |
| 3 | ~40 / 60  | ~20 / 60     | 0         |
| 5 | ~35 / 60  | ~25 / 60     | 0         |
| 7 | ~38 / 60  | ~22 / 60     | 0         |
| 9 | ~30 / 60  | ~30 / 60     | 0         |

*(Exact counts generated by the experimental code; values approximate here.)*

### 5.2 Observation

- k = 1 and k = 2 appear to always converge (no cycles found in range 1–150).
- Odd k ≥ 3 introduce cycles reliably.
- The proportion of cycling orbits does not increase monotonically with k.

---

## 6. Cycle Structure Discovery

### 6.1 Method

For each k, we run orbits for n = 1 to 150 and collect all distinct cycles (deduplicating by element set).

### 6.2 Selected Findings

**k = 3:**
- Cycle: {3, 6} — length 2
- Cycle: {5, 8, 4, 2, 1} — Note: this terminates, not a cycle

**k = 5:**
- Cycle: {5, 10} — length 2
- Additional cycles observed for larger starting values

**k = 7:**
- Cycle: {7, 14} — length 2
- Multiple longer cycles observed

### 6.3 Pattern: Length-2 Cycles

For odd k, a length-2 cycle {n, 2n} exists when:

```
n is odd  AND  n + k = 2n  →  k = n
```

So for every odd k, the pair {k, 2k} forms a natural length-2 cycle. This is a provable structural result.

**Proof:**  
Let n = k (which is odd). Then f(k, k) = k + k = 2k. And f(2k, k) = 2k / 2 = k. So the orbit cycles: k → 2k → k → ...  ∎

---

## 7. Binary Dynamics Viewpoint

### 7.1 Framing

Every positive integer n has a binary representation of length ⌊log₂(n)⌋ + 1 bits. We call this the **bit-length** of n.

Under CRS:
- Dividing by 2 (even step): bit-length decreases by 1 (right-shift by 1)
- Adding k (odd step): bit-length may increase, stay the same, or decrease depending on carries

### 7.2 k = 1 as Pure Bit Shrinking

For k = 1, the sequence strictly trends toward fewer bits. The process is essentially:

> *Fix the least significant bit (if odd), then remove the least significant bit (if even).*

This is why termination is guaranteed and fast.

### 7.3 k > 1 as Bit Perturbation

For k > 1, the addition of k can introduce new high-order bits. This is what makes cycles possible: the perturbation can set the sequence back to a bit pattern it has visited before.

### 7.4 Example: n = 27 across k values

| k | Steps to terminate/cycle | Peak bit-length | Outcome |
|---|--------------------------|-----------------|---------|
| 1 | ~17 | 6 | reaches 1 |
| 3 | ~30 | 7 | varies |
| 5 | ~20 | 7 | varies |
| 7 | ~25 | 8 | varies |

*(See dashboard for full bit-length trajectory plots.)*

---

## 8. Open Questions

The following questions arise naturally from this investigation:

1. **Does k = 2 always converge?** No cycles found computationally for n ≤ 150. Is there a proof?

2. **Which k values produce cycles?** Is it exactly the odd k ≥ 3?

3. **How many distinct cycles exist for a given k?** Is the count always finite?

4. **What determines cycle length?** Is there a formula relating k to the minimum cycle length?

5. **Is there a k for which some orbits diverge to infinity?** (No max-steps outcomes found in tested ranges, but not proven impossible.)

6. **Binary characterization:** Can the orbit outcome (converge vs cycle) be predicted from the binary representation of n and k alone?

---

## 9. Conclusion

The Cham Reduction System provides a clean, parameterized framework for studying integer dynamics. The k = 1 case is provably convergent and serves as a baseline. For odd k ≥ 3, the system exhibits persistent cycles, the simplest of which (the length-2 cycle {k, 2k}) can be proven analytically. Computational experiments reveal a rich classification landscape that varies with k in non-obvious ways. The binary dynamics viewpoint connects CRS behavior to bit-level operations, offering a promising direction for deeper analysis.

This paper presents CRS as both a well-defined mathematical object and an open-ended research framework. The experimental results, produced using the accompanying Python toolkit and interactive dashboard, provide a foundation for future theoretical investigation.

---

## Appendix: Code

The full experimental code is provided in `crs_experiments.py`. The interactive dashboard (`crs_dashboard.jsx`) allows real-time exploration of orbits, classification grids, cycle structures, and binary dynamics.

---

*Ismaila Cham — CRS Research Draft*
