"""
================================================================
Cham Reduction System (CRS) — Research Experiments
================================================================
Author : Ismaila Cham
Degree : Computer Science (2nd Year)
Version: 1.0

Rule:
    f(n, k) = n // 2   if n is even
              n + k    if n is odd

Experiments:
    A. Orbit classification by k
       — Which starting values converge vs cycle for each k?

    B. Cycle structure discovery
       — What are the actual repeating loops for each k?

    C. Binary dynamics viewpoint
       — How does bit-length evolve over the orbit?

Usage:
    python3 crs_experiments.py

Key proven result:
    For every odd k, the pair {k, 2k} is always a length-2 cycle.
    Proof: f(k, k) = k+k = 2k  →  f(2k, k) = 2k/2 = k  ✓
================================================================
"""

# ── core function ──────────────────────────────────────────────────────────────

def f(n, k):
    """CRS step function."""
    return n // 2 if n % 2 == 0 else n + k


def orbit(n, k, max_steps=1000):
    """
    Trace the orbit of n under CRS(k).
    Returns a dict with:
      - sequence  : list of values visited
      - outcome   : 'reached_1' | 'cycle' | 'max_steps'
      - cycle     : the repeating cycle (if found), else None
      - steps     : total steps taken
    """
    seq = []
    seen = {}          # value -> index when first seen

    while n not in seen and len(seq) < max_steps:
        seen[n] = len(seq)
        seq.append(n)
        if n == 1:
            return {"sequence": seq, "outcome": "reached_1",
                    "cycle": [1], "steps": len(seq)}
        n = f(n, k)

    seq.append(n)

    if n in seen:
        cycle_start = seen[n]
        cycle = seq[cycle_start:]
        return {"sequence": seq, "outcome": "cycle",
                "cycle": cycle, "steps": len(seq)}
    else:
        return {"sequence": seq, "outcome": "max_steps",
                "cycle": None, "steps": len(seq)}


# ── A. Orbit classification by k ──────────────────────────────────────────────

def classify_k(k, test_range=range(1, 51)):
    """
    For a given k, classify each starting value in test_range.
    Returns counts of outcomes.
    """
    results = {"reached_1": [], "cycle": [], "max_steps": []}
    for n in test_range:
        r = orbit(n, k)
        results[r["outcome"]].append(n)
    return results


def survey_k_values(k_values, test_range=range(1, 51)):
    """Survey multiple k values and print classification summary."""
    print("=" * 60)
    print("A. ORBIT CLASSIFICATION BY k")
    print("=" * 60)
    for k in k_values:
        res = classify_k(k, test_range)
        total = len(list(test_range))
        print(f"\nk = {k}:")
        print(f"  Reached 1   : {len(res['reached_1'])}/{total} values")
        print(f"  Entered cycle: {len(res['cycle'])}/{total} values")
        print(f"  Max steps hit: {len(res['max_steps'])}/{total} values")
        if res["cycle"]:
            print(f"  Values cycling: {res['cycle'][:10]}{'...' if len(res['cycle'])>10 else ''}")


# ── B. Cycle structure discovery ───────────────────────────────────────────────

def find_cycles(k, search_range=range(1, 200)):
    """
    Find all distinct cycles for a given k.
    Returns a list of unique cycles (as frozensets for dedup).
    """
    unique_cycles = {}
    for n in search_range:
        r = orbit(n, k)
        if r["outcome"] == "cycle" and r["cycle"]:
            key = frozenset(r["cycle"])
            if key not in unique_cycles:
                unique_cycles[key] = r["cycle"]
    return list(unique_cycles.values())


def survey_cycles(k_values, search_range=range(1, 200)):
    """Print cycle structure for each k."""
    print("\n" + "=" * 60)
    print("B. CYCLE STRUCTURE DISCOVERY")
    print("=" * 60)
    for k in k_values:
        cycles = find_cycles(k, search_range)
        print(f"\nk = {k}: {len(cycles)} distinct cycle(s) found")
        for i, c in enumerate(cycles[:5], 1):
            print(f"  Cycle {i} (length {len(c)}): {c}")
        if len(cycles) > 5:
            print(f"  ... and {len(cycles)-5} more")


# ── C. Binary dynamics viewpoint ───────────────────────────────────────────────

def binary_profile(n, k, max_steps=200):
    """
    Track binary length (floor(log2(n))+1) over the orbit.
    Shows how the bit-length evolves — shrinking vs growing.
    """
    r = orbit(n, k, max_steps)
    lengths = [n.bit_length() for n in r["sequence"]]
    return {
        "sequence": r["sequence"],
        "bit_lengths": lengths,
        "outcome": r["outcome"],
        "max_bits": max(lengths),
        "min_bits": min(lengths),
        "avg_bits": sum(lengths) / len(lengths),
    }


def survey_binary_dynamics(start_values, k_values):
    """Print binary length profiles."""
    print("\n" + "=" * 60)
    print("C. BINARY DYNAMICS VIEWPOINT")
    print("=" * 60)
    for k in k_values:
        print(f"\nk = {k}:")
        for n in start_values:
            bp = binary_profile(n, k)
            print(f"  n={n:4d} | bits: {bp['bit_lengths'][:12]}{'...' if len(bp['bit_lengths'])>12 else ''}"
                  f" | outcome: {bp['outcome']}")


# ── Step-count analysis ────────────────────────────────────────────────────────

def step_count_analysis(k, test_range=range(1, 101)):
    """Return {n: steps} for convergent orbits under k."""
    return {n: orbit(n, k)["steps"] for n in test_range
            if orbit(n, k)["outcome"] == "reached_1"}


# ── Main ───────────────────────────────────────────────────────────────────────

if __name__ == "__main__":

    K_VALUES = [1, 3, 5, 7, 9]
    TEST_RANGE = range(1, 51)
    START_VALUES = [7, 15, 27, 63, 100]

    # A
    survey_k_values(K_VALUES, TEST_RANGE)

    # B
    survey_cycles(K_VALUES)

    # C
    survey_binary_dynamics(START_VALUES, K_VALUES)

    # Quick demo
    print("\n" + "=" * 60)
    print("DEMO: orbit(7, k) for k in [1, 3, 5]")
    print("=" * 60)
    for k in [1, 3, 5]:
        r = orbit(7, k)
        print(f"  k={k}: {r['sequence']} → {r['outcome']}")
