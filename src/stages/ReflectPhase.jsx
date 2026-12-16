import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, say, celebrate, stopNarration } from '../audio.js';
import { PRACTICE_WORLDS } from '../expressionData.js';
import { playClickSfx, playSuccessSfx, playErrorSfx, playUnlockSfx } from '../soundEffects.js';

const REFLECT_QUESTIONS = [
  {
    id: 'q1',
    question: 'What does an operator do in Python?',
    options: [
      'Performs an operation on values.',
      'Draws a picture.',
      'Opens a website.'
    ],
    correct: 'Performs an operation on values.',
    rightFeedback: 'Yes! Operators like +, *, and == perform operations on values!',
    tryFeedback: 'Not quite! Hint: Think about what + or * does between two numbers.'
  },
  {
    id: 'q2',
    question: 'What does this Python expression produce?  5 + 3 * 2',
    options: ['16', '11', '13'],
    correct: '11',
    rightFeedback: 'Awesome! Python multiplies first: 3 * 2 = 6, then adds 5 + 6 = 11!',
    tryFeedback: 'Careful! Python multiplies 3 * 2 = 6 first, then adds 5!'
  }
];

function CelebratingByte({ size = 76 }) {
  return (
    <div className="relative flex items-center justify-center shrink-0">
      <div className="absolute -inset-2 rounded-full bg-amber-400/30 blur-lg animate-pulse" />
      <svg width={size} height={size} viewBox="0 0 100 100" className="relative drop-shadow-[0_0_16px_rgba(250,204,21,0.65)] animate-bounce" style={{ animationDuration: '2.8s' }}>
        <line x1="50" y1="10" x2="50" y2="20" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="8" r="5" fill="#4ade80" />
        <rect x="18" y="20" width="64" height="48" rx="16" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="3.5" />
        <rect x="26" y="29" width="48" height="26" rx="10" fill="#090418" />
        <text x="37" y="46" textAnchor="middle" fontSize="13" fill="#facc15">★</text>
        <text x="63" y="46" textAnchor="middle" fontSize="13" fill="#facc15">★</text>
        <path d="M 38 50 Q 50 58 62 50" fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
        <rect x="28" y="71" width="44" height="18" rx="9" fill="#312e81" stroke="#c084fc" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

export function ReflectPhase({
  xp,
  stars,
  worldResults,
  wonderDone,
  storyDone,
  stationProgress = {},
  reflectionAnswers = {},
  onSaveReflection,
  onUnlockBadges,
  muted,
  onComplete,
  onReset
}) {
  const [answers, setAnswers] = useState(() => reflectionAnswers || {});
  const narratedRef = useRef(false);
  const prevUnlockedCountRef = useRef(0);

  const completedWorldsCount = worldResults.filter(r => r != null && r > 0).length;
  const allWorldsDone = worldResults.length === 10 && completedWorldsCount === 10;
  const allStationsDone = Boolean(
    stationProgress[1] &&
    stationProgress[2] &&
    stationProgress[3] &&
    stationProgress[4] &&
    stationProgress[5]
  );
  const bothReflectCorrect =
    answers.q1 === REFLECT_QUESTIONS[0].correct &&
    answers.q2 === REFLECT_QUESTIONS[1].correct;
  const bothAnswered = Boolean(answers.q1 && answers.q2);

  const badges = [
    {
      id: 'python-explorer',
      icon: '🔭',
      title: 'PYTHON EXPLORER',
      desc: 'Completed the Wonder phase.',
      unlocked: Boolean(wonderDone)
    },
    {
      id: 'story-adventurer',
      icon: '📖',
      title: 'STORY ADVENTURER',
      desc: 'Completed the Python adventure story.',
      unlocked: Boolean(storyDone)
    },
    {
      id: 'operator-master',
      icon: '⚙️',
      title: 'OPERATOR MASTER',
      desc: 'Completed Station A – Arithmetic Machine.',
      unlocked: Boolean(stationProgress[1])
    },
    {
      id: 'expression-builder',
      icon: '🧪',
      title: 'EXPRESSION BUILDER',
      desc: 'Completed Stations B & C – Comparison & Logic.',
      unlocked: Boolean(stationProgress[2] && stationProgress[3])
    },
    {
      id: 'first-code-hero',
      icon: '💻',
      title: 'FIRST CODE HERO',
      desc: 'Completed Stations D & E – Variables & Precedence.',
      unlocked: Boolean(stationProgress[4] && stationProgress[5])
    },
    {
      id: 'game-champion',
      icon: '🏆',
      title: 'GAME CHAMPION',
      desc: 'Completed all 10 Practice worlds.',
      unlocked: allWorldsDone
    },
    {
      id: 'star-collector',
      icon: '⭐',
      title: 'STAR COLLECTOR',
      desc: 'Earned 15 or more stars in the Python Carnival.',
      unlocked: stars >= 15
    },
    {
      id: 'bytes-best-friend',
      icon: '🤖',
      title: "BYTE'S BEST FRIEND",
      desc: 'Completed the entire Python adventure!',
      unlocked: Boolean(wonderDone && storyDone && allStationsDone && allWorldsDone && bothReflectCorrect)
    }
  ];

  const unlockedCount = badges.filter(b => b.unlocked).length;
  const carnivalPercent = Math.round((completedWorldsCount / 10) * 100);
  const starPercent = Math.round((stars / 30) * 100);
  const nextXpGoal = Math.max(60, Math.ceil((xp + 1) / 60) * 60);
  const xpPercent = Math.min(100, Math.round((xp / nextXpGoal) * 100));

  useEffect(() => {
    if (muted) {
      narratedRef.current = false;
      stopNarration();
      return;
    }
    if (narratedRef.current) return;
    narratedRef.current = true;
    narrate(
      say("Wow, Explorer! You have completed your Python adventure. Let's see how many stars and points you collected. You have worked hard, solved coding challenges and learned how Python operators and expressions work. Let's celebrate your achievements!"),
      true
    );
  }, [muted]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  useEffect(() => {
    if (unlockedCount > prevUnlockedCountRef.current && prevUnlockedCountRef.current > 0) {
      playUnlockSfx();
    }
    prevUnlockedCountRef.current = unlockedCount;
    if (onUnlockBadges) {
      onUnlockBadges(badges.filter(b => b.unlocked).map(b => b.id));
    }
  }, [unlockedCount]);

  const selectChip = (qId, option) => {
    const q = REFLECT_QUESTIONS.find(item => item.id === qId);
    const isRight = option === q.correct;
    if (isRight) playSuccessSfx();
    else playClickSfx();

    const next = { ...answers, [qId]: option };
    setAnswers(next);
    if (onSaveReflection) onSaveReflection(next);
  };

  const canCompleteAdventure = Boolean(
    wonderDone &&
    storyDone &&
    allStationsDone &&
    allWorldsDone &&
    bothReflectCorrect
  );

  const handleCompleteAdventure = () => {
    if (!canCompleteAdventure) {
      playErrorSfx();
      return;
    }
    playUnlockSfx();
    playSuccessSfx();
    try {
      confetti({ particleCount: 150, spread: 95, origin: { y: 0.55 } });
    } catch {}
    onComplete(badges);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl lg:max-h-[87vh] bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect mb-2 shrink-0" />

        {/* Header Hero */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3.5 text-left">
            <CelebratingByte size={68} />
            <div>
              <h1 className="font-display font-900 text-2xl sm:text-4xl text-amber-300 leading-tight">
                You&apos;re a Python Superstar!
              </h1>
              <p className="text-slate-200 text-xs sm:text-base font-bold">
                Look at your amazing achievements and share what you discovered with Byte!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-2xl animate-bounce">🏆</span>
            <span className="bg-amber-400/20 border border-amber-400 text-amber-300 font-black text-xs px-3.5 py-1 rounded-full">
              {unlockedCount} / 8 Badges
            </span>
          </div>
        </div>

        {/* Summary Progress Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <div className="bg-[#1a0e42]/95 border border-purple-400/35 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-purple-300">Badges Earned</span>
              <span>🏅</span>
            </div>
            <p className="font-display font-900 text-2xl sm:text-3xl text-white tabular-nums">{unlockedCount} / 8</p>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div className="h-full bg-purple-400 transition-all duration-500" style={{ width: `${Math.round((unlockedCount / 8) * 100)}%` }} />
            </div>
          </div>

          <div className="bg-[#1a0e42]/95 border border-emerald-400/35 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-300">Missions Completed</span>
              <span>🎮</span>
            </div>
            <p className="font-display font-900 text-2xl sm:text-3xl text-emerald-300 tabular-nums">{completedWorldsCount} / 10</p>
            <div className="flex justify-between text-[10px] font-bold text-slate-300">
              <span>Carnival Completion</span>
              <span>{carnivalPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div className="h-full bg-emerald-400 transition-all duration-500" style={{ width: `${carnivalPercent}%` }} />
            </div>
          </div>

          <div className="bg-[#1a0e42]/95 border border-amber-400/35 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">Stars Earned</span>
              <span>⭐</span>
            </div>
            <p className="font-display font-900 text-2xl sm:text-3xl text-amber-300 tabular-nums">{stars} / 30</p>
            <div className="flex justify-between text-[10px] font-bold text-slate-300">
              <span>Star Collector Goal (15+ stars)</span>
              <span>{starPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div className="h-full bg-amber-400 transition-all duration-500" style={{ width: `${starPercent}%` }} />
            </div>
          </div>

          <div className="bg-[#1a0e42]/95 border border-cyan-400/35 rounded-2xl p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300">Explorer Points</span>
              <span className="animate-pulse">⚡</span>
            </div>
            <p className="font-display font-900 text-2xl sm:text-3xl text-cyan-200 tabular-nums">{xp} XP</p>
            <div className="flex justify-between text-[10px] font-bold text-slate-300">
              <span>Next Goal: {nextXpGoal} XP</span>
              <span>{xpPercent}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div className="h-full bg-gradient-to-r from-sky-400 to-violet-400 transition-all duration-500" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>
        </div>

        {/* My Python Achievement Collection (8 Badges) */}
        <div className="mb-4 space-y-2.5 text-left">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-900 text-base sm:text-xl text-amber-300">
              🏆 My Python Achievement Collection
            </h2>
            <span className="text-xs font-bold text-slate-300">{unlockedCount} of 8 Unlocked</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {badges.map(b => (
              <div
                key={b.id}
                className={`rounded-2xl border p-3 transition-all ${
                  b.unlocked
                    ? 'bg-gradient-to-br from-emerald-500/15 to-violet-600/20 border-emerald-400/60 shadow-[0_0_16px_rgba(16,185,129,0.2)] fade-in-up'
                    : 'bg-[#120A33]/75 border-white/10 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className={`text-2xl ${b.unlocked ? '' : 'grayscale opacity-70'}`}>{b.icon}</span>
                  {b.unlocked ? (
                    <span className="rounded-full bg-emerald-500/25 px-2 py-0.5 text-[10px] font-black text-emerald-200">✓ Unlocked</span>
                  ) : (
                    <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-slate-300">🔒 Locked</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-black text-white">{b.title}</p>
                <p className="text-[11px] text-slate-300 mt-0.5">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Think About It! (2 Quick Reflection Questions — Answer Chips ONLY) */}
        <div className="bg-[#11082e]/90 border border-violet-400/35 rounded-2xl p-4 space-y-3 mb-4 text-left">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display font-900 text-base sm:text-lg text-white">
              ✨ Think About It! (2 Quick Questions)
            </h2>
            <span className="text-xs font-bold text-sky-300">
              Tap a chip to answer. You can change your answer anytime!
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {REFLECT_QUESTIONS.map((q, idx) => {
              const chosen = answers[q.id];
              const isRight = chosen === q.correct;
              return (
                <div key={q.id} className="rounded-2xl bg-[#180d3e] border border-white/15 p-3.5 space-y-2.5">
                  <p className="text-xs sm:text-sm font-extrabold text-amber-300">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="rounded-xl bg-[#080B1A] border border-indigo-400/30 px-3 py-1.5 text-xs font-bold flex items-center justify-between">
                    <span className={chosen ? (isRight ? 'text-emerald-300' : 'text-amber-200') : 'text-slate-400'}>
                      {chosen ? `My Answer: ${chosen}` : 'Tap an answer chip below...'}
                    </span>
                    {chosen && isRight && <span className="text-emerald-400">✓</span>}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map(opt => {
                      const selected = chosen === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => selectChip(q.id, opt)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-all cursor-pointer ${
                            selected && opt === q.correct
                              ? 'bg-emerald-500 text-[#052E16] border-emerald-300 scale-105'
                              : selected
                              ? 'bg-amber-400 text-[#1A103D] border-amber-200'
                              : 'bg-[#1B1347] border-white/15 text-indigo-100 hover:border-sky-400'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {chosen && (
                    <p className={`text-[11px] font-bold ${isRight ? 'text-emerald-300' : 'text-amber-200'}`}>
                      {isRight ? q.rightFeedback : q.tryFeedback}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Complete My Adventure CTA */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 pt-1">
          <p className="text-xs font-bold text-slate-300 text-center sm:text-left">
            {canCompleteAdventure
              ? 'All phases & questions complete! Click "Complete My Adventure!" to celebrate!'
              : bothAnswered && !bothReflectCorrect
              ? 'Make sure both reflection questions are answered correctly to celebrate!'
              : 'Complete all phases and answer both reflection questions to unlock your celebration!'}
          </p>
          <button
            disabled={!canCompleteAdventure}
            onClick={handleCompleteAdventure}
            className="btn-gold font-display font-900 text-base sm:text-lg px-6 sm:px-8 py-3 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0 w-full sm:w-auto"
          >
            Complete My Adventure! 🎉
          </button>
        </div>
      </div>

      {onReset && (
        <button
          onClick={onReset}
          className="mt-1.5 bg-[#160b34]/90 hover:bg-[#23124d] border border-white/20 text-slate-300 text-xs font-bold px-4 py-1 rounded-full cursor-pointer transition z-20 shrink-0"
        >
          Reset Lesson Progress
        </button>
      )}
    </div>
  );
}

/* =========================================================================
   FULL-SCREEN CELEBRATION SCREEN — YOU'RE A PYTHON SUPERSTAR!
   ========================================================================= */
export function CelebrationScreen({ xp, stars, badges = [], muted, onRestart }) {
  const narratedRef = useRef(false);

  useEffect(() => {
    try {
      confetti({ particleCount: 180, spread: 100, origin: { y: 0.55 } });
    } catch {}
  }, []);

  useEffect(() => {
    if (muted) {
      narratedRef.current = false;
      stopNarration();
      return;
    }
    if (narratedRef.current) return;
    narratedRef.current = true;
    narrate(
      celebrate("Congratulations, Explorer! You have successfully completed your Python adventure. You discovered operators, built expressions, solved puzzles and ran your own Python code. I am so proud of you. Keep exploring and keep coding!"),
      true
    );
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20">
      <BgSymbols />

      <div className="w-full max-w-2xl lg:max-h-[88vh] glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-5 px-4 sm:px-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl animate-bounce">⭐</span>
          <CelebratingByte size={82} />
          <span className="text-4xl animate-bounce">🏆</span>
        </div>

        <div className="bg-[#1c0d38] border border-amber-400/50 text-amber-300 text-xs font-black px-4 py-1 rounded-full mb-2">
          Grade 5 Python • Operators &amp; Expressions
        </div>

        <h1 className="font-display font-900 text-2xl sm:text-4xl text-amber-300 mb-2">
          YOU&apos;RE A PYTHON SUPERSTAR!
        </h1>

        <p className="text-slate-100 text-xs sm:text-sm mb-4 leading-relaxed font-bold max-w-xl">
          &quot;Congratulations, Explorer! You have successfully completed your Python adventure. You discovered operators, built expressions, solved puzzles and ran your own Python code. I am so proud of you. Keep exploring and keep coding!&quot;
        </p>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full mb-4">
          <div className="bg-[#14082c] border border-white/15 rounded-2xl p-3">
            <span className="text-amber-400 font-display font-900 text-xl block">{xp} XP</span>
            <span className="text-slate-300 text-[11px] font-bold">Final XP</span>
          </div>
          <div className="bg-[#14082c] border border-white/15 rounded-2xl p-3">
            <span className="text-amber-300 font-display font-900 text-xl block">{stars} / 30 ⭐</span>
            <span className="text-slate-300 text-[11px] font-bold">Stars Earned</span>
          </div>
          <div className="bg-[#14082c] border border-white/15 rounded-2xl p-3">
            <span className="text-emerald-300 font-display font-900 text-xl block">10 / 10</span>
            <span className="text-slate-300 text-[11px] font-bold">Worlds Done</span>
          </div>
          <div className="bg-[#14082c] border border-white/15 rounded-2xl p-3">
            <span className="text-cyan-300 font-display font-900 text-xl block">100 / 100</span>
            <span className="text-slate-300 text-[11px] font-bold">Questions Done</span>
          </div>
        </div>

        {/* All 8 Badges */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 w-full mb-4">
          {(badges.length ? badges : Array(8).fill(null).map((_, i) => ({ id: i, icon: '🏅', title: `Badge ${i + 1}`, unlocked: true }))).map(b => (
            <div
              key={b.id}
              title={b.title}
              className={`rounded-xl p-2 border flex flex-col items-center justify-center ${
                b.unlocked ? 'bg-emerald-500/20 border-emerald-400/60' : 'bg-white/5 border-white/10 opacity-45'
              }`}
            >
              <span className="text-2xl">{b.icon}</span>
              <span className="text-[9px] font-black text-white line-clamp-1 mt-0.5">{b.unlocked ? '✓' : '🔒'}</span>
            </div>
          ))}
        </div>

        <button onClick={onRestart} className="btn-gold text-sm px-8 py-3">
          🔄 Play Adventure Again
        </button>
      </div>
    </div>
  );
}
