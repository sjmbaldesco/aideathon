/** One way to call the app's own endpoints, with failures the screens can switch on. */

export type ApiFailure = {
  ok: false;
  /** offline: the request never arrived. Other codes come from the server. */
  code: "offline" | "aborted" | "rate_limited" | "ai_unavailable" | "speech_unavailable" | "bad_request" | "server_error";
  retryAfterSeconds?: number;
};

export type ApiResult<T> = { ok: true; data: T } | ApiFailure;

const known = ["rate_limited", "ai_unavailable", "speech_unavailable", "bad_request"] as const;

async function send<T>(path: string, init: RequestInit): Promise<ApiResult<T>> {
  let response: Response;
  try {
    response = await fetch(path, init);
  } catch (error) {
    const aborted = error instanceof DOMException && error.name === "AbortError";
    return { ok: false, code: aborted ? "aborted" : "offline" };
  }
  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    body = null;
  }
  if (response.ok && body !== null) return { ok: true, data: body as T };
  const reported = (body as { error?: string } | null)?.error;
  const code = known.find((k) => k === reported) ?? "server_error";
  const wait = Number(response.headers.get("retry-after"));
  return { ok: false, code, retryAfterSeconds: Number.isFinite(wait) && wait > 0 ? wait : undefined };
}

export function postJson<T>(path: string, body: unknown, signal?: AbortSignal): Promise<ApiResult<T>> {
  return send<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
}

export function postAudio<T>(path: string, audio: Blob, signal?: AbortSignal): Promise<ApiResult<T>> {
  return send<T>(path, { method: "POST", headers: { "Content-Type": audio.type }, body: audio, signal });
}

export function getJson<T>(path: string): Promise<ApiResult<T>> {
  return send<T>(path, { method: "GET" });
}
