"use client";

import { Howl } from "howler";

export type SoundName = "click" | "tick" | "win" | "lose";

type AudioSettings = {
  muted: boolean;
  volume: number;
};

const settings: AudioSettings = { muted: false, volume: 0.7 };
const cache = new Map<SoundName, Howl>();

const tones: Record<SoundName, { frequency: number; seconds: number }> = {
  click: { frequency: 540, seconds: 0.05 },
  tick: { frequency: 760, seconds: 0.04 },
  win: { frequency: 880, seconds: 0.16 },
  lose: { frequency: 180, seconds: 0.2 },
};

function wavDataUri(frequency: number, seconds: number) {
  const sampleRate = 8000;
  const samples = Math.max(1, Math.floor(sampleRate * seconds));
  const bytes = new Uint8Array(44 + samples);
  const view = new DataView(bytes.buffer);
  const write = (offset: number, value: string) => {
    for (let index = 0; index < value.length; index += 1) {
      view.setUint8(offset + index, value.charCodeAt(index));
    }
  };

  write(0, "RIFF");
  view.setUint32(4, 36 + samples, true);
  write(8, "WAVE");
  write(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate, true);
  view.setUint16(32, 1, true);
  view.setUint16(34, 8, true);
  write(36, "data");
  view.setUint32(40, samples, true);

  for (let index = 0; index < samples; index += 1) {
    const time = index / sampleRate;
    const envelope = Math.min(1, index / 60) * Math.max(0, 1 - time / seconds);
    const sample = 128 + Math.round(28 * envelope * Math.sin(2 * Math.PI * frequency * time));
    view.setUint8(44 + index, sample);
  }

  let binary = "";
  for (let index = 0; index < bytes.length; index += 1) {
    binary += String.fromCharCode(bytes[index]);
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function sound(name: SoundName) {
  const existing = cache.get(name);
  if (existing) return existing;
  const tone = tones[name];
  const howl = new Howl({
    src: [wavDataUri(tone.frequency, tone.seconds)],
    volume: settings.volume,
  });
  cache.set(name, howl);
  return howl;
}

export function setAudioMuted(muted: boolean) {
  settings.muted = muted;
}

export function setAudioVolume(volume: number) {
  settings.volume = Math.min(1, Math.max(0, volume));
  cache.forEach((howl) => howl.volume(settings.volume));
}

export function playSound(name: SoundName) {
  if (typeof window === "undefined" || settings.muted || settings.volume <= 0) return;
  sound(name).volume(settings.volume);
  sound(name).play();
}

export const audioCues = {
  click: "click",
  tick: "tick",
  win: "win",
  lose: "lose",
} as const;
