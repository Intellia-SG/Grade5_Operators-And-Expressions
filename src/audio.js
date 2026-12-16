/* =========================================================================
   AUDIO ENGINE (ElevenLabs "Alice" pipeline architecture)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   Security: API key lives server-side only (/api/elevenlabs or offline generator).
   ========================================================================= */
import { AUDIO_MAP, audioMap } from './audioMap.js';
import { getSfxRemainingMs } from './soundEffects.js';

export const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.12,
    similarity_boost: 0.45,
    style: 0.75,
    use_speaker_boost: true,
    rate: 1.06,
    pitch: 1.2
  },
  encouragement: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.65,
    use_speaker_boost: true,
    rate: 1.0,
    pitch: 1.1
  },
  question: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.55,
    use_speaker_boost: true,
    rate: 0.98,
    pitch: 1.08
  },
  emphasis: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.60,
    use_speaker_boost: true,
    rate: 0.95,
    pitch: 1.05
  },
  thinking: {
    stability: 0.24,
    similarity_boost: 0.60,
    style: 0.35,
    use_speaker_boost: true,
    rate: 0.90,
    pitch: 0.95
  },
  statement: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    use_speaker_boost: true,
    rate: 1.0,
    pitch: 1.0
  },
  instruction: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    use_speaker_boost: true,
    rate: 1.0,
    pitch: 1.0
  }
};

export let audioMuted = false;
let currentAudioElement = null;
const dynamicAudioCache = new Map();
let proxyUnavailable = false;

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

export async function getAudioUrl(text, style = 'statement', explicitFile = null) {
  if (!text) return null;
  const cleanText = String(text).trim();
  if (explicitFile) return explicitFile;
  if (audioMap[cleanText]) return audioMap[cleanText];

  const cacheKey = `${style}|${cleanText}`;
  if (dynamicAudioCache.has(cacheKey)) {
    return dynamicAudioCache.get(cacheKey);
  }

  if (proxyUnavailable) return null;

  // Dynamic fallback via secure server-side /api/elevenlabs proxy
  try {
    const proxyRes = await fetch('/api/elevenlabs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, style })
    });
    if (proxyRes.ok) {
      const blob = await proxyRes.blob();
      const url = URL.createObjectURL(blob);
      dynamicAudioCache.set(cacheKey, url);
      return url;
    }
    if (proxyRes.status === 404 || proxyRes.status === 503) {
      proxyUnavailable = true;
    }
  } catch {
    proxyUnavailable = true;
  }

  return null;
}

export function speakSegment(seg, expectedQueue) {
  return new Promise(async (resolve) => {
    if (audioMuted || !seg || (expectedQueue !== undefined && expectedQueue !== currentQueue)) {
      return resolve();
    }

    const normalized = typeof seg === 'string'
      ? (AUDIO_MAP[seg] || { text: seg, style: 'statement' })
      : seg;

    if (!normalized.text) return resolve();

    const url = await getAudioUrl(normalized.text, normalized.style, normalized.file);
    if (audioMuted || (expectedQueue !== undefined && expectedQueue !== currentQueue)) {
      return resolve();
    }

    if (url) {
      try {
        if (currentAudioElement) {
          currentAudioElement.pause();
          currentAudioElement = null;
        }
        const audio = new Audio(url);
        currentAudioElement = audio;
        audio.onended = resolve;
        audio.onerror = () => resolve();
        audio.play().catch(() => resolve());
        return;
      } catch {
        // Strict ElevenLabs Alice policy: never fall back to non-Alice browser TTS
      }
    }

    resolve();
  });
}

let currentQueue = 0;

export async function narrate(segments, autoplay = true) {
  if (!autoplay || audioMuted) return;
  stopNarration();
  const myQueue = ++currentQueue;
  const waitMs = getSfxRemainingMs();
  if (waitMs > 15) {
    await new Promise(r => setTimeout(r, waitMs));
    if (myQueue !== currentQueue || audioMuted) return;
  }
  const segList = Array.isArray(segments) ? segments : [segments];
  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    if (i + 1 < segList.length) {
      const next = segList[i + 1];
      if (next && next.text) {
        getAudioUrl(next.text, next.style, next.file).catch(() => {});
      }
    }
    await speakSegment(segList[i], myQueue);
  }
}

export function stopNarration() {
  currentQueue++;
  if (currentAudioElement) {
    currentAudioElement.pause();
    currentAudioElement.src = '';
    currentAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export const say = text => ({ text, style: 'statement', file: audioMap[text] || null });
export const ask = text => ({ text, style: 'question', file: audioMap[text] || null });
export const cheer = text => ({ text, style: 'celebration', file: audioMap[text] || null });
export const emphasize = text => ({ text, style: 'emphasis', file: audioMap[text] || null });
export const think = text => ({ text, style: 'thinking', file: audioMap[text] || null });
export const celebrate = text => ({ text, style: 'celebration', file: audioMap[text] || null });
export const instruct = text => ({ text, style: 'encouragement', file: audioMap[text] || null });
