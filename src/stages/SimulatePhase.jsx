import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, say, ask, cheer, instruct, stopNarration } from '../audio.js';
import {
  playClickSfx,
  playRunSfx,
  playSuccessSfx,
  playErrorSfx,
  playUnlockSfx,
  playSwitchSfx,
  playGateSfx,
  playMachineSfx
} from '../soundEffects.js';

const PHASE_INTRO_NARRATION =
  "Welcome to Byte's Python Mission Control! Complete all five interactive stations to unlock the practice worlds!";

const STATIONS = [
  {
    id: 1,
    code: 'A',
    title: 'Station A: Arithmetic Machine',
    sub: 'Operators +, -, *, /, //, %, **',
    icon: '⚙️',
    introNarration: 'Station A, Arithmetic Machine. Combine numbers and math operators inside the machine.'
  },
  {
    id: 2,
    code: 'B',
    title: 'Station B: Comparison Gate',
    sub: 'Comparisons >, <, ==, !=, >=, <=',
    icon: '🛡️',
    introNarration: 'Station B, Comparison Gate. Compare numbers to open or close the security gate.'
  },
  {
    id: 3,
    code: 'C',
    title: 'Station C: Logic Robot Control',
    sub: 'Logical switches and, or, not',
    icon: '🔌',
    introNarration: "Station C, Logic Robot Control. Flip switches to control Byte's robot in real time."
  },
  {
    id: 4,
    code: 'D',
    title: 'Station D: Variable & Assignment Lab',
    sub: 'Variables =, +=, -=, *=, /=',
    icon: '📦',
    introNarration: 'Station D, Variable and Assignment Lab. Watch how variables change step by step.'
  },
  {
    id: 5,
    code: 'E',
    title: 'Station E: Expression & Precedence Lab',
    sub: 'Order of operations & brackets ( )',
    icon: '👑',
    introNarration: 'Station E, Expression and Precedence Lab. Explore Python calculation order and brackets.'
  }
];

const TASK_META = {
  1: [
    {
      id: 1,
      level: 'Activity 1',
      title: '1. Choose Arithmetic Operator',
      narration: 'Move the multiplication block into the empty space so 6 and 4 make 24.',
      hint: '6 times 4 equals 24 — drag or click the * tile!'
    },
    {
      id: 2,
      level: 'Activity 2',
      title: '2. Build an Arithmetic Expression',
      narration: 'Drag number blocks and operators into the builder to make 15.',
      hint: 'Arrange 5, *, and 3 (or 5 * 3) inside the expression builder!'
    },
    {
      id: 3,
      level: 'Activity 3',
      title: '3. Visual 7-Operator Calculator',
      narration: 'Test all seven operators with the calculator, then make remainder 2 using percent.',
      hint: 'Set First = 17, Second = 5, choose %, and click Run Machine (17 % 5 = 2)!'
    }
  ],
  2: [
    {
      id: 1,
      level: 'Activity 1',
      title: '1. Compare Numbers (>, <, ==)',
      narration: 'Adjust the numbers and pick an operator to make a True comparison that opens the gate.',
      hint: 'Change Left A to 9 (or choose < while 4 < 7) so the gate reads True and opens!'
    },
    {
      id: 2,
      level: 'Activity 2',
      title: '2. Test !=, >=, and <=',
      narration: 'Test not equal, greater or equal, and less or equal. Make 7 greater or equal 7 return True.',
      hint: 'Set Left = 7, Right = 7, choose >= (or <=), then click Verify Gate!'
    },
    {
      id: 3,
      level: 'Activity 3',
      title: '3. Predict True or False',
      narration: 'Predict whether each comparison returns True or False before testing the gate.',
      hint: '12 != 5 is True, 9 <= 4 is False, and 8 >= 8 is True!'
    }
  ],
  3: [
    {
      id: 1,
      level: 'Activity 1',
      title: '1. Experiment with and',
      narration: 'Flip both Switch A and Switch B ON so the and gate powers the robot.',
      hint: 'AND needs BOTH Switch A = True AND Switch B = True!'
    },
    {
      id: 2,
      level: 'Activity 2',
      title: '2. Experiment with or',
      narration: 'With the or gate, keep one switch ON and the other OFF to turn the robot ON.',
      hint: 'Turn one switch to True and leave the other False — OR outputs True!'
    },
    {
      id: 3,
      level: 'Activity 3',
      title: '3. Experiment with not',
      narration: 'Set Switch A to False so the not inverter outputs True.',
      hint: 'NOT reverses False into True, waking Byte up!'
    }
  ],
  4: [
    {
      id: 1,
      level: 'Activity 1',
      title: '1. Assign Value to Variable (=)',
      narration: 'Assign 25 to the score variable and watch the animated counter fill.',
      hint: 'Drag or click the 25 block into score = [ ? ], then click Run Assignment!'
    },
    {
      id: 2,
      level: 'Activity 2',
      title: '2. Update Score (+= and -=)',
      narration: 'Use plus equals 5 and minus equals 3 starting from 10 to reach score 12.',
      hint: 'Click score += 5 (10 → 15), then score -= 3 (15 → 12), then click Check Score!'
    },
    {
      id: 3,
      level: 'Activity 3',
      title: '3. Multiply & Divide (*= and /=)',
      narration: 'Experiment with times equals and divide equals starting from 8 to reach 12.',
      hint: 'Click coins *= 3 (8 → 24), then coins /= 2 (24 → 12), then click Check Coins!'
    }
  ],
  5: [
    {
      id: 1,
      level: 'Activity 1',
      title: '1. Build a Multi-Step Expression',
      narration: 'Drag blocks to build a multi-operator expression that equals 14.',
      hint: 'Place 2, +, 3, *, 4 (3 * 4 = 12, then 2 + 12 = 14) and click Evaluate!'
    },
    {
      id: 2,
      level: 'Activity 2',
      title: '2. Compare 5 + 3 * 2 vs (5 + 3) * 2',
      narration: 'Run both expressions side by side, then pick which one gives 16.',
      hint: 'Brackets (5 + 3) * 2 force addition first: 8 * 2 = 16!'
    },
    {
      id: 3,
      level: 'Activity 3',
      title: '3. Arrange Execution Steps in Order',
      narration: 'Arrange the calculation steps in order to solve bracket 6 plus 2 times 3 minus 4.',
      hint: 'Order: 1st Parentheses (6 + 2) = 8 → 2nd Multiply 8 * 3 = 24 → 3rd Subtract 24 - 4 = 20!'
    }
  ]
};

const E3_STEPS = [
  '1st Priority ( ) → 6 + 2 = 8',
  '2nd Priority * → 8 * 3 = 24',
  '3rd Priority - → 24 - 4 = 20'
];

