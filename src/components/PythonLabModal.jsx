import React, { useState, useEffect, useMemo } from 'react';
import { playClickSfx, playRunSfx, playSuccessSfx, playErrorSfx } from '../soundEffects.js';
import { extractInputPrompts, runPythonProgram } from '../utils/pythonEvaluator.js';

const OPERATORS = [
  { sym: '+', label: '+', name: 'Add' },
  { sym: '-', label: '−', name: 'Subtract' },
  { sym: '*', label: '×', name: 'Multiply' },
  { sym: '/', label: '÷', name: 'Divide' },
  { sym: '%', label: '%', name: 'Remainder' },
  { sym: '//', label: '//', name: 'Floor Div' },
  { sym: '**', label: '**', name: 'Power' }
];

export const LAB_PRESETS = [
  {
    id: 'mystery',
    label: '🔮 Kingdom Mystery',
    code: `# Why does Python print 11 first, and 16 with brackets?\nprint("Without brackets:", 5 + 3 * 2)\nprint("With brackets:", (5 + 3) * 2)`,
    inputs: []
  },
  {
    id: 'arithmetic',
    label: '🍔 Arithmetic & // %',
    code: `snacks = 17\nbox_size = 5\nfull_boxes = snacks // box_size\nleftover = snacks % box_size\npower_gems = 2 ** 3\nprint("Boxes:", full_boxes, "Leftover:", leftover)\nprint("Power Gems:", power_gems)`,
    inputs: []
  },
  {
    id: 'logic',
    label: '🛡️ Gate & Logic',
    code: `keys = 4\ntorch = True\nbridge_open = (keys >= 3) and torch\nprint("Gate Open?", bridge_open)\nprint("Reversed:", not bridge_open)`,
    inputs: []
  },
  {
    id: 'vars',
    label: '🚀 Score Upgrades',
    code: `score = 10\nscore += 5\nscore *= 2\nscore -= 4\nprint("Final Score:", score)`,
    inputs: []
  },
  {
    id: 'io',
    label: '⌨️ input() & int()',
    code: `# Use int() so input() becomes a math number!\ncoins = int(input("Gold coins found? "))\ntotal = coins * 2 + 5\nprint("Kingdom Coins + Bonus:", total)`,
    inputs: ['6']
  }
];

