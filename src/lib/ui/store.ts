"use client";

import { useSyncExternalStore } from "react";
import { familiarities, languages, readingLevels, type Familiarity, type Language, type ReadingLevel } from "../content/schema";

/**
 * Everything LawLo keeps on a student's device. There are no accounts and no
 * server-side records. Preferences are kept so the app opens the way it was
 * left. Progress is kept only when the student turns saving on; otherwise it
 * lives in memory and is gone when the tab closes. Questions, transcripts and
 * answers are never written here.
 */

export const textSizes = ["standard", "large", "largest"] as const;
export type TextSize = (typeof textSizes)[number];

export interface Prefs {
  language: Language;
  readingLevel: ReadingLevel;
  /** Self-reported civic familiarity. Guides explanations only, never grading. */
  familiarity: Familiarity;
  textSize: TextSize;
  readAloud: boolean;
  simpler: boolean;
  saveProgress: boolean;
  /** The first-run screens were finished on this device. */
  onboarded: boolean;
  /** The "before you speak" notice was shown once. */
  micDisclosed: boolean;
}

export const defaultPrefs: Prefs = {
  language: "taglish",
  readingLevel: "high_school",
  familiarity: "some",
  textSize: "standard",
  readAloud: true,
  simpler: false,
  saveProgress: false,
  onboarded: false,
  micDisclosed: false,
};

/** correct: right on the first try. retry: right after a retry. seen: answered, not yet right. */
export type QuestionResult = "correct" | "retry" | "seen";

export interface LessonRecord {
  read: boolean;
  results: Record<string, QuestionResult>;
  /** The content version the record was made against. */
  releaseVersion: string;
}

export type Progress = Record<string, LessonRecord>;

interface Store<T> {
  get(): T;
  set(next: T): void;
  subscribe(listener: () => void): () => void;
}

function createStore<T>(key: string, initial: T, clean: (stored: unknown) => T, persist: () => boolean): Store<T> {
  let value = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) value = clean(JSON.parse(raw));
    } catch {
      // Storage can be blocked or hold something unreadable. Start from the defaults.
    }
  };

  return {
    get() {
      load();
      return value;
    },
    set(next) {
      load();
      value = next;
      try {
        if (persist()) window.localStorage.setItem(key, JSON.stringify(next));
        else window.localStorage.removeItem(key);
      } catch {
        // Saving is a convenience. The app keeps working from memory.
      }
      for (const listener of listeners) listener();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

function oneOf<T extends string>(allowed: readonly T[], value: unknown, fallback: T): T {
  return (allowed as readonly unknown[]).includes(value) ? (value as T) : fallback;
}

function cleanPrefs(stored: unknown): Prefs {
  const s = (typeof stored === "object" && stored !== null ? stored : {}) as Record<string, unknown>;
  const flag = (name: keyof Prefs) => (typeof s[name] === "boolean" ? (s[name] as boolean) : defaultPrefs[name] as boolean);
  return {
    language: oneOf(languages, s.language, defaultPrefs.language),
    readingLevel: oneOf(readingLevels, s.readingLevel, defaultPrefs.readingLevel),
    familiarity: oneOf(familiarities, s.familiarity, defaultPrefs.familiarity),
    textSize: oneOf(textSizes, s.textSize, defaultPrefs.textSize),
    readAloud: flag("readAloud"),
    simpler: flag("simpler"),
    saveProgress: flag("saveProgress"),
    onboarded: flag("onboarded"),
    micDisclosed: flag("micDisclosed"),
  };
}

function cleanProgress(stored: unknown): Progress {
  if (typeof stored !== "object" || stored === null) return {};
  const progress: Progress = {};
  for (const [lessonId, record] of Object.entries(stored as Record<string, unknown>)) {
    if (typeof record !== "object" || record === null) continue;
    const r = record as Record<string, unknown>;
    const results: Record<string, QuestionResult> = {};
    for (const [qid, result] of Object.entries((r.results ?? {}) as Record<string, unknown>)) {
      if (result === "correct" || result === "retry" || result === "seen") results[qid] = result;
    }
    progress[lessonId] = { read: r.read === true, results, releaseVersion: String(r.releaseVersion ?? "") };
  }
  return progress;
}

const prefsStore = createStore<Prefs>("lawlo.prefs.v1", defaultPrefs, cleanPrefs, () => true);
const progressStore = createStore<Progress>(
  "lawlo.progress.v1",
  {},
  cleanProgress,
  () => prefsStore.get().saveProgress,
);

const noServerValue = () => null;

/** Preferences, or null while the page is still being prepared on the server. */
export function usePrefs(): Prefs | null {
  return useSyncExternalStore(prefsStore.subscribe, prefsStore.get, noServerValue);
}

export function useProgress(): Progress {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, noServerValue) ?? {};
}

export function updatePrefs(change: Partial<Prefs>): void {
  prefsStore.set({ ...prefsStore.get(), ...change });
  // Writes the in-memory progress when saving was just turned on, and removes
  // the saved copy when it was just turned off.
  if ("saveProgress" in change) progressStore.set(progressStore.get());
}

/** Back to the starting preferences. Finishing first run and progress are kept. */
export function resetPrefs(): void {
  const { onboarded, micDisclosed, saveProgress } = prefsStore.get();
  prefsStore.set({ ...defaultPrefs, onboarded, micDisclosed, saveProgress });
}

export function clearProgress(): void {
  progressStore.set({});
}

export function markRead(lessonId: string, releaseVersion: string): void {
  const all = progressStore.get();
  const record = all[lessonId] ?? { read: false, results: {}, releaseVersion };
  progressStore.set({ ...all, [lessonId]: { ...record, read: true, releaseVersion } });
}

export function recordResult(lessonId: string, questionId: string, result: QuestionResult, releaseVersion: string): void {
  const all = progressStore.get();
  const record = all[lessonId] ?? { read: false, results: {}, releaseVersion };
  progressStore.set({
    ...all,
    [lessonId]: { ...record, results: { ...record.results, [questionId]: result }, releaseVersion },
  });
}

export type LessonState = "new" | "in_progress" | "done";

/** done: every question was answered correctly at some point. */
export function lessonState(record: LessonRecord | undefined, questionIds: readonly string[]): LessonState {
  if (!record) return "new";
  const right = questionIds.filter((qid) => record.results[qid] === "correct" || record.results[qid] === "retry");
  if (questionIds.length > 0 && right.length === questionIds.length) return "done";
  return record.read || Object.keys(record.results).length > 0 ? "in_progress" : "new";
}
