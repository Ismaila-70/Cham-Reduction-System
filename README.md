# Cham Reduction System (CRS)

**Author:** Ismaila Cham  
**Degree:** Computer Science (2nd Year)  
**Status:** Active Research Project

---

## What is CRS?

The Cham Reduction System is a deterministic integer iteration rule controlled by a single parameter **k**:

```
f(n, k) = n / 2      if n is even
          n + k      if n is odd
```

Starting from any positive integer n, you repeatedly apply f until the sequence either:
- Reaches **1** (converges)
- Enters a **cycle** (loops forever)

---

## Key Result

> For every odd k, the pair {k, 2k} always forms a cycle.

**Proof:**
- Start at n = k (odd) → k + k = 2k
- 2k is even → 2k / 2 = k
- Back to start ✓

This is a provable, original mathematical result.

---

## Project Files

| File | Description |
|------|-------------|
| `CRS_Research_Paper_v2.md` | Full research paper with proofs and findings |
| `crs_experiments.py` | Python experiments — run in terminal |
| `crs_dashboard.jsx` | Interactive React dashboard — visualize orbits, cycles, binary dynamics |

---

## Running the Experiments

**Python (terminal):**
```bash
python3 crs_experiments.py
```

**Dashboard (browser):**
- Paste `crs_dashboard.jsx` into [codesandbox.io](https://codesandbox.io) or [stackblitz.com](https://stackblitz.com)
- Run as a React project
- Share the link with anyone

---

## Research Questions This Project Investigates

1. Which k values always converge to 1?
2. What cycle structures exist for each k?
3. Can we predict cycles from binary representation alone?
4. Is there a formula for cycle length given k?

---

## Contact

Ismaila Cham  
Computer Science Student  
GitHub: *(add your GitHub username)*  
Email: *(add your email)*

---

*This project was developed independently as original undergraduate research.*