export function PythonLabModal({ open, onClose, initialTab = 'quick', initialPreset = null }) {
  const [tab, setTab] = useState(initialTab);

  // Quick Operator Room state
  const [numA, setNumA] = useState(8);
  const [numB, setNumB] = useState(4);
  const [useThird, setUseThird] = useState(false);
  const [numC, setNumC] = useState(2);
  const [op, setOp] = useState('*');
  const [outputState, setOutputState] = useState({
    value: '32',
    reaction: 'Woohoo! 8 * 4 equals 32!',
    mood: '🤖✨',
    pulseKey: 0
  });

  // Multi-line Python Sandbox state
  const [code, setCode] = useState(LAB_PRESETS[0].code);
  const [inputVals, setInputVals] = useState(LAB_PRESETS[0].inputs);
  const [sandboxRun, setSandboxRun] = useState({
    ok: true,
    output: ['Without brackets: 11', 'With brackets: 16'],
    env: {},
    error: null,
    mood: '🤖✨',
    reaction: 'Awesome! Click any example or write your own Python code!'
  });

  useEffect(() => {
    if (!open) return;
    if (initialTab) setTab(initialTab);
    if (initialPreset) {
      const found = typeof initialPreset === 'string'
        ? LAB_PRESETS.find(p => p.id === initialPreset)
        : initialPreset;
      if (found) {
        setCode(found.code);
        const startInputs = found.inputs && found.inputs.length ? found.inputs : ['5', '3'];
        setInputVals(startInputs);
        const res = runPythonProgram(found.code, startInputs);
        setSandboxRun({
          ...res,
          mood: res.ok ? '🤖✨' : '🤖⚠️',
          reaction: res.ok ? 'Code loaded! Experiment and click Run!' : res.error
        });
      }
    }
  }, [open, initialTab, initialPreset]);

  const detectedPrompts = useMemo(() => extractInputPrompts(code), [code]);

  if (!open) return null;

  const exprText = useThird ? `${numA} ${op} ${numB} + ${numC}` : `${numA} ${op} ${numB}`;

  const runQuickExpression = () => {
    playRunSfx();
    const a = Number(numA) || 0;
    const b = Number(numB);
    const c = Number(numC) || 0;

    if ((op === '/' || op === '%' || op === '//') && b === 0) {
      playErrorSfx();
      setOutputState(prev => ({
        value: 'ZeroDivisionError!',
        reaction: 'Oops! Python cannot divide by 0. Pick a non-zero Number B!',
        mood: '🤖⚠️',
        pulseKey: prev.pulseKey + 1
      }));
      return;
    }

    let baseRes = 0;
    if (op === '+') baseRes = a + b;
    else if (op === '-') baseRes = a - b;
    else if (op === '*') baseRes = a * b;
    else if (op === '/') baseRes = Number((a / b).toFixed(2));
    else if (op === '%') baseRes = a % b;
    else if (op === '//') baseRes = Math.floor(a / b);
    else if (op === '**') baseRes = Math.pow(a, Math.min(b, 10));

    const finalRes = useThird ? Number((baseRes + c).toFixed(2)) : baseRes;
    const displayVal = op === '/' && Number.isInteger(finalRes) ? `${finalRes}.0` : String(finalRes);

    setTimeout(() => playSuccessSfx(), 90);

    const reactions = {
      '+': `Nice! ${a} plus ${b}${useThird ? ` plus ${c}` : ''} adds up to ${displayVal}!`,
      '-': `Awesome! Subtracting gives ${displayVal}!`,
      '*': `Boom! ${a} * ${b}${useThird ? ` + ${c}` : ''} evaluates to ${displayVal}!`,
      '/': `Remember! Python / returns a float decimal: ${displayVal}!`,
      '%': `Modulo % found a remainder of ${displayVal}!`,
      '//': `Floor division // gave ${displayVal} whole groups!`,
      '**': `Power ** boosted ${a} ** ${b} to ${displayVal}!`
    };

    setOutputState(prev => ({
      value: displayVal,
      reaction: reactions[op],
      mood: '🤖🎉',
      pulseKey: prev.pulseKey + 1
    }));
  };

  const runSandbox = () => {
    playRunSfx();
    const normalizedInputs = detectedPrompts.map((_, i) => (inputVals[i] !== undefined ? inputVals[i] : '5'));
    const res = runPythonProgram(code, normalizedInputs);
    if (res.ok) {
      setTimeout(() => playSuccessSfx(), 90);
      setSandboxRun({
        ...res,
        mood: '🤖🎉',
        reaction: res.output.length
          ? `Great run! Python printed ${res.output.length} line${res.output.length > 1 ? 's' : ''}!`
          : res.lastValue !== null
          ? `Evaluated cleanly! Result: ${res.lastValue}`
          : 'Executed cleanly! Try adding print(...) to see values!'
      });
    } else {
      setTimeout(() => playErrorSfx(), 90);
      setSandboxRun({
        ...res,
        mood: '🤖⚠️',
        reaction: res.error
      });
    }
  };

  const loadPreset = (preset) => {
    playClickSfx();
    setCode(preset.code);
    const startInputs = preset.inputs && preset.inputs.length ? preset.inputs : ['5', '3'];
    setInputVals(startInputs);
    const res = runPythonProgram(preset.code, startInputs);
    setSandboxRun({
      ...res,
      mood: res.ok ? '🤖✨' : '🤖⚠️',
      reaction: res.ok ? `Loaded "${preset.label}"! Edit values and click Run!` : res.error
    });
  };

  const envEntries = Object.entries(sandboxRun.env || {});

  return (
    <div
      className="fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 fade-in-up"
      onClick={() => {
        playClickSfx();
        onClose();
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto bg-[#14082c]/95 border-2 border-cyan-400/55 rounded-3xl p-4 sm:p-6 shadow-[0_0_50px_rgba(56,189,248,0.3)] flex flex-col gap-3.5 text-left relative"
      >
        {/* Header + Close Button */}
        <div className="flex items-start justify-between border-b border-white/15 pb-3 gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-cyan-300 block">
              Byte&apos;s Python Adventure • Interactive Lab
            </span>
            <h2 className="font-display font-900 text-lg sm:text-2xl text-white leading-tight">
              BYTE&apos;S PYTHON CODE &amp; OPERATOR LAB
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-2xl animate-bounce" key={tab === 'quick' ? outputState.pulseKey : sandboxRun.mood}>
              {tab === 'quick' ? outputState.mood : sandboxRun.mood}
            </span>
            <button
              type="button"
              onClick={() => {
                playClickSfx();
                onClose();
              }}
              aria-label="Close Python Lab"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center cursor-pointer transition"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 bg-[#0b041c] p-1 rounded-2xl border border-white/10">
          <button
            type="button"
            onClick={() => { playClickSfx(); setTab('quick'); }}
            className={`py-2 px-3 rounded-xl font-display font-900 text-xs sm:text-sm transition cursor-pointer ${
              tab === 'quick'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            🎛️ Operator Control Room
          </button>
          <button
            type="button"
            onClick={() => { playClickSfx(); setTab('sandbox'); }}
            className={`py-2 px-3 rounded-xl font-display font-900 text-xs sm:text-sm transition cursor-pointer ${
              tab === 'sandbox'
                ? 'bg-cyan-400 text-slate-950 shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            💻 Python Code Sandbox
          </button>
        </div>

        {/* ==================== TAB 1: OPERATOR CONTROL ROOM ==================== */}
        {tab === 'quick' && (
          <div className="flex flex-col gap-3 fade-in-up">
            {/* Number Input Blocks */}
            <div className={`grid ${useThird ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'} gap-2.5`}>
              <div className="bg-[#0c0520] border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center">
                <label className="text-[11px] font-black text-purple-300 uppercase mb-1">Number A</label>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => { playClickSfx(); setNumA(n => Math.max(0, Number(n) - 1)); }}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                  >-</button>
                  <input
                    type="number"
                    value={numA}
                    onChange={e => setNumA(Number(e.target.value))}
                    className="w-12 bg-transparent text-center font-mono font-900 text-xl text-amber-300 outline-none"
                  />
                  <button
                    onClick={() => { playClickSfx(); setNumA(n => Math.min(99, Number(n) + 1)); }}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                  >+</button>
                </div>
              </div>

              <div className="bg-[#0c0520] border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center">
                <label className="text-[11px] font-black text-purple-300 uppercase mb-1">Number B</label>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => { playClickSfx(); setNumB(n => Math.max(0, Number(n) - 1)); }}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                  >-</button>
                  <input
                    type="number"
                    value={numB}
                    onChange={e => setNumB(Number(e.target.value))}
                    className="w-12 bg-transparent text-center font-mono font-900 text-xl text-amber-300 outline-none"
                  />
                  <button
                    onClick={() => { playClickSfx(); setNumB(n => Math.min(99, Number(n) + 1)); }}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                  >+</button>
                </div>
              </div>

              {useThird && (
                <div className="bg-[#0c0520] border border-purple-400/40 rounded-2xl p-2.5 flex flex-col items-center">
                  <label className="text-[11px] font-black text-cyan-300 uppercase mb-1">+ Number C</label>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => { playClickSfx(); setNumC(n => Math.max(0, Number(n) - 1)); }}
                      className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                    >-</button>
                    <input
                      type="number"
                      value={numC}
                      onChange={e => setNumC(Number(e.target.value))}
                      className="w-10 bg-transparent text-center font-mono font-900 text-xl text-cyan-300 outline-none"
                    />
                    <button
                      onClick={() => { playClickSfx(); setNumC(n => Math.min(50, Number(n) + 1)); }}
                      className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white font-black cursor-pointer"
                    >+</button>
                  </div>
                </div>
              )}
            </div>

            {/* Operator Buttons */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-black text-slate-300 uppercase">Choose Operator</span>
                <button
                  onClick={() => { playClickSfx(); setUseThird(v => !v); }}
                  className="text-[11px] font-extrabold text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  {useThird ? 'Use 2 Numbers' : '+ Add 3rd Number'}
                </button>
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {OPERATORS.map(item => (
                  <button
                    key={item.sym}
                    onClick={() => {
                      playClickSfx();
                      setOp(item.sym);
                    }}
                    title={item.name}
                    className={`py-2 rounded-xl font-mono font-900 text-sm sm:text-base transition cursor-pointer border ${
                      op === item.sym
                        ? 'bg-amber-400 text-slate-950 border-white shadow-[0_0_16px_rgba(250,204,21,0.7)] scale-105'
                        : 'bg-[#0c0520] text-cyan-300 border-purple-400/35 hover:border-cyan-400'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Coding Console + Run Button */}
            <div className="bg-[#090418] border-2 border-purple-400/35 rounded-2xl p-3 flex items-center justify-between gap-2 shadow-inner">
              <div className="flex flex-col min-w-0">
                <span className="text-[10px] font-mono uppercase text-slate-400">Python Console Preview</span>
                <code className="font-mono font-900 text-lg sm:text-xl text-cyan-300 truncate">
                  &gt;&gt;&gt; {exprText}
                </code>
              </div>
              <button
                onClick={runQuickExpression}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-900 text-sm sm:text-base px-4 py-2 rounded-xl shadow-[0_0_16px_rgba(52,211,153,0.55)] hover:scale-105 transition cursor-pointer shrink-0"
              >
                ▶ Run
              </button>
            </div>

            {/* Animated Output Display */}
            <div
              key={outputState.pulseKey}
              className="bg-[#1b1040] border-2 border-amber-400/50 rounded-2xl p-3 flex items-center justify-between fade-in-up"
            >
              <span className="text-xs font-black uppercase text-amber-200 tracking-wider">Output:</span>
              <span className="font-mono font-900 text-2xl sm:text-3xl text-amber-300 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)]">
                {outputState.value}!
              </span>
            </div>

            {/* Byte Reaction Bubble */}
            <div className="flex items-center gap-2.5 bg-white text-[#0c031d] rounded-2xl px-4 py-2.5 shadow-lg">
              <span className="text-2xl shrink-0">🤖</span>
              <p className="font-display font-800 text-xs sm:text-sm leading-snug">
                {outputState.reaction}
              </p>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: FULL GRADE 5 PYTHON CODE SANDBOX ==================== */}
        {tab === 'sandbox' && (
          <div className="flex flex-col gap-3 fade-in-up">
            {/* Topic Preset Chips */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {LAB_PRESETS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => loadPreset(p)}
                  className="px-2.5 py-1 rounded-full bg-[#1d1042] hover:bg-[#2a1760] border border-purple-400/40 hover:border-cyan-400 text-[11px] sm:text-xs font-extrabold text-cyan-200 cursor-pointer transition"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Code Editor */}
            <div className="bg-[#090418] border-2 border-cyan-400/45 rounded-2xl p-3 flex flex-col gap-2">
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
                rows={5}
                spellCheck={false}
                className="w-full bg-[#060212] border border-white/10 rounded-xl p-2.5 font-mono text-xs sm:text-sm text-cyan-200 outline-none focus:border-cyan-400 resize-y leading-relaxed"
                placeholder={'x = 10\ny = 5\nprint(x + y * 2)'}
              />

              {/* Interactive Simulated Input Fields if input(...) is in code */}
              {detectedPrompts.length > 0 && (
                <div className="bg-[#14082c] border border-amber-400/40 rounded-xl p-2.5 flex flex-col gap-2">
                  <span className="text-[11px] font-black uppercase text-amber-300">
                    ⌨️ Program Input Values (supplied to input()):
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {detectedPrompts.map((promptText, idx) => (
                      <label key={idx} className="flex items-center gap-2 bg-[#090418] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs">
                        <span className="font-mono text-slate-300 truncate max-w-[150px]" title={promptText}>
                          {promptText || `Input ${idx + 1}:`}
                        </span>
                        <input
                          type="text"
                          value={inputVals[idx] ?? '5'}
                          onChange={e => {
                            const next = [...inputVals];
                            next[idx] = e.target.value;
                            setInputVals(next);
                          }}
                          className="flex-1 min-w-0 bg-transparent font-mono font-900 text-amber-300 outline-none text-right"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                <button
                  type="button"
                  onClick={() => loadPreset(LAB_PRESETS[0])}
                  className="btn-secondary text-xs px-4 py-1.5"
                >
                  ↺ Reset Code
                </button>
                <button
                  type="button"
                  onClick={runSandbox}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-display font-900 text-sm px-5 py-2 rounded-xl shadow-[0_0_16px_rgba(52,211,153,0.55)] hover:scale-105 transition cursor-pointer"
                >
                  ▶ Run Python
                </button>
              </div>
            </div>

            {/* Output Terminal + Variable Memory Pills */}
            <div className={`rounded-2xl border-2 p-3 flex flex-col gap-2 ${
              sandboxRun.ok
                ? 'bg-[#080f1c] border-emerald-400/45'
                : 'bg-rose-950/60 border-rose-400/60'
            }`}>
              <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider">
                <span className={sandboxRun.ok ? 'text-emerald-300' : 'text-rose-300'}>
                  {sandboxRun.ok ? '🖥️ Terminal Output' : '⚠️ Python Error'}
                </span>
                {envEntries.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    {envEntries.map(([k, v]) => (
                      <span key={k} className="px-2 py-0.5 rounded-md bg-white/10 font-mono text-[10px] text-amber-300">
                        {k} = {typeof v === 'string' ? `"${v}"` : String(v)}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <pre className="font-mono text-xs sm:text-sm text-white whitespace-pre-wrap break-words min-h-[42px] max-h-36 overflow-y-auto">
                {sandboxRun.output && sandboxRun.output.length > 0
                  ? sandboxRun.output.map(l => `>>> ${l}`).join('\n')
                  : sandboxRun.error
                  ? sandboxRun.error
                  : '>>> (No print() output yet)'}
              </pre>
            </div>

            {/* Byte Guidance Bubble */}
            <div className="flex items-center gap-2.5 bg-white text-[#0c031d] rounded-2xl px-4 py-2.5 shadow-lg">
              <span className="text-2xl shrink-0">🤖</span>
              <p className="font-display font-800 text-xs sm:text-sm leading-snug">
                {sandboxRun.reaction}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
