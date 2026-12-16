import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, cheer, instruct, stopNarration } from '../audio.js';
import { wonderMysteryNarration, wonderDiscoveryNarration } from '../narration.js';
import { playClickSfx, playRunSfx, playSuccessSfx, playErrorSfx, playUnlockSfx, playMagicChimeSfx } from '../soundEffects.js';

function ByteRobot({ mood = 'curious' }) {
  const isAmazed = mood === 'amazed';
  const isThinking = mood === 'thinking';
  const isRetry = mood === 'retry';

  return (
    <div className="relative flex flex-col items-center justify-center shrink-0">
      <div className={`absolute -inset-2.5 rounded-full blur-lg transition-all duration-500 ${
        isAmazed ? 'bg-emerald-400/35 animate-pulse' : isRetry ? 'bg-amber-400/30 animate-pulse' : 'bg-cyan-400/25 animate-pulse'
      }`} />
      <svg
        width="104"
        height="104"
        viewBox="0 0 100 100"
        className={`relative drop-shadow-[0_0_18px_rgba(56,189,248,0.65)] transition-transform duration-500 ${
          isAmazed ? 'scale-110 -translate-y-1' : isThinking ? 'rotate-2' : 'animate-bounce'
        }`}
        style={{ animationDuration: '3s' }}
      >
        {/* Glowing Antenna */}
        <line x1="50" y1="10" x2="50" y2="22" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="8" r="6" fill={isAmazed ? '#4ade80' : isRetry ? '#fb923c' : '#facc15'} />
        {/* Side Ear Panels */}
        <rect x="10" y="34" width="8" height="22" rx="4" fill="#c084fc" />
        <rect x="82" y="34" width="8" height="22" rx="4" fill="#c084fc" />
        {/* Robot Head */}
        <rect x="18" y="22" width="64" height="48" rx="16" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="3.5" />
        {/* Glowing Visor */}
        <rect x="26" y="31" width="48" height="26" rx="10" fill="#090418" />
        {/* Expressive Eyes */}
        {isAmazed ? (
          <>
            <text x="37" y="47" textAnchor="middle" fontSize="13" fill="#facc15">★</text>
            <text x="63" y="47" textAnchor="middle" fontSize="13" fill="#facc15">★</text>
          </>
        ) : isRetry ? (
          <>
            <text x="37" y="46" textAnchor="middle" fontSize="12" fill="#38bdf8">?</text>
            <text x="63" y="46" textAnchor="middle" fontSize="12" fill="#38bdf8">?</text>
          </>
        ) : (
          <>
            <circle cx="38" cy="42" r={isThinking ? '4' : '4.5'} fill="#4ade80" />
            <circle cx="62" cy="42" r={isThinking ? '4' : '4.5'} fill="#4ade80" />
          </>
        )}
        {/* Mouth */}
        <path
          d={isAmazed ? 'M 38 51 Q 50 58 62 51' : isThinking || isRetry ? 'M 42 52 L 58 52' : 'M 40 50 Q 50 55 60 50'}
          fill="none"
          stroke="#facc15"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Body */}
        <rect x="28" y="73" width="44" height="18" rx="9" fill="#312e81" stroke="#c084fc" strokeWidth="2.5" />
        <circle cx="50" cy="82" r="4" fill={isAmazed ? '#facc15' : '#38bdf8'} />
      </svg>
    </div>
  );
}

