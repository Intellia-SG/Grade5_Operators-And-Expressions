import React from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { playClickSfx } from '../soundEffects.js';

export function IntroModal({ muted, onToggleMute, onOpenLab, onBegin }) {
  return (
    <div className="w-full min-h-[100dvh] lg:h-[100dvh] flex flex-col items-center justify-start sm:justify-center p-3 sm:p-4 relative overflow-y-auto lg:overflow-hidden select-none z-10">
      <BgSymbols />

      {/* Top-Right Controls matching Grade 4 Reference: >_ Python Lab pill + Mute circle */}
      <div className="w-full sm:w-auto flex items-center justify-end gap-2.5 mb-2 sm:mb-0 sm:fixed sm:top-4 sm:right-5 z-40 shrink-0">
        <button
          type="button"
          onClick={() => {
            playClickSfx();
            if (onOpenLab) onOpenLab({ tab: 'quick' });
          }}
          className="inline-flex items-center gap-2 rounded-full bg-[#121038]/90 hover:bg-[#231e5a] backdrop-blur-md border border-[#00e5ff]/45 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span className="font-mono font-900 text-[#00e5ff]">&gt;_</span>
          <span>Python Lab</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
          title={muted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full border-[1.5px] bg-[#121038]/90 backdrop-blur-md flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] hover:scale-105 transition cursor-pointer ${
            muted ? 'border-[#ffc107]/50 text-rose-400' : 'border-emerald-400/60 text-emerald-300'
          }`}
        >
          <span className="text-base sm:text-lg">{muted ? '🔇' : '🔊'}</span>
        </button>
      </div>

      {/* Main Centered Intro Content Card */}
      <div className="relative w-full max-w-5xl lg:max-h-[94dvh] flex flex-col items-center text-center fade-in-up z-20 sm:my-auto justify-between">
        {/* Pill Badge */}
        <div className="bg-[#1c0d38] border-2 border-amber-400/50 text-amber-300 text-xs sm:text-[clamp(0.9rem,1.8vh,1.25rem)] font-900 px-5 sm:px-6 py-1.5 rounded-full shadow-lg mb-2 sm:mb-1.5 tracking-wide shrink-0">
          ✨ Grade 5 Python · Operators &amp; Expressions
        </div>

        {/* Game Title */}
        <h1 className="font-display font-900 text-[clamp(1.75rem,5.2vw,3.9rem)] sm:text-[clamp(2.2rem,5.8vh,4.2rem)] text-white text-center leading-tight tracking-tight mb-2 sm:mb-1.5 shrink-0">
          BYTE&apos;S PYTHON ADVENTURE{" "}
          <span className="text-[#facc15] font-900 block drop-shadow-[0_0_28px_rgba(250,204,21,0.7)] text-[clamp(1.35rem,4vw,2.6rem)] sm:text-[clamp(1.65rem,4.3vh,3rem)]">
            THE OPERATOR KINGDOM
          </span>
        </h1>

        {/* Mascot Avatar & Speech Pill */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mb-2.5 sm:mb-2 max-w-full shrink-0">
          <div className="w-11 h-11 sm:w-[clamp(2.8rem,5vh,3.6rem)] sm:h-[clamp(2.8rem,5vh,3.6rem)] rounded-full bg-[#facc15] p-0.5 shadow-[0_0_22px_rgba(250,204,21,0.8)] flex items-center justify-center text-2xl sm:text-[clamp(1.6rem,3vh,2.2rem)] shrink-0">
            🤖
          </div>
          <div className="bg-white rounded-2xl sm:rounded-full px-4 sm:px-7 py-2 text-[#0c031d] font-display font-900 text-xs sm:text-[clamp(1rem,2vh,1.25rem)] shadow-lg text-left sm:text-center">
            Ready to repair the Operator Kingdom? ⚡
          </div>
        </div>

        {/* Subtitle text */}
        <p className="text-slate-100 text-sm sm:text-[clamp(0.95rem,2.1vh,1.3rem)] max-w-3xl text-center leading-snug mb-3 sm:mb-2.5 font-extrabold drop-shadow-sm px-1 shrink-0">
          Help Byte restore the Operator Kingdom by mastering arithmetic, comparison, logical, and assignment operators through interactive labs, stories, and 10 game worlds!
        </p>

        {/* YOUR LEARNING JOURNEY Flow Card */}
        <div className="w-full max-w-3xl bg-[#14082c]/95 border-2 border-purple-400/40 rounded-2xl p-3 sm:p-[clamp(0.7rem,1.8vh,1.4rem)] shadow-2xl backdrop-blur-md flex flex-col items-center mb-3 sm:mb-2.5 shrink-0">
          <p className="text-[#facc15] text-xs sm:text-[clamp(0.85rem,1.7vh,1.1rem)] font-display font-900 tracking-wider text-center mb-2.5">
            YOUR LEARNING JOURNEY
          </p>

          {/* Top Row: Wonder -> Story -> Simulate */}
          <div className="flex items-center justify-center gap-2 sm:gap-[clamp(0.8rem,2.8vw,2.5rem)] w-full mb-2.5">
            <div className="flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 sm:w-[clamp(2.5rem,4.5vh,3.2rem)] sm:h-[clamp(2.5rem,4.5vh,3.2rem)] rounded-full border-2 border-purple-400 bg-purple-950/90 text-purple-200 flex items-center justify-center text-lg sm:text-[clamp(1.1rem,2.2vh,1.5rem)] shadow-[0_0_16px_rgba(192,132,252,0.65)] mb-0.5">
                🔍
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-[clamp(0.95rem,1.9vh,1.25rem)] leading-tight">Wonder</p>
              <p className="text-slate-200 text-[10px] sm:text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">Kingdom mystery</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-[clamp(1rem,2vh,1.3rem)] mb-3">→</span>

            <div className="flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 sm:w-[clamp(2.5rem,4.5vh,3.2rem)] sm:h-[clamp(2.5rem,4.5vh,3.2rem)] rounded-full border-2 border-amber-400 bg-amber-950/90 text-amber-200 flex items-center justify-center text-lg sm:text-[clamp(1.1rem,2.2vh,1.5rem)] shadow-[0_0_16px_rgba(251,191,36,0.65)] mb-0.5">
                📖
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-[clamp(0.95rem,1.9vh,1.25rem)] leading-tight">Story</p>
              <p className="text-slate-200 text-[10px] sm:text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">Fix the Kingdom</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-[clamp(1rem,2vh,1.3rem)] mb-3">→</span>

            <div className="flex flex-col items-center text-center min-w-0">
              <div className="w-10 h-10 sm:w-[clamp(2.5rem,4.5vh,3.2rem)] sm:h-[clamp(2.5rem,4.5vh,3.2rem)] rounded-full border-2 border-teal-400 bg-teal-950/90 text-teal-200 flex items-center justify-center text-lg sm:text-[clamp(1.1rem,2.2vh,1.5rem)] shadow-[0_0_16px_rgba(45,212,191,0.65)] mb-0.5">
                🧪
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-[clamp(0.95rem,1.9vh,1.25rem)] leading-tight">Simulate</p>
              <p className="text-slate-200 text-[10px] sm:text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">Build &amp; debug</p>
            </div>
          </div>

          {/* Bottom Row: Practice -> Reflect */}
          <div className="flex items-center justify-center gap-4 sm:gap-[clamp(1.5rem,4vw,4rem)] w-full">
            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-[clamp(2.5rem,4.5vh,3.2rem)] sm:h-[clamp(2.5rem,4.5vh,3.2rem)] rounded-full border-2 border-emerald-400 bg-emerald-950/90 text-emerald-200 flex items-center justify-center text-lg sm:text-[clamp(1.1rem,2.2vh,1.5rem)] shadow-[0_0_16px_rgba(52,211,153,0.65)] mb-0.5">
                🎮
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-[clamp(0.95rem,1.9vh,1.25rem)] leading-tight">Practice</p>
              <p className="text-slate-200 text-[10px] sm:text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">10 Kingdom Worlds</p>
            </div>
            <span className="text-amber-400 font-black text-sm sm:text-[clamp(1rem,2vh,1.3rem)] mb-3">→</span>

            <div className="flex flex-col items-center text-center">
              <div className="w-10 h-10 sm:w-[clamp(2.5rem,4.5vh,3.2rem)] sm:h-[clamp(2.5rem,4.5vh,3.2rem)] rounded-full border-2 border-indigo-400 bg-indigo-950/90 text-indigo-200 flex items-center justify-center text-lg sm:text-[clamp(1.1rem,2.2vh,1.5rem)] shadow-[0_0_16px_rgba(129,140,248,0.65)] mb-0.5">
                📝
              </div>
              <p className="font-display font-900 text-white text-xs sm:text-[clamp(0.95rem,1.9vh,1.25rem)] leading-tight">Reflect</p>
              <p className="text-slate-200 text-[10px] sm:text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">Earn 8 Badges</p>
            </div>
          </div>
        </div>

        {/* Begin Button */}
        <button
          onClick={() => {
            playClickSfx();
            onBegin();
          }}
          className="btn-gold text-base sm:text-[clamp(1.25rem,2.8vh,1.65rem)] font-900 py-3 sm:py-[clamp(0.7rem,1.7vh,1.1rem)] px-8 sm:px-[clamp(2.5rem,6vw,4.5rem)] mb-3 sm:mb-2.5 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105 transition cursor-pointer shrink-0 w-full sm:w-auto max-w-xs sm:max-w-none"
        >
          🚀 Begin Your Journey!
        </button>

        {/* 3 Bottom Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 w-full max-w-3xl pb-2 sm:pb-0 shrink-0">
          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-[clamp(0.45rem,1.3vh,0.95rem)] flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-[clamp(2rem,3.5vh,2.6rem)] h-[clamp(2rem,3.5vh,2.6rem)] rounded-lg bg-blue-500/30 text-blue-300 flex items-center justify-center text-[clamp(1rem,2vh,1.3rem)] mb-0.5 font-bold">
              ➕
            </div>
            <span className="font-display font-900 text-white text-[clamp(0.85rem,1.7vh,1.15rem)]">Operators</span>
            <span className="text-slate-200 text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">+ − × ÷ % // **</span>
          </div>

          <div
            onClick={() => {
              playClickSfx();
              if (onOpenLab) onOpenLab({ tab: 'sandbox' });
            }}
            className="bg-[#14082c]/95 border-2 border-cyan-400/45 rounded-xl p-[clamp(0.45rem,1.3vh,0.95rem)] flex flex-col items-center justify-center text-center w-full hover:border-cyan-300 cursor-pointer transition"
          >
            <div className="w-[clamp(2rem,3.5vh,2.6rem)] h-[clamp(2rem,3.5vh,2.6rem)] rounded-lg bg-cyan-500/30 text-cyan-300 flex items-center justify-center text-[clamp(1rem,2vh,1.3rem)] mb-0.5 font-bold">
              💻
            </div>
            <span className="font-display font-900 text-white text-[clamp(0.85rem,1.7vh,1.15rem)]">Python Lab</span>
            <span className="text-slate-200 text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">print(), input(), int()</span>
          </div>

          <div className="bg-[#14082c]/95 border-2 border-purple-400/35 rounded-xl p-[clamp(0.45rem,1.3vh,0.95rem)] flex flex-col items-center justify-center text-center w-full hover:border-purple-300 transition">
            <div className="w-[clamp(2rem,3.5vh,2.6rem)] h-[clamp(2rem,3.5vh,2.6rem)] rounded-lg bg-amber-500/30 text-amber-300 flex items-center justify-center text-[clamp(1rem,2vh,1.3rem)] mb-0.5 font-bold">
              🏆
            </div>
            <span className="font-display font-900 text-white text-[clamp(0.85rem,1.7vh,1.15rem)]">10 Kingdom Worlds</span>
            <span className="text-slate-200 text-[clamp(0.75rem,1.4vh,0.95rem)] font-extrabold">100 Challenges &amp; Badges</span>
          </div>
        </div>
      </div>
    </div>
  );
}
