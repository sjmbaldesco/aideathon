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

export interface Tts {
  readonly name: string;
  speak(text: string, language: Language): Promise<AudioClip>;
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

/**
 * Wraps raw 16-bit little-endian PCM in a WAV header so a browser can play it.
 * Speech models return headerless PCM; an <audio> element needs the header.
 */
export function pcmToWav(pcm: Uint8Array, sampleRate: number, channels = 1): Uint8Array {
  const header = new DataView(new ArrayBuffer(44));
  const ascii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) header.setUint8(offset + i, text.charCodeAt(i));
  };
  const blockAlign = channels * 2;
  ascii(0, "RIFF");
  header.setUint32(4, 36 + pcm.byteLength, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true);
  header.setUint16(22, channels, true);
  header.setUint32(24, sampleRate, true);
  header.setUint32(28, sampleRate * blockAlign, true);
  header.setUint16(32, blockAlign, true);
  header.setUint16(34, 16, true);
  ascii(36, "data");
  header.setUint32(40, pcm.byteLength, true);

  const wav = new Uint8Array(44 + pcm.byteLength);
  wav.set(new Uint8Array(header.buffer), 0);
  wav.set(pcm, 44);
  return wav;
}
