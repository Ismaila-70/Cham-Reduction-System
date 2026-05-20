import { useState, useEffect, useCallback } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Cell } from "recharts";

// ── CRS core ──────────────────────────────────────────────────────────────────
function f(n, k) { return n % 2 === 0 ? Math.floor(n / 2) : n + k; }

function orbit(n, k, maxSteps = 500) {
  const seq = [];
  const seen = new Map();
  let cur = n;
  while (!seen.has(cur) && seq.length < maxSteps) {
    seen.set(cur, seq.length);
    seq.push(cur);
    if (cur === 1) return { sequence: seq, outcome: "reached_1", cycle: [1], steps: seq.length };
    cur = f(cur, k);
  }
  seq.push(cur);
  if (seen.has(cur)) {
    const ci = seen.get(cur);
    return { sequence: seq, outcome: "cycle", cycle: seq.slice(ci), steps: seq.length };
  }
  return { sequence: seq, outcome: "max_steps", cycle: null, steps: seq.length };
}

function classifyRange(k, max = 60) {
  const results = { reached_1: [], cycle: [], max_steps: [] };
  for (let n = 1; n <= max; n++) {
    const r = orbit(n, k);
    results[r.outcome].push(n);
  }
  return results;
}

function findCycles(k, max = 150) {
  const unique = new Map();
  for (let n = 1; n <= max; n++) {
    const r = orbit(n, k);
    if (r.outcome === "cycle" && r.cycle) {
      const key = [...r.cycle].sort((a, b) => a - b).join(",");
      if (!unique.has(key)) unique.set(key, r.cycle);
    }
  }
  return [...unique.values()];
}

// ── palette ───────────────────────────────────────────────────────────────────
const C = {
  bg: "#0a0a0f",
  surface: "#12121a",
  card: "#1a1a26",
  border: "#2a2a3e",
  accent: "#7c6af7",
  accentB: "#f76ab4",
  accentC: "#6af7c8",
  accentD: "#f7c26a",
  text: "#e8e8f0",
  muted: "#6b6b8a",
  reach1: "#6af7c8",
  cycleC: "#f76ab4",
  maxS: "#f7c26a",
};

const OUTCOME_COLOR = { reached_1: C.reach1, cycle: C.cycleC, max_steps: C.maxS };
const OUTCOME_LABEL = { reached_1: "Reaches 1", cycle: "Enters Cycle", max_steps: "Max Steps" };

const TAB_STYLE = (active) => ({
  padding: "8px 18px",
  borderRadius: 8,
  border: "none",
  cursor: "pointer",
  fontFamily: "'JetBrains Mono', monospace",
  fontSize: 13,
  fontWeight: 600,
  background: active ? C.accent : "transparent",
  color: active ? "#fff" : C.muted,
  transition: "all 0.2s",
  letterSpacing: "0.04em",
});

// ── sub-components ────────────────────────────────────────────────────────────

