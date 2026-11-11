"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "../content/schema";

/**
 * Read aloud with the voice built into the student's device. Nothing is sent
 * anywhere. Filipino and Taglish need a Filipino voice; an English voice
 * reading Filipino words would mislead more than help, so the app says the
 * voice is missing instead.
 */

export interface Segment {
  /** What is being read, for the player, for example "Why". */
  label: string;
  text: string;
}

export interface Reading {
  segments: Segment[];
  index: number;
  paused: boolean;
}

export type ReadAloudProblem = "no_voice" | "unsupported";

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  const synth = window.speechSynthesis;
  const now = synth.getVoices();
  if (now.length > 0) return Promise.resolve(now);
  return new Promise((resolve) => {
    const done = () => resolve(synth.getVoices());
    synth.addEventListener("voiceschanged", done, { once: true });
    window.setTimeout(done, 800);
  });
}

function chooseVoice(voices: SpeechSynthesisVoice[], language: Language): SpeechSynthesisVoice | null {
  const starts = (prefix: string) => voices.find((v) => v.lang.toLowerCase().replace("_", "-").startsWith(prefix));
  if (language === "en") return starts("en-ph") ?? starts("en") ?? null;
  return starts("fil") ?? starts("tl") ?? null;
}

export function useReadAloud(language: Language) {
  const [reading, setReading] = useState<Reading | null>(null);
  const [problem, setProblem] = useState<ReadAloudProblem | null>(null);
  /** Changes on every start and stop, so callbacks from an old run are ignored. */
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
    setReading(null);
  }, []);

  useEffect(() => stop, [stop]);

  const start = useCallback(
    async (segments: Segment[]) => {
      const parts = segments.filter((s) => s.text.trim().length > 0);
      if (parts.length === 0) return;
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        setProblem("unsupported");
        return;
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      const mine = (run.current += 1);
      const voices = await loadVoices();
      if (mine !== run.current) return;
      const voice = chooseVoice(voices, language);
      // No voice list at all still leaves the device default, which reads English.
      if (!voice && (language !== "en" || voices.length > 0)) {
        setProblem("no_voice");
        return;
      }
      setProblem(null);

      const speak = (index: number) => {
        if (mine !== run.current) return;
        if (index >= parts.length) {
          setReading(null);
          return;
        }
        setReading({ segments: parts, index, paused: false });
        const utterance = new SpeechSynthesisUtterance(parts[index].text);
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang ?? "en-US";
        utterance.rate = 0.95;
        utterance.onend = () => speak(index + 1);
        utterance.onerror = () => {
          if (mine === run.current) setReading(null);
        };
        synth.speak(utterance);
      };
      speak(0);
    },
    [language],
  );

  const togglePause = useCallback(() => {
    setReading((current) => {
      if (!current) return current;
      if (current.paused) window.speechSynthesis.resume();
      else window.speechSynthesis.pause();
      return { ...current, paused: !current.paused };
    });
  }, []);

  const clearProblem = useCallback(() => setProblem(null), []);

  return { reading, problem, start, stop, togglePause, clearProblem };
}