export function SimulatePhase({
  muted,
  stationProgress,
  simulateTaskDone,
  onSaveSimulateTasks,
  onStationComplete,
  addXp,
  onNext,
  onReset
}) {
  const [station, setStation] = useState(1);
  const [taskIdx, setTaskIdx] = useState(0);
  const [taskDone, setTaskDone] = useState(() => ({
    1: simulateTaskDone?.[1] || [Boolean(stationProgress?.[1]), Boolean(stationProgress?.[1]), Boolean(stationProgress?.[1])],
    2: simulateTaskDone?.[2] || [Boolean(stationProgress?.[2]), Boolean(stationProgress?.[2]), Boolean(stationProgress?.[2])],
    3: simulateTaskDone?.[3] || [Boolean(stationProgress?.[3]), Boolean(stationProgress?.[3]), Boolean(stationProgress?.[3])],
    4: simulateTaskDone?.[4] || [Boolean(stationProgress?.[4]), Boolean(stationProgress?.[4]), Boolean(stationProgress?.[4])],
    5: simulateTaskDone?.[5] || [Boolean(stationProgress?.[5]), Boolean(stationProgress?.[5]), Boolean(stationProgress?.[5])]
  }));
  const [missionXp, setMissionXp] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [showCompleteScreen, setShowCompleteScreen] = useState(false);

  const narratedPhaseRef = useRef(false);
  const narratedKeyRef = useRef('');
  const lastStationNarratedRef = useRef(0);

  // Drag token helper
  const [dragToken, setDragToken] = useState(null);

  // ---- STATION A States ----
  const [a1Op, setA1Op] = useState(null);
  const [a2Tokens, setA2Tokens] = useState([]);
  const [a3First, setA3First] = useState(17);
  const [a3Second, setA3Second] = useState(5);
  const [a3Op, setA3Op] = useState('+');
  const [a3Ran, setA3Ran] = useState(false);

  // ---- STATION B States ----
  const [b1Left, setB1Left] = useState(4);
  const [b1Right, setB1Right] = useState(7);
  const [b1Op, setB1Op] = useState('>');
  const [b2Left, setB2Left] = useState(7);
  const [b2Right, setB2Right] = useState(5);
  const [b2Op, setB2Op] = useState('!=');
  const [b3Picks, setB3Picks] = useState({});
  const b3Cards = [
    { id: 'c1', expr: '12 != 5', ans: 'True', why: '12 is NOT equal to 5 → True!' },
    { id: 'c2', expr: '9 <= 4', ans: 'False', why: '9 is NOT less than or equal to 4 → False!' },
    { id: 'c3', expr: '8 >= 8', ans: 'True', why: '8 equals 8, so >= is True!' }
  ];

  // ---- STATION C States ----
  const [c1SwA, setC1SwA] = useState(false);
  const [c1SwB, setC1SwB] = useState(true);
  const [c2SwA, setC2SwA] = useState(false);
  const [c2SwB, setC2SwB] = useState(false);
  const [c3SwA, setC3SwA] = useState(true);

  // ---- STATION D States ----
  const [d1Assigned, setD1Assigned] = useState(null);
  const [d1Counter, setD1Counter] = useState(0);
  const [d2Score, setD2Score] = useState(10);
  const [d2Log, setD2Log] = useState(['score = 10']);
  const [d3Coins, setD3Coins] = useState(8);
  const [d3Log, setD3Log] = useState(['coins = 8']);

  // ---- STATION E States ----
  const [e1Tokens, setE1Tokens] = useState([]);
  const [e2Animating, setE2Animating] = useState(0); // 0=idle, 1=step1, 2=step2 done
  const [e2Pick, setE2Pick] = useState(null);
  const [e3Order, setE3Order] = useState([]);
  const [e3PlayStep, setE3PlayStep] = useState(0);

  // Reset transient feedback/hints when changing station or task
  useEffect(() => {
    setShowHint(false);
    setWrongAttempts(0);
    setFeedback(null);
  }, [station, taskIdx]);

  // Persist individual simulation tasks
  useEffect(() => {
    if (onSaveSimulateTasks) {
      onSaveSimulateTasks(taskDone);
    }
  }, [taskDone, onSaveSimulateTasks]);

  // Automatic Alice Narration (Phase intro + Station intro + Activity instruction)
  useEffect(() => {
    if (muted) {
      narratedPhaseRef.current = false;
      narratedKeyRef.current = '';
      lastStationNarratedRef.current = 0;
      stopNarration();
      return;
    }

    if (showCompleteScreen) {
      const doneKey = 'sim_complete';
      if (narratedKeyRef.current === doneKey) return;
      narratedKeyRef.current = doneKey;
      narrate(
        cheer("Amazing work! You successfully operated the machines, solved expressions, checked logical conditions and executed Python code. You are becoming a real Python programmer!"),
        true
      );
      return;
    }

    const key = `s${station}_t${taskIdx}`;
    if (narratedKeyRef.current === key) return;
    narratedKeyRef.current = key;

    const taskInfo = TASK_META[station][taskIdx];
    const stationInfo = STATIONS[station - 1];
    const segments = [];

    if (!narratedPhaseRef.current) {
      narratedPhaseRef.current = true;
      segments.push(say(PHASE_INTRO_NARRATION));
    }
    if (lastStationNarratedRef.current !== station) {
      lastStationNarratedRef.current = station;
      segments.push(say(stationInfo.introNarration));
    }
    segments.push(ask(taskInfo.narration));
    narrate(segments, true);
  }, [station, taskIdx, muted, showCompleteScreen]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  const isStationUnlocked = (stId) => {
    if (stId === 1) return true;
    return taskDone[stId - 1].every(Boolean);
  };

  const totalTasksCompleted = [1, 2, 3, 4, 5].reduce(
    (sum, s) => sum + taskDone[s].filter(Boolean).length,
    0
  );
  const completedStationsCount = [1, 2, 3, 4, 5].filter(s => taskDone[s].every(Boolean)).length;

  const evalSafeExpr = (tokens) => {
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

  const completeTask = (st, idx, xpGain = 15) => {
    setTaskDone(prev => {
      if (prev[st][idx]) return prev;
      const nextSt = [...prev[st]];
      nextSt[idx] = true;
      const updated = { ...prev, [st]: nextSt };

      setMissionXp(m => m + xpGain);
      if (addXp) addXp(xpGain);

      if (nextSt.every(Boolean)) {
        if (onStationComplete) onStationComplete(st);
        playUnlockSfx();
        try {
          confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
        } catch {}

        const allDone = [1, 2, 3, 4, 5].every(k => updated[k].every(Boolean));
        if (allDone) {
          setTimeout(() => {
            setShowCompleteScreen(true);
            try {
              confetti({ particleCount: 150, spread: 95, origin: { y: 0.55 } });
            } catch {}
          }, 950);
        }
      }
      return updated;
    });
  };

  const failAttempt = (msg) => {
    playErrorSfx();
    setWrongAttempts(c => {
      const next = c + 1;
      if (next >= 1) setShowHint(true);
      return next;
    });
    if (!muted) narrate(instruct("Not quite! Keep going!"), true);
    setFeedback({ success: false, text: msg });
  };

  const resetCurrentExperiment = () => {
    playClickSfx();
    setFeedback(null);
    setWrongAttempts(0);
    setShowHint(false);
    if (station === 1 && taskIdx === 0) setA1Op(null);
    else if (station === 1 && taskIdx === 1) setA2Tokens([]);
    else if (station === 1 && taskIdx === 2) { setA3First(17); setA3Second(5); setA3Op('+'); setA3Ran(false); }
    else if (station === 2 && taskIdx === 0) { setB1Left(4); setB1Right(7); setB1Op('>'); }
    else if (station === 2 && taskIdx === 1) { setB2Left(7); setB2Right(5); setB2Op('!='); }
    else if (station === 2 && taskIdx === 2) setB3Picks({});
    else if (station === 3 && taskIdx === 0) { setC1SwA(false); setC1SwB(true); }
    else if (station === 3 && taskIdx === 1) { setC2SwA(false); setC2SwB(false); }
    else if (station === 3 && taskIdx === 2) setC3SwA(true);
    else if (station === 4 && taskIdx === 0) { setD1Assigned(null); setD1Counter(0); }
    else if (station === 4 && taskIdx === 1) { setD2Score(10); setD2Log(['score = 10']); }
    else if (station === 4 && taskIdx === 2) { setD3Coins(8); setD3Log(['coins = 8']); }
    else if (station === 5 && taskIdx === 0) setE1Tokens([]);
    else if (station === 5 && taskIdx === 1) { setE2Animating(0); setE2Pick(null); }
    else if (station === 5 && taskIdx === 2) { setE3Order([]); setE3PlayStep(0); }
  };

  // Helper computed values for active labs
  const a3Result = (() => {
    if ((a3Op === '/' || a3Op === '//' || a3Op === '%') && a3Second === 0) return 'Err (÷0)';
    if (a3Op === '+') return a3First + a3Second;
    if (a3Op === '-') return a3First - a3Second;
    if (a3Op === '*') return a3First * a3Second;
    if (a3Op === '/') return Number((a3First / a3Second).toFixed(2));
    if (a3Op === '//') return Math.floor(a3First / a3Second);
    if (a3Op === '%') return a3First % a3Second;
    return Math.pow(a3First, Math.min(a3Second, 6));
  })();

  const a3ProcessNote = (() => {
    if (a3Op === '+') return `${a3First} plus ${a3Second} combines to ${a3Result}`;
    if (a3Op === '-') return `${a3First} minus ${a3Second} leaves ${a3Result}`;
    if (a3Op === '*') return `${a3First} groups of ${a3Second} equals ${a3Result}`;
    if (a3Op === '/') return `Normal division / always produces decimal float: ${a3Result}`;
    if (a3Op === '//') return `${a3Second} fits into ${a3First} exactly ${a3Result} whole times`;
    if (a3Op === '%') return `${a3First} divided by ${a3Second} leaves remainder ${a3Result}`;
    return `${a3First} multiplied by itself ${a3Second} times equals ${a3Result}`;
  })();

  const evalCmp = (l, op, r) => {
    if (op === '>') return l > r;
    if (op === '<') return l < r;
    if (op === '==') return l === r;
    if (op === '!=') return l !== r;
    if (op === '>=') return l >= r;
    return l <= r;
  };

  const b1Open = evalCmp(b1Left, b1Op, b1Right);
  const b2Open = evalCmp(b2Left, b2Op, b2Right);

  const currentStationInfo = STATIONS[station - 1];
  const currentTaskInfo = TASK_META[station][taskIdx];

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl lg:max-h-[86vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-5 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto lg:overflow-hidden">
        <div className="w-24 h-1.5 bg-cyan-400 rounded-full mb-2 shadow-[0_0_18px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Header */}
        <div className="w-full flex items-center justify-between mb-2.5 shrink-0 flex-wrap gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl sm:text-3xl">🚀</span>
            <div className="text-left">
              <span className="text-[11px] font-black uppercase tracking-wider text-cyan-300 block">
                Byte&apos;s Python Mission Control
              </span>
              <h2 className="font-display font-900 text-lg sm:text-2xl text-white leading-tight">
                5 Interactive Simulation Stations
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-[#0e0624] border border-amber-400/40 text-amber-300 text-xs font-black px-3 py-1 rounded-full">
              ⚡ +{missionXp} XP
            </span>
            <span className="bg-[#0e0624] border border-yellow-400/40 text-yellow-200 text-xs font-black px-3 py-1 rounded-full">
              ⭐ {completedStationsCount}/5 Stars
            </span>
            <span className="bg-[#0e0624] border border-cyan-400/40 text-cyan-200 text-xs font-black px-3 py-1 rounded-full">
              Tasks: {totalTasksCompleted}/15
            </span>
          </div>
        </div>

        {/* MISSION ACCOMPLISHED SCREEN */}
        {showCompleteScreen ? (
          <div className="flex flex-col items-center justify-center text-center gap-3.5 py-4 my-auto fade-in-up overflow-y-auto">
            <div className="text-5xl sm:text-6xl animate-bounce">🤖🚀🏆</div>
            <h2 className="font-display font-900 text-2xl sm:text-4xl text-amber-300">
              MISSION ACCOMPLISHED, EXPLORER!
            </h2>
            <p className="text-slate-100 text-sm sm:text-base font-bold max-w-2xl">
              Amazing work! You completed all five simulation stations — arithmetic, comparisons, logic gates, variables, and operator precedence! Practice Worlds are now unlocked!
            </p>

            <div className="grid grid-cols-3 gap-3 w-full max-w-lg">
              <div className="bg-[#0e0624] border border-emerald-400/50 rounded-2xl p-3">
                <div className="font-display font-900 text-2xl text-emerald-300">{totalTasksCompleted}/15</div>
                <div className="text-xs font-bold text-slate-300">Activities Done</div>
              </div>
              <div className="bg-[#0e0624] border border-amber-400/50 rounded-2xl p-3">
                <div className="font-display font-900 text-2xl text-amber-300">+{missionXp}</div>
                <div className="text-xs font-bold text-slate-300">XP Earned</div>
              </div>
              <div className="bg-[#0e0624] border border-cyan-400/50 rounded-2xl p-3">
                <div className="font-display font-900 text-2xl text-cyan-300">{completedStationsCount} ⭐</div>
                <div className="text-xs font-bold text-slate-300">Station Stars</div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap justify-center">
              {STATIONS.map(st => (
                <span key={st.id} className="px-3.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-200 text-xs font-black">
                  ✅ Station {st.code}
                </span>
              ))}
            </div>

            <button
              onClick={() => {
                playUnlockSfx();
                onNext();
              }}
              className="btn-gold text-base sm:text-lg px-9 py-3 animate-pulse"
            >
              Go to Practice Phase! 🎮 →
            </button>
          </div>
        ) : (
          /* 2-Column Mission Control Grid */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 w-full items-stretch flex-1 min-h-0 overflow-y-auto md:overflow-hidden">
            {/* LEFT SIDEBAR: 5 Sequential Stations */}
            <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5">
                {STATIONS.map(st => {
                  const unlockedSt = isStationUnlocked(st.id);
                  const doneSt = taskDone[st.id].every(Boolean);
                  const countSt = taskDone[st.id].filter(Boolean).length;

                  return (
                    <button
                      key={st.id}
                      disabled={!unlockedSt}
                      onClick={() => {
                        if (!unlockedSt) return;
                        playClickSfx();
                        setStation(st.id);
                        setTaskIdx(0);
                      }}
                      className={`p-2.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all ${
                        station === st.id
                          ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_16px_rgba(56,189,248,0.4)] cursor-pointer'
                          : unlockedSt
                          ? 'border-purple-500/30 bg-[#13082b]/85 text-slate-200 hover:border-cyan-400/50 cursor-pointer'
                          : 'border-white/10 bg-[#0d0521]/50 text-slate-500 opacity-55 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0 ${
                          station === st.id ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10'
                        }`}>
                          {st.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="font-display font-900 text-xs sm:text-sm leading-tight truncate">{st.title}</p>
                          <p className="text-[11px] font-bold text-slate-300 truncate">{st.sub} ({countSt}/3)</p>
                        </div>
                      </div>
                      <span className="text-base shrink-0 ml-1">
                        {doneSt ? '✅' : unlockedSt ? '🔓' : '🔒'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                disabled={completedStationsCount < 5}
                onClick={() => setShowCompleteScreen(true)}
                className={`font-display font-900 text-xs sm:text-sm py-2.5 px-4 rounded-full transition w-full flex items-center justify-center gap-2 shrink-0 ${
                  completedStationsCount === 5
                    ? 'btn-gold shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 cursor-pointer'
                    : 'bg-white/10 border-2 border-white/15 text-slate-400 cursor-not-allowed'
                }`}
              >
                <span>{completedStationsCount === 5 ? 'View Mission Complete 🏆' : `Complete 5 Stations (${completedStationsCount}/5)`}</span>
              </button>
            </div>

            {/* RIGHT PANEL: Station Workspace + 3 Activities */}
            <div className="md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3.5 sm:p-5 flex flex-col justify-between shadow-inner flex-1 min-h-[360px] md:min-h-0 overflow-visible md:overflow-hidden">
              {/* Activity Tabs + Reset Experiment */}
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2.5 mb-2 shrink-0 flex-wrap">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {TASK_META[station].map((t, idx) => (
                    <button
                      key={t.id}
                      onClick={() => { playClickSfx(); setTaskIdx(idx); }}
                      className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer transition flex items-center gap-1 ${
                        taskIdx === idx
                          ? 'bg-amber-400 text-slate-950 border-white'
                          : taskDone[station][idx]
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-[#0c0520] border-purple-400/35 text-slate-300 hover:border-cyan-400'
                      }`}
                    >
                      <span>{taskDone[station][idx] ? '✓' : `${t.id}.`}</span>
                      <span>{t.level}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={resetCurrentExperiment}
                  className="text-xs font-black text-cyan-300 hover:text-amber-300 bg-[#0c0520] border border-cyan-400/40 px-3 py-1 rounded-full cursor-pointer transition"
                >
                  ↺ Reset Experiment
                </button>
              </div>

              <div className="text-left mb-2 shrink-0">
                <h3 className="font-display font-900 text-base sm:text-xl text-amber-300">
                  {currentStationInfo.icon} Station {currentStationInfo.code} — {currentTaskInfo.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-slate-200">
                  {currentTaskInfo.narration}
                </p>
              </div>

              {/* INTERACTIVE ACTIVITY STAGE */}
              <div className="flex-1 min-h-0 bg-[#1e1342]/95 border-2 border-cyan-400/40 rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-between gap-2.5 overflow-y-auto">
                {/* ==================== STATION A: ARITHMETIC MACHINE ==================== */}
                {station === 1 && taskIdx === 0 && (
                  <>
                    <div className="flex items-center gap-2.5 sm:gap-4 my-auto flex-wrap justify-center">
                      <div className="px-4 sm:px-5 py-2.5 rounded-2xl bg-[#0c0520] border-2 border-purple-400 font-mono font-900 text-2xl sm:text-3xl text-white">6</div>
                      <div
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => {
                          e.preventDefault();
                          if (dragToken) {
                            const op = dragToken;
                            setDragToken(null);
                            playMachineSfx();
                            setA1Op(op);
                            if (op === '*') {
                              playSuccessSfx();
                              if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                              setFeedback({ success: true, text: '⚙️ Machine Solved! 6 * 4 multiplies to 24!' });
                              completeTask(1, 0, 10);
                            } else {
                              const pv = op === '+' ? 10 : op === '-' ? 2 : 1.5;
                              failAttempt(`6 ${op} 4 produces ${pv}, not 24! Retry with another operator.`);
                            }
                          }
                        }}
                        className={`w-16 h-14 rounded-2xl border-2 border-dashed flex items-center justify-center font-mono font-900 text-2xl sm:text-3xl transition-all ${
                          a1Op === '*' ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 scale-110' : 'bg-[#0c0520] border-amber-400 text-amber-300'
                        }`}
                      >
                        {a1Op || '?'}
                      </div>
                      <div className="px-4 sm:px-5 py-2.5 rounded-2xl bg-[#0c0520] border-2 border-purple-400 font-mono font-900 text-2xl sm:text-3xl text-white">4</div>
                      <span className="font-mono font-900 text-2xl sm:text-3xl text-cyan-300">=</span>
                      <div className="px-4 sm:px-5 py-2.5 rounded-2xl bg-amber-400/20 border-2 border-amber-400 font-mono font-900 text-2xl sm:text-3xl text-amber-300">24</div>
                    </div>

                    {a1Op && (
                      <div className="text-xs font-mono font-bold text-cyan-200 bg-[#0c0520] px-4 py-1.5 rounded-xl border border-cyan-400/35">
                        Process: 6 {a1Op} 4 → {a1Op === '+' ? 10 : a1Op === '-' ? 2 : a1Op === '*' ? 24 : 1.5}
                      </div>
                    )}

                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      {['+', '-', '*', '/'].map(op => (
                        <button
                          key={op}
                          draggable
                          onDragStart={() => setDragToken(op)}
                          onClick={() => {
                            playMachineSfx();
                            setA1Op(op);
                            if (op === '*') {
                              playSuccessSfx();
                              if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                              setFeedback({ success: true, text: '⚙️ Machine Solved! 6 * 4 multiplies to 24!' });
                              completeTask(1, 0, 10);
                            } else {
                              const pv = op === '+' ? 10 : op === '-' ? 2 : 1.5;
                              failAttempt(`6 ${op} 4 produces ${pv}, not 24! Try * to multiply.`);
                            }
                          }}
                          className={`w-14 h-12 rounded-2xl font-mono font-900 text-2xl border-2 cursor-grab transition ${
                            a1Op === op
                              ? op === '*' ? 'bg-emerald-500 border-emerald-200 text-white' : 'bg-rose-600 border-rose-300 text-white'
                              : 'bg-[#14082c] border-cyan-400/50 text-cyan-200 hover:border-amber-400 hover:scale-105'
                          }`}
                        >
                          {op}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {station === 1 && taskIdx === 1 && (
                  <>
                    <div
                      onDragOver={e => e.preventDefault()}
                      onDrop={e => {
                        e.preventDefault();
                        if (dragToken) {
                          playClickSfx();
                          setA2Tokens(prev => [...prev, dragToken]);
                          setDragToken(null);
                        }
                      }}
                      className="w-full min-h-[58px] bg-[#0c0520] border-2 border-dashed border-cyan-400/60 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 flex-wrap"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        {a2Tokens.length === 0 ? (
                          <span className="text-slate-400 font-mono text-sm">Drag or click blocks to build 5 * 3...</span>
                        ) : (
                          a2Tokens.map((t, i) => (
                            <button
                              key={`${t}-${i}`}
                              onClick={() => { playClickSfx(); setA2Tokens(prev => prev.filter((_, x) => x !== i)); }}
                              className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border-2 border-cyan-400 font-mono font-900 text-xl text-white cursor-pointer"
                            >
                              {t}
                            </button>
                          ))
                        )}
                      </div>
                      <span className="font-mono font-900 text-xl text-amber-300">
                        = {evalSafeExpr(a2Tokens) ?? '?'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap justify-center my-auto">
                      {['5', '3', '2', '*', '+', '-'].map((blk, i) => (
                        <button
                          key={`${blk}-${i}`}
                          draggable
                          onDragStart={() => setDragToken(blk)}
                          onClick={() => { playClickSfx(); setA2Tokens(prev => [...prev, blk]); }}
                          className="min-w-[52px] h-12 px-4 rounded-xl bg-[#14082c] border-2 border-purple-400/60 hover:border-amber-400 font-mono font-900 text-xl text-white cursor-grab"
                        >
                          {blk}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        playMachineSfx();
                        const val = evalSafeExpr(a2Tokens);
                        const hasOp = a2Tokens.some(t => ['*', '+', '-'].includes(t));
                        if (val === 15 && hasOp) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: `🎉 Great expression! ${a2Tokens.join(' ')} = 15!` });
                          completeTask(1, 1, 15);
                        } else {
                          failAttempt(val !== null ? `${a2Tokens.join(' ')} evaluates to ${val}, not 15!` : 'Arrange a valid expression like 5 * 3!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Evaluate Expression (Target: 15)
                    </button>
                  </>
                )}

                {station === 1 && taskIdx === 2 && (
                  <>
                    <div className="flex items-center gap-4 flex-wrap justify-center w-full bg-[#0c0520] p-3 rounded-2xl border border-purple-400/35">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-purple-300">1st:</span>
                        <button onClick={() => { playClickSfx(); setA3First(n => Math.max(0, n - 1)); }} className="w-8 h-8 rounded-lg bg-white/10 text-white font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-cyan-300 w-10 text-center">{a3First}</span>
                        <button onClick={() => { playClickSfx(); setA3First(n => Math.min(50, n + 1)); }} className="w-8 h-8 rounded-lg bg-white/10 text-white font-black cursor-pointer">+</button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-purple-300">2nd:</span>
                        <button onClick={() => { playClickSfx(); setA3Second(n => Math.max(1, n - 1)); }} className="w-8 h-8 rounded-lg bg-white/10 text-white font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-amber-300 w-10 text-center">{a3Second}</span>
                        <button onClick={() => { playClickSfx(); setA3Second(n => Math.min(20, n + 1)); }} className="w-8 h-8 rounded-lg bg-white/10 text-white font-black cursor-pointer">+</button>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap justify-center">
                      {['+', '-', '*', '/', '//', '%', '**'].map(op => (
                        <button
                          key={op}
                          onClick={() => { playMachineSfx(); setA3Op(op); setA3Ran(true); }}
                          className={`px-3.5 py-2 rounded-xl font-mono font-900 text-base cursor-pointer border-2 transition ${
                            a3Op === op ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                          }`}
                        >
                          {op}
                        </button>
                      ))}
                    </div>

                    <div className="w-full bg-[#0c0520] border border-cyan-400/40 rounded-2xl p-3 flex flex-col items-center gap-1">
                      <code className="font-mono font-900 text-xl sm:text-2xl text-white">
                        {a3First} <span className="text-amber-300">{a3Op}</span> {a3Second} = <span className="text-emerald-300">{a3Result}</span>
                      </code>
                      <span className="text-xs font-bold text-cyan-200">{a3ProcessNote}</span>
                    </div>

                    <button
                      onClick={() => {
                        playRunSfx();
                        setA3Ran(true);
                        if (a3Op === '%' && a3Result === 2) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: `⚡ Modulo mastered! ${a3First} % ${a3Second} = 2 remainder!` });
                          completeTask(1, 2, 20);
                        } else {
                          failAttempt(`${a3First} ${a3Op} ${a3Second} = ${a3Result}. Try getting remainder 2 with % (e.g. 17 % 5)!`);
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify Challenge (Remainder 2 with %)
                    </button>
                  </>
                )}

                {/* ==================== STATION B: COMPARISON GATE ==================== */}
                {station === 2 && taskIdx === 0 && (
                  <>
                    <div className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center">
                      <div className="bg-[#0c0520] border border-purple-400/45 rounded-2xl p-2.5 flex items-center gap-2">
                        <button onClick={() => { playClickSfx(); setB1Left(n => n - 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-white w-8 text-center">{b1Left}</span>
                        <button onClick={() => { playClickSfx(); setB1Left(n => n + 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">+</button>
                      </div>

                      <div className="flex gap-1.5">
                        {['>', '<', '=='].map(op => (
                          <button
                            key={op}
                            onClick={() => {
                              setB1Op(op);
                              playGateSfx(evalCmp(b1Left, op, b1Right));
                            }}
                            className={`px-3.5 py-2 rounded-xl font-mono font-900 text-lg border-2 cursor-pointer ${
                              b1Op === op ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                            }`}
                          >
                            {op}
                          </button>
                        ))}
                      </div>

                      <div className="bg-[#0c0520] border border-purple-400/45 rounded-2xl p-2.5 flex items-center gap-2">
                        <button onClick={() => { playClickSfx(); setB1Right(n => n - 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-white w-8 text-center">{b1Right}</span>
                        <button onClick={() => { playClickSfx(); setB1Right(n => n + 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">+</button>
                      </div>
                    </div>

                    <div className={`w-full max-w-md rounded-2xl border-2 p-3 text-center transition-all ${
                      b1Open ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'
                    }`}>
                      <div className="font-mono font-900 text-xl">
                        {b1Left} {b1Op} {b1Right} → {b1Open ? 'True • 🚪 GATE OPEN' : 'False • 🔒 GATE CLOSED'}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playGateSfx(b1Open);
                        if (b1Open) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: `🚪 Gate Opened! ${b1Left} ${b1Op} ${b1Right} returned True!` });
                          completeTask(2, 0, 10);
                        } else {
                          failAttempt(`${b1Left} ${b1Op} ${b1Right} is False so the gate stayed closed! Change numbers or pick <.`);
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Test &amp; Open Gate
                    </button>
                  </>
                )}

                {station === 2 && taskIdx === 1 && (
                  <>
                    <div className="flex items-center gap-3 sm:gap-5 flex-wrap justify-center">
                      <div className="bg-[#0c0520] border border-purple-400/45 rounded-2xl p-2.5 flex items-center gap-2">
                        <span className="text-xs font-black text-purple-300">L:</span>
                        <button onClick={() => { playClickSfx(); setB2Left(n => n - 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-white w-8 text-center">{b2Left}</span>
                        <button onClick={() => { playClickSfx(); setB2Left(n => n + 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">+</button>
                      </div>

                      <div className="flex gap-1.5">
                        {['!=', '>=', '<='].map(op => (
                          <button
                            key={op}
                            onClick={() => {
                              setB2Op(op);
                              playGateSfx(evalCmp(b2Left, op, b2Right));
                            }}
                            className={`px-3.5 py-2 rounded-xl font-mono font-900 text-lg border-2 cursor-pointer ${
                              b2Op === op ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                            }`}
                          >
                            {op}
                          </button>
                        ))}
                      </div>

                      <div className="bg-[#0c0520] border border-purple-400/45 rounded-2xl p-2.5 flex items-center gap-2">
                        <span className="text-xs font-black text-purple-300">R:</span>
                        <button onClick={() => { playClickSfx(); setB2Right(n => n - 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">-</button>
                        <span className="font-mono font-900 text-2xl text-white w-8 text-center">{b2Right}</span>
                        <button onClick={() => { playClickSfx(); setB2Right(n => n + 1); }} className="w-8 h-8 rounded-lg bg-white/10 font-black cursor-pointer">+</button>
                      </div>
                    </div>

                    <div className={`w-full max-w-md rounded-2xl border-2 p-3 text-center ${
                      b2Open ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/20 border-rose-400 text-rose-200'
                    }`}>
                      <div className="font-mono font-900 text-xl">
                        {b2Left} {b2Op} {b2Right} → {b2Open ? 'True • 🚪 GATE OPEN' : 'False • 🔒 GATE CLOSED'}
                      </div>
                      <div className="text-[11px] mt-0.5">
                        {b2Op === '!=' && 'Checks if Left and Right are DIFFERENT.'}
                        {b2Op === '>=' && 'True if Left is GREATER THAN OR EQUAL TO Right.'}
                        {b2Op === '<=' && 'True if Left is LESS THAN OR EQUAL TO Right.'}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playGateSfx(b2Open);
                        if (b2Left === 7 && b2Right === 7 && b2Op === '>=' && b2Open) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '🚪 Verified! 7 >= 7 is True because both values are equal!' });
                          completeTask(2, 1, 15);
                        } else {
                          failAttempt('Set Left = 7, Right = 7, pick >=, then click Verify!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify 7 &gt;= 7
                    </button>
                  </>
                )}

                {station === 2 && taskIdx === 2 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full">
                      {b3Cards.map(card => {
                        const picked = b3Picks[card.id];
                        const isRight = picked === card.ans;
                        return (
                          <div key={card.id} className="bg-[#0c0520] border-2 border-purple-400/40 rounded-2xl p-3 flex flex-col items-center gap-2">
                            <code className="font-mono font-900 text-lg text-amber-300">{card.expr}</code>
                            <div className="flex gap-2 w-full">
                              {['True', 'False'].map(v => (
                                <button
                                  key={v}
                                  onClick={() => {
                                    playGateSfx(v === 'True');
                                    setB3Picks(prev => ({ ...prev, [card.id]: v }));
                                  }}
                                  className={`flex-1 py-1.5 rounded-xl font-mono font-900 text-xs border cursor-pointer ${
                                    picked === v
                                      ? v === 'True' ? 'bg-emerald-500 text-slate-950 border-white' : 'bg-rose-500 text-white border-white'
                                      : 'bg-[#14082c] text-slate-200 border-white/20'
                                  }`}
                                >
                                  {v}
                                </button>
                              ))}
                            </div>
                            {picked && (
                              <span className={`text-[11px] font-bold ${isRight ? 'text-emerald-300' : 'text-rose-300'}`}>
                                {isRight ? `✓ ${card.why}` : 'Try the other button!'}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => {
                        if (b3Cards.every(c => b3Picks[c.id] === c.ans)) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '🛡️ All 3 comparison predictions passed!' });
                          completeTask(2, 2, 20);
                        } else {
                          failAttempt('Check each expression: 12 != 5 is True, 9 <= 4 is False, 8 >= 8 is True!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Check All 3 Predictions
                    </button>
                  </>
                )}

                {/* ==================== STATION C: LOGIC ROBOT CONTROL ==================== */}
                {station === 3 && taskIdx === 0 && (
                  <>
                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      <button
                        onClick={() => { playSwitchSfx(); setC1SwA(v => !v); }}
                        className={`px-5 py-3 rounded-2xl font-mono font-900 text-sm border-2 cursor-pointer transition ${
                          c1SwA ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105' : 'bg-rose-950/60 border-rose-400/60 text-rose-200'
                        }`}
                      >
                        Switch A: {c1SwA ? 'ON (True)' : 'OFF (False)'}
                      </button>
                      <span className="px-3 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-mono font-900 text-base">and</span>
                      <button
                        onClick={() => { playSwitchSfx(); setC1SwB(v => !v); }}
                        className={`px-5 py-3 rounded-2xl font-mono font-900 text-sm border-2 cursor-pointer transition ${
                          c1SwB ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105' : 'bg-rose-950/60 border-rose-400/60 text-rose-200'
                        }`}
                      >
                        Switch B: {c1SwB ? 'ON (True)' : 'OFF (False)'}
                      </button>
                    </div>

                    <div className={`w-full max-w-md rounded-2xl border-2 p-3.5 text-center transition-all ${
                      c1SwA && c1SwB ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                    }`}>
                      <div className="text-3xl mb-1">{c1SwA && c1SwB ? '🤖💡⚡' : '🤖💤'}</div>
                      <code className="font-mono font-900 text-base sm:text-lg">
                        {String(c1SwA)} and {String(c1SwB)} → {String(c1SwA && c1SwB)}
                      </code>
                      <div className="text-xs mt-0.5">AND outputs True ONLY when BOTH switches are True!</div>
                    </div>

                    <button
                      onClick={() => {
                        if (c1SwA && c1SwB) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '🔌 Both switches ON! True and True = True!' });
                          completeTask(3, 0, 10);
                        } else {
                          failAttempt('Flip BOTH Switch A and Switch B to ON (True) to power the AND robot!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify AND Gate
                    </button>
                  </>
                )}

                {station === 3 && taskIdx === 1 && (
                  <>
                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      <button
                        onClick={() => { playSwitchSfx(); setC2SwA(v => !v); }}
                        className={`px-5 py-3 rounded-2xl font-mono font-900 text-sm border-2 cursor-pointer transition ${
                          c2SwA ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105' : 'bg-rose-950/60 border-rose-400/60 text-rose-200'
                        }`}
                      >
                        Solar A: {c2SwA ? 'ON (True)' : 'OFF (False)'}
                      </button>
                      <span className="px-3.5 py-1.5 rounded-xl bg-cyan-400 text-slate-950 font-mono font-900 text-base">or</span>
                      <button
                        onClick={() => { playSwitchSfx(); setC2SwB(v => !v); }}
                        className={`px-5 py-3 rounded-2xl font-mono font-900 text-sm border-2 cursor-pointer transition ${
                          c2SwB ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105' : 'bg-rose-950/60 border-rose-400/60 text-rose-200'
                        }`}
                      >
                        Backup B: {c2SwB ? 'ON (True)' : 'OFF (False)'}
                      </button>
                    </div>

                    <div className={`w-full max-w-md rounded-2xl border-2 p-3.5 text-center ${
                      c2SwA || c2SwB ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                    }`}>
                      <div className="text-3xl mb-1">{c2SwA || c2SwB ? '🤖💡⚡' : '🤖💤'}</div>
                      <code className="font-mono font-900 text-base sm:text-lg">
                        {String(c2SwA)} or {String(c2SwB)} → {String(c2SwA || c2SwB)}
                      </code>
                      <div className="text-xs mt-0.5">OR needs at least ONE True switch!</div>
                    </div>

                    <button
                      onClick={() => {
                        if ((c2SwA || c2SwB) && !(c2SwA && c2SwB)) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '🔌 Awesome! With OR, even a single True switch powers the robot!' });
                          completeTask(3, 1, 15);
                        } else {
                          failAttempt('Turn exactly ONE switch ON and leave the other OFF to prove how OR works!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify OR Gate
                    </button>
                  </>
                )}

                {station === 3 && taskIdx === 2 && (
                  <>
                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      <span className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-mono font-900 text-lg">not</span>
                      <button
                        onClick={() => { playSwitchSfx(); setC3SwA(v => !v); }}
                        className={`px-5 py-3 rounded-2xl font-mono font-900 text-sm border-2 cursor-pointer transition ${
                          c3SwA ? 'bg-rose-950/60 border-rose-400 text-rose-200' : 'bg-emerald-500/25 border-emerald-400 text-emerald-200 scale-105'
                        }`}
                      >
                        Sleep Switch A: {c3SwA ? 'True' : 'False'}
                      </button>
                    </div>

                    <div className={`w-full max-w-md rounded-2xl border-2 p-3.5 text-center ${
                      !c3SwA ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200' : 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                    }`}>
                      <div className="text-3xl mb-1">{!c3SwA ? '🤖✨ (Awake!)' : '🤖💤 (Sleeping)'}</div>
                      <code className="font-mono font-900 text-base sm:text-lg">
                        not ({c3SwA ? 'True' : 'False'}) → {!c3SwA ? 'True' : 'False'}
                      </code>
                      <div className="text-xs mt-0.5">NOT flips True ↔ False!</div>
                    </div>

                    <button
                      onClick={() => {
                        if (!c3SwA) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '🔌 NOT inverted False into True and woke Byte!' });
                          completeTask(3, 2, 20);
                        } else {
                          failAttempt('Toggle Switch A to False so "not False" flips to True!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify NOT Inverter
                    </button>
                  </>
                )}

                {/* ==================== STATION D: VARIABLE & ASSIGNMENT LAB ==================== */}
                {station === 4 && taskIdx === 0 && (
                  <>
                    <div className="flex items-center gap-4 flex-wrap justify-center">
                      <div className="bg-[#0c0520] border-2 border-purple-400 rounded-2xl px-5 py-3 font-mono font-900 text-xl sm:text-2xl text-white flex items-center gap-2">
                        <span>score =</span>
                        <div
                          onDragOver={e => e.preventDefault()}
                          onDrop={e => {
                            e.preventDefault();
                            if (dragToken !== null) {
                              playMachineSfx();
                              const val = Number(dragToken);
                              setD1Assigned(val);
                              setD1Counter(val);
                              setDragToken(null);
                            }
                          }}
                          className="w-16 h-11 rounded-xl border-2 border-dashed border-amber-400 bg-[#1a0e42] flex items-center justify-center text-amber-300"
                        >
                          {d1Assigned ?? '?'}
                        </div>
                      </div>

                      <div className="bg-emerald-950/50 border-2 border-emerald-400/60 rounded-2xl px-5 py-2.5 text-center transition-all">
                        <span className="text-[10px] font-black uppercase text-emerald-300 block">Variable Box</span>
                        <span className="font-mono font-900 text-3xl text-emerald-300 tabular-nums">{d1Counter}</span>
                      </div>
                    </div>

                    <div className="flex gap-2.5 flex-wrap justify-center">
                      {[5, 15, 25, 40].map(val => (
                        <button
                          key={val}
                          draggable
                          onDragStart={() => setDragToken(String(val))}
                          onClick={() => {
                            playMachineSfx();
                            setD1Assigned(val);
                            setD1Counter(val);
                          }}
                          className={`px-5 py-2.5 rounded-xl font-mono font-900 text-lg border-2 cursor-grab ${
                            d1Assigned === val ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-200 border-purple-400/50'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        if (d1Assigned === 25) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '📦 Assigned! score now holds the value 25!' });
                          completeTask(4, 0, 10);
                        } else {
                          failAttempt('Drag or click 25 to run score = 25!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Verify score = 25
                    </button>
                  </>
                )}

                {station === 4 && taskIdx === 1 && (
                  <>
                    <div className="flex items-center gap-4 flex-wrap justify-center">
                      <div className="bg-[#0c0520] border-2 border-cyan-400 rounded-2xl px-6 py-3 text-center">
                        <span className="text-[10px] font-black uppercase text-cyan-300 block">Live Variable Counter</span>
                        <span className="font-mono font-900 text-3xl sm:text-4xl text-amber-300 tabular-nums">score = {d2Score}</span>
                      </div>
                      <pre className="bg-[#090418] border border-purple-400/35 rounded-xl px-4 py-2 font-mono text-xs text-emerald-300 max-h-24 overflow-y-auto text-left">
                        {d2Log.join('\n')}
                      </pre>
                    </div>

                    <div className="flex gap-3 flex-wrap justify-center">
                      <button
                        onClick={() => {
                          playMachineSfx();
                          setD2Score(s => s + 5);
                          setD2Log(l => [...l, 'score += 5']);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border-2 border-emerald-400 font-mono font-900 text-base text-emerald-200 cursor-pointer"
                      >
                        score += 5
                      </button>
                      <button
                        onClick={() => {
                          playMachineSfx();
                          setD2Score(s => s - 3);
                          setD2Log(l => [...l, 'score -= 3']);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border-2 border-rose-400 font-mono font-900 text-base text-rose-200 cursor-pointer"
                      >
                        score -= 3
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        if (d2Score === 12) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '📦 Awesome! 10 += 5 makes 15, then 15 -= 3 makes 12!' });
                          completeTask(4, 1, 15);
                        } else {
                          failAttempt(`score is currently ${d2Score}. Start at 10, click += 5 and -= 3 to hit 12!`);
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Check Score (Target: 12)
                    </button>
                  </>
                )}

                {station === 4 && taskIdx === 2 && (
                  <>
                    <div className="flex items-center gap-4 flex-wrap justify-center">
                      <div className="bg-[#0c0520] border-2 border-amber-400 rounded-2xl px-6 py-3 text-center">
                        <span className="text-[10px] font-black uppercase text-amber-300 block">Coins Counter</span>
                        <span className="font-mono font-900 text-3xl sm:text-4xl text-cyan-300 tabular-nums">coins = {d3Coins}</span>
                      </div>
                      <pre className="bg-[#090418] border border-purple-400/35 rounded-xl px-4 py-2 font-mono text-xs text-emerald-300 max-h-24 overflow-y-auto text-left">
                        {d3Log.join('\n')}
                      </pre>
                    </div>

                    <div className="flex gap-3 flex-wrap justify-center">
                      <button
                        onClick={() => {
                          playMachineSfx();
                          setD3Coins(c => Number((c * 3).toFixed(2)));
                          setD3Log(l => [...l, 'coins *= 3']);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border-2 border-amber-400 font-mono font-900 text-sm text-amber-200 cursor-pointer"
                      >
                        coins *= 3
                      </button>
                      <button
                        onClick={() => {
                          playMachineSfx();
                          setD3Coins(c => Number((c / 2).toFixed(2)));
                          setD3Log(l => [...l, 'coins /= 2']);
                        }}
                        className="px-4 py-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/35 border-2 border-cyan-400 font-mono font-900 text-sm text-cyan-200 cursor-pointer"
                      >
                        coins /= 2
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        if (d3Coins === 12) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: '📦 Great math! 8 *= 3 gives 24, then 24 /= 2 gives 12!' });
                          completeTask(4, 2, 20);
                        } else {
                          failAttempt(`coins is ${d3Coins}. Reset if needed, then click coins *= 3 and coins /= 2 to reach 12!`);
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Check Coins (Target: 12)
                    </button>
                  </>
                )}

                {/* ==================== STATION E: EXPRESSION & PRECEDENCE LAB ==================== */}
                {station === 5 && taskIdx === 0 && (
                  <>
                    <div
                      onDragOver={e => e.preventDefault()}
                      onDrop={e => {
                        e.preventDefault();
                        if (dragToken) {
                          playClickSfx();
                          setE1Tokens(prev => [...prev, dragToken]);
                          setDragToken(null);
                        }
                      }}
                      className="w-full min-h-[58px] bg-[#0c0520] border-2 border-dashed border-cyan-400/60 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 flex-wrap"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        {e1Tokens.length === 0 ? (
                          <span className="text-slate-400 font-mono text-sm">Drag or click 2, +, 3, *, 4 here...</span>
                        ) : (
                          e1Tokens.map((t, i) => (
                            <button
                              key={`${t}-${i}`}
                              onClick={() => { playClickSfx(); setE1Tokens(prev => prev.filter((_, x) => x !== i)); }}
                              className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border-2 border-cyan-400 font-mono font-900 text-xl text-white cursor-pointer"
                            >
                              {t}
                            </button>
                          ))
                        )}
                      </div>
                      <span className="font-mono font-900 text-xl text-amber-300">
                        = {evalSafeExpr(e1Tokens) ?? '?'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap justify-center">
                      {['2', '3', '4', '+', '*'].map((blk, i) => (
                        <button
                          key={`${blk}-${i}`}
                          draggable
                          onDragStart={() => setDragToken(blk)}
                          onClick={() => { playClickSfx(); setE1Tokens(prev => [...prev, blk]); }}
                          className="min-w-[48px] h-11 px-4 rounded-xl bg-[#14082c] border-2 border-purple-400/60 hover:border-amber-400 font-mono font-900 text-xl text-white cursor-grab"
                        >
                          {blk}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        playMachineSfx();
                        const val = evalSafeExpr(e1Tokens);
                        const hasPlus = e1Tokens.includes('+');
                        const hasMul = e1Tokens.includes('*');
                        if (val === 14 && hasPlus && hasMul) {
                          playSuccessSfx();
                          if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                          setFeedback({ success: true, text: `👑 Excellent! ${e1Tokens.join(' ')} solved 3 * 4 = 12 first, then 2 + 12 = 14!` });
                          completeTask(5, 0, 10);
                        } else {
                          failAttempt('Use both + and * with 2, 3, 4 so the expression equals 14 (2 + 3 * 4)!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Evaluate Multi-Step Expression (Target: 14)
                    </button>
                  </>
                )}

                {station === 5 && taskIdx === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                      <div className="bg-[#0c0520] border-2 border-purple-400/50 rounded-2xl p-3 text-center">
                        <div className="text-[11px] font-black uppercase text-purple-300 mb-1">No Brackets</div>
                        <div className="font-mono font-900 text-xl sm:text-2xl text-white">5 + 3 * 2</div>
                        <div className="text-xs font-mono text-amber-300 mt-1">
                          {e2Animating === 0 && 'Ready to trace...'}
                          {e2Animating === 1 && 'Step 1: 3 * 2 = 6'}
                          {e2Animating === 2 && 'Step 2: 5 + 6 = 11'}
                        </div>
                      </div>
                      <div className="bg-[#0c0520] border-2 border-cyan-400/60 rounded-2xl p-3 text-center">
                        <div className="text-[11px] font-black uppercase text-cyan-300 mb-1">With Brackets ( )</div>
                        <div className="font-mono font-900 text-xl sm:text-2xl text-white">(5 + 3) * 2</div>
                        <div className="text-xs font-mono text-emerald-300 mt-1">
                          {e2Animating === 0 && 'Ready to trace...'}
                          {e2Animating === 1 && 'Step 1: (5 + 3) = 8'}
                          {e2Animating === 2 && 'Step 2: 8 * 2 = 16'}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playRunSfx();
                        setE2Animating(1);
                        setTimeout(() => { playMachineSfx(); setE2Animating(2); }, 700);
                      }}
                      className="btn-secondary text-xs px-5 py-1.5"
                    >
                      ⚡ Run Side-by-Side Comparison
                    </button>

                    <div className="flex items-center gap-3 flex-wrap justify-center">
                      <span className="text-xs font-bold text-slate-200">Which equals 16?</span>
                      {['5 + 3 * 2', '(5 + 3) * 2'].map(expr => (
                        <button
                          key={expr}
                          onClick={() => {
                            playClickSfx();
                            setE2Pick(expr);
                            if (expr === '(5 + 3) * 2') {
                              playSuccessSfx();
                              if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                              setFeedback({ success: true, text: '👑 Brackets ( ) always run first: (5 + 3) = 8, then 8 * 2 = 16!' });
                              completeTask(5, 1, 15);
                            } else {
                              failAttempt('5 + 3 * 2 multiplies 3 * 2 = 6 first to give 11! Pick (5 + 3) * 2 for 16.');
                            }
                          }}
                          className={`px-4 py-2 rounded-xl font-mono font-900 text-sm border-2 cursor-pointer ${
                            e2Pick === expr ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-200 border-purple-400/50'
                          }`}
                        >
                          {expr}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {station === 5 && taskIdx === 2 && (
                  <>
                    <code className="bg-[#0c0520] border border-amber-400/50 rounded-xl px-5 py-1.5 font-mono font-900 text-xl sm:text-2xl text-amber-300">
                      (6 + 2) * 3 - 4
                    </code>

                    <div className="w-full min-h-[70px] bg-[#0c0520] border-2 border-dashed border-cyan-400/60 rounded-2xl p-2 flex flex-col gap-1">
                      {e3Order.length === 0 ? (
                        <span className="text-slate-400 text-xs font-mono my-auto">Click the 3 steps below in exact Python order (1st → 2nd → 3rd)...</span>
                      ) : (
                        e3Order.map((st, idx) => (
                          <button
                            key={st}
                            onClick={() => { playClickSfx(); setE3Order(prev => prev.filter((_, i) => i !== idx)); }}
                            className={`px-3 py-1 rounded-xl border font-mono text-xs text-left cursor-pointer ${
                              e3PlayStep > idx ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200' : 'bg-cyan-500/20 border-cyan-400 text-white'
                            }`}
                          >
                            Slot {idx + 1}: {st}
                          </button>
                        ))
                      )}
                    </div>

                    <div className="flex gap-2 flex-wrap justify-center">
                      {[E3_STEPS[1], E3_STEPS[2], E3_STEPS[0]].map(st => {
                        const used = e3Order.includes(st);
                        return (
                          <button
                            key={st}
                            disabled={used}
                            onClick={() => { playClickSfx(); setE3Order(prev => [...prev, st]); }}
                            className="px-3 py-1.5 rounded-xl bg-[#14082c] border border-purple-400/50 hover:border-amber-400 font-mono text-xs text-cyan-200 cursor-pointer disabled:opacity-30"
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => {
                        if (e3Order.length < 3) {
                          failAttempt('Place all 3 calculation steps into the slots first!');
                          return;
                        }
                        if (e3Order.join('|') === E3_STEPS.join('|')) {
                          playRunSfx();
                          setE3PlayStep(1);
                          setTimeout(() => setE3PlayStep(2), 450);
                          setTimeout(() => {
                            setE3PlayStep(3);
                            playSuccessSfx();
                            if (!muted) narrate(cheer('Correct! Awesome Python skills!'), true);
                            setFeedback({ success: true, text: '👑 Perfect Order! 8 → 24 → 20!' });
                            completeTask(5, 2, 20);
                          }, 900);
                        } else {
                          failAttempt('Not quite that order! Brackets ( ) come 1st, Multiply * comes 2nd, Subtract - comes 3rd!');
                        }
                      }}
                      className="btn-gold text-xs sm:text-sm px-6 py-2"
                    >
                      ▶ Animate &amp; Verify Order
                    </button>
                  </>
                )}

                {/* Hint & Feedback Bar */}
                <div className="w-full flex flex-col items-center gap-1 shrink-0">
                  <button
                    onClick={() => { playClickSfx(); setShowHint(h => !h); }}
                    className="bg-purple-900/80 hover:bg-purple-800 border border-purple-400/50 text-purple-200 font-display font-900 text-xs px-3.5 py-1 rounded-xl cursor-pointer"
                  >
                    💡 {showHint ? 'Hide Hint' : 'Hint'}
                  </button>

                  {showHint && (
                    <div className="p-2 bg-amber-950/90 border border-amber-400/50 text-amber-200 rounded-xl text-xs font-bold w-full text-center fade-in-up">
                      💡 {currentTaskInfo.hint}
                    </div>
                  )}

                  {feedback && (
                    <div className={`p-2 rounded-xl text-xs font-900 w-full text-center ${
                      feedback.success ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-400/60' : 'bg-rose-950/90 text-rose-300 border border-rose-400/60'
                    }`}>
                      {feedback.text}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Navigation */}
              <div className="flex items-center justify-between gap-2 border-t border-white/15 pt-2.5 mt-2 shrink-0 flex-wrap">
                <button
                  onClick={() => {
                    playClickSfx();
                    if (taskIdx > 0) setTaskIdx(i => i - 1);
                    else if (station > 1) { setStation(s => s - 1); setTaskIdx(2); }
                  }}
                  disabled={station === 1 && taskIdx === 0}
                  className="btn-secondary text-xs sm:text-sm px-3.5 sm:px-5 py-2 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  ← Previous Activity
                </button>

                <button
                  onClick={() => {
                    playClickSfx();
                    if (taskIdx < 2) {
                      setTaskIdx(i => i + 1);
                    } else if (station < 5 && isStationUnlocked(station + 1)) {
                      setStation(s => s + 1);
                      setTaskIdx(0);
                    } else if (completedStationsCount === 5) {
                      setShowCompleteScreen(true);
                    }
                  }}
                  disabled={taskIdx === 2 && (station === 5 ? completedStationsCount < 5 : !isStationUnlocked(station + 1))}
                  className="btn-gold text-xs sm:text-sm px-4 sm:px-6 py-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {taskIdx === 2 && station === 5 ? 'Complete Mission 🏆' : 'Next Activity →'}
                </button>
              </div>
            </div>
          </div>
        )}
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
