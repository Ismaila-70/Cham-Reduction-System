# Cham Reduction System (CRS)

> A parameterized integer reduction system with provable convergence and cycle structure.

**Author:** Ismaila Cham  
**Degree:** Computer Science, 2nd Year  
**GitHub:** Ismaila-70  
**Status:** Active Undergraduate Research

-----

## What is CRS?

The Cham Reduction System is a deterministic rule applied to any positive integer, controlled by a single parameter **k**:

```
f(n, k) = n / 2      if n is even
          n + k      if n is odd
```

Starting from any positive integer n, you repeatedly apply f until the sequence either:

- Reaches **1** — converges
- Enters a **cycle** — loops forever

-----

## Proven Results

### Result 1 — Convergence for k=1

> For every positive integer n, CRS with k=1 always reaches 1. No exceptions.

**Why:**

- Any odd number + 1 = even number (always)
- Any even number ÷ 2 = strictly smaller number
- The sequence strictly decreases → must terminate
- The only stable endpoint is 1

**Example:**

```
7 → 8 → 4 → 2 → 1  ✓
100 → 50 → 25 → 26 → 13 → 14 → 7 → 8 → 4 → 2 → 1  ✓
```

-----

### Result 2 — Complexity O(log n)

> The number of steps to reach 1 is proportional to log₂(n).
> Worst case: approximately 2⌈log₂(n)⌉ steps.

**Why:** Each even step halves the number. You need roughly log₂(n) halvings to reach 1. Odd steps add 1 but are always immediately followed by a halving — so the cost is at most doubled.

**Example:**

```
n = 8  → 3 steps  (log₂8 = 3)
n = 7  → 4 steps  (≈ 2 × log₂7)
n = 100 → ~12 steps
```

-----

### Result 3 — The {k, 2k} Cycle

> For every odd k, the pair {k, 2k} always forms a repeating cycle.

**Proof:**

```
Start at n = k  (k is odd)
Step 1: k + k = 2k        (odd rule)
Step 2: 2k / 2 = k        (even rule)
Back to start → cycle ✓
```

**Examples:**

```
k=3:  3 → 6 → 3 → 6 → forever
k=5:  5 → 10 → 5 → 10 → forever
k=7:  7 → 14 → 7 → 14 → forever
```

This means for any odd k, you can predict a cycle before running the code.

-----

## Open Research Questions

1. Does k=2 always converge? *(no cycles found, not yet proven)*
1. Which k values always converge to 1?
1. Can cycle behavior be predicted from binary representation alone?
1. Is there a formula for cycle length given k?
1. What is the exact relationship between k and the number of distinct cycles?

-----

## Project Files

|File                      |Description                         |
|--------------------------|------------------------------------|
|`CRS_Research_Paper_v2.md`|Full research paper with all proofs |
|`crs_experiments.py`      |Python experiments — run in terminal|
|`crs_dashboard.jsx`       |Interactive visual dashboard        |

-----

## Running the Experiments

**Python:**

```bash
python3 crs_experiments.py
```

**Dashboard:**

- Paste `crs_dashboard.jsx` into [codesandbox.io](https://codesandbox.io)
- Run as a React project
- Explore orbits, cycles, and binary dynamics interactively

-----

## License

MIT License — free to use with credit.

-----

*This project was developed independently as original undergraduate research.*  
*Ismaila Cham — Computer Science Student*