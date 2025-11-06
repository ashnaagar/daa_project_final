import React, { useEffect, useRef, useState } from "react";
import InputPanel from "./components/InputPanel";
import ResultPanel from "./components/ResultPanel";
import ControlPanel from "./components/ControlPanel";
import ComparisonTabs from "./components/ComparisonTabs";
import SummaryPanel from "./components/SummaryPanel";
import PerformanceChart from "./components/PerformanceChart";
import PseudocodePanel from "./components/PseudocodePanel";
import ExplanationPanel from "./components/ExplanationPanel";

const App: React.FC = () => {
  const [str1, setStr1] = useState("AGGTAB");
  const [str2, setStr2] = useState("GXTXAYB");
  const [matrix, setMatrix] = useState<number[][]>([]);
  const [traceback, setTraceback] = useState<[number, number][]>([]);
  const [lcs, setLCS] = useState("");
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [traceMode, setTraceMode] = useState<boolean>(false);
  const [perfPoints, setPerfPoints] = useState<{ x: number; y: number }[]>([]);
  const [playSweepKey, setPlaySweepKey] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'dp' | 'tree' | 'greedy'>('dp');
  const [dpTimeMs, setDpTimeMs] = useState<number>(0);
  const [recTimeMs, setRecTimeMs] = useState<number>(0);
  const [greedyTimeMs, setGreedyTimeMs] = useState<number>(0);
  const [pseudocodeActive, setPseudocodeActive] = useState<number | null>(null);
  const [explainText, setExplainText] = useState<string>("");
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1); // 1x by default, range 0.25..2
  const pausedRef = useRef(isPaused);
  const speedRef = useRef(speed);

  useEffect(() => { pausedRef.current = isPaused; }, [isPaused]);
  useEffect(() => { speedRef.current = speed; }, [speed]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  const runLCS = async () => {
    const m = str1.length;
    const n = str2.length;
    const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

    const t0 = performance.now();
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (str1[i - 1] === str2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
        else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    const t1 = performance.now();
    setDpTimeMs(t1 - t0);

    // Traceback
    const tbFull: [number, number][] = [];
    {
      let i = m, j = n;
      let lcsStr = "";
      while (i > 0 && j > 0) {
        if (str1[i - 1] === str2[j - 1]) {
          tbFull.push([i, j]);
          lcsStr = str1[i - 1] + lcsStr;
          i--;
          j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) i--
        else j--;
      }
      setLCS(lcsStr);
    }

    // Animate fill step-by-step using a visible matrix separate from final dp
    const visible: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    setMatrix(visible.map(r => r.slice()));
    setTraceback([]);

    const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));
    const awaitDelay = async (ms: number) => {
      // Respect pause and speed. Use small chunks to be responsive to pause toggles.
      const total = Math.max(0, ms / Math.max(0.25, speedRef.current));
      let remaining = total;
      while (remaining > 0) {
        if (pausedRef.current) { await sleep(80); continue; }
        const chunk = Math.min(40, remaining);
        await sleep(chunk);
        remaining -= chunk;
      }
    };
    const STEP_MS = 180; // base step duration

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const a = str1[i - 1];
        const b = str2[j - 1];
        const up = visible[i - 1][j];
        const left = visible[i][j - 1];
        const diag = visible[i - 1][j - 1];
        if (a === b) {
          setPseudocodeActive(0);
          setExplainText(
            `Step (${i},${j}): Compare '${a}' from string 1 with '${b}' from string 2. They match, so we take the diagonal value (${diag}) and add 1 → dp[${i}][${j}] = ${diag} + 1 = ${dp[i][j]}. This means the LCS can extend by this matching character.`
          );
        } else {
          setPseudocodeActive(1);
          const chosen = Math.max(up, left);
          const from = up >= left ? "top" : "left";
          setExplainText(
            `Step (${i},${j}): Compare '${a}' (string 1) with '${b}' (string 2). No match, so we keep the best so far from the ${from} cell. Top=${up}, Left=${left} → dp[${i}][${j}] = ${chosen}. This carries forward the longest subsequence seen up to now.`
          );
        }
        visible[i][j] = dp[i][j];
        setMatrix(visible.map(r => r.slice()));
        setPseudocodeActive(2);
        await awaitDelay(STEP_MS);
      }
    }

    // Animate backtracking path (optional highlighting)
    {
      let i = m, j = n;
      const path: [number, number][] = [];
      while (i > 0 && j > 0) {
        if (str1[i - 1] === str2[j - 1]) {
          setPseudocodeActive(3);
          setExplainText(
            `Backtrack (${i},${j}): '${str1[i-1]}' equals '${str2[j-1]}'. This cell contributes a character to the LCS. We include '${str1[i-1]}' and move diagonally to (${i-1},${j-1}).`
          );
          path.push([i, j]);
          setTraceback(path.slice());
          i--; j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
          setPseudocodeActive(4);
          setExplainText(
            `Backtrack (${i},${j}): Characters differ. The value above (${dp[i-1][j]}) is larger than the value on the left (${dp[i][j-1]}), so we move up to (${i-1},${j}).`
          );
          i--;
        } else {
          setPseudocodeActive(5);
          setExplainText(
            `Backtrack (${i},${j}): Characters differ. The value on the left (${dp[i][j-1]}) is at least as large as the value above (${dp[i-1][j]}), so we move left to (${i},${j-1}).`
          );
          j--;
        }
        await awaitDelay(STEP_MS);
      }
    }
    setPseudocodeActive(null);
    setExplainText("Backtracking finished. The highlighted path shows the cells that formed the final LCS.");

    // Update performance chart points: x = max(input lengths), y = LCS length
    const xLen = Math.max(m, n);
    setPerfPoints(prev => [...prev, { x: xLen, y: (dp[m]?.[n] ?? 0) }]);

    // trigger DP sweep animation and keep DP tab active by default
    setActiveTab('dp');
    setPlaySweepKey(k => k + 1);

    // Challenge Mode removed

    // Measure recursive (naive) and greedy timings on the current inputs in a safe, bounded way
    const recStart = performance.now();
    // naive recursion with short-circuit limit to avoid long runs
    const seen = new Map<string, number>();
    const LIMIT = 20000; // limit calls
    let calls = 0;
    function lcsRec(i: number, j: number): number {
      if (calls++ > LIMIT) return 0;
      if (i === 0 || j === 0) return 0;
      const key = `${i},${j}`;
      const memo = seen.get(key);
      if (memo !== undefined) return memo;
      let ans: number;
      if (str1[i - 1] === str2[j - 1]) ans = 1 + lcsRec(i - 1, j - 1);
      else ans = Math.max(lcsRec(i - 1, j), lcsRec(i, j - 1));
      seen.set(key, ans);
      return ans;
    }
    lcsRec(m, n);
    const recEnd = performance.now();
    setRecTimeMs(recEnd - recStart);

    const g0 = performance.now();
    // simple greedy attempt
    let gi = 0, gj = 0, gout = "";
    while (gi < str1.length && gj < str2.length) {
      if (str1[gi] === str2[gj]) { gout += str1[gi]; gi++; gj++; } else { gj++; }
    }
    const g1 = performance.now();
    setGreedyTimeMs(g1 - g0);
  };

  const reset = () => {
    setMatrix([]);
    setTraceback([]);
    setLCS("");
  };

  return (
    <div className={`app-shell ${theme}`}>
      <style>{`
        .app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          transition: background-color 0.3s ease, color 0.3s ease;
          font-size: 19px;
        }
        .app-shell.dark { background-color: #0f1226; color: #eef0ff; }
        .app-shell.light { background-color: #f6f7fb; color: #1a1a22; }

        .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 20px;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .topbar-title { font-weight: 700; letter-spacing: 0.3px; }
        .toggle-btn {
          border: 0;
          border-radius: 999px;
          padding: 8px 14px;
          cursor: pointer;
          font-weight: 600;
          box-shadow: 0 4px 14px rgba(0,0,0,0.12);
          transition: transform 0.15s ease, box-shadow 0.3s ease;
        }
        .app-shell.dark .toggle-btn { background: #1e2244; color: #e6e6f0; }
        .app-shell.light .toggle-btn { background: #ffffff; color: #1a1a22; }
        .toggle-btn:active { transform: translateY(1px); box-shadow: 0 2px 8px rgba(0,0,0,0.12); }

        .three-col {
          display: grid;
          grid-template-columns: 340px minmax(0, 1.6fr) 420px;
          gap: 18px;
          padding: 16px;
          align-items: start;
          max-width: 1440px;
          margin: 0 auto;
        }
        @media (max-width: 1200px) {
          .three-col { grid-template-columns: 280px minmax(0, 1fr) 320px; }
        }
        @media (max-width: 1024px) {
          .three-col { grid-template-columns: 280px minmax(0, 1fr); }
          .right-rail { order: 3; grid-column: 1 / -1; }
        }
        @media (max-width: 768px) {
          .three-col { grid-template-columns: 1fr; }
          .left-rail, .center-stage, .right-rail { grid-column: 1 / -1; }
        }

        .card {
          border-radius: 14px;
          padding: 18px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.15);
          transition: background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          border: 1px solid transparent;
        }
        .app-shell.dark .card { background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.08); backdrop-filter: none; }
        .app-shell.light .card { background: #ffffff; border-color: rgba(17,17,17,0.06); }

        .section-title { font-weight: 700; margin-bottom: 10px; font-size: 16px; opacity: 0.9; }
        .stack-v { display: grid; gap: 12px; }
        .center-stage { overflow: auto; }
        /* Ensure form elements have readable colors */
        .app-shell.dark input, .app-shell.dark select, .app-shell.dark button { color: #eef0ff; }
        .app-shell.dark input, .app-shell.dark select { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); }
        .app-shell.light input, .app-shell.light select { color: #1a1a22; }
      `}</style>

      <div className="topbar">
        <div className="topbar-title">LCS Visualizer</div>
        <button className="toggle-btn" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <div className="three-col">
        <aside className="left-rail card">
          <div className="stack-v">
            <div className="section-title">Controls & Inputs</div>
            <InputPanel str1={str1} str2={str2} onChangeStr1={setStr1} onChangeStr2={setStr2} />
            <ControlPanel
              onRun={runLCS}
              onReset={reset}
              traceMode={traceMode}
              onToggleTrace={() => setTraceMode(v => !v)}
              isPaused={isPaused}
              onTogglePause={() => setIsPaused(p => !p)}
              speed={speed}
              onSpeedChange={setSpeed}
            />
            <ExplanationPanel text={explainText} />
          </div>
        </aside>

        <main className="center-stage card">
          <div className="section-title">DP Grid</div>
          <div style={{ marginTop: 16 }}>
            <ComparisonTabs
              matrix={matrix}
              str1={str1}
              str2={str2}
              lcsLength={lcs.length}
              activeTab={activeTab}
              tracebackPath={traceback}
              playKey={playSweepKey}
              traceMode={traceMode}
              dpTimeMs={dpTimeMs}
              recTimeMs={recTimeMs}
              greedyTimeMs={greedyTimeMs}
              onTabChange={(t) => {
                setActiveTab(t);
                if (t === 'dp') setPlaySweepKey(k => k + 1);
              }}
            />
          </div>
        </main>

        <aside className="right-rail card">
          <div className="stack-v">
            <div>
              <div className="section-title">Algorithm Guide</div>
              <div>
                Initialize a DP matrix of size (m+1) x (n+1). Fill by matches and maxima, then backtrack to reconstruct LCS.
              </div>
            </div>
            <div>
              <div className="section-title">Pseudocode</div>
              <PseudocodePanel activeIndex={pseudocodeActive} />
            </div>
            <div>
              <div className="section-title">Result</div>
              <ResultPanel lcs={lcs} str1={str1} str2={str2} />
            </div>
            <div>
              <div className="section-title">Performance</div>
              <PerformanceChart points={perfPoints} />
            </div>
            <div>
              <div className="section-title">Summary</div>
              <SummaryPanel
                dpTimeMs={dpTimeMs}
                recTimeMs={recTimeMs}
                greedyTimeMs={greedyTimeMs}
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default App;