export function WonderPhase({ muted, wonderDone, addXp, onCompleteWonder, onNext, onReset }) {
  // stage: 'guess' | 'wrong_try' | 'anim_multiply' | 'anim_add' | 'revealed'
  const [stage, setStage] = useState('guess');
  const timersRef = useRef([]);
  const narratedRef = useRef('');

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      stopNarration();
    };
  }, []);

  // Automatic ElevenLabs Alice narration (no Play Voice button, no duplicate replay)
  useEffect(() => {
    if (muted) {
      narratedRef.current = '';
      stopNarration();
      return;
    }

    if (stage === 'revealed') {
      if (narratedRef.current === 'wonder_discovery') return;
      narratedRef.current = 'wonder_discovery';
      narrate(wonderDiscoveryNarration(), true);
    } else if (stage === 'guess') {
      if (narratedRef.current === 'wonder_mystery') return;
      narratedRef.current = 'wonder_mystery';
      narrate(wonderMysteryNarration(), true);
    }
  }, [stage, muted]);

  const handleOptionSelect = (choice) => {
    if (stage !== 'guess' && stage !== 'wrong_try') return;
    playClickSfx();

    if (choice === 16) {
      playErrorSfx();
      setStage('wrong_try');
      if (!muted) {
        narrate(instruct("Not quite! Keep going!"), true);
      }
      return;
    }

    // Correct choice (B. 11) → animate 3 * 2 first, then 5 + 6 = 11
    playMagicChimeSfx();
    setStage('anim_multiply');

    const t1 = setTimeout(() => {
      playRunSfx();
      setStage('anim_add');
    }, 1200);

    const t2 = setTimeout(() => {
      playSuccessSfx();
      playUnlockSfx();
      setStage('revealed');
      try {
        confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });
      } catch {}
      if (!wonderDone) {
        if (addXp) addXp(25);
        if (onCompleteWonder) onCompleteWonder();
      }
    }, 2500);

    timersRef.current.push(t1, t2);
  };

  const botMood =
    stage === 'revealed'
      ? 'amazed'
      : stage === 'wrong_try'
      ? 'retry'
      : stage === 'guess'
      ? 'curious'
      : 'thinking';

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl lg:max-h-[86vh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 sm:py-5 px-3.5 sm:px-8 overflow-y-auto">
        {/* Glowing Purple Wonder Band */}
        <div className="phase-band phase-band--wonder mb-2 shrink-0" />

        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-2xl sm:text-3xl">✨</span>
          <span className="text-purple-300 font-display font-800 text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder &amp; Curiosity • The Operator Kingdom
          </span>
        </div>

        <h2 className="text-main-heading text-purple-100 text-2xl sm:text-4xl mb-1.5 shrink-0">
          The Mystery of the Magic Calculator
        </h2>
        <p className="text-slate-200 text-xs sm:text-sm font-bold mb-3 max-w-2xl">
          Byte arrives at a magical number kingdom where the kingdom&apos;s Magic Calculator has stopped working!
        </p>

        {/* Animated Curiosity Scene: Byte + Floating Numbers/Operators + Magic Calculator */}
        <div className="w-full bg-[#13082e]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-5 shadow-2xl flex flex-col items-center gap-4 mb-3 relative overflow-hidden">
          {/* Floating Number & Operator Tokens around Scene */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap text-xs font-mono font-900">
            <span className="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 animate-bounce" style={{ animationDelay: '0s', animationDuration: '2.6s' }}>5</span>
            <span className="px-2.5 py-1 rounded-full bg-cyan-500/25 border border-cyan-400/50 text-cyan-200 animate-bounce" style={{ animationDelay: '0.3s', animationDuration: '2.8s' }}>+</span>
            <span className="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 animate-bounce" style={{ animationDelay: '0.6s', animationDuration: '2.5s' }}>3</span>
            <span className="px-2.5 py-1 rounded-full bg-amber-400/25 border border-amber-400/50 text-amber-200 animate-bounce" style={{ animationDelay: '0.9s', animationDuration: '2.7s' }}>*</span>
            <span className="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 animate-bounce" style={{ animationDelay: '1.2s', animationDuration: '2.9s' }}>2</span>
          </div>

          {/* Byte Standing Beside Large Magic Calculator */}
          <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Left: Byte + Kingdom Dialogue */}
            <div className="md:col-span-5 flex flex-col items-center gap-3">
              <ByteRobot mood={botMood} />
              <div className="w-full bg-white text-[#0c031d] rounded-2xl px-4 py-3 font-display font-800 text-xs sm:text-sm leading-snug shadow-xl text-left">
                {stage === 'guess' && (
                  <span>
                    <strong className="text-purple-700 block mb-0.5">Byte has a mystery!</strong>
                    What will the calculator show for <code className="text-purple-700 font-black">5 + 3 * 2</code>? Choose <strong className="text-amber-600">A. 16</strong> or <strong className="text-emerald-700">B. 11</strong>!
                  </span>
                )}
                {stage === 'wrong_try' && (
                  <span>
                    Good try! Left-to-right does <code className="text-rose-600 font-black">5 + 3 = 8</code>, then <code className="text-rose-600 font-black">8 × 2 = 16</code> — but Python doesn&apos;t go left to right here! Tap <strong className="text-emerald-700">B. 11</strong> to see why!
                  </span>
                )}
                {stage === 'anim_multiply' && (
                  <span>
                    Watch closely! The Magic Calculator solves multiplication <code className="text-amber-600 font-black">3 × 2</code> first... ✨
                  </span>
                )}
                {stage === 'anim_add' && (
                  <span>
                    Now <code className="text-amber-600 font-black">3 × 2</code> became <code className="text-cyan-700 font-black">6</code>! Next it adds <code className="text-purple-700 font-black">5 + 6</code>... ⚡
                  </span>
                )}
                {stage === 'revealed' && (
                  <span>
                    Aha! Python solves <strong>*</strong> before <strong>+</strong>, giving <strong>11</strong>! Let&apos;s explore the Kingdom Story to learn every operator!
                  </span>
                )}
              </div>
            </div>

            {/* Right: Large Magical Calculator Screen */}
            <div className={`md:col-span-7 bg-[#090418] border-4 rounded-3xl p-4 sm:p-5 shadow-[0_0_38px_rgba(56,189,248,0.28)] relative overflow-hidden transition-all ${
              stage === 'wrong_try'
                ? 'border-rose-400/70 animate-shake'
                : stage === 'revealed'
                ? 'border-emerald-400/75'
                : 'border-cyan-400/60'
            }`}>
              {/* Top Bezel */}
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs text-cyan-300 ml-1.5 font-bold">magic_calculator.py</span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-amber-300 bg-amber-400/10 border border-amber-400/35 px-2.5 py-0.5 rounded-full">
                  {stage === 'guess'
                    ? '🔮 Offline Mystery'
                    : stage === 'wrong_try'
                    ? '🔁 Try Option B!'
                    : stage === 'revealed'
                    ? '✨ Kingdom Clue Solved!'
                    : '⚡ Solving Step by Step...'}
                </span>
              </div>

              {/* Expression Screen */}
              {(stage === 'guess' || stage === 'wrong_try') && (
                <div className="flex flex-col items-center gap-2 py-2">
                  <div className="flex items-center justify-center gap-1.5 sm:gap-3 flex-wrap">
                    <span className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-500/25 border-2 border-purple-400 font-mono font-900 text-2xl sm:text-4xl text-white">5</span>
                    <span className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-cyan-500/20 border-2 border-cyan-400 font-mono font-900 text-2xl sm:text-4xl text-cyan-300">+</span>
                    <span className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-500/25 border-2 border-purple-400 font-mono font-900 text-2xl sm:text-4xl text-white">3</span>
                    <span className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-amber-400/25 border-2 border-amber-400 font-mono font-900 text-2xl sm:text-4xl text-amber-300">*</span>
                    <span className="px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-purple-500/25 border-2 border-purple-400 font-mono font-900 text-2xl sm:text-4xl text-white">2</span>
                    <span className="font-mono font-900 text-2xl sm:text-4xl text-slate-400">=</span>
                    <span className="px-3 py-1.5 sm:py-2 rounded-xl bg-white/10 border-2 border-dashed border-amber-300 font-mono font-900 text-2xl sm:text-4xl text-amber-300 animate-pulse">
                      ?
                    </span>
                  </div>
                  {stage === 'wrong_try' && (
                    <span className="text-xs font-bold text-rose-300">
                      Not 16! Hint: In Python, * is stronger than +.
                    </span>
                  )}
                </div>
              )}

              {/* Animation Step 1: Multiply 3 * 2 first */}
              {stage === 'anim_multiply' && (
                <div className="flex flex-col items-center gap-2 py-2 fade-in-up">
                  <div className="flex items-center justify-center gap-2.5 flex-wrap">
                    <span className="px-3.5 py-2 rounded-xl bg-purple-500/15 border border-purple-400/30 font-mono font-900 text-2xl sm:text-4xl text-slate-300">5</span>
                    <span className="font-mono font-900 text-2xl sm:text-4xl text-slate-400">+</span>
                    <div className="px-4 py-2 rounded-xl bg-amber-400/25 border-2 border-amber-300 shadow-[0_0_26px_rgba(250,204,21,0.7)] animate-pulse flex items-center gap-2">
                      <span className="font-mono font-900 text-2xl sm:text-4xl text-amber-300">3 × 2 = 6</span>
                      <span className="text-xl">✨</span>
                    </div>
                  </div>
                  <span className="text-xs sm:text-sm font-black text-amber-300 uppercase tracking-wider">
                    Step 1: Multiply First (3 × 2 = 6)!
                  </span>
                </div>
              )}

              {/* Animation Step 2: Add 5 + 6 */}
              {stage === 'anim_add' && (
                <div className="flex flex-col items-center gap-2 py-2 fade-in-up">
                  <div className="px-5 py-2 rounded-2xl bg-cyan-400/25 border-2 border-cyan-300 shadow-[0_0_26px_rgba(56,189,248,0.7)] animate-pulse flex items-center gap-2">
                    <span className="font-mono font-900 text-2xl sm:text-4xl text-white">5 + <span className="text-amber-300">6</span> = 11</span>
                    <span className="text-xl">⚡</span>
                  </div>
                  <span className="text-xs sm:text-sm font-black text-cyan-300 uppercase tracking-wider">
                    Step 2: Add Next (5 + 6 = 11)!
                  </span>
                </div>
              )}

              {/* Revealed Visual Explanation */}
              {stage === 'revealed' && (
                <div className="flex flex-col items-center gap-2.5 py-1 fade-in-up">
                  <div className="px-5 py-2 rounded-2xl bg-emerald-500/20 border-2 border-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.45)] font-mono font-900 text-2xl sm:text-4xl text-white">
                    5 + 3 * 2 = <span className="text-emerald-300">11</span> ✨
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full text-[11px] sm:text-xs font-bold">
                    <div className="bg-amber-400/15 border border-amber-400/40 rounded-xl p-2 text-amber-200">
                      <strong className="block text-amber-300">Operators</strong>
                      <code>+</code> and <code>*</code> perform actions
                    </div>
                    <div className="bg-purple-500/15 border border-purple-400/40 rounded-xl p-2 text-purple-200">
                      <strong className="block text-purple-300">Operands / Values</strong>
                      <code>5</code>, <code>3</code>, and <code>2</code> are values
                    </div>
                    <div className="bg-cyan-500/15 border border-cyan-400/40 rounded-xl p-2 text-cyan-200">
                      <strong className="block text-cyan-300">Expression</strong>
                      Full rule <code>5 + 3 * 2</code> follows order!
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ONLY ONE CURIOSITY QUESTION — TWO OPTIONS: A. 16 | B. 11 */}
          {(stage === 'guess' || stage === 'wrong_try') && (
            <div className="flex flex-col items-center gap-2.5 w-full pt-1 border-t border-white/10">
              <p className="font-display font-900 text-white text-sm sm:text-lg">
                Byte has a mystery! What will the calculator show?
              </p>
              <div className="flex items-center justify-center gap-3 sm:gap-5 w-full flex-wrap">
                <button
                  onClick={() => handleOptionSelect(16)}
                  disabled={stage === 'wrong_try'}
                  className={`min-w-[130px] sm:min-w-[165px] py-3 px-6 rounded-2xl border-2 font-display font-900 text-xl sm:text-2xl transition ${
                    stage === 'wrong_try'
                      ? 'bg-rose-950/50 border-rose-400/50 text-rose-300 opacity-55 cursor-not-allowed'
                      : 'bg-[#1b0f42] hover:bg-[#2a1763] border-amber-400/70 hover:border-amber-300 text-amber-300 shadow-[0_0_20px_rgba(250,204,21,0.25)] hover:scale-105 cursor-pointer'
                  }`}
                >
                  A. 16
                </button>
                <button
                  onClick={() => handleOptionSelect(11)}
                  className={`min-w-[130px] sm:min-w-[165px] py-3 px-6 rounded-2xl border-2 font-display font-900 text-xl sm:text-2xl transition cursor-pointer ${
                    stage === 'wrong_try'
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_24px_rgba(52,211,153,0.45)] animate-pulse hover:scale-105'
                      : 'bg-[#1b0f42] hover:bg-[#2a1763] border-amber-400/70 hover:border-amber-300 text-amber-300 shadow-[0_0_20px_rgba(250,204,21,0.25)] hover:scale-105'
                  }`}
                >
                  B. 11
                </button>
              </div>
              {stage === 'wrong_try' && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSfx();
                    setStage('guess');
                  }}
                  className="text-xs font-extrabold text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
                >
                  ↺ Retry Both Options
                </button>
              )}
            </div>
          )}
        </div>

        {/* Continue to Story CTA */}
        {(stage === 'revealed' || wonderDone) && (
          <button
            onClick={() => {
              playSuccessSfx();
              onNext();
            }}
            className="btn-gold flex items-center gap-2 py-3 px-9 text-base sm:text-lg shrink-0 animate-bounce"
          >
            <span>Explore the Story</span>
            <span>→</span>
          </button>
        )}
      </div>

      {onReset && (
        <button
          onClick={onReset}
          className="mt-2 bg-[#160b34]/90 hover:bg-[#23124d] border border-white/20 text-slate-300 text-xs font-bold px-4 py-1.5 rounded-full cursor-pointer transition z-20 shrink-0"
        >
          Reset Lesson Progress
        </button>
      )}
    </div>
  );
}
