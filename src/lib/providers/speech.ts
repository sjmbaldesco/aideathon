import type { Language } from "../content/schema";

/**
 * Speech is a convenience layer around the same text pipeline. Audio is held
 * in memory for the length of one request and is never written to disk or
 * logged. The student always sees and can edit the transcript before it is
 * used, so a mishearing cannot silently change the question.
 */

export interface AudioClip {
  data: Uint8Array;
  /** Base media type without parameters, for example "audio/webm". */
  mimeType: string;
}

export interface SttOptions {
  language: Language;
  /** Legal terms and source names that help the recognizer spell them right. */
  vocabulary?: string[];
}

export interface Stt {
  readonly name: string;
  transcribe(clip: AudioClip, options: SttOptions): Promise<string>;
}

/** Raised when the speech provider fails, times out or returns nothing usable. */
export class SpeechUnavailableError extends Error {}

/** Recording formats browsers produce, plus the common upload formats. */
export const acceptedAudioTypes = [
  "audio/webm",
  "audio/ogg",
  "audio/mp4",
  "audio/mpeg",
  "audio/wav",
  "audio/x-wav",
  "audio/aac",
  "audio/flac",
] as const;

/** "audio/webm;codecs=opus" becomes "audio/webm"; unknown types become null. */
export function baseAudioType(contentType: string | null): string | null {
  const base = (contentType ?? "").split(";")[0].trim().toLowerCase();
  return (acceptedAudioTypes as readonly string[]).includes(base) ? base : null;
}
