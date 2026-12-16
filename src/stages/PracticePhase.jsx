import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { PRACTICE_WORLDS, getWorldQuestions } from '../expressionData.js';
import { narrate, say, cheer, instruct, stopNarration } from '../audio.js';
import { playClickSfx, playRunSfx, playSuccessSfx, playErrorSfx, playUnlockSfx } from '../soundEffects.js';

/* =========================================================================
   PRACTICE WORLD SELECT GRID (BYTE'S PYTHON ADVENTURE CARNIVAL)
   ========================================================================= */
export function PracticeWorldSelect({ worldResults, worldQuestionProgress = {}, xp = 0, muted, onPlay, onGoReflect, onReset }) {
  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const completedWorldsCount = worldResults.filter(r => r != null && r > 0).length;
  const allWorldsCompleted = worldResults.length === 10 && completedWorldsCount === 10;
  const totalQuestionsDone = allWorldsCompleted
    ? 100
    : PRACTICE_WORLDS.reduce((sum, _, idx) => {
        if (worldResults[idx] != null && worldResults[idx] > 0) return sum + 10;
        const p = worldQuestionProgress[idx];
        return sum + (p ? p.qIndex : 0);
      }, 0);

  const narratedIntroRef = useRef(false);

  useEffect(() => {
    if (muted) {
      narratedIntroRef.current = false;
      stopNarration();
      return;
    }
    if (narratedIntroRef.current) return;
    narratedIntroRef.current = true;

    if (allWorldsCompleted) {
      narrate(
        cheer("You have conquered all 10 Python worlds! You matched operators, built expressions, solved logical puzzles, ran Python code and repaired broken programs. You are ready for your final achievement celebration!"),
        true
      );
    } else {
      narrate(
        say("Welcome to Byte's Python Adventure Carnival! Explore ten exciting worlds and solve ten interactive challenges in each world!"),
        true
      );
    }
  }, [muted, allWorldsCompleted]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl lg:max-h-[86vh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto p-3.5 sm:py-4 sm:px-6 overflow-y-auto lg:overflow-hidden">
        <div className="phase-band phase-band--play mb-1.5 shrink-0" />

        {/* Header */}
        <div className="w-full flex items-center justify-between mb-2.5 shrink-0 flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl">🎪</span>
            <div className="text-left">
              <h2 className="text-section-heading text-emerald-200 text-xl sm:text-3xl font-900">
                Byte&apos;s Python Adventure Carnival
              </h2>
              <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                {completedWorldsCount}/10 Worlds · {totalQuestionsDone}/100 Challenges · Earn 4/10 to Unlock Next World
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="bg-[#14082c]/90 border-2 border-cyan-400/40 rounded-full px-4 py-1.5 flex items-center gap-1.5 shadow-lg">
              <span className="text-cyan-300 text-sm">⚡</span>
              <span className="font-display font-900 text-white text-sm sm:text-base">{xp} XP</span>
            </div>
            <div className="bg-[#14082c]/90 border-2 border-emerald-400/40 rounded-full px-4 py-1.5 flex items-center gap-1.5 shadow-lg">
              <span className="text-amber-400 text-base">⭐</span>
              <span className="font-display font-900 text-white text-sm sm:text-base">{totalStars} / 30</span>
            </div>

            {allWorldsCompleted && (
              <button
                onClick={() => {
                  playUnlockSfx();
                  onGoReflect();
                }}
                className="btn-gold text-xs sm:text-sm font-900 px-5 py-2 shadow-lg cursor-pointer animate-bounce"
              >
                Go to Reflect 🏆 →
              </button>
            )}
          </div>
        </div>

        {/* All 10 Worlds Celebration Banner */}
        {allWorldsCompleted && (
          <div className="w-full bg-gradient-to-r from-emerald-950/90 via-purple-950/90 to-amber-950/90 border-2 border-amber-400/70 rounded-2xl p-3 mb-3 flex items-center justify-between gap-3 flex-wrap fade-in-up shrink-0">
            <div className="text-left">
              <div className="font-display font-900 text-base sm:text-lg text-amber-300">
                🎉 INCREDIBLE WORK, PYTHON EXPLORER! (10/10 Worlds • 100/100 Challenges)
              </div>
              <p className="text-xs font-bold text-slate-200">
                &quot;You have conquered all 10 Python worlds! You are ready for your final achievement celebration!&quot;
              </p>
            </div>
            <button
              onClick={() => {
                playUnlockSfx();
                onGoReflect();
              }}
              className="btn-gold text-xs sm:text-sm px-5 py-2 shrink-0"
            >
              Open Reflect &amp; Badges →
            </button>
          </div>
        )}

        {/* 10 Worlds Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 sm:gap-3 w-full my-auto flex-1 min-h-0 overflow-y-auto p-1">
          {PRACTICE_WORLDS.map((w, idx) => {
            const isUnlocked = idx === 0 || (worldResults[idx - 1] != null && worldResults[idx - 1] > 0);
            const stars = worldResults[idx];
            const isWorldDone = stars != null && stars > 0;
            const savedQ = worldQuestionProgress[idx]?.qIndex || 0;

            return (
              <div
                key={w.id}
                onClick={() => {
                  if (isUnlocked) {
                    playClickSfx();
                    onPlay(idx);
                  } else {
                    playErrorSfx();
                  }
                }}
                className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-between text-center transition-all duration-300 h-36 sm:h-40 relative ${
                  isUnlocked
                    ? `bg-gradient-to-br ${w.bgAccent} bg-[#14082c]/95 ${isWorldDone ? 'border-emerald-400/70' : w.borderAccent} hover:scale-[1.03] cursor-pointer shadow-xl`
                    : 'bg-[#100724]/45 border-white/10 opacity-50 cursor-not-allowed'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[11px] font-black text-slate-300">
                  <span className="bg-white/10 px-2 py-0.5 rounded-md">W{idx + 1}</span>
                  <span className="text-emerald-300 font-mono font-bold">{w.range}</span>
                </div>

                <span className="text-3xl sm:text-5xl my-0.5 drop-shadow-md">
                  {isUnlocked ? w.icon : '🔒'}
                </span>

                <div>
                  <span className="font-display font-900 text-white text-xs sm:text-sm leading-tight block line-clamp-1">
                    {w.name}
                  </span>
                  <span className="text-[10px] font-bold text-cyan-200 block">{w.theme}</span>
                </div>

                <div className="mt-0.5">
                  {isUnlocked ? (
                    isWorldDone ? (
                      <span className="inline-flex items-center gap-1 text-amber-300 text-xs sm:text-sm font-black">
                        <span className="text-emerald-300">✅</span>
                        <span>{'★'.repeat(stars)}{'☆'.repeat(3 - stars)}</span>
                      </span>
                    ) : (
                      <span className="text-emerald-300 text-xs font-900">
                        {savedQ > 0 ? `Resume (${savedQ}/10) →` : 'Play →'}
                      </span>
                    )
                  ) : (
                    <span className="text-slate-400 text-[10px] font-extrabold">Locked (Beat W{idx})</span>
                  )}
                </div>
              </div>
            );
          })}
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
   INTERACTIVE PRACTICE QUIZ ENGINE (100 NON-MCQ CHALLENGES ACROSS 10 WORLDS)
   ========================================================================= */
export function PracticeQuiz({
  worldIndex,
  savedProgress,
  muted,
  addXp,
  onProgressSave,
  onFinish
}) {
  const world = PRACTICE_WORLDS[worldIndex];
  const questions = React.useMemo(() => getWorldQuestions(worldIndex), [worldIndex]);

  const [qIndex, setQIndex] = useState(() => savedProgress?.qIndex || 0);
  const [correctCount, setCorrectCount] = useState(() => savedProgress?.correctCount || 0);
  const [lives, setLives] = useState(() => (savedProgress?.lives > 0 ? savedProgress.lives : 3));
  const [streak, setStreak] = useState(0);
  const [popupState, setPopupState] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [inputNotice, setInputNotice] = useState(null);
  const [worldSummary, setWorldSummary] = useState(null);

  // Activity-specific interactive states
  const [dragItem, setDragItem] = useState(null);
  const [sortMap, setSortMap] = useState({});
  const [activeSortItem, setActiveSortItem] = useState(null);
  const [fillChoice, setFillChoice] = useState(null);
  const [matchPairs, setMatchPairs] = useState({});
  const [activeLeft, setActiveLeft] = useState(null);
  const [tfMap, setTfMap] = useState({});
  const [activeTfExpr, setActiveTfExpr] = useState(null);
  const [gateAnim, setGateAnim] = useState(null);

  // World 5 Variable Lab
  const [varOpChoice, setVarOpChoice] = useState(null);
  const [varPredict, setVarPredict] = useState('');
  const [varRanVal, setVarRanVal] = useState(null);

  // World 6 Logic Lab
  const [swA, setSwA] = useState(false);
  const [swB, setSwB] = useState(false);
  const [logicOp, setLogicOp] = useState('and');

  // World 7 & 10 Code Runner / Predict
  const [codeInput, setCodeInput] = useState('');
  const [terminalOut, setTerminalOut] = useState('');

  // World 8 Precedence Order
  const [orderedSteps, setOrderedSteps] = useState([]);

  // World 9 Debug Fix
  const [debugChoice, setDebugChoice] = useState(null);
  const [debugRanOut, setDebugRanOut] = useState('');

  // World 10 Build Expression
  const [builderTokens, setBuilderTokens] = useState([]);

  const timerRef = useRef(null);
  const narratedRef = useRef('');

  const qData = questions[qIndex] || questions[0];

  // Reset per-question interaction state cleanly
  useEffect(() => {
    setPopupState(null);
    setShowHint(false);
    setInputNotice(null);
    setDragItem(null);
    setSortMap({});
    setActiveSortItem(null);
    setFillChoice(null);
    setMatchPairs({});
    setActiveLeft(null);
    setTfMap({});
    setActiveTfExpr(null);
    setGateAnim(null);
    setVarOpChoice(null);
    setVarPredict('');
    setVarRanVal(null);
    setSwA(false);
    setSwB(false);
    setLogicOp(qData.fixedOp ? qData.opMode : 'and');
    setCodeInput('');
    setTerminalOut('');
    setOrderedSteps([]);
    setDebugChoice(null);
    setDebugRanOut('');
    setBuilderTokens([]);
  }, [qIndex, worldIndex, qData]);

  // Persist individual question progress
  useEffect(() => {
    if (onProgressSave && !worldSummary) {
      onProgressSave(worldIndex, { qIndex, correctCount, lives });
    }
  }, [worldIndex, qIndex, correctCount, lives, worldSummary, onProgressSave]);

  // Automatic Narration: World Intro on Q1 + Question Prompt (no Play button, no duplicate replay)
  useEffect(() => {
    if (muted) {
      narratedRef.current = '';
      stopNarration();
      return;
    }
    if (worldSummary) return;
    const key = `w${worldIndex}_q${qIndex}`;
    if (narratedRef.current === key) return;
    narratedRef.current = key;

    if (qIndex === 0) {
      narrate([say(world.introText), say(qData.prompt)], true);
    } else {
      narrate(say(qData.prompt), true);
    }
  }, [worldIndex, qIndex, muted, world.introText, qData.prompt, worldSummary]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      stopNarration();
    };
  }, []);

  const restartWorld = () => {
    playClickSfx();
    setQIndex(0);
    setLives(3);
    setStreak(0);
    setCorrectCount(0);
    setPopupState(null);
    setWorldSummary(null);
  };

  const evalPythonSafe = (tokens) => {
    if (!tokens.length) return null;
    const raw = tokens.join(' ');
    if (!/^[0-9+\-*/%()\s]+$/.test(raw)) return null;
    try {
      const jsExpr = raw.replace(/(\d+)\s*\/\/\s*(\d+)/g, 'Math.floor($1 / $2)');
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${jsExpr})`)();
      return typeof val === 'number' && Number.isFinite(val) ? Number(val.toFixed(2)) : null;
    } catch {
      return null;
    }
  };

  const finalizeAnswer = (isCorrect) => {
    if (popupState != null || lives <= 0 || worldSummary) return;

    let nextLives = lives;
    let nextCorrect = correctCount;

    if (isCorrect) {
      nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
      setStreak(s => s + 1);
      addXp(10);
      playSuccessSfx();
      if (!muted) narrate(cheer("Correct! Awesome Python skills!"), true);
      setPopupState({
        type: 'correct',
        title: 'Correct! 🎉',
        text: qData.explanation
      });
    } else {
      nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      playErrorSfx();
      if (!muted) narrate(instruct("Not quite! Keep going!"), true);
      setPopupState({
        type: 'incorrect',
        title: 'Not quite!',
        text: qData.explanation
      });
    }

    timerRef.current = setTimeout(() => {
      setPopupState(null);
      if (nextLives > 0) {
        if (qIndex < 9) {
          setQIndex(i => i + 1);
        } else {
          let stars = 0;
          if (nextCorrect >= 8) stars = 3;
          else if (nextCorrect >= 6) stars = 2;
          else if (nextCorrect >= 4) stars = 1;
          if (stars > 0) {
            playUnlockSfx();
            addXp(stars * 10);
            try {
              confetti({ particleCount: 95, spread: 75, origin: { y: 0.6 } });
            } catch {}
          }
          setWorldSummary({ stars, score: nextCorrect });
        }
      }
    }, 1050);
  };

  const handleCheck = () => {
    setInputNotice(null);

    if (qData.type === 'sort_categories') {
      if (!qData.items.every(it => sortMap[it.id])) {
        playErrorSfx();
        setInputNotice('Drag or place all 4 items into the categories first!');
        return;
      }
      finalizeAnswer(qData.items.every(it => sortMap[it.id] === it.bucket));
    } else if (qData.type === 'fill_code') {
      if (!fillChoice) {
        playErrorSfx();
        setInputNotice('Drag or click an operator into the missing slot!');
        return;
      }
      finalizeAnswer(fillChoice === qData.correctOp);
    } else if (qData.type === 'match_pairs') {
      if (!qData.pairs.every(p => matchPairs[p.left])) {
        playErrorSfx();
        setInputNotice('Match all 4 expressions with their outputs first!');
        return;
      }
      finalizeAnswer(qData.pairs.every(p => matchPairs[p.left] === p.right));
    } else if (qData.type === 'tf_scanner') {
      if (!qData.items.every(it => tfMap[it.id])) {
        playErrorSfx();
        setInputNotice('Sort all 4 expressions into TRUE or FALSE first!');
        return;
      }
      finalizeAnswer(qData.items.every(it => tfMap[it.id] === it.answer));
    } else if (qData.type === 'var_lab') {
      if (qData.predictMode) {
        if (!varPredict.trim()) {
          playErrorSfx();
          setInputNotice('Enter the final variable value first!');
          return;
        }
        playRunSfx();
        setVarRanVal(qData.target);
        finalizeAnswer(Number(varPredict.trim()) === qData.target);
      } else {
        if (!varOpChoice) {
          playErrorSfx();
          setInputNotice('Choose the assignment operator first!');
          return;
        }
        playRunSfx();
        finalizeAnswer(varOpChoice === qData.expectedOp);
      }
    } else if (qData.type === 'logic_switches') {
      playRunSfx();
      const computed = (() => {
        if (qData.opMode === 'and_not') return swA && !swB;
        if ((qData.fixedOp ? qData.opMode : logicOp) === 'and') return swA && swB;
        if ((qData.fixedOp ? qData.opMode : logicOp) === 'or') return swA || swB;
        return !swA;
      })();
      if (qData.fixedOp) {
        const matchReqB = qData.reqB === null ? true : swB === qData.reqB;
        finalizeAnswer(swA === qData.reqA && matchReqB && computed === qData.target);
      } else {
        finalizeAnswer(logicOp === qData.opMode && computed === qData.target);
      }
    } else if (qData.type === 'code_runner' || qData.type === 'predict_output' || qData.type === 'reallife_challenge') {
      if (!codeInput.trim()) {
        playErrorSfx();
        setInputNotice('Enter your output prediction before running!');
        return;
      }
      playRunSfx();
      setTerminalOut(`>>> Running...\n${qData.expected}`);
      finalizeAnswer(codeInput.trim() === String(qData.expected));
    } else if (qData.type === 'order_arrange') {
      if (orderedSteps.length !== qData.expectedSteps.length) {
        playErrorSfx();
        setInputNotice('Arrange all steps in execution order first!');
        return;
      }
      playRunSfx();
      finalizeAnswer(orderedSteps.join('|') === qData.expectedSteps.join('|'));
    } else if (qData.type === 'debug_fix') {
      if (!debugChoice) {
        playErrorSfx();
        setInputNotice('Select the repaired Python code first!');
        return;
      }
      playRunSfx();
      const isOk = debugChoice === qData.correctFix;
      setDebugRanOut(isOk ? `>>> Output: ${qData.targetOut} ✅` : `>>> Output does not equal ${qData.targetOut} ❌`);
      finalizeAnswer(isOk);
    } else if (qData.type === 'build_expr') {
      const val = evalPythonSafe(builderTokens);
      const hasOp = builderTokens.some(t => ['+', '-', '*', '/', '%', '//'].includes(t));
      if (val === null || !hasOp) {
        playErrorSfx();
        setInputNotice('Build a valid expression with numbers and an operator!');
        return;
      }
      playRunSfx();
      finalizeAnswer(val === qData.target);
    }
  };

  const isGameOver = lives <= 0;
  const progressPercent = Math.round(((qIndex + 1) / 10) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      {popupState && !isGameOver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 fade-in-up">
          <div className={`w-full max-w-[360px] sm:max-w-[420px] rounded-3xl p-5 sm:p-7 shadow-2xl flex flex-col items-center text-center border-4 border-white/20 sm:scale-105 ${
            popupState.type === 'correct'
              ? 'bg-gradient-to-b from-emerald-500 via-green-600 to-emerald-700 text-white'
              : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 text-white'
          }`}>
            <span className="text-7xl mb-3 animate-bounce">{popupState.type === 'correct' ? '🎉' : '🥺'}</span>
            <h3 className="font-display font-900 text-3xl mb-2">{popupState.title}</h3>
            <p className="font-extrabold text-sm sm:text-base text-slate-100">{popupState.text}</p>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl lg:max-h-[89vh] flex flex-col items-center text-center fade-in-up z-20 my-auto overflow-y-auto lg:overflow-hidden">
        <div className="w-full flex items-center justify-between gap-2 flex-wrap mb-2 shrink-0">
          <button
            onClick={() => { playClickSfx(); onFinish(worldIndex, null); }}
            className="bg-[#1c0e3a]/90 hover:bg-[#2e175c] border border-purple-400/40 text-slate-200 font-display font-900 text-xs sm:text-sm px-4 py-1.5 rounded-full flex items-center gap-1.5 cursor-pointer shadow-md"
          >
            <span>← Carnival Worlds</span>
          </button>
          <span className="text-xs font-black text-cyan-300 bg-[#14082c]/90 px-3.5 py-1 rounded-full border border-cyan-400/35">
            {world.icon} {world.theme}
          </span>
        </div>

        <div className={`w-full bg-gradient-to-br ${world.bgAccent} bg-[#150a36]/95 border-2 ${world.borderAccent} rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center relative overflow-y-auto`}>
          {/* World Completion Card */}
          {worldSummary ? (
            <div className="w-full flex flex-col items-center gap-3.5 py-6 fade-in-up">
              <span className="text-6xl animate-bounce">{worldSummary.stars > 0 ? '🏆' : '💪'}</span>
              <h3 className="font-display font-900 text-2xl sm:text-3xl text-amber-300">
                {worldSummary.stars > 0 ? `${world.name} Complete!` : `${world.name} Finished`}
              </h3>
              <div className="text-3xl text-amber-400 tracking-widest">
                {'★'.repeat(worldSummary.stars)}{'☆'.repeat(3 - worldSummary.stars)}
              </div>
              <p className="text-sm sm:text-base font-bold text-slate-200">
                Score: {worldSummary.score} / 10 Correct {worldSummary.stars > 0 ? '— Next World Unlocked!' : '— Get 4/10 to unlock next world!'}
              </p>
              <div className="flex gap-3 mt-2">
                {worldSummary.stars === 0 && (
                  <button onClick={restartWorld} className="btn-secondary text-sm px-6 py-2.5">🔁 Retry World</button>
                )}
                <button
                  onClick={() => {
                    playClickSfx();
                    onFinish(worldIndex, worldSummary.stars);
                  }}
                  className="btn-gold text-sm sm:text-base px-8 py-2.5"
                >
                  Continue to Worlds →
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* World Header + Stats */}
              <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 text-white font-display font-900 text-base sm:text-lg px-6 py-1 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.65)] mb-2.5 flex items-center gap-2 shrink-0">
                <span>{world.icon}</span>
                <span>{world.name}</span>
              </div>

              <div className="w-full flex items-center justify-between px-4 sm:px-10 mb-2 shrink-0">
                <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1 flex items-center gap-1.5">
                  <span className="text-amber-400 text-sm">⭐</span>
                  <span className="font-display font-900 text-white text-sm">{correctCount * 10}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map(h => (
                    <span key={h} className="text-2xl">{h <= lives ? '❤️' : '🖤'}</span>
                  ))}
                </div>
                <div className="bg-[#10072a] border border-purple-400/30 rounded-full px-4 py-1 flex items-center gap-1.5">
                  <span className="text-amber-400 text-sm">🔥</span>
                  <span className="font-display font-900 text-amber-300 text-sm">{streak}x</span>
                </div>
              </div>

              <div className="w-full flex items-center justify-between text-xs font-display font-900 text-slate-300 px-1 mb-1 shrink-0">
                <span>Question {qIndex + 1}/10</span>
                <span>{progressPercent}%</span>
              </div>
              <div className="w-full h-2 bg-purple-950/80 rounded-full mb-3 overflow-hidden border border-purple-500/20 shrink-0">
                <div className="h-full bg-cyan-400 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
              </div>

              {isGameOver ? (
                <div className="w-full my-auto flex flex-col items-center justify-center gap-4 py-6 fade-in-up">
                  <span className="text-6xl">🥺</span>
                  <h3 className="font-display font-900 text-rose-400 text-3xl">Out of Hearts!</h3>
                  <p className="font-bold text-slate-200 text-sm max-w-md">
                    Byte says: &quot;No worries! Retry this world and master all 10 challenges!&quot;
                  </p>
                  <div className="flex gap-3">
                    <button onClick={restartWorld} className="btn-gold text-sm px-6 py-2.5">🔁 Retry World</button>
                    <button onClick={() => onFinish(worldIndex, 0)} className="btn-secondary text-sm px-6 py-2.5">🚪 Back to Worlds</button>
                  </div>
                </div>
              ) : (
                <div className="w-full flex flex-col items-center gap-3">
                  {/* Interactive Challenge Card */}
                  <div className="w-full bg-[#0c0520] border-2 border-purple-400/35 rounded-3xl p-4 sm:p-5 flex flex-col items-center relative shadow-inner mt-2">
                    <div className="bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-display font-900 text-[11px] sm:text-xs px-5 py-1 rounded-full shadow-lg absolute -top-3.5 tracking-wider uppercase">
                      ✦ {qData.ruleTag}
                    </div>

                    <p className="font-display font-900 text-white text-base sm:text-xl max-w-2xl text-center leading-snug mt-1 mb-3">
                      {qData.prompt}
                    </p>

                    {/* 1. DRAG & DROP CATEGORY SORTING (WORLD 1 & 10) */}
                    {qData.type === 'sort_categories' && (
                      <div className="w-full flex flex-col items-center gap-3">
                        <div className="flex gap-2 flex-wrap justify-center">
                          {qData.items.map(it => (
                            <button
                              key={it.id}
                              draggable
                              onDragStart={() => setDragItem(it.id)}
                              onClick={() => { playClickSfx(); setActiveSortItem(it.id); }}
                              className={`px-4 py-2 rounded-xl font-mono font-900 text-sm sm:text-base border-2 cursor-grab transition ${
                                activeSortItem === it.id
                                  ? 'bg-amber-400 text-slate-950 border-white scale-105'
                                  : sortMap[it.id]
                                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                                  : 'bg-[#14082c] border-purple-400/50 text-white'
                              }`}
                            >
                              {it.label}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                          {qData.buckets.map(b => (
                            <div
                              key={b}
                              onDragOver={e => e.preventDefault()}
                              onDrop={e => {
                                e.preventDefault();
                                if (dragItem) {
                                  playClickSfx();
                                  setSortMap(prev => ({ ...prev, [dragItem]: b }));
                                  setDragItem(null);
                                }
                              }}
                              onClick={() => {
                                if (activeSortItem) {
                                  playClickSfx();
                                  setSortMap(prev => ({ ...prev, [activeSortItem]: b }));
                                  setActiveSortItem(null);
                                }
                              }}
                              className="min-h-[76px] bg-[#14082c]/90 border-2 border-dashed border-cyan-400/55 hover:border-amber-400 rounded-2xl p-2.5 flex flex-col items-center gap-1.5 cursor-pointer"
                            >
                              <span className="text-xs font-black uppercase text-cyan-300">{b}</span>
                              <div className="flex gap-1.5 flex-wrap justify-center">
                                {qData.items.filter(it => sortMap[it.id] === b).map(a => (
                                  <span key={a.id} className="px-2.5 py-1 rounded-lg bg-purple-600/40 border border-purple-300/40 font-mono text-xs text-white">{a.label}</span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 2. FILL MISSING CODE (WORLD 2 & 10) */}
                    {qData.type === 'fill_code' && (
                      <div className="w-full flex flex-col items-center gap-3">
                        <div className="flex items-center gap-2.5 flex-wrap justify-center">
                          <span className="font-mono font-900 text-2xl sm:text-3xl text-white bg-[#160b36] px-4 py-2 rounded-xl border border-purple-400/40">{qData.left}</span>
                          <div
                            onDragOver={e => e.preventDefault()}
                            onDrop={e => {
                              e.preventDefault();
                              if (dragItem) { playClickSfx(); setFillChoice(dragItem); setDragItem(null); }
                            }}
                            className="w-16 h-12 rounded-xl border-2 border-dashed border-amber-400 bg-[#1a0e42] flex items-center justify-center font-mono font-900 text-2xl text-amber-300"
                          >
                            {fillChoice || '__'}
                          </div>
                          <span className="font-mono font-900 text-2xl sm:text-3xl text-white bg-[#160b36] px-4 py-2 rounded-xl border border-purple-400/40">{qData.right}</span>
                          <span className="font-mono font-900 text-2xl text-cyan-300">=</span>
                          <span className="font-mono font-900 text-2xl sm:text-3xl text-emerald-300 bg-emerald-500/15 px-4 py-2 rounded-xl border border-emerald-400/50">{qData.result}</span>
                        </div>
                        <div className="flex gap-2.5 flex-wrap justify-center">
                          {qData.choices.map(op => (
                            <button
                              key={op}
                              draggable
                              onDragStart={() => setDragItem(op)}
                              onClick={() => { playClickSfx(); setFillChoice(op); }}
                              className={`min-w-[50px] h-11 px-4 rounded-xl font-mono font-900 text-lg border-2 cursor-grab transition ${
                                fillChoice === op ? 'bg-amber-400 text-slate-950 border-white scale-110' : 'bg-[#14082c] text-cyan-300 border-purple-400/50 hover:border-cyan-400'
                              }`}
                            >
                              {op}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 3. MATCH THE PAIRS (WORLD 3 & 10) */}
                    {qData.type === 'match_pairs' && (
                      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                        <div className="flex flex-col gap-2">
                          {qData.pairs.map(p => (
                            <button
                              key={p.left}
                              draggable
                              onDragStart={() => setDragItem(p.left)}
                              onClick={() => { playClickSfx(); setActiveLeft(p.left); }}
                              className={`px-4 py-2 rounded-xl border-2 font-mono font-900 text-sm sm:text-base flex items-center justify-between cursor-grab ${
                                activeLeft === p.left
                                  ? 'bg-amber-400 text-slate-950 border-white'
                                  : matchPairs[p.left]
                                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                                  : 'bg-[#14082c] border-purple-400/40 text-white'
                              }`}
                            >
                              <span>{p.left}</span>
                              {matchPairs[p.left] && <span className="text-xs bg-white/15 px-2 py-0.5 rounded">→ {matchPairs[p.left]}</span>}
                            </button>
                          ))}
                        </div>
                        <div className="flex flex-col gap-2">
                          {qData.rightItems.map(r => (
                            <div
                              key={r}
                              onDragOver={e => e.preventDefault()}
                              onDrop={e => {
                                e.preventDefault();
                                if (dragItem) {
                                  playClickSfx();
                                  setMatchPairs(prev => ({ ...prev, [dragItem]: r }));
                                  setDragItem(null);
                                }
                              }}
                              onClick={() => {
                                if (activeLeft) {
                                  playClickSfx();
                                  setMatchPairs(prev => ({ ...prev, [activeLeft]: r }));
                                  setActiveLeft(null);
                                }
                              }}
                              className="px-4 py-2 rounded-xl border-2 border-dashed border-purple-400/50 bg-[#14082c]/80 hover:border-amber-400 font-mono font-900 text-base text-amber-300 cursor-pointer flex items-center justify-between"
                            >
                              <span>{r}</span>
                              <span className="text-[11px] font-sans text-slate-400">{activeLeft ? 'Tap to match' : 'Drop here'}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 4. TRUE / FALSE SECURITY SCANNER (WORLD 4) */}
                    {qData.type === 'tf_scanner' && (
                      <div className="w-full flex flex-col items-center gap-3">
                        <div className="flex gap-2 flex-wrap justify-center">
                          {qData.items.map(it => (
                            <button
                              key={it.id}
                              draggable
                              onDragStart={() => setDragItem(it)}
                              onClick={() => { playClickSfx(); setActiveTfExpr(it); }}
                              className={`px-3.5 py-2 rounded-xl font-mono font-900 text-xs sm:text-sm border-2 cursor-grab ${
                                activeTfExpr?.id === it.id
                                  ? 'bg-amber-400 text-slate-950 border-white scale-105'
                                  : tfMap[it.id]
                                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                                  : 'bg-[#14082c] border-purple-400/50 text-white'
                              }`}
                            >
                              {it.expr}
                            </button>
                          ))}
                        </div>
                        <div className="grid grid-cols-2 gap-3 w-full">
                          {['TRUE', 'FALSE'].map(zone => (
                            <div
                              key={zone}
                              onDragOver={e => e.preventDefault()}
                              onDrop={e => {
                                e.preventDefault();
                                if (dragItem) {
                                  playClickSfx();
                                  setTfMap(prev => ({ ...prev, [dragItem.id]: zone }));
                                  setGateAnim(zone === 'TRUE' ? '🚪 Gate OPEN for True!' : '🔒 Gate CLOSED for False!');
                                  setDragItem(null);
                                }
                              }}
                              onClick={() => {
                                if (activeTfExpr) {
                                  playClickSfx();
                                  setTfMap(prev => ({ ...prev, [activeTfExpr.id]: zone }));
                                  setGateAnim(zone === 'TRUE' ? '🚪 Gate OPEN for True!' : '🔒 Gate CLOSED for False!');
                                  setActiveTfExpr(null);
                                }
                              }}
                              className={`min-h-[76px] rounded-2xl border-2 border-dashed p-2.5 flex flex-col items-center gap-1 cursor-pointer ${
                                zone === 'TRUE' ? 'bg-emerald-950/40 border-emerald-400/60' : 'bg-rose-950/40 border-rose-400/60'
                              }`}
                            >
                              <span className={`text-xs font-black ${zone === 'TRUE' ? 'text-emerald-300' : 'text-rose-300'}`}>
                                {zone === 'TRUE' ? '🚪 TRUE (Gate Open)' : '🔒 FALSE (Gate Closed)'}
                              </span>
                              <div className="flex gap-1 flex-wrap justify-center">
                                {qData.items.filter(it => tfMap[it.id] === zone).map(a => (
                                  <span key={a.id} className="px-2 py-0.5 rounded bg-white/10 font-mono text-[11px] text-white">{a.expr}</span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        {gateAnim && <span className="text-xs font-bold text-cyan-200">{gateAnim}</span>}
                      </div>
                    )}

                    {/* 5. VARIABLE VILLAGE LAB (WORLD 5 & 10) */}
                    {qData.type === 'var_lab' && (
                      <div className="w-full flex flex-col items-center gap-3">
                        <pre className="w-full max-w-full overflow-x-auto bg-[#090418] border border-emerald-400/40 rounded-2xl px-4 sm:px-6 py-3 font-mono text-xs sm:text-base text-emerald-200 text-left">
                          {qData.lines.join('\n')}
                        </pre>
                        {qData.predictMode ? (
                          <div className="flex items-center gap-3">
                            <input
                              type="number"
                              value={varPredict}
                              onChange={e => setVarPredict(e.target.value)}
                              placeholder="Enter final value..."
                              className="w-44 bg-[#14082c] border-2 border-amber-400/70 rounded-xl py-2 px-3 text-center font-mono font-900 text-lg text-white outline-none"
                            />
                            {varRanVal !== null && (
                              <span className="font-mono font-900 text-emerald-300">Updated: {varRanVal}</span>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center gap-2.5 flex-wrap justify-center">
                            {qData.ops.map(op => (
                              <button
                                key={op}
                                onClick={() => { playClickSfx(); setVarOpChoice(op); }}
                                className={`px-4 py-2 rounded-xl font-mono font-900 text-lg border-2 cursor-pointer ${
                                  varOpChoice === op ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-300 border-purple-400/50'
                                }`}
                              >
                                {op}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* 6. LOGIC SWITCH PUZZLES (WORLD 6) */}
                    {qData.type === 'logic_switches' && (
                      <div className="w-full flex flex-col items-center gap-3">
                        <div className="flex items-center gap-2.5 flex-wrap justify-center">
                          <button
                            onClick={() => { playClickSfx(); setSwA(v => !v); }}
                            className={`px-4 py-2 rounded-xl font-mono font-900 text-xs sm:text-sm border cursor-pointer ${
                              swA ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'
                            }`}
                          >
                            Switch A: {swA ? 'True' : 'False'}
                          </button>
                          {!qData.fixedOp && (
                            <div className="flex gap-1.5">
                              {['and', 'or', 'not'].map(op => (
                                <button key={op} onClick={() => { playClickSfx(); setLogicOp(op); }} className={`px-3 py-1.5 rounded-xl font-mono font-900 text-xs cursor-pointer ${logicOp === op ? 'bg-amber-400 text-slate-950' : 'bg-[#14082c] text-cyan-300 border border-purple-400/40'}`}>{op}</button>
                              ))}
                            </div>
                          )}
                          {qData.reqB !== null && (
                            <button
                              onClick={() => { playClickSfx(); setSwB(v => !v); }}
                              className={`px-4 py-2 rounded-xl font-mono font-900 text-xs sm:text-sm border cursor-pointer ${
                                swB ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'
                              }`}
                            >
                              Switch B: {swB ? 'True' : 'False'}
                            </button>
                          )}
                        </div>
                        <div className="bg-[#14082c] border border-cyan-400/40 rounded-xl px-5 py-2 font-mono text-sm sm:text-base text-cyan-200">
                          {qData.code} → {(() => {
                            const out = qData.opMode === 'and_not'
                              ? (swA && !swB)
                              : (qData.fixedOp ? qData.opMode : logicOp) === 'and'
                              ? (swA && swB)
                              : (qData.fixedOp ? qData.opMode : logicOp) === 'or'
                              ? (swA || swB)
                              : !swA;
                            return out ? 'True (🤖 ON!)' : 'False (🤖💤 OFF)';
                          })()}
                        </div>
                      </div>
                    )}

                    {/* 7. CODE RUNNER / PREDICT / REAL-LIFE (WORLD 7 & 10) */}
                    {(qData.type === 'code_runner' || qData.type === 'predict_output' || qData.type === 'reallife_challenge') && (
                      <div className="w-full flex flex-col items-center gap-2.5">
                        <pre className="w-full max-w-md overflow-x-auto bg-[#090418] border-2 border-cyan-400/40 rounded-2xl px-4 sm:px-5 py-3 font-mono text-xs sm:text-base text-cyan-300 text-left">
                          {qData.code}
                        </pre>
                        <input
                          type="text"
                          value={codeInput}
                          onChange={e => setCodeInput(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && handleCheck()}
                          placeholder="Enter terminal output..."
                          className="w-48 bg-[#14082c] border-2 border-amber-400/70 rounded-xl py-2 px-3 text-center font-mono font-900 text-lg text-white outline-none"
                        />
                        {terminalOut && (
                          <pre className="w-full max-w-md bg-black/75 border border-emerald-400/40 rounded-xl px-4 py-2 font-mono text-xs text-emerald-300 text-left">{terminalOut}</pre>
                        )}
                      </div>
                    )}

                    {/* 8. PRECEDENCE EXECUTION ORDER (WORLD 8 & 10) */}
                    {qData.type === 'order_arrange' && (
                      <div className="w-full flex flex-col items-center gap-2.5">
                        <code className="bg-[#160b36] border border-amber-400/50 rounded-xl px-5 py-2 font-mono font-900 text-2xl text-amber-300">
                          {qData.expr}
                        </code>
                        <div className="w-full min-h-[54px] bg-[#160b36] border-2 border-dashed border-cyan-400/60 rounded-2xl p-2 flex flex-col gap-1.5">
                          {orderedSteps.length === 0 ? (
                            <span className="text-slate-400 text-xs font-mono my-auto">Click steps below in the order Python solves them...</span>
                          ) : (
                            orderedSteps.map((st, idx) => (
                              <button
                                key={`${st}-${idx}`}
                                onClick={() => { playClickSfx(); setOrderedSteps(prev => prev.filter((_, i) => i !== idx)); }}
                                className="px-3 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-400 font-mono text-xs sm:text-sm text-white text-left cursor-pointer"
                              >
                                {idx + 1}. {st}
                              </button>
                            ))
                          )}
                        </div>
                        <div className="flex gap-2 flex-wrap justify-center">
                          {qData.scrambledSteps.map(st => {
                            const used = orderedSteps.includes(st);
                            return (
                              <button
                                key={st}
                                disabled={used}
                                onClick={() => { playClickSfx(); setOrderedSteps(prev => [...prev, st]); }}
                                className="px-3.5 py-2 rounded-xl bg-[#14082c] border border-purple-400/50 hover:border-amber-400 font-mono text-xs sm:text-sm text-cyan-200 cursor-pointer disabled:opacity-30"
                              >
                                {st}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* 9. DEBUG & FIX (WORLD 9 & 10) */}
                    {qData.type === 'debug_fix' && (
                      <div className="w-full flex flex-col items-center gap-2.5">
                        <div className="flex gap-3 flex-wrap justify-center">
                          <div className="bg-rose-950/50 border border-rose-400/50 rounded-xl px-4 py-2 text-left">
                            <span className="text-[10px] font-black uppercase text-rose-300 block">Broken Code</span>
                            <pre className="font-mono text-xs sm:text-sm text-white">{qData.broken}</pre>
                            <span className="text-[11px] text-rose-200">Outputs: {qData.brokenOut} ❌</span>
                          </div>
                          <div className="bg-emerald-950/50 border border-emerald-400/50 rounded-xl px-4 py-2 flex flex-col justify-center">
                            <span className="text-[10px] font-black uppercase text-emerald-300 block">Expected</span>
                            <span className="font-mono font-900 text-2xl text-emerald-300">{qData.targetOut} ✅</span>
                          </div>
                        </div>
                        <div className="flex gap-2 flex-wrap justify-center">
                          {qData.fixes.map(fix => (
                            <button
                              key={fix}
                              onClick={() => { playClickSfx(); setDebugChoice(fix); }}
                              className={`px-3.5 py-2 rounded-xl font-mono text-xs sm:text-sm border-2 cursor-pointer text-left whitespace-pre-wrap break-words max-w-full ${
                                debugChoice === fix ? 'bg-amber-400 text-slate-950 border-white scale-105 font-900' : 'bg-[#14082c] text-white border-purple-400/50'
                              }`}
                            >
                              {fix}
                            </button>
                          ))}
                        </div>
                        {debugRanOut && <div className="text-xs font-mono text-emerald-300">{debugRanOut}</div>}
                      </div>
                    )}

                    {/* 10. BUILD EXPRESSION (WORLD 10) */}
                    {qData.type === 'build_expr' && (
                      <div className="w-full flex flex-col items-center gap-2.5">
                        <div
                          onDragOver={e => e.preventDefault()}
                          onDrop={e => {
                            e.preventDefault();
                            if (dragItem !== null) { playClickSfx(); setBuilderTokens(prev => [...prev, dragItem]); setDragItem(null); }
                          }}
                          className="w-full min-h-[54px] bg-[#160b36] border-2 border-dashed border-cyan-400/60 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 flex-wrap"
                        >
                          <div className="flex gap-1.5 flex-wrap">
                            {builderTokens.map((t, i) => (
                              <button key={`${t}-${i}`} onClick={() => setBuilderTokens(prev => prev.filter((_, idx) => idx !== i))} className="px-3 py-1 rounded-lg bg-cyan-500/25 border border-cyan-400 font-mono font-900 text-lg text-white cursor-pointer">{t}</button>
                            ))}
                          </div>
                          <span className="font-mono font-900 text-amber-300 text-lg">= {evalPythonSafe(builderTokens) ?? '?'}</span>
                        </div>
                        <div className="flex gap-2 flex-wrap justify-center">
                          {qData.blocks.map((blk, i) => (
                            <button
                              key={`${blk}-${i}`}
                              draggable
                              onDragStart={() => setDragItem(blk)}
                              onClick={() => { playClickSfx(); setBuilderTokens(prev => [...prev, blk]); }}
                              className="min-w-[44px] h-10 px-3 rounded-xl bg-[#14082c] border-2 border-purple-400/50 hover:border-amber-400 font-mono font-900 text-lg text-white cursor-grab"
                            >
                              {blk}
                            </button>
                          ))}
                          <button onClick={() => setBuilderTokens([])} className="text-xs font-black text-slate-300 underline ml-2 cursor-pointer">Clear</button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Check + Hint Bar */}
                  <div className="flex items-center justify-center gap-3 flex-wrap">
                    <button onClick={() => { playClickSfx(); setShowHint(h => !h); }} className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-900 text-xs px-4 py-2 rounded-full cursor-pointer">
                      💡 {showHint ? 'Hide Hint' : 'Hint'}
                    </button>
                    <button onClick={handleCheck} className="btn-gold text-sm sm:text-base px-8 py-2">
                      {['code_runner', 'debug_fix', 'var_lab'].includes(qData.type) ? '▶ Run & Check' : 'Check Answer ✨'}
                    </button>
                  </div>

                  {inputNotice && (
                    <div className="p-2 bg-rose-950/90 border border-rose-400/60 text-rose-200 rounded-xl text-xs font-bold w-full text-center">
                      ⚠️ {inputNotice}
                    </div>
                  )}
                  {showHint && (
                    <div className="p-2 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs font-bold w-full text-center fade-in-up">
                      💡 {qData.hint}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
