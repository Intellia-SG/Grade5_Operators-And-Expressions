/* =========================================================================
   WEB AUDIO SOUND EFFECTS ENGINE
   Lightweight synthesized UI sound effects (clicks, run, success, error, unlock)
   Respects global audioMuted state.
   ========================================================================= */
import { audioMuted } from './audio.js';

let audioCtx = null;
let sfxEndsAt = 0;

export function getSfxRemainingMs() {
  return Math.max(0, Math.min(350, sfxEndsAt - Date.now()));
}

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => { });
  }
  return audioCtx;
}

function playTone(freq, duration = 0.08, type = 'sine', gainPeak = 0.12, delay = 0) {
  if (audioMuted) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const finishMs = Date.now() + Math.round((delay + duration) * 1000);
  if (finishMs > sfxEndsAt) sfxEndsAt = finishMs;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSfx() {
  playTone(540, 0.06, 'triangle', 0.08);
}

export function playRunSfx() {
  playTone(420, 0.07, 'sine', 0.09, 0);
  playTone(680, 0.10, 'triangle', 0.10, 0.06);
}

export function playSuccessSfx() {
  playTone(523.25, 0.10, 'triangle', 0.11, 0);
  playTone(659.25, 0.10, 'triangle', 0.11, 0.08);
  playTone(783.99, 0.16, 'triangle', 0.13, 0.16);
}

export function playErrorSfx() {
  playTone(260, 0.12, 'sawtooth', 0.06, 0);
  playTone(195, 0.16, 'sawtooth', 0.06, 0.10);
}

export function playUnlockSfx() {
  playTone(587.33, 0.09, 'sine', 0.10, 0);
  playTone(739.99, 0.09, 'sine', 0.10, 0.07);
  playTone(880.0, 0.11, 'sine', 0.11, 0.14);
  playTone(1174.66, 0.22, 'triangle', 0.13, 0.22);
}

export function playMagicChimeSfx() {
  playTone(659.25, 0.10, 'sine', 0.09, 0);
  playTone(880.0, 0.10, 'sine', 0.09, 0.08);
  playTone(1046.5, 0.14, 'triangle', 0.10, 0.16);
}

export function playSwitchSfx() {
  playTone(480, 0.05, 'square', 0.05, 0);
  playTone(720, 0.06, 'triangle', 0.07, 0.04);
}

export function playGateSfx(open = true) {
  if (open) {
    playTone(523.25, 0.08, 'sine', 0.09, 0);
    playTone(783.99, 0.14, 'triangle', 0.10, 0.07);
  } else {
    playTone(300, 0.09, 'sawtooth', 0.05, 0);
    playTone(220, 0.12, 'sawtooth', 0.05, 0.08);
  }
}

export function playMachineSfx() {
  playTone(392.0, 0.06, 'triangle', 0.07, 0);
  playTone(523.25, 0.08, 'sine', 0.08, 0.05);
}
