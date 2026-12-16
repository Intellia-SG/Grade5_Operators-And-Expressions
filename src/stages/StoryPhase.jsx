import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate, stopNarration } from '../audio.js';
import { getStoryNarration } from '../narration.js';
import { playClickSfx, playRunSfx, playSuccessSfx, playUnlockSfx } from '../soundEffects.js';

const STORY_SCENES = [
  {
    id: 1,
    short: "1. Language",
    image: "/assets/images/slide1.jpg",
    imageAlt: "Byte beside a glowing computer screen waking up a carnival helper robot",
    title: "Scene 1 – The Robot Language Mystery",
    body: "Byte discovers that robots need instructions to perform tasks. Python is a programming language that helps humans communicate instructions to computers. Python follows the exact instructions written by us!",
    code: 'print("Hello, Explorer!")',
    concept: "Python = A language to give clear instructions to computers.",
    dialogue: "Look! When we give Python a clear instruction, the robot wakes right up!"
  },
  {
    id: 2,
    short: "2. Operators",
    image: "/assets/images/slide2.jpg",
    imageAlt: "Byte with glowing 5, +, and 3 crystals joining together into 8",
    title: "Scene 2 – The Magical Operator Symbols",
    body: "Operators are special symbols or keywords that perform operations on values. In 5 + 3, 5 is the first operand, + is the operator, 3 is the second operand, and 8 is the result!",
    code: "5 + 3  →  8",
    concept: "Operands (5, 3) + Operator (+) = Result (8)",
    dialogue: "Watch how the magical + symbol joins two operands into one answer!"
  },
  {
    id: 3,
    short: "3. Food Factory",
    image: "/assets/images/slide3.jpg",
    imageAlt: "Cheerful anime robot chef preparing burgers, cupcakes, and pizzas with operator sparks",
    title: "Scene 3 – The Arithmetic Food Factory",
    body: "In the robot food factory, arithmetic operators power every order: + adds, - subtracts, * multiplies trays, / divides, // gives whole groups, % finds leftovers, and ** raises to a power!",
    code: "10 + 5 = 15  |  10 // 3 = 3  |  10 % 3 = 1",
    concept: "Arithmetic Operators: +  -  *  /  //  %  **",
    dialogue: "Click any operator on the food factory belt to see the robot chef in action!"
  },
  {
    id: 4,
    short: "4. Expressions",
    image: "/assets/images/slide4.jpg",
    imageAlt: "Carnival Expression Builder Machine combining luminous orbs and operators into 20",
    title: "Scene 4 – The Expression Builder Machine",
    body: "An expression combines values, variables, and operators to produce a result. In 10 + 5 * 2, Python multiplies 5 * 2 first to get 10, then adds 10 to produce 20!",
    code: "10 + 5 * 2  →  10 + 10  →  20",
    concept: "Expression = Values + Variables + Operators → Single Value",
    dialogue: "Feed the numbers and operators into the ticket machine to see the result!"
  },
  {
    id: 5,
    short: "5. Security Gate",
    image: "/assets/images/slide5.jpg",
    imageAlt: "Two anime robot guards beside a glowing security gate displaying 5 > 3",
    title: "Scene 5 – The True or False Security Gate",
    body: "Comparison operators (==, !=, >, <, >=, <=) compare two values and return either True or False! Two robot guards check each test to open or close the security gate.",
    code: "5 > 3 → True   |   4 == 4 → True   |   7 < 2 → False",
    concept: "Comparisons always answer True or False!",
    dialogue: "Click the comparison tests to watch the guards open or close the gate!"
  },
  {
    id: 6,
    short: "6. Logic Robot",
    image: "/assets/images/slide6.jpg",
    imageAlt: "Byte helping a decision robot choose between glowing True and False pathways",
    title: "Scene 6 – The Logical Decision Robot",
    body: "Logical operators combine conditions! AND needs BOTH conditions to be True, OR needs AT LEAST ONE to be True, and NOT reverses a True or False result!",
    code: "(5 > 3) and (8 > 6) → True  |  not (5 > 3) → False",
    concept: "and = both True  •  or = either True  •  not = flip!",
    dialogue: "Click each logic rule to light up the glowing YES or NO carnival path!"
  },
  {
    id: 7,
    short: "7. Score Workshop",
    image: "/assets/images/slide7.jpg",
    imageAlt: "Byte turning a golden dial on a scoreboard chest reading score = 15",
    title: "Scene 7 – The Variable Upgrade Workshop",
    body: "Assignment operators store and update variable values! If score = 10, then score += 5 updates score from 10 to 15. You can also use -=, *=, and /=!",
    code: "score = 10  →  score += 5  →  15",
    concept: "Assignment Operators: =   +=   -=   *=   /=",
    dialogue: "Press the upgrade buttons to watch Byte's score machine update live!"
  },
  {
    id: 8,
    short: "8. Order Matters!",
    image: "/assets/images/slide8.jpg",
    imageAlt: "Cheering robots around Byte beneath the glowing 11 finale archway",
    title: "Scene 8 – The Final Carnival Challenge: Order Matters!",
    body: "Fantastic work, Explorer! You helped Byte repair every machine in the Coding Carnival. Now you understand how Python uses operators and expressions to perform amazing tasks. But can you use these symbols yourself? Let's enter the Simulation Lab!",
    code: "5 + 3 * 2  →  5 + 6  →  11",
    concept: "Precedence Rule: Multiply (*) first, then Add (+)!",
    dialogue: "Click Step 1 and Step 2 to solve the final carnival expression!"
  }
];

