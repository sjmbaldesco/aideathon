"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Records one short clip from the microphone. The clip is held in memory and
 * handed to the caller once; nothing is stored. Recording stops by itself at
 * the limit so a forgotten recording cannot run on.
 */

export const MAX_RECORDING_SECONDS = 60;

const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"];

export function canRecord(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.MediaRecorder !== "undefined" &&
    Boolean(navigator.mediaDevices?.getUserMedia)
  );
}

export type RecorderProblem = "denied" | "unsupported";

export function useRecorder(onClip: (clip: Blob) => void) {
  const [seconds, setSeconds] = useState<number | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<number | null>(null);
  const keep = useRef(true);
  const deliver = useRef(onClip);
  useEffect(() => {
    deliver.current = onClip;
  }, [onClip]);

  const release = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    recorder.current?.stream.getTracks().forEach((track) => track.stop());
    recorder.current = null;
    setSeconds(null);
  }, []);

  const finish = useCallback((keepClip: boolean) => {
    keep.current = keepClip;
    const active = recorder.current;
    if (active && active.state !== "inactive") active.stop();
  }, []);

  useEffect(() => () => finish(false), [finish]);

  const start = useCallback(async (): Promise<RecorderProblem | null> => {
    if (!canRecord()) return "unsupported";
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return "denied";
    }
    const mimeType = preferredTypes.find((type) => MediaRecorder.isTypeSupported(type));
    const active = new MediaRecorder(stream, mimeType ? { mimeType, audioBitsPerSecond: 32_000 } : undefined);
    const chunks: Blob[] = [];
    keep.current = true;
    active.ondataavailable = (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    };
    active.onstop = () => {
      const type = (active.mimeType || mimeType || "audio/webm").split(";")[0];
      release();
      if (keep.current && chunks.length > 0) deliver.current(new Blob(chunks, { type }));
    };
    recorder.current = active;
    active.start();
    setSeconds(0);
    const startedAt = Date.now();
    timer.current = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setSeconds(elapsed);
      if (elapsed >= MAX_RECORDING_SECONDS) finish(true);
    }, 250);
    return null;
  }, [finish, release]);

  return {
    /** Seconds recorded so far, or null when not recording. */
    seconds,
    start,
    stop: () => finish(true),
    cancel: () => finish(false),
  };
}