function OrbitViewer() {
  const [n, setN] = useState(7);
  const [k, setK] = useState(1);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const r = orbit(n, k);
    setResult(r);
  }, [n, k]);

  const chartData = result ? result.sequence.map((v, i) => ({ step: i, value: v, bits: v.toString(2).length })) : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[["Starting value n", n, setN, 1, 200], ["Parameter k", k, setK, 1, 15]].map(([label, val, set, min, max]) => (
          <div key={label} style={{ flex: 1, minWidth: 180 }}>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 6, fontFamily: "monospace" }}>{label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min={min} max={max} value={val}
                onChange={e => set(Number(e.target.value))}
                style={{ flex: 1, accentColor: C.accent }} />
              <span style={{ color: C.accent, fontFamily: "monospace", fontWeight: 700, minWidth: 30 }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {result && (
        <>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[
              ["Outcome", OUTCOME_LABEL[result.outcome], OUTCOME_COLOR[result.outcome]],
              ["Steps", result.steps, C.accent],
              ["Peak value", Math.max(...result.sequence), C.accentD],
              ["Cycle length", result.cycle ? result.cycle.length : "—", C.accentB],
            ].map(([label, val, color]) => (
              <div key={label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 18px", flex: 1, minWidth: 120 }}>
                <div style={{ color: C.muted, fontSize: 11, marginBottom: 4, fontFamily: "monospace" }}>{label}</div>
                <div style={{ color, fontFamily: "monospace", fontWeight: 700, fontSize: 18 }}>{val}</div>
              </div>
            ))}
          </div>

          <div style={{ background: C.card, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 10, fontFamily: "monospace" }}>ORBIT TRAJECTORY</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <XAxis dataKey="step" stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} label={{ value: "Step", fill: C.muted, fontSize: 11, position: "insideBottom", offset: -2 }} />
                <YAxis stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} />
                <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontFamily: "monospace", fontSize: 12 }} labelFormatter={l => `Step ${l}`} />
                <Line type="monotone" dataKey="value" stroke={C.accent} dot={false} strokeWidth={2} name="value" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: C.card, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 10, fontFamily: "monospace" }}>BIT-LENGTH OVER TIME</div>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={chartData}>
                <XAxis dataKey="step" stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} />
                <YAxis stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} />
                <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontFamily: "monospace", fontSize: 12 }} labelFormatter={l => `Step ${l}`} />
                <Line type="monotone" dataKey="bits" stroke={C.accentC} dot={false} strokeWidth={2} name="bit length" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}`, fontFamily: "monospace", fontSize: 12, color: C.text, wordBreak: "break-all", lineHeight: 1.8 }}>
            <span style={{ color: C.muted }}>Sequence: </span>
            {result.sequence.slice(0, 40).map((v, i) => (
              <span key={i} style={{ color: result.cycle?.includes(v) ? C.accentB : C.text }}>
                {v}{i < result.sequence.length - 1 && i < 39 ? " → " : ""}
              </span>
            ))}
            {result.sequence.length > 40 && <span style={{ color: C.muted }}> …</span>}
          </div>
        </>
      )}
    </div>
  );
}

function ClassificationPanel() {
  const [k, setK] = useState(3);
  const [range, setRange] = useState(60);
  const [data, setData] = useState(null);

  useEffect(() => {
    const r = classifyRange(k, range);
    setData(r);
  }, [k, range]);

  const barData = data ? [
    { label: "Reaches 1", count: data.reached_1.length, color: C.reach1 },
    { label: "Cycle", count: data.cycle.length, color: C.cycleC },
    { label: "Max Steps", count: data.max_steps.length, color: C.maxS },
  ] : [];

  const gridItems = data ? Array.from({ length: range }, (_, i) => i + 1).map(n => {
    const r = orbit(n, k);
    return { n, outcome: r.outcome };
  }) : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[["k value", k, setK, 1, 15], ["Test range (1…n)", range, setRange, 10, 100]].map(([label, val, set, min, max]) => (
          <div key={label} style={{ flex: 1, minWidth: 200 }}>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 6, fontFamily: "monospace" }}>{label}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <input type="range" min={min} max={max} value={val} onChange={e => set(Number(e.target.value))} style={{ flex: 1, accentColor: C.accent }} />
              <span style={{ color: C.accent, fontFamily: "monospace", fontWeight: 700, minWidth: 30 }}>{val}</span>
            </div>
          </div>
        ))}
      </div>

      {data && (
        <>
          <div style={{ display: "flex", gap: 8 }}>
            {barData.map(({ label, count, color }) => (
              <div key={label} style={{ flex: count || 0.1, background: color + "22", border: `1px solid ${color}`, borderRadius: 8, padding: "10px 14px", textAlign: "center" }}>
                <div style={{ color, fontFamily: "monospace", fontWeight: 700, fontSize: 22 }}>{count}</div>
                <div style={{ color: C.muted, fontFamily: "monospace", fontSize: 11 }}>{label}</div>
              </div>
            ))}
          </div>

          <div style={{ background: C.card, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
            <div style={{ color: C.muted, fontSize: 12, marginBottom: 12, fontFamily: "monospace" }}>CLASSIFICATION GRID (each cell = one starting value)</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
              {gridItems.map(({ n, outcome }) => (
                <div key={n} title={`n=${n}: ${OUTCOME_LABEL[outcome]}`}
                  style={{ width: 28, height: 28, borderRadius: 4, background: OUTCOME_COLOR[outcome] + "33", border: `1px solid ${OUTCOME_COLOR[outcome]}66`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "monospace", fontSize: 9, color: OUTCOME_COLOR[outcome], cursor: "default" }}>
                  {n}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
              {Object.entries(OUTCOME_COLOR).map(([k, color]) => (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
                  <span style={{ color: C.muted, fontSize: 11, fontFamily: "monospace" }}>{OUTCOME_LABEL[k]}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CyclePanel() {
  const [k, setK] = useState(3);
  const [cycles, setCycles] = useState([]);

  useEffect(() => {
    setCycles(findCycles(k, 150));
  }, [k]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ minWidth: 200 }}>
        <div style={{ color: C.muted, fontSize: 12, marginBottom: 6, fontFamily: "monospace" }}>k value</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="range" min={1} max={15} value={k} onChange={e => setK(Number(e.target.value))} style={{ flex: 1, accentColor: C.accent }} />
          <span style={{ color: C.accent, fontFamily: "monospace", fontWeight: 700, minWidth: 30 }}>{k}</span>
        </div>
      </div>

      <div style={{ background: C.card, borderRadius: 10, padding: 14, border: `1px solid ${C.border}` }}>
        <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 12 }}>Distinct cycles found: </span>
        <span style={{ color: C.accentB, fontFamily: "monospace", fontWeight: 700, fontSize: 20 }}>{cycles.length}</span>
      </div>

      {cycles.length === 0 && (
        <div style={{ color: C.accentC, fontFamily: "monospace", fontSize: 13, padding: 12, background: C.accentC + "11", borderRadius: 8, border: `1px solid ${C.accentC}44` }}>
          ✓ No cycles detected in range 1–150. All orbits reach 1 or exceed max steps.
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {cycles.map((cycle, i) => {
          const cycleChart = cycle.map((v, j) => ({ step: j, value: v }));
          return (
            <div key={i} style={{ background: C.card, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ color: C.accentB, fontFamily: "monospace", fontWeight: 700 }}>Cycle {i + 1}</span>
                <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 12 }}>length {cycle.length}</span>
              </div>
              <div style={{ fontFamily: "monospace", fontSize: 13, color: C.text, marginBottom: 12, wordBreak: "break-all" }}>
                {cycle.join(" → ")} → (repeat)
              </div>
              <ResponsiveContainer width="100%" height={100}>
                <LineChart data={cycleChart}>
                  <XAxis dataKey="step" hide />
                  <YAxis hide />
                  <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontFamily: "monospace", fontSize: 11 }} />
                  <Line type="monotone" dataKey="value" stroke={C.accentB} dot={{ r: 4, fill: C.accentB }} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BinaryPanel() {
  const [n, setN] = useState(27);
  const [kVals] = useState([1, 3, 5, 7]);

  const profiles = kVals.map(k => {
    const r = orbit(n, k, 200);
    const bits = r.sequence.map(v => v.toString(2).length);
    return { k, bits, outcome: r.outcome, steps: r.steps };
  });

  const maxLen = Math.max(...profiles.map(p => p.bits.length));
  const chartData = Array.from({ length: maxLen }, (_, i) => {
    const pt = { step: i };
    profiles.forEach(p => { if (i < p.bits.length) pt[`k${p.k}`] = p.bits[i]; });
    return pt;
  });

  const colors = [C.accent, C.accentB, C.accentC, C.accentD];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <div style={{ color: C.muted, fontSize: 12, marginBottom: 6, fontFamily: "monospace" }}>Starting value n</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <input type="range" min={1} max={200} value={n} onChange={e => setN(Number(e.target.value))} style={{ flex: 1, accentColor: C.accent }} />
          <span style={{ color: C.accent, fontFamily: "monospace", fontWeight: 700, minWidth: 40 }}>{n}</span>
        </div>
      </div>

      <div style={{ color: C.muted, fontFamily: "monospace", fontSize: 12 }}>
        Comparing bit-length trajectories for n={n} across k ∈ {"{1, 3, 5, 7}"}
      </div>

      <div style={{ background: C.card, borderRadius: 12, padding: 16, border: `1px solid ${C.border}` }}>
        <div style={{ color: C.muted, fontSize: 12, marginBottom: 12, fontFamily: "monospace" }}>BIT-LENGTH EVOLUTION BY k</div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={chartData}>
            <XAxis dataKey="step" stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} label={{ value: "Step", fill: C.muted, fontSize: 11, position: "insideBottom", offset: -2 }} />
            <YAxis stroke={C.muted} tick={{ fontSize: 10, fill: C.muted }} label={{ value: "Bits", fill: C.muted, fontSize: 11, angle: -90, position: "insideLeft" }} />
            <Tooltip contentStyle={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, fontFamily: "monospace", fontSize: 11 }} labelFormatter={l => `Step ${l}`} />
            {kVals.map((k, i) => (
              <Line key={k} type="monotone" dataKey={`k${k}`} stroke={colors[i]} dot={false} strokeWidth={2} name={`k=${k}`} connectNulls={false} />
            ))}
          </LineChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
          {kVals.map((k, i) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 20, height: 3, background: colors[i], borderRadius: 2 }} />
              <span style={{ color: C.muted, fontSize: 11, fontFamily: "monospace" }}>k={k}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {profiles.map((p, i) => (
          <div key={p.k} style={{ background: C.card, borderRadius: 10, padding: "12px 16px", border: `1px solid ${C.border}`, display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ color: colors[i], fontFamily: "monospace", fontWeight: 700, minWidth: 50 }}>k = {p.k}</span>
            <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 12 }}>steps: <span style={{ color: C.text }}>{p.steps}</span></span>
            <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 12 }}>peak bits: <span style={{ color: C.text }}>{Math.max(...p.bits)}</span></span>
            <span style={{ color: OUTCOME_COLOR[p.outcome], fontFamily: "monospace", fontSize: 12 }}>{OUTCOME_LABEL[p.outcome]}</span>
            <span style={{ color: C.muted, fontFamily: "monospace", fontSize: 11, wordBreak: "break-all" }}>
              bits: [{p.bits.slice(0, 15).join(", ")}{p.bits.length > 15 ? "…" : ""}]
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "orbit", label: "Orbit Viewer" },
  { id: "classify", label: "Classification" },
  { id: "cycles", label: "Cycle Discovery" },
  { id: "binary", label: "Binary Dynamics" },
];

export default function App() {
  const [tab, setTab] = useState("orbit");

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'JetBrains Mono', 'Fira Code', monospace", padding: "0 0 60px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; }
        input[type=range] { height: 4px; border-radius: 2px; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: ${C.bg}; } ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <div style={{ borderBottom: `1px solid ${C.border}`, padding: "28px 32px 20px", background: C.surface }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 4 }}>
            <span style={{ color: C.accent }}>CRS</span> Research Dashboard
          </div>
          <div style={{ color: C.muted, fontSize: 13 }}>
            Cham Reduction System · f(n,k) = n/2 if even, n+k if odd · by Ismaila Cham
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: `1px solid ${C.border}`, padding: "12px 32px", background: C.surface, display: "flex", gap: 6, overflowX: "auto" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 6, width: "100%" }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={TAB_STYLE(tab === t.id)}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "28px 32px" }}>
        {tab === "orbit" && <OrbitViewer />}
        {tab === "classify" && <ClassificationPanel />}
        {tab === "cycles" && <CyclePanel />}
        {tab === "binary" && <BinaryPanel />}
      </div>
    </div>
  );
}