const ARITHMETIC_DEMOS = [
  { op: '+', label: 'Addition (+)', code: '10 + 5 = 15', story: 'Robot chef adds 5 extra burgers to 10 burgers!', visual: '🍔×10 + 🍔×5 = 🍔×15' },
  { op: '-', label: 'Subtraction (-)', code: '10 - 5 = 5', story: '5 burgers are served to customers, leaving 5!', visual: '🍔×10 − 🍔×5 = 🍔×5' },
  { op: '*', label: 'Multiplication (*)', code: '4 * 3 = 12', story: '4 trays with 3 cosmic cupcakes each = 12 cupcakes!', visual: '[🧁🧁🧁] × 4 = 12 🧁' },
  { op: '/', label: 'Division (/)', code: '10 / 2 = 5.0', story: '10 pizzas shared between 2 tables = 5.0 each!', visual: '🍕×10 ÷ 2 = 5.0 🍕' },
  { op: '//', label: 'Floor Division (//)', code: '10 // 3 = 3', story: '10 snacks packed 3 per box = 3 FULL boxes!', visual: '📦×3 (whole boxes)' },
  { op: '%', label: 'Modulus (%)', code: '10 % 3 = 1', story: '10 snacks packed 3 per box leaves 1 snack left over!', visual: '🥨×1 (leftover remainder)' },
  { op: '**', label: 'Exponent (**)', code: '2 ** 3 = 8', story: '2 power cells doubled 3 times = 2 × 2 × 2 = 8!', visual: '⚡ 2 × 2 × 2 = 8' }
];

function CarnivalByte({ mood = 'happy', size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" className="shrink-0 drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]">
      <line x1="40" y1="10" x2="40" y2="18" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="8" r="4.5" fill="#facc15" />
      <rect x="15" y="18" width="50" height="40" rx="14" fill="#1e1b4b" stroke="#38bdf8" strokeWidth="3" />
      <rect x="22" y="26" width="36" height="22" rx="8" fill="#090418" />
      <circle cx="32" cy="36" r="3.5" fill={mood === 'alert' ? '#fb7185' : '#4ade80'} />
      <circle cx="48" cy="36" r="3.5" fill={mood === 'alert' ? '#fb7185' : '#4ade80'} />
      <path d="M 32 43 Q 40 48 48 43" fill="none" stroke="#facc15" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="25" y="60" width="30" height="12" rx="6" fill="#312e81" stroke="#c084fc" strokeWidth="2" />
    </svg>
  );
}

