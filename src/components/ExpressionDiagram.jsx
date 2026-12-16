import React from 'react';

export function ExpressionDiagram({ diagramData }) {
  if (!diagramData) return null;

  const { mode = 'code', code, badge, left, op, right, gate, highlight, vars } = diagramData;

  if (mode === 'compare') {
    return (
      <div className="flex flex-col items-center justify-center my-2 w-full">
        <div className="bg-[#160b36] border-2 border-cyan-400/40 rounded-2xl px-6 py-4 flex items-center gap-4 shadow-[0_0_24px_rgba(56,189,248,0.25)]">
          <div className="bg-[#0b0520] border border-purple-400/40 rounded-xl px-4 py-2 font-mono font-900 text-2xl sm:text-3xl text-amber-300">
            {left}
          </div>
          <div className="bg-cyan-400/20 border-2 border-cyan-400 rounded-full px-4 py-1.5 font-mono font-900 text-xl sm:text-2xl text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.4)]">
            {op}
          </div>
          <div className="bg-[#0b0520] border border-purple-400/40 rounded-xl px-4 py-2 font-mono font-900 text-2xl sm:text-3xl text-amber-300">
            {right}
          </div>
          <span className="text-slate-400 font-black text-xl">→</span>
          <div className="bg-purple-500/20 border border-purple-400/50 rounded-xl px-3.5 py-2 font-mono font-900 text-lg text-purple-200">
            ?
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'logic') {
    return (
      <div className="flex flex-col items-center justify-center my-2 w-full">
        <div className="bg-[#160b36] border-2 border-emerald-400/40 rounded-2xl px-6 py-4 flex flex-col items-center gap-2 shadow-[0_0_24px_rgba(74,222,128,0.2)]">
          <span className="text-[11px] font-black uppercase tracking-widest text-emerald-300 bg-emerald-500/15 px-3 py-0.5 rounded-full border border-emerald-400/30">
            🔌 Logic Gate: {gate}
          </span>
          <code className="font-mono font-900 text-xl sm:text-2xl text-white tracking-wide">
            {code}
          </code>
        </div>
      </div>
    );
  }

  if (mode === 'vars') {
    return (
      <div className="flex flex-col items-center justify-center my-2 w-full">
        <div className="bg-[#160b36] border-2 border-amber-400/40 rounded-2xl px-6 py-4 flex flex-col items-center gap-2 shadow-[0_0_24px_rgba(250,204,21,0.2)]">
          <div className="bg-[#0b0520] border border-amber-400/40 rounded-xl px-4 py-1 font-mono text-sm sm:text-base font-bold text-amber-300">
            📦 {vars}
          </div>
          <code className="font-mono font-900 text-2xl sm:text-3xl text-cyan-300">
            {code}
          </code>
        </div>
      </div>
    );
  }

  if (mode === 'pemdas') {
    return (
      <div className="flex flex-col items-center justify-center my-2 w-full">
        <div className="bg-[#160b36] border-2 border-purple-400/50 rounded-2xl px-6 py-4 flex flex-col items-center gap-2 shadow-[0_0_24px_rgba(192,132,252,0.25)]">
          <span className="text-[11px] font-black uppercase tracking-widest text-amber-300 bg-amber-400/15 px-3 py-0.5 rounded-full border border-amber-400/30">
            ⚡ Order of Operations • First: {highlight}
          </span>
          <code className="font-mono font-900 text-2xl sm:text-3xl text-white">
            {code}
          </code>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center my-2 w-full">
      <div className="bg-[#160b36] border-2 border-cyan-400/40 rounded-2xl px-7 py-4 flex flex-col items-center gap-1.5 shadow-[0_0_24px_rgba(56,189,248,0.25)]">
        {badge && (
          <span className="text-[11px] font-black uppercase tracking-widest text-cyan-300">
            {badge}
          </span>
        )}
        <code className="font-mono font-900 text-2xl sm:text-4xl text-amber-300 tracking-wide">
          {code}
        </code>
      </div>
    </div>
  );
}
