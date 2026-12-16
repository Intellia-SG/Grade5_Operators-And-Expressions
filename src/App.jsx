import React, { useState, useEffect } from 'react';
import { setMuted } from './audio.js';
import { TopNav } from './components/TopNav.jsx';
import { PythonLabModal } from './components/PythonLabModal.jsx';
import { IntroModal } from './stages/IntroPhase.jsx';
import { WonderPhase } from './stages/WonderPhase.jsx';
import { StoryPhase } from './stages/StoryPhase.jsx';
import { SimulatePhase } from './stages/SimulatePhase.jsx';
import { PracticeWorldSelect, PracticeQuiz } from './stages/PracticePhase.jsx';
import { ReflectPhase, CelebrationScreen } from './stages/ReflectPhase.jsx';
import { playClickSfx, playUnlockSfx } from './soundEffects.js';

const STORAGE_KEY = 'grade5_operators_expressions_state_v1';

const EMPTY_STATIONS = { 1: false, 2: false, 3: false, 4: false, 5: false };
const EMPTY_SIM_TASKS = {
  1: [false, false, false],
  2: [false, false, false],
  3: [false, false, false],
  4: [false, false, false],
  5: [false, false, false]
};

const DEFAULT_STATE = {
  phase: 'intro',
  xp: 0,
  worldResults: Array(10).fill(null),
  worldQuestionProgress: {},
  activeWorld: 0,
  bestStreak: 0,
  done: false,
  wonderDone: false,
  storyDone: false,
  stationProgress: EMPTY_STATIONS,
  simulateTaskDone: EMPTY_SIM_TASKS,
  reflectionAnswers: {},
  awardedBadges: []
};

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      worldResults: Array.isArray(parsed.worldResults) && parsed.worldResults.length === 10
        ? parsed.worldResults
        : Array(10).fill(null),
      stationProgress: { ...EMPTY_STATIONS, ...(parsed.stationProgress || {}) },
      simulateTaskDone: { ...EMPTY_SIM_TASKS, ...(parsed.simulateTaskDone || {}) },
      worldQuestionProgress: parsed.worldQuestionProgress || {},
      reflectionAnswers: parsed.reflectionAnswers || {},
      awardedBadges: Array.isArray(parsed.awardedBadges) ? parsed.awardedBadges : []
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function App() {
  const [initial] = useState(loadSavedState);
  const [phase, setPhase] = useState(initial.phase);
  const [muted, setMutedState] = useState(false);
  const [xp, setXp] = useState(initial.xp);
  const [worldResults, setWorldResults] = useState(initial.worldResults);
  const [worldQuestionProgress, setWorldQuestionProgress] = useState(initial.worldQuestionProgress);
  const [activeWorld, setActiveWorld] = useState(initial.activeWorld);
  const [bestStreak, setBestStreak] = useState(initial.bestStreak);
  const [done, setDone] = useState(initial.done);
  const [storySlideInfo, setStorySlideInfo] = useState(null);

  const [wonderDone, setWonderDone] = useState(initial.wonderDone);
  const [storyDone, setStoryDone] = useState(initial.storyDone);
  const [stationProgress, setStationProgress] = useState(initial.stationProgress);
  const [simulateTaskDone, setSimulateTaskDone] = useState(initial.simulateTaskDone);
  const [reflectionAnswers, setReflectionAnswers] = useState(initial.reflectionAnswers);
  const [awardedBadges, setAwardedBadges] = useState(initial.awardedBadges);
  const [finalBadges, setFinalBadges] = useState([]);
  const [labState, setLabState] = useState({ open: false, tab: 'quick', preset: null });

  const openPythonLab = (opts = {}) => {
    setLabState({
      open: true,
      tab: opts.tab || 'sandbox',
      preset: opts.preset || null
    });
  };

  const simulateDone = Boolean(
    stationProgress[1] &&
    stationProgress[2] &&
    stationProgress[3] &&
    stationProgress[4] &&
    stationProgress[5]
  );
  const practiceDone = worldResults.length === 10 && worldResults.every(r => r != null && r > 0);

  // Persist progress automatically on change
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          phase,
          xp,
          worldResults,
          worldQuestionProgress,
          activeWorld,
          bestStreak,
          done,
          wonderDone,
          storyDone,
          stationProgress,
          simulateTaskDone,
          reflectionAnswers,
          awardedBadges
        })
      );
    } catch { }
  }, [
    phase,
    xp,
    worldResults,
    worldQuestionProgress,
    activeWorld,
    bestStreak,
    done,
    wonderDone,
    storyDone,
    stationProgress,
    simulateTaskDone,
    reflectionAnswers,
    awardedBadges
  ]);

  const completed = {
    wonder: wonderDone,
    story: storyDone,
    simulate: simulateDone,
    practice: practiceDone,
    reflect: done
  };

  const unlocked = {
    wonder: true,
    story: wonderDone,
    simulate: storyDone,
    practice: simulateDone,
    reflect: practiceDone
  };

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const toggleMute = () => {
    setMutedState(m => {
      const nextMuted = !m;
      setMuted(nextMuted);
      if (!nextMuted) playClickSfx();
      return nextMuted;
    });
  };

  const resetProgress = () => {
    setXp(0);
    setWorldResults(Array(10).fill(null));
    setWorldQuestionProgress({});
    setBestStreak(0);
    setDone(false);
    setStorySlideInfo(null);
    setActiveWorld(0);
    setWonderDone(false);
    setStoryDone(false);
    setStationProgress(EMPTY_STATIONS);
    setSimulateTaskDone(EMPTY_SIM_TASKS);
    setReflectionAnswers({});
    setAwardedBadges([]);
    setFinalBadges([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch { }
  };

  const resetToHome = () => {
    resetProgress();
    setPhase('intro');
  };

  const resetLessonInPlace = () => {
    playClickSfx();
    resetProgress();
    setPhase('wonder');
  };

  const goPhase = (key) => {
    if (!unlocked[key]) return;
    if (key !== 'story') setStorySlideInfo(null);
    if (key === 'practice') {
      setPhase('practice-worlds');
    } else {
      setPhase(key);
    }
  };

  const finishQuiz = (idx, starsEarned) => {
    if (starsEarned != null) {
      setWorldResults(prev => {
        const next = [...prev];
        next[idx] = Math.max(next[idx] || 0, starsEarned);
        return next;
      });
      setWorldQuestionProgress(prev => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
      setBestStreak(b => Math.max(b, starsEarned));
    }
    setPhase('practice-worlds');
  };

  return (
    <div className="app-container w-full min-h-[100dvh]">
      {phase !== 'intro' && (
        <TopNav
          phase={phase === 'practice-quiz' || phase === 'practice-worlds' ? 'practice' : phase}
          completed={completed}
          unlocked={unlocked}
          muted={muted}
          onToggleMute={toggleMute}
          onHome={resetToHome}
          onGoPhase={goPhase}
          slideInfo={phase === 'story' ? storySlideInfo : null}
        />
      )}

      <main className={`flex-1 min-h-0 flex flex-col relative overflow-y-auto lg:overflow-hidden ${phase === 'intro'
        ? ''
        : phase === 'story' && storySlideInfo
          ? 'pt-24 sm:pt-24'
          : 'pt-16 sm:pt-16'
        }`}>
        {phase === 'intro' && (
          <IntroModal
            muted={muted}
            onToggleMute={toggleMute}
            onOpenLab={openPythonLab}
            onBegin={() => {
              setLabState(s => ({ ...s, open: false }));
              resetProgress();
              setPhase('wonder');
            }}
          />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            muted={muted}
            wonderDone={wonderDone}
            addXp={n => setXp(x => x + n)}
            onCompleteWonder={() => setWonderDone(true)}
            onReset={resetLessonInPlace}
            onNext={() => {
              setWonderDone(true);
              playUnlockSfx();
              setPhase('story');
            }}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            muted={muted}
            storyDone={storyDone}
            addXp={n => setXp(x => x + n)}
            onCompleteStory={() => setStoryDone(true)}
            onReset={resetLessonInPlace}
            onSlideChange={(current, total) => setStorySlideInfo({ current, total })}
            onDone={() => {
              setStorySlideInfo(null);
              setStoryDone(true);
              playUnlockSfx();
              setPhase('simulate');
            }}
          />
        )}

        {phase === 'simulate' && (
          <SimulatePhase
            muted={muted}
            stationProgress={stationProgress}
            simulateTaskDone={simulateTaskDone}
            onSaveSimulateTasks={setSimulateTaskDone}
            addXp={n => setXp(x => x + n)}
            onStationComplete={(stId) => {
              setStationProgress(prev => ({ ...prev, [stId]: true }));
            }}
            onReset={resetLessonInPlace}
            onNext={() => {
              if (simulateDone) setPhase('practice-worlds');
            }}
          />
        )}

        {phase === 'practice-worlds' && !done && (
          <PracticeWorldSelect
            worldResults={worldResults}
            worldQuestionProgress={worldQuestionProgress}
            xp={xp}
            muted={muted}
            onReset={resetLessonInPlace}
            onPlay={i => {
              setActiveWorld(i);
              setPhase('practice-quiz');
            }}
            onGoReflect={() => {
              if (practiceDone) setPhase('reflect');
            }}
          />
        )}

        {phase === 'practice-quiz' && (
          <PracticeQuiz
            worldIndex={activeWorld}
            savedProgress={worldQuestionProgress[activeWorld]}
            muted={muted}
            addXp={n => setXp(x => x + n)}
            onProgressSave={(wIdx, data) => {
              setWorldQuestionProgress(prev => ({ ...prev, [wIdx]: data }));
            }}
            onFinish={finishQuiz}
          />
        )}

        {phase === 'reflect' && !done && (
          <ReflectPhase
            xp={xp}
            stars={totalStars}
            worldResults={worldResults}
            wonderDone={wonderDone}
            storyDone={storyDone}
            stationProgress={stationProgress}
            reflectionAnswers={reflectionAnswers}
            onSaveReflection={(ans) => setReflectionAnswers(ans)}
            onUnlockBadges={(ids) => {
              setAwardedBadges(prev => {
                const merged = [...new Set([...prev, ...ids])];
                return merged.length === prev.length ? prev : merged;
              });
            }}
            muted={muted}
            onReset={resetLessonInPlace}
            onComplete={(badges) => {
              setFinalBadges(badges || []);
              setDone(true);
            }}
          />
        )}

        {done && (
          <CelebrationScreen
            xp={xp}
            stars={totalStars}
            badges={finalBadges}
            muted={muted}
            onRestart={resetToHome}
          />
        )}
      </main>

      {phase === 'intro' && (
        <PythonLabModal
          open={labState.open}
          initialTab={labState.tab}
          initialPreset={labState.preset}
          onClose={() => setLabState(s => ({ ...s, open: false }))}
        />
      )}
    </div>
  );
}