export function StoryPhase({ muted, storyDone, addXp, onCompleteStory, onDone, onSlideChange, onReset }) {
  // scenePos: 0 = Carnival Intro, 1..8 = Scenes 1..8, 9 = Celebration Complete
  const [scenePos, setScenePos] = useState(0);
  const narratedKeyRef = useRef('');

  // Interactive per-scene states
  const [inspectedBooth, setInspectedBooth] = useState('calc');
  const [robotAwake, setRobotAwake] = useState(false);
  const [ioMode, setIoMode] = useState('print');
  const [heroCoinsInput, setHeroCoinsInput] = useState('6');
  const [joinedOps, setJoinedOps] = useState(false);
  const [arithIdx, setArithIdx] = useState(0);
  const [exprStep, setExprStep] = useState(0);
  const [cmpTestIdx, setCmpTestIdx] = useState(0);
  const [logicIdx, setLogicIdx] = useState(0);
  const [scoreVal, setScoreVal] = useState(10);
  const [scoreCmd, setScoreCmd] = useState('score = 10');
  const [finalStep, setFinalStep] = useState(0);
  const [showBracketsDemo, setShowBracketsDemo] = useState(false);

  const isIntro = scenePos === 0;
  const isCompleteScreen = scenePos === 9;
  const currentScene = scenePos >= 1 && scenePos <= 8 ? STORY_SCENES[scenePos - 1] : null;

  // Update TopNav 1/8..8/8 progress bar when inside scenes 1..8
  useEffect(() => {
    if (onSlideChange) {
      if (scenePos >= 1 && scenePos <= 8) {
        onSlideChange(scenePos, STORY_SCENES.length);
      } else {
        onSlideChange(1, STORY_SCENES.length);
      }
    }
  }, [scenePos, onSlideChange]);

  // Automatic ElevenLabs narration on every scene (no Play button, no duplicate replay)
  useEffect(() => {
    if (muted) {
      narratedKeyRef.current = '';
      stopNarration();
      return;
    }
    if (isCompleteScreen) return;
    const audioKey = isIntro ? 'story_intro' : `story_${scenePos}`;
    if (narratedKeyRef.current === audioKey) return;
    narratedKeyRef.current = audioKey;
    narrate(getStoryNarration(audioKey), true);
  }, [scenePos, muted, isIntro, isCompleteScreen]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  const goToScene = (pos) => {
    playClickSfx();
    setScenePos(pos);
  };

  const finishStoryAdventure = () => {
    playSuccessSfx();
    playUnlockSfx();
    try {
      confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } });
    } catch { }
    if (!storyDone) {
      if (addXp) addXp(30);
      if (onCompleteStory) onCompleteStory();
    }
    setScenePos(9);
  };

  const cmpTests = [
    { expr: '5 > 3', res: true, note: '5 is greater than 3 → Gate OPENS!' },
    { expr: '4 == 4', res: true, note: '4 equals 4 → Gate OPENS!' },
    { expr: '7 < 2', res: false, note: '7 is NOT less than 2 → Gate STAYS CLOSED!' },
    { expr: '6 != 6', res: false, note: '6 IS equal to 6, so != is False!' },
    { expr: '9 >= 9', res: true, note: '9 is greater or equal to 9 → Gate OPENS!' },
    { expr: '8 <= 5', res: false, note: '8 is NOT less or equal to 5 → CLOSED!' }
  ];

  const logicTests = [
    { expr: '(5 > 3) and (8 > 6)', res: true, rule: 'AND: Both True (True and True) → YES!' },
    { expr: '(5 < 3) or (8 > 6)', res: true, rule: 'OR: One is True (False or True) → YES!' },
    { expr: 'not (5 > 3)', res: false, rule: 'NOT: Flips True to False → NO!' }
  ];

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-6xl lg:max-h-[85vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col justify-between fade-in-up z-20 my-auto overflow-y-auto lg:overflow-hidden">
        {/* Scene Stepper Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5 mb-3 shrink-0 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap max-w-full pb-1 sm:pb-0">
            <button
              onClick={() => goToScene(0)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border transition cursor-pointer ${scenePos === 0 ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#120A33] border-white/15 text-slate-200 hover:border-amber-400/50'
                }`}
            >
              🎪 Intro
            </button>
            {STORY_SCENES.map((s) => (
              <button
                key={s.id}
                onClick={() => goToScene(s.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold border transition cursor-pointer ${scenePos === s.id
                  ? 'bg-amber-400 text-slate-950 border-white shadow-md'
                  : scenePos > s.id
                    ? 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200'
                    : 'bg-[#120A33] border-white/15 text-slate-300 hover:border-cyan-400/50'
                  }`}
              >
                {s.short}
              </button>
            ))}
          </div>
          <span className="text-xs font-black text-cyan-300 bg-[#0e0624] px-3 py-1 rounded-full border border-cyan-400/35 shrink-0">
            {isIntro ? 'Operator Kingdom Intro' : isCompleteScreen ? 'Kingdom Repaired!' : `Scene ${scenePos} of 8`}
          </span>
        </div>

        {/* ==================== CARNIVAL INTRO (STEP 0) ==================== */}
        {isIntro && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center flex-1 min-h-0 overflow-y-auto py-1">
            {/* Left: Anime Carnival Illustration + Interactive Glitch Machine */}
            <div className="lg:col-span-6 bg-[#0b041c] border-2 border-cyan-400/45 rounded-3xl p-3 sm:p-4 flex flex-col gap-2.5 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-amber-300">🎪 Byte&apos;s Coding Carnival</span>
                <span className="text-[11px] font-black text-rose-300 bg-rose-500/20 border border-rose-400/40 px-2.5 py-0.5 rounded-full animate-pulse">
                  4 Machines Glitching!
                </span>
              </div>

              <div className="w-full aspect-video max-h-[210px] sm:max-h-[240px] rounded-2xl overflow-hidden border-2 border-purple-400/40 shadow-lg bg-[#080316]">
                <img
                  src="/assets/images/story_intro.jpg"
                  alt="Byte arriving at the twilight Coding Carnival"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id: 'calc', icon: '🧮', name: 'Calculator' },
                  { id: 'chef', icon: '👨‍🍳', name: 'Chef Bot' },
                  { id: 'ticket', icon: '🎟️', name: 'Tickets' },
                  { id: 'game', icon: '🕹️', name: 'Games' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => { playClickSfx(); setInspectedBooth(item.id); }}
                    className={`p-2 rounded-xl border text-center transition cursor-pointer ${
                      inspectedBooth === item.id
                        ? 'bg-[#1d1042] border-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.3)]'
                        : 'bg-[#13082e] border-purple-400/30 hover:border-cyan-400'
                    }`}
                  >
                    <div className="text-lg leading-none mb-0.5">{item.icon}</div>
                    <div className="font-display font-900 text-[10px] sm:text-xs text-white truncate">{item.name}</div>
                  </button>
                ))}
              </div>

              <div className="bg-[#160b36] border border-cyan-400/40 rounded-xl px-4 py-2 text-xs font-bold text-cyan-200 flex items-center gap-2">
                <span>🔍</span>
                <span>
                  {inspectedBooth === 'calc' && 'Broken Calculator: Needs Python order of operations!'}
                  {inspectedBooth === 'chef' && 'Robot Food Counter: Needs arithmetic operators (+, -, *, /, //, %)!'}
                  {inspectedBooth === 'ticket' && 'Ticket Booth: Needs Python expressions to compute prices!'}
                  {inspectedBooth === 'game' && 'Game Station: Needs comparison & assignment operators!'}
                </span>
              </div>
            </div>

            {/* Right: Intro Story */}
            <div className="lg:col-span-6 flex flex-col items-start text-left gap-3.5">
              <h2 className="font-display font-900 text-2xl sm:text-4xl text-amber-400 leading-tight">
                Byte&apos;s Coding Carnival
              </h2>
              <p className="text-slate-100 text-sm sm:text-lg leading-relaxed font-extrabold">
                Hello, Explorer! Welcome to the Coding Carnival! Today, something unusual has happened. All the robots in the carnival have stopped working. The robot chef cannot prepare food, the ticket machine cannot calculate prices, and the game robot cannot check scores.
              </p>
              <div className="w-full bg-[#0e0b2c]/90 border border-cyan-400/40 rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold text-cyan-200">
                💡 Byte discovers that the robots have forgotten how to understand mathematical instructions in <span className="text-amber-300">Python</span>!
              </div>
              <div className="flex items-center gap-3 w-full bg-[#121038]/90 border border-white/20 rounded-2xl px-4 py-3 shadow-lg">
                <CarnivalByte mood="curious" size={48} />
                <p className="text-xs sm:text-sm font-extrabold text-white">
                  &quot;Can you help Byte repair the carnival using Python operators and expressions?&quot;
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 8 CONNECTED SCENES (STEPS 1..8) ==================== */}
        {currentScene && (
          <div key={currentScene.id} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center flex-1 min-h-0 overflow-y-auto py-1 fade-in-up">
            {/* LEFT: Anime Scene Illustration + Interactive Mini-Demo */}
            <div className="lg:col-span-6 bg-[#0b041c] border-2 border-cyan-400/45 rounded-3xl p-3 sm:p-4 flex flex-col items-center justify-between gap-2.5 shadow-inner">
              <div className="w-full aspect-video max-h-[210px] sm:max-h-[240px] rounded-2xl overflow-hidden border-2 border-purple-400/45 shadow-lg bg-[#080316] shrink-0">
                <img
                  src={currentScene.image}
                  alt={currentScene.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* SCENE 1 VISUAL: print() + input() & int() */}
              {currentScene.id === 1 && (
                <>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    <button
                      onClick={() => { playClickSfx(); setIoMode('print'); }}
                      className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${ioMode === 'print' ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-200 border-purple-400/40'}`}
                    >
                      print() Output
                    </button>
                    <button
                      onClick={() => { playClickSfx(); setIoMode('input'); }}
                      className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${ioMode === 'input' ? 'bg-cyan-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-200 border-purple-400/40'}`}
                    >
                      input() + int()
                    </button>
                  </div>

                  {ioMode === 'print' ? (
                    <>
                      <div className="flex items-center gap-5">
                        <CarnivalByte mood="happy" size={64} />
                        <div className={`p-3 rounded-2xl border-2 transition-all duration-500 ${robotAwake ? 'bg-emerald-500/20 border-emerald-400 scale-105' : 'bg-slate-900 border-slate-600 opacity-75'
                          }`}>
                          <div className="text-4xl text-center">{robotAwake ? '🤖✨' : '🤖💤'}</div>
                          <div className="text-xs font-black text-center text-white mt-1">
                            {robotAwake ? 'Hello, Explorer!' : 'Sleeping Robot'}
                          </div>
                        </div>
                      </div>
                      <div className="w-full bg-[#14082c] border border-cyan-400/40 rounded-xl px-4 py-2.5 flex items-center justify-between gap-2 flex-wrap">
                        <code className="font-mono font-900 text-sm sm:text-base text-cyan-300">print(&quot;Hello, Explorer!&quot;)</code>
                        <button
                          onClick={() => { playRunSfx(); setRobotAwake(true); }}
                          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          ▶ Wake Robot
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="w-full bg-[#14082c] border border-cyan-400/40 rounded-2xl p-3 flex flex-col gap-2 text-left">
                      <code className="font-mono text-xs sm:text-sm text-cyan-300 block">
                        coins = int(input(&quot;Coins? &quot;))
                        <br />
                        print(coins * 2)
                      </code>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-slate-300">Type input number:</span>
                        <input
                          type="number"
                          value={heroCoinsInput}
                          onChange={e => setHeroCoinsInput(e.target.value)}
                          className="w-20 bg-[#090418] border border-amber-400/60 rounded-lg px-2 py-1 font-mono text-sm text-amber-300 text-center outline-none"
                        />
                        <span className="font-mono text-xs text-emerald-300 font-black">
                          → Output: {Number.isFinite(Number(heroCoinsInput)) && heroCoinsInput !== '' ? parseInt(heroCoinsInput, 10) * 2 : '?'}
                        </span>
                      </div>
                      <span className="text-[11px] text-amber-200 font-bold">
                        💡 input() gives text, so int() converts it into a math integer!
                      </span>
                    </div>
                  )}
                </>
              )}

              {/* SCENE 2 VISUAL */}
              {currentScene.id === 2 && (
                <>
                  <div className="flex gap-2 text-xs font-mono font-black text-purple-300">
                    <span className="px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 animate-bounce">+</span>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/40 animate-bounce">-</span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 animate-bounce">*</span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 animate-bounce">/</span>
                  </div>
                  <div className="flex items-center gap-2.5 flex-wrap justify-center">
                    <div className="px-4 py-2 rounded-xl bg-purple-500/25 border-2 border-purple-400 text-center">
                      <span className="font-mono font-900 text-3xl text-white">5</span>
                      <span className="block text-[10px] text-purple-200 font-bold">1st Operand</span>
                    </div>
                    <div className="px-3.5 py-2 rounded-xl bg-amber-400/25 border-2 border-amber-400 text-center">
                      <span className="font-mono font-900 text-3xl text-amber-300">+</span>
                      <span className="block text-[10px] text-amber-200 font-bold">Operator</span>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-purple-500/25 border-2 border-purple-400 text-center">
                      <span className="font-mono font-900 text-3xl text-white">3</span>
                      <span className="block text-[10px] text-purple-200 font-bold">2nd Operand</span>
                    </div>
                    {joinedOps && (
                      <>
                        <span className="font-mono font-900 text-3xl text-cyan-300">=</span>
                        <div className="px-4 py-2 rounded-xl bg-emerald-500/25 border-2 border-emerald-400 text-center fade-in-up">
                          <span className="font-mono font-900 text-3xl text-emerald-300">8</span>
                          <span className="block text-[10px] text-emerald-200 font-bold">Result</span>
                        </div>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => { playSuccessSfx(); setJoinedOps(v => !v); }}
                    className="btn-gold text-xs px-5 py-2"
                  >
                    {joinedOps ? '↺ Reset Symbols' : '✨ Join Operands'}
                  </button>
                </>
              )}

              {/* SCENE 3 VISUAL: ARITHMETIC FOOD FACTORY */}
              {currentScene.id === 3 && (
                <>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    {ARITHMETIC_DEMOS.map((d, i) => (
                      <button
                        key={d.op}
                        onClick={() => { playClickSfx(); setArithIdx(i); }}
                        className={`px-3 py-1.5 rounded-xl font-mono font-900 text-sm cursor-pointer border transition ${arithIdx === i ? 'bg-amber-400 text-slate-950 border-white scale-105' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                          }`}
                      >
                        {d.op}
                      </button>
                    ))}
                  </div>
                  <div className="w-full bg-[#14082c] border-2 border-amber-400/50 rounded-2xl p-3.5 text-center fade-in-up" key={arithIdx}>
                    <div className="text-xs font-black uppercase text-amber-300">{ARITHMETIC_DEMOS[arithIdx].label}</div>
                    <div className="font-mono font-900 text-2xl sm:text-3xl text-white my-1">{ARITHMETIC_DEMOS[arithIdx].code}</div>
                    <div className="text-base sm:text-lg my-1">{ARITHMETIC_DEMOS[arithIdx].visual}</div>
                    <div className="text-xs font-bold text-cyan-200">{ARITHMETIC_DEMOS[arithIdx].story}</div>
                  </div>
                </>
              )}

              {/* SCENE 4 VISUAL: EXPRESSION BUILDER MACHINE */}
              {currentScene.id === 4 && (
                <>
                  <div className="text-xs font-black uppercase text-cyan-300">🎟️ Carnival Expression Machine</div>
                  <div className="bg-[#14082c] border-2 border-cyan-400/50 rounded-2xl px-6 py-4 font-mono font-900 text-2xl sm:text-4xl text-amber-300">
                    {exprStep === 0 && '10 + 5 * 2'}
                    {exprStep === 1 && '10 + 10'}
                    {exprStep === 2 && '20 ✨'}
                  </div>
                  <p className="text-xs font-bold text-slate-200">
                    {exprStep === 0 && 'Inputs ready: values (10, 5, 2) + operators (+, *)'}
                    {exprStep === 1 && 'Step 1: Machine multiplies 5 * 2 = 10 first!'}
                    {exprStep === 2 && 'Step 2: Machine adds 10 + 10 = 20!'}
                  </p>
                  <button
                    onClick={() => { playRunSfx(); setExprStep(s => (s < 2 ? s + 1 : 0)); }}
                    className="btn-gold text-xs px-5 py-2"
                  >
                    {exprStep < 2 ? '⚡ Evaluate Next Step' : '↺ Replay Machine'}
                  </button>
                </>
              )}

              {/* SCENE 5 VISUAL: TRUE OR FALSE SECURITY GATE */}
              {currentScene.id === 5 && (
                <>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    {cmpTests.map((t, i) => (
                      <button
                        key={t.expr}
                        onClick={() => { playRunSfx(); setCmpTestIdx(i); }}
                        className={`px-3 py-1 rounded-xl font-mono font-900 text-xs cursor-pointer border ${cmpTestIdx === i ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                          }`}
                      >
                        {t.expr}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">🤖🛡️</span>
                    <div className={`px-6 py-3 rounded-2xl border-2 font-mono font-900 text-xl transition-all ${cmpTests[cmpTestIdx].res
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-rose-500/20 border-rose-400 text-rose-300'
                      }`}>
                      {cmpTests[cmpTestIdx].res ? 'True • GATE OPEN 🚪' : 'False • GATE CLOSED 🔒'}
                    </div>
                    <span className="text-3xl">🛡️🤖</span>
                  </div>
                  <p className="text-xs font-bold text-slate-200">{cmpTests[cmpTestIdx].note}</p>
                </>
              )}

              {/* SCENE 6 VISUAL: LOGICAL DECISION ROBOT */}
              {currentScene.id === 6 && (
                <>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    {logicTests.map((t, i) => (
                      <button
                        key={t.expr}
                        onClick={() => { playRunSfx(); setLogicIdx(i); }}
                        className={`px-3 py-1 rounded-xl font-mono font-900 text-xs cursor-pointer border ${logicIdx === i ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-300 border-purple-400/40'
                          }`}
                      >
                        {t.expr}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-xl border-2 font-black text-sm ${logicTests[logicIdx].res ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 scale-105' : 'bg-white/5 border-white/15 text-slate-500'
                      }`}>
                      ✅ YES Path (True)
                    </div>
                    <div className={`px-4 py-2 rounded-xl border-2 font-black text-sm ${!logicTests[logicIdx].res ? 'bg-rose-500/25 border-rose-400 text-rose-300 scale-105' : 'bg-white/5 border-white/15 text-slate-500'
                      }`}>
                      ❌ NO Path (False)
                    </div>
                  </div>
                  <p className="text-xs font-bold text-cyan-200">{logicTests[logicIdx].rule}</p>
                </>
              )}

              {/* SCENE 7 VISUAL: VARIABLE UPGRADE WORKSHOP */}
              {currentScene.id === 7 && (
                <>
                  <div className="bg-[#14082c] border-2 border-amber-400/50 rounded-2xl px-6 py-3 flex items-center gap-4">
                    <span className="text-3xl">🕹️</span>
                    <div className="text-left">
                      <div className="text-[11px] font-black uppercase text-amber-300">Score Machine</div>
                      <div className="font-mono font-900 text-3xl text-white">score = {scoreVal}</div>
                    </div>
                    <code className="text-xs font-mono text-cyan-300 bg-[#090418] px-3 py-1 rounded-lg">{scoreCmd}</code>
                  </div>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    {[
                      { label: 'score = 10', fn: () => 10 },
                      { label: 'score += 5', fn: v => v + 5 },
                      { label: 'score -= 2', fn: v => v - 2 },
                      { label: 'score *= 3', fn: v => v * 3 },
                      { label: 'score /= 2', fn: v => Number((v / 2).toFixed(1)) }
                    ].map(btn => (
                      <button
                        key={btn.label}
                        onClick={() => { playRunSfx(); setScoreVal(v => btn.fn(v)); setScoreCmd(btn.label); }}
                        className="px-3 py-1.5 rounded-xl bg-[#14082c] border border-purple-400/50 hover:border-amber-400 font-mono font-900 text-xs text-cyan-200 cursor-pointer"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* SCENE 8 VISUAL: ORDER MATTERS + PARENTHESES */}
              {currentScene.id === 8 && (
                <>
                  <div className="flex gap-1.5 flex-wrap justify-center">
                    <button
                      onClick={() => { playClickSfx(); setShowBracketsDemo(false); setFinalStep(0); }}
                      className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${!showBracketsDemo ? 'bg-amber-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-200 border-purple-400/40'}`}
                    >
                      5 + 3 * 2
                    </button>
                    <button
                      onClick={() => { playClickSfx(); setShowBracketsDemo(true); setFinalStep(0); }}
                      className={`px-3 py-1 rounded-full text-xs font-black border cursor-pointer ${showBracketsDemo ? 'bg-cyan-400 text-slate-950 border-white' : 'bg-[#14082c] text-cyan-200 border-purple-400/40'}`}
                    >
                      (5 + 3) * 2 Brackets!
                    </button>
                  </div>

                  <div className="bg-[#14082c] border-2 border-amber-400/60 rounded-2xl px-6 sm:px-7 py-4 font-mono font-900 text-2xl sm:text-4xl text-amber-300 shadow-[0_0_24px_rgba(250,204,21,0.3)]">
                    {!showBracketsDemo ? (
                      <>
                        {finalStep === 0 && '5 + 3 * 2'}
                        {finalStep === 1 && '5 + 6'}
                        {finalStep === 2 && '11 🎉'}
                      </>
                    ) : (
                      <>
                        {finalStep === 0 && '(5 + 3) * 2'}
                        {finalStep === 1 && '8 * 2'}
                        {finalStep === 2 && '16 ✨'}
                      </>
                    )}
                  </div>
                  <p className="text-xs font-bold text-cyan-200">
                    {!showBracketsDemo ? (
                      <>
                        {finalStep === 0 && 'Click to solve with Python order of operations!'}
                        {finalStep === 1 && 'Step 1: Byte activates multiplication first: 3 * 2 = 6!'}
                        {finalStep === 2 && 'Step 2: Addition next: 5 + 6 = 11! Kingdom repaired!'}
                      </>
                    ) : (
                      <>
                        {finalStep === 0 && 'Parentheses ( ) force Python to solve inside brackets FIRST!'}
                        {finalStep === 1 && 'Step 1: Brackets first! (5 + 3) = 8'}
                        {finalStep === 2 && 'Step 2: Multiply next! 8 * 2 = 16!'}
                      </>
                    )}
                  </p>
                  <button
                    onClick={() => { playRunSfx(); setFinalStep(s => (s < 2 ? s + 1 : 0)); }}
                    className="btn-gold text-xs px-5 py-2"
                  >
                    {!showBracketsDemo
                      ? finalStep === 0 ? '⚡ Step 1: Multiply 3 * 2' : finalStep === 1 ? '⚡ Step 2: Add 5 + 6' : '↺ Replay Order'
                      : finalStep === 0 ? '⚡ Step 1: Brackets (5 + 3)' : finalStep === 1 ? '⚡ Step 2: Multiply 8 * 2' : '↺ Replay Brackets'}
                  </button>
                </>
              )}
            </div>

            {/* RIGHT: Story Content, Code Concept & Byte Dialogue */}
            <div className="lg:col-span-6 flex flex-col items-start text-left gap-3.5">
              <h2 className="font-display font-900 text-2xl sm:text-3xl text-amber-400 leading-tight">
                {currentScene.title}
              </h2>

              <p className="text-slate-100 text-sm sm:text-lg leading-relaxed font-extrabold">
                {currentScene.body}
              </p>

              <div className="w-full bg-[#0e0b2c]/90 border border-cyan-400/40 rounded-2xl px-4 py-3 flex flex-col gap-1">
                <code className="font-mono font-900 text-sm sm:text-base text-amber-300">{currentScene.code}</code>
                <span className="text-xs sm:text-sm font-bold text-cyan-200">💡 {currentScene.concept}</span>
              </div>

              <div className="flex items-center gap-3 w-full bg-[#121038]/90 border border-white/20 rounded-2xl px-4 py-3 shadow-lg">
                <CarnivalByte mood="happy" size={46} />
                <p className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                  &quot;{currentScene.dialogue}&quot;
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== CARNIVAL COMPLETION CELEBRATION (STEP 9) ==================== */}
        {isCompleteScreen && (
          <div className="flex flex-col items-center justify-center text-center gap-3.5 py-6 fade-in-up my-auto">
            <div className="text-5xl sm:text-6xl animate-bounce">🎪🤖🎉</div>
            <div className="bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-black px-4 py-1 rounded-full">
              ✨ Story Complete • +30 XP Earned • Simulate Unlocked!
            </div>
            <h2 className="font-display font-900 text-2xl sm:text-4xl text-amber-300">
              Coding Carnival Repaired!
            </h2>
            <p className="text-slate-200 text-sm sm:text-base font-bold max-w-xl">
              Amazing work, Explorer! Every robot in the carnival understands Python operators and expressions again. Now let&apos;s step into the Simulation Lab!
            </p>
            <button
              onClick={() => { playClickSfx(); onDone(); }}
              className="btn-gold text-base sm:text-lg px-9 py-3 animate-pulse"
            >
              Enter Simulation Lab 🧪 →
            </button>
          </div>
        )}

        {/* Bottom Navigation Bar (Steps 0..8) */}
        {!isCompleteScreen && (
          <div className="w-full flex items-center justify-between gap-2 pt-3 border-t border-white/10 shrink-0 flex-wrap">
            <button
              onClick={() => scenePos > 0 && goToScene(scenePos - 1)}
              disabled={scenePos === 0}
              className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/25 text-white font-display font-900 text-xs sm:text-base px-4 sm:px-7 py-2 sm:py-2.5 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Previous Scene
            </button>

            <div className="hidden sm:flex items-center gap-2">
              {STORY_SCENES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => goToScene(s.id)}
                  aria-label={`Go to scene ${s.id}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${scenePos === s.id
                    ? 'w-6 bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]'
                    : scenePos > s.id
                      ? 'w-2.5 bg-emerald-400'
                      : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                />
              ))}
            </div>

            {scenePos < 8 ? (
              <button
                onClick={() => goToScene(scenePos + 1)}
                className="btn-gold text-xs sm:text-base px-6 sm:px-8 py-2.5 font-900 flex items-center gap-2"
              >
                <span>{scenePos === 0 ? 'Start Scene 1/8' : 'Next Scene'}</span>
                <span>→</span>
              </button>
            ) : (
              <button
                onClick={finishStoryAdventure}
                className="btn-gold text-xs sm:text-base px-6 sm:px-8 py-2.5 font-900 flex items-center gap-2 animate-pulse"
              >
                <span>Complete Carnival Story 🎉</span>
              </button>
            )}
          </div>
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
