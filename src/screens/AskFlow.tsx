"use client";

import { Focus } from "@/lib/ui/focus";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon, type IconName } from "@/components/Icon";
import { SourceChips, SourceSheet } from "@/components/SourceSheet";
import {
  AiTag,
  BackButton,
  Choice,
  Empty,
  Face,
  Helpers,
  Lolo,
  Player,
  Said,
  Sheet,
  SheetHead,
  StepsHeader,
  TrustTags,
} from "@/components/ui";
import {
  MAX_CLARIFICATIONS,
  MAX_QUESTION_CHARS,
  type AskResponse,
  type ClarificationReply,
  type UsedFact,
} from "@/lib/assistant/types";
import { postAudio, postJson } from "@/lib/ui/api";
import { canRecord, MAX_RECORDING_SECONDS, useRecorder } from "@/lib/ui/recorder";
import { useReadAloud, type Segment } from "@/lib/ui/speech";
import { updatePrefs } from "@/lib/ui/store";
import type { StringKey } from "@/lib/ui/strings";

type Reply<K extends AskResponse["kind"]> = Extract<AskResponse, { kind: K }>;

interface Draft {
  question: string;
  fromVoice: boolean;
  ruleId?: string;
  clarifications: ClarificationReply[];
}

type Stage =
  | { at: "home" }
  | { at: "disclose" }
  | { at: "recording" }
  | { at: "transcribing" }
  | { at: "review"; text: string }
  | { at: "typing"; text: string; notice?: StringKey }
  | { at: "checking" }
  | { at: "reply" }
  | { at: "failed"; reason: "ai" | "rate" | "offline"; until?: number };

const emptyDraft: Draft = { question: "", fromVoice: false, clarifications: [] };

const subscribeOnline = (notify: () => void) => {
  window.addEventListener("online", notify);
  window.addEventListener("offline", notify);
  return () => {
    window.removeEventListener("online", notify);
    window.removeEventListener("offline", notify);
  };
};

const subscribeNever = () => () => {};
const currentHour = () => new Date().getHours();

const topicIcons: Record<string, IconName> = { school: "school", shield: "shield", lock: "lock", home: "house", bus: "bus" };
const starterColours = ["var(--b-mangga)", "var(--b-gumamela-50)", "var(--b-dagat-50)", "var(--b-pandan-50)"];

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

/**
 * Ask mode. One card at a time: say or type what happened, answer at most two
 * prepared questions, then read an answer that shows its law. The conversation
 * lives in memory only and is gone when the app is closed.
 */
export function AskFlow() {
  const { ready, content, prefs, t, tl, capabilities, conversation, setConversation } = useApp();
  const [draft, setDraft] = useState<Draft>(conversation ?? emptyDraft);
  const [reply, setReply] = useState<AskResponse | null>(conversation?.reply ?? null);
  const [stage, setStage] = useState<Stage>(conversation ? { at: "reply" } : { at: "home" });
  const [confirmNew, setConfirmNew] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const request = useRef<AbortController | null>(null);
  const online = useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
  const hour = useSyncExternalStore(subscribeNever, currentHour, () => 12);

  useEffect(() => () => request.current?.abort(), []);

  const submit = useCallback(
    async (next: Draft) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      setDraft(next);
      setStage({ at: "checking" });
      const result = await postJson<AskResponse>(
        "/api/ask",
        {
          question: next.question,
          language: prefs.language,
          readingLevel: prefs.readingLevel,
          ruleId: next.ruleId,
          clarifications: next.clarifications,
          simpler: prefs.simpler,
          familiarity: prefs.familiarity,
        },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (result.ok) {
        const pinned = "ruleId" in result.data ? { ...next, ruleId: result.data.ruleId } : next;
        setDraft(pinned);
        setReply(result.data);
        setConversation({ ...pinned, reply: result.data });
        setStage({ at: "reply" });
      } else if (result.code === "rate_limited") {
        setStage({ at: "failed", reason: "rate", until: Date.now() + (result.retryAfterSeconds ?? 60) * 1000 });
      } else {
        setStage({ at: "failed", reason: result.code === "offline" ? "offline" : "ai" });
      }
    },
    [prefs.language, prefs.readingLevel, prefs.simpler, prefs.familiarity, setConversation],
  );

  const startOver = useCallback(() => {
    request.current?.abort();
    setConversation(null);
    setReply(null);
    setDraft(emptyDraft);
    setConfirmNew(false);
    setStage({ at: "home" });
  }, [setConversation]);

  // A question being written, sent or narrowed down exists only in memory. Ask before throwing it away.
  const unsaved =
    ((stage.at === "typing" || stage.at === "review") && stage.text.trim().length > 0) ||
    stage.at === "checking" ||
    (stage.at === "reply" && reply?.kind === "clarify");
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  /** Back from typing, review or a clarifying question. Asks first when something would be lost. */
  const leaveDraft = (confirmed = false) => {
    if (!confirmed && unsaved) {
      setDiscarding(true);
      return;
    }
    setDiscarding(false);
    if (stage.at === "typing" && reply && reply.kind !== "clarify") setStage({ at: "reply" });
    else startOver();
  };

  const discardSheet = discarding && (
    <Sheet label={t("discard.title")} onClose={() => setDiscarding(false)}>
      <div className="col center" style={{ gap: 10 }}>
        <Lolo pose="worried" width={110} />
        <h2>{t("discard.title")}</h2>
        <p className="mut">{t("discard.d")}</p>
      </div>
      <button type="button" className="btn cta full" onClick={() => setDiscarding(false)}>
        {t("discard.keep")}
      </button>
      <button type="button" className="btn soft full" onClick={() => leaveDraft(true)}>
        {t("discard.go")}
      </button>
    </Sheet>
  );

  const cancelRequest = () => {
    request.current?.abort();
    setStage(reply ? { at: "reply" } : { at: "typing", text: draft.question });
  };

  const onClip = useCallback(
    async (clip: Blob) => {
      request.current?.abort();
      const controller = new AbortController();
      request.current = controller;
      setStage({ at: "transcribing" });
      const result = await postAudio<{ transcript: string }>(
        `/api/transcribe?language=${prefs.language}`,
        clip,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      if (!result.ok) setStage({ at: "typing", text: "", notice: "stt.fail" });
      else if (result.data.transcript.trim().length === 0) setStage({ at: "typing", text: "", notice: "stt.empty" });
      else setStage({ at: "review", text: result.data.transcript.trim().slice(0, MAX_QUESTION_CHARS) });
    },
    [prefs.language],
  );
  const recorder = useRecorder(onClip);

  // Until the server has said what it can do, a device that can record is offered the mic.
  const voiceReady = ready && canRecord() && capabilities?.speechToText !== false;

  const record = async () => {
    const problem = await recorder.start();
    if (problem) setStage({ at: "typing", text: "", notice: problem === "denied" ? "type.micOff" : "type.noVoice" });
    else setStage({ at: "recording" });
  };

  const talk = () => {
    if (!voiceReady) setStage({ at: "typing", text: "" });
    else if (!prefs.micDisclosed) setStage({ at: "disclose" });
    else void record();
  };

  const send = (text: string, fromVoice: boolean) => {
    const question = text.trim();
    if (question.length === 0) return;
    setReply(null);
    setConversation(null);
    void submit({ question, fromVoice, clarifications: [] });
  };

  const languageName = t(`lang.${prefs.language}`);
  // A new key per step remounts the screen body, so each step plays its entrance.
  const view = stage.at === "reply" ? `reply-${reply?.kind ?? ""}-${draft.clarifications.length}` : stage.at === "disclose" ? "home" : stage.at;

  /* ---------- home ---------- */
  if (stage.at === "home" || stage.at === "disclose") {
    const greeting: StringKey =
      hour < 11 ? "greet.morning" : hour < 13 ? "greet.noon" : hour < 18 ? "greet.afternoon" : "greet.evening";
    const aiOff = capabilities !== null && !capabilities.ai;
    const blocked = !online || aiOff;
    return (
      <>
        <div key={view} className="in">
          <div className="row">
            <Face />
            <div className="grow">
              <p className="sm mut">{t(greeting)}</p>
              <p className="b">LawLo</p>
            </div>
            <Link className="pill" href="/settings" aria-label={`${t("set.language")}: ${languageName}`}>
              <Icon name="globe" />
              {languageName}
            </Link>
          </div>
          {!online && (
            <div className="note dark" role="status">
              <Icon name="wifioff" />
              <span>{t("ask.offline")}</span>
            </div>
          )}
          {!content.askAvailable ? (
            <Empty pose="thinking" title={t("ask.empty.t")} detail={t("ask.empty.d")}>
              <Link className="btn dark" href="/learn">
                <Icon name="book" />
                {t("ask.goLearn")}
              </Link>
            </Empty>
          ) : (
            <>
              <h1 style={{ marginTop: 4 }}>{t("ask.title")}</h1>
              <p className="mut sm" style={{ marginTop: -6 }}>
                {t("ask.sub")}
              </p>
              {online && aiOff && (
                <div className="note warn" role="status">
                  <Icon name="info" />
                  <span>{t("ask.off")}</span>
                </div>
              )}
              <div className="orb-wrap">
                {blocked ? (
                  <span className="orb off">
                    <Icon name="micoff" />
                  </span>
                ) : (
                  <button type="button" className="orb capiz" aria-label={t(voiceReady ? "ask.orb" : "ask.type")} onClick={talk}>
                    <Icon name={voiceReady ? "mic" : "keyboard"} />
                  </button>
                )}
              </div>
              {blocked ? (
                <Link className="btn dark" style={{ alignSelf: "center" }} href="/learn">
                  <Icon name="book" />
                  {t("ask.goLearn")}
                </Link>
              ) : (
                <>
                  <div className="row" style={{ justifyContent: "center", gap: 10 }}>
                    {voiceReady && (
                      <button type="button" className="pill dark" onClick={talk}>
                        <Icon name="mic" />
                        {t("ask.talk")}
                      </button>
                    )}
                    <button type="button" className="pill" onClick={() => setStage({ at: "typing", text: "" })}>
                      <Icon name="keyboard" />
                      {t("ask.type")}
                    </button>
                  </div>
                  {content.starters.length > 0 && (
                    <>
                      <p className="cap mut" style={{ marginTop: 4 }}>
                        {t("ask.starters")}
                      </p>
                      <div className="tiles" style={{ gap: 8 }}>
                        {content.starters.slice(0, 4).map((starter, i) => {
                          const topic = content.topics.find((tp) => tp.id === starter.topicId);
                          return (
                            <button
                              key={starter.ruleId}
                              type="button"
                              className="sit"
                              style={{ background: starterColours[i % starterColours.length] }}
                              onClick={() => {
                                setReply(null);
                                void submit({
                                  question: tl(starter.text),
                                  fromVoice: false,
                                  ruleId: starter.ruleId,
                                  clarifications: [],
                                });
                              }}
                            >
                              <span className="ic">
                                <Icon name={topicIcons[topic?.icon ?? "school"]} />
                              </span>
                              {tl(starter.text)}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
        {stage.at === "disclose" && (
          <Sheet label={t("mic.before.title")} onClose={() => setStage({ at: "home" })}>
            <div className="row" style={{ gap: 12 }}>
              <span className="orb capiz" style={{ width: 56, height: 56, boxShadow: "0 0 0 6px var(--b-ube-50)" }}>
                <Icon name="mic" size={24} />
              </span>
              <h2>{t("mic.before.title")}</h2>
            </div>
            <div className="col" style={{ gap: 10 }}>
              {(["mic.before.a", "mic.before.b", "mic.before.c"] as const).map((key) => (
                <div key={key} className="row" style={{ alignItems: "flex-start", gap: 10 }}>
                  <span className="ok-c">
                    <Icon name="check" />
                  </span>
                  <p className="sm">{t(key)}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn cta full"
              onClick={() => {
                updatePrefs({ micDisclosed: true });
                void record();
              }}
            >
              {t("mic.before.on")}
            </button>
            <button type="button" className="btn soft full" onClick={() => setStage({ at: "typing", text: "" })}>
              <Icon name="keyboard" />
              {t("ask.type")}
            </button>
          </Sheet>
        )}
      </>
    );
  }

  /* ---------- voice ---------- */
  if (stage.at === "recording") {
    const seconds = recorder.seconds ?? 0;
    return (
      <div key={view} className="in center" style={{ justifyContent: "center", gap: 18 }}>
        <Focus />
        <span className="tag bad" style={{ fontSize: 13 }} role="status">
          ● {t("rec.tag")} · {languageName}
        </span>
        <p style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, maxWidth: "12em" }}>{t("rec.hint")}</p>
        <div className="wave live" aria-hidden="true">
          {[16, 30, 22, 40, 28, 14, 36, 24, 32, 18, 26].map((height, i) => (
            <i key={i} style={{ height }} />
          ))}
        </div>
        <button type="button" className="orb live" aria-label={t("a.stop")} onClick={recorder.stop}>
          <Icon name="stop" />
        </button>
        <p className="sm mut b">
          {t("rec.stop")} · {clock(seconds)} / {clock(MAX_RECORDING_SECONDS)}
        </p>
        <button
          type="button"
          className="btn soft"
          onClick={() => {
            recorder.cancel();
            setStage({ at: "home" });
          }}
        >
          {t("a.cancel")}
        </button>
      </div>
    );
  }

  if (stage.at === "transcribing") {
    return (
      <div key={view} className="in center" style={{ justifyContent: "center", gap: 14 }}>
        <Focus />
        <Lolo width={170} />
        <div className="row" role="status">
          <span className="spin" />
          <h2>{t("stt.title")}</h2>
        </div>
        <p className="sm mut">{t("stt.sub")}</p>
        <button
          type="button"
          className="btn soft"
          onClick={() => {
            request.current?.abort();
            setStage({ at: "home" });
          }}
        >
          {t("a.cancel")}
        </button>
      </div>
    );
  }

  if (stage.at === "review") {
    return (
      <div key={view} className="in">
        <Focus />
        <BackButton onClick={() => leaveDraft()} />
        <h1>{t("review.title")}</h1>
        <p className="mut" style={{ marginTop: -6 }}>
          {t("review.sub")}
        </p>
        <label className="field on" style={{ minHeight: 140, alignItems: "flex-start", fontSize: 20, fontWeight: 700, borderRadius: 22 }}>
          <span className="sr">{t("review.title")}</span>
          <textarea
            rows={5}
            maxLength={MAX_QUESTION_CHARS}
            value={stage.text}
            onChange={(event) => setStage({ at: "review", text: event.target.value })}
          />
        </label>
        <span className="tag plain" style={{ alignSelf: "flex-start" }}>
          <Icon name="mic" />
          {t("review.tag")} · {languageName}
        </span>
        <div className="note dark">
          <Icon name="lock" />
          <span>{t("type.privacy")}</span>
        </div>
        <div className="fill" />
        <div className="row">
          <button type="button" className="btn soft grow" onClick={() => void record()}>
            <Icon name="mic" />
            {t("review.again")}
          </button>
          <button
            type="button"
            className="btn acc grow"
            disabled={stage.text.trim().length === 0}
            onClick={() => send(stage.text, true)}
          >
            <Icon name="send" />
            {t("a.send")}
          </button>
        </div>
        {discardSheet}
      </div>
    );
  }

  /* ---------- typing ---------- */
  if (stage.at === "typing") {
    return (
      <div key={view} className="in">
        <Focus />
        <BackButton onClick={() => leaveDraft()} />
        <h1>{t("type.title")}</h1>
        {stage.notice && (
          <div className="note warn" role="status">
            <Icon name="micoff" />
            <span>{t(stage.notice)}</span>
          </div>
        )}
        <label className="field" style={{ minHeight: 140, alignItems: "flex-start", fontSize: 18, borderRadius: 22 }}>
          <span className="sr">{t("type.title")}</span>
          <textarea
            rows={5}
            autoFocus
            maxLength={MAX_QUESTION_CHARS}
            placeholder={t("type.placeholder")}
            value={stage.text}
            onChange={(event) => setStage({ ...stage, text: event.target.value })}
          />
        </label>
        <div className="note dark">
          <Icon name="lock" />
          <span>{t("type.privacy")}</span>
        </div>
        <div className="fill" />
        <button
          type="button"
          className="btn acc full"
          disabled={stage.text.trim().length === 0}
          onClick={() => send(stage.text, false)}
        >
          <Icon name="send" />
          {t("a.send")}
        </button>
        {discardSheet}
      </div>
    );
  }

  /* ---------- waiting and failures ---------- */
  if (stage.at === "checking") {
    return (
      <div key={view} className="in">
        <Focus />
        <BackButton onClick={cancelRequest} />
        <Said text={draft.question} voice={draft.fromVoice} />
        <div className="fill" style={{ display: "grid", placeItems: "center" }}>
          <div className="col center" style={{ gap: 14 }} role="status">
            <Lolo width={180} />
            <h2>{t("check.title")}</h2>
            <CheckingLine />
            <p className="xs mut">{t("check.wait")}</p>
          </div>
        </div>
        <button type="button" className="btn soft full" onClick={cancelRequest}>
          {t("a.cancel")}
        </button>
      </div>
    );
  }

  if (stage.at === "failed") {
    return <Failed stage={stage} draft={draft} onRetry={() => void submit(draft)} onBack={startOver} />;
  }

  /* ---------- replies ---------- */
  if (!reply) return null;

  const askAgain = () => void submit({ ...draft, clarifications: [] });
  const confirmSheet = confirmNew && (
    <Sheet label={t("new.title")} onClose={() => setConfirmNew(false)}>
      <h2>{t("new.title")}</h2>
      <p className="mut">{t("new.d")}</p>
      <button type="button" className="btn cta full" onClick={startOver}>
        {t("new.clear")}
      </button>
      <button type="button" className="btn soft full" onClick={() => setConfirmNew(false)}>
        {t("new.keep")}
      </button>
    </Sheet>
  );

  if (reply.kind === "clarify") {
    const answer = (value: string) =>
      void submit({ ...draft, ruleId: reply.ruleId, clarifications: [...draft.clarifications, { slotId: reply.slotId, value }] });
    const known = reply.options.filter((o) => o.value !== "unknown");
    const unknown = reply.options.find((o) => o.value === "unknown");
    return (
      <div key={view} className="in">
        <Focus />
        <StepsHeader
          label={t("clarify.step", { n: reply.round, m: MAX_CLARIFICATIONS })}
          step={reply.round}
          of={MAX_CLARIFICATIONS}
          onBack={() => leaveDraft()}
        />
        <Said text={draft.question} voice={draft.fromVoice} />
        {reply.facts.length > 0 && <FactRow label={t("clarify.soFar")} facts={reply.facts} onChange={askAgain} />}
        <div style={{ position: "relative", paddingRight: 96, minHeight: 120 }}>
          <div className="row" style={{ gap: 6, marginBottom: 6 }}>
            <b className="sm">Lolo</b>
            <AiTag />
          </div>
          <h2 style={{ fontSize: 25 }}>{reply.question}</h2>
          {reply.reason && (
            <p className="sm mut" style={{ marginTop: 6 }}>
              {reply.reason}
            </p>
          )}
          <Lolo width={118} style={{ position: "absolute", right: -18, top: -2 }} />
        </div>
        <div className={`choices${known.length > 3 || known.every((o) => o.label.length <= 14) ? " two" : ""}`} role="radiogroup" aria-label={reply.question}>
          {known.map((option) => (
            <Choice key={option.value} text={option.label} centered onClick={() => answer(option.value)} />
          ))}
        </div>
        {unknown && <Choice text={unknown.label} centered ghost onClick={() => answer(unknown.value)} />}
        <div className="fill" />
        {discardSheet}
      </div>
    );
  }

  if (reply.kind === "answer") {
    return (
      <>
        <AnswerBoard
          key={`${reply.ruleId}/${reply.branchId}`}
          reply={reply}
          draft={draft}
          onNew={() => setConfirmNew(true)}
          onChangeFacts={askAgain}
        />
        {confirmSheet}
      </>
    );
  }

  if (reply.kind === "insufficient") {
    return (
      <>
        <div key={view} className="in" style={{ gap: 10 }}>
          <Focus />
          <div className="row">
            <BackButton onClick={() => setConfirmNew(true)} />
            <div className="grow b">{t("answer.title")}</div>
          </div>
          {reply.facts.length > 0 && <FactRow label={t("answer.using")} facts={reply.facts} onChange={askAgain} />}
          <div className="hero" style={{ background: "#fff", boxShadow: "inset 0 0 0 2px var(--b-ink)", padding: "18px 16px", minHeight: 190 }}>
            <span className="stamp dep">
              {t("stamp.depends")} <small>{t("stamp.depends.s")}</small>
            </span>
            <p style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.18, letterSpacing: "-0.02em", marginTop: 12, maxWidth: "11em" }}>
              {t("insufficient.title")}
            </p>
            <p className="sm mut" style={{ maxWidth: "15.5em" }}>
              {reply.message}
            </p>
            <Lolo pose="worried" width={104} style={{ position: "absolute", right: -8, bottom: -14 }} />
          </div>
          {reply.missing && (
            <div className="card tint">
              <p className="cap acc-t">{t("insufficient.missing")}</p>
              <p className="sm b" style={{ marginTop: 4 }}>
                {reply.missing.question}
              </p>
              {reply.missing.check && (
                <>
                  <p className="cap acc-t" style={{ marginTop: 10 }}>
                    {t("insufficient.check")}
                  </p>
                  <p className="sm" style={{ marginTop: 4 }}>
                    {reply.missing.check}
                  </p>
                </>
              )}
            </div>
          )}
          <div className="row">
            <button type="button" className="btn soft grow" onClick={askAgain}>
              {t("insufficient.again")}
            </button>
            <Link className="btn soft grow" href={`/learn/lesson/${reply.learnMore.lessonId}`}>
              {t("insufficient.learn")}
            </Link>
          </div>
          <div className="row" style={{ flexWrap: "wrap", gap: 6 }}>
            <AiTag />
            <TrustTags trust={reply.trust} />
          </div>
          <div className="fill" />
          <AskAnother label={t("answer.another")} onClick={() => setConfirmNew(true)} />
        </div>
        {confirmSheet}
      </>
    );
  }

  if (reply.kind === "out_of_scope") {
    return (
      <div key={view} className="in">
        <Focus />
        <BackButton onClick={startOver} />
        <Said text={draft.question} voice={draft.fromVoice} />
        <div className="row" style={{ alignItems: "flex-end", gap: 4 }}>
          <Lolo pose="worried" width={104} style={{ marginLeft: -8, flex: "none" }} />
          <div className="bubble grow">
            <div className="row" style={{ gap: 6, marginBottom: 6 }}>
              <b className="sm">Lolo</b>
              <AiTag />
            </div>
            <p className="b">{t("oos.title")}</p>
            <p className="sm mut" style={{ marginTop: 4 }}>
              {t("oos.sub")}
            </p>
          </div>
        </div>
        {reply.coveredTopics.length > 0 && (
          <>
            <p className="cap mut">{t("oos.canHelp")}</p>
            <div className="row" style={{ flexWrap: "wrap", gap: 6 }}>
              {reply.coveredTopics.map((topic) => (
                <span key={topic} className="pill">
                  {topic}
                </span>
              ))}
            </div>
          </>
        )}
        <div className="list" style={{ alignItems: "flex-start" }}>
          <span className="ic" style={{ background: "var(--b-dagat-50)", color: "var(--b-dagat-deep)" }}>
            <Icon name="user" />
          </span>
          <span>
            <span className="t">{t("oos.person.t")}</span>
            <span className="m">{t("oos.person.d")}</span>
            <span className="tag warn" style={{ marginTop: 6 }}>
              {t("tag.pendingVerification")}
            </span>
          </span>
        </div>
        <div className="fill" />
        <AskAnother label={t("oos.else")} onClick={startOver} />
      </div>
    );
  }

  // safety
  return (
    <div key={view} className="in">
      <Focus />
      <BackButton onClick={startOver} />
      <Said text={draft.question} voice={draft.fromVoice} />
      <div className="hero" style={{ background: "var(--b-gumamela-50)", padding: 16 }}>
        <h2>{t("safety.title")}</h2>
        <p className="sm">{reply.message}</p>
      </div>
      {reply.actions.map((action) => {
        const inner = (
          <>
            <span className="ic" style={{ background: "var(--b-gumamela-50)", color: "var(--b-gumamela-deep)" }}>
              <Icon name={action.url?.startsWith("tel:") ? "phone" : "user"} />
            </span>
            <span className="grow">
              <span className="t">{action.label}</span>
            </span>
          </>
        );
        return action.url ? (
          <a key={action.label} className="list" href={action.url}>
            {inner}
          </a>
        ) : (
          <div key={action.label} className="list">
            {inner}
          </div>
        );
      })}
      {reply.trust !== "source_checked" && reply.trust !== "legal_reviewed" && (
        <span className="tag warn" style={{ alignSelf: "flex-start" }}>
          {t("safety.pending")}
        </span>
      )}
      <div className="fill" />
      <div className="note dark">
        <Icon name="lock" />
        <span>{t("safety.private")}</span>
      </div>
    </div>
  );
}

/** The facts an answer rests on, with one button to answer the questions again. */
function FactRow({ label, facts, onChange }: { label: string; facts: UsedFact[]; onChange: () => void }) {
  const { t } = useApp();
  return (
    <div className="facts" style={{ flexWrap: "wrap" }}>
      <span className="xs mut b">{label}</span>
      {facts.map((fact) => (
        <span key={fact.slotId} className="fact">
          {fact.label}
        </span>
      ))}
      <button type="button" className="fact" style={{ color: "var(--b-ube)" }} aria-label={t("answer.change")} onClick={onChange}>
        <Icon name="edit" size={15} />
      </button>
    </div>
  );
}

/** Looks like the composer in the mockups and starts a new question. */
function AskAnother({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="composer" style={{ width: "100%" }} onClick={onClick}>
      <span className="mic">
        <Icon name="plus" />
      </span>
      <span className="field">{label}</span>
    </button>
  );
}

/** Cycles through what Lolo is doing so a slow answer still looks like progress. */
function CheckingLine() {
  const { t } = useApp();
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setTick((n) => n + 1), 2200);
    return () => window.clearInterval(timer);
  }, []);
  const lines = ["check.l1", "check.l2", "check.l3"] as const;
  const key = tick >= 4 ? "check.slow" : lines[tick % lines.length];
  return (
    <div className="row sm b" style={{ minHeight: 28 }}>
      <span className="spin" />
      <span key={key} className="swap">
        {t(key)}
      </span>
    </div>
  );
}

function Failed(props: {
  stage: Extract<Stage, { at: "failed" }>;
  draft: Draft;
  onRetry: () => void;
  onBack: () => void;
}) {
  const { t } = useApp();
  const { stage, draft } = props;
  const [left, setLeft] = useState(() => (stage.until ? Math.max(0, Math.ceil((stage.until - Date.now()) / 1000)) : 0));

  useEffect(() => {
    if (!stage.until) return;
    const until = stage.until;
    const timer = window.setInterval(() => setLeft(Math.max(0, Math.ceil((until - Date.now()) / 1000))), 500);
    return () => window.clearInterval(timer);
  }, [stage.until]);

  const waiting = stage.reason === "rate" && left > 0;
  return (
    <div className="in">
      <Focus />
      <BackButton onClick={props.onBack} />
      <Said text={draft.question} voice={draft.fromVoice} />
      <div className="fill" style={{ display: "grid", placeItems: "center" }}>
        <div className="col center" style={{ gap: 12 }} role="status">
          <Lolo pose={stage.reason === "rate" ? "thinking" : "worried"} width={150} />
          <h2>{t(stage.reason === "rate" ? "rate.title" : "err.ai.title")}</h2>
          <p className="sm mut" style={{ maxWidth: "17em" }}>
            {t(stage.reason === "rate" ? "rate.d" : stage.reason === "offline" ? "ask.offline" : "err.ai.d")}
          </p>
          {waiting && (
            <span className="pill">
              <Icon name="clock" />
              {clock(left)}
            </span>
          )}
        </div>
      </div>
      <button type="button" className="btn cta full" disabled={waiting} onClick={props.onRetry}>
        <Icon name="refresh" />
        {t("a.tryAgain")}
      </button>
      <Link className="btn soft full" href="/learn">
        {t("err.practise")}
      </Link>
    </div>
  );
}

const stamps = {
  yes: { cls: "", word: "stamp.yes", small: "stamp.yes.s" },
  no: { cls: " no", word: "stamp.no", small: "stamp.no.s" },
  depends: { cls: " dep", word: "stamp.depends", small: "stamp.depends.s" },
} as const;

function firstSentence(text: string): string {
  const sentence = text.split(/(?<=[.!?])\s/)[0] ?? text;
  return sentence.length > 64 ? `${sentence.slice(0, 61).trimEnd()}…` : sentence;
}

/**
 * The answer: a verdict from the reviewed branch, then four tiles that open as
 * sheets. Only the "Why" wording comes from the model, and it says so.
 */
function AnswerBoard(props: { reply: Reply<"answer">; draft: Draft; onNew: () => void; onChangeFacts: () => void }) {
  const { reply, draft } = props;
  const { prefs, t } = useApp();
  const [sheet, setSheet] = useState<"why" | "do" | "law" | null>(null);
  const [lawStart, setLawStart] = useState<string | undefined>(undefined);
  // The explanation in standard and in simpler words. The first one arrived with the answer;
  // it counts as "simpler" only when the model really wrote it that way.
  const arrivedSimple = prefs.simpler && reply.generation === "live";
  const [wording, setWording] = useState<{ standard?: Wording; simple?: Wording }>(() => {
    const first = { text: reply.why, generation: reply.generation };
    return arrivedSimple ? { simple: first } : { standard: first };
  });
  const [simple, setSimple] = useState(arrivedSimple);
  const [rewording, setRewording] = useState(false);
  const [simplerFailed, setSimplerFailed] = useState(false);
  const voice = useReadAloud(prefs.language);

  const shown = (simple ? wording.simple : wording.standard) ?? wording.standard ?? wording.simple!;
  const passageIds = reply.legalBasis.map((c) => c.passageId);
  const stamp = stamps[reply.outcome];

  const toggleSimple = async () => {
    const want = !simple;
    setSimplerFailed(false);
    if (want ? wording.simple : wording.standard) {
      setSimple(want);
      return;
    }
    setRewording(true);
    const result = await postJson<{ paragraphs: string[]; generation: "live" | "prepared" }>("/api/reword", {
      target: "answer",
      ruleId: reply.ruleId,
      branchId: reply.branchId,
      question: draft.question,
      language: prefs.language,
      readingLevel: prefs.readingLevel,
      simpler: want,
      familiarity: prefs.familiarity,
    });
    setRewording(false);
    // Simpler words need the model. Without it the original stays, and the screen says so.
    if (!result.ok || (want && result.data.generation !== "live")) {
      if (want) setSimplerFailed(true);
      return;
    }
    const next = { text: result.data.paragraphs.join("\n\n"), generation: result.data.generation };
    setWording((w) => (want ? { ...w, simple: next } : { ...w, standard: next }));
    setSimple(want);
  };

  const readAloud = () => {
    if (voice.reading) {
      voice.stop();
      return;
    }
    const segments: Segment[] = [
      { label: t("answer.title"), text: reply.shortAnswer },
      { label: t("tile.why"), text: shown.text },
      { label: t("tile.do"), text: reply.whatYouCanDo.map((step, i) => `${i + 1}. ${step.text}`).join(" ") },
      { label: t("tile.law"), text: reply.legalBasis.map((c) => `${c.sourceTitle}, ${c.locator}. ${c.text}`).join(" ") },
    ];
    void voice.start(segments);
  };

  const steps = reply.whatYouCanDo.length;
  const tiles: { key: "why" | "law" | "do" | "more"; bg: string; fg: string; icon: IconName; title: string; detail: string }[] = [
    { key: "why", bg: "var(--b-mangga-50)", fg: "var(--b-mangga-ink)", icon: "info", title: t("tile.why"), detail: firstSentence(shown.text) },
    {
      key: "law",
      bg: "var(--b-dagat-50)",
      fg: "var(--b-dagat-deep)",
      icon: "doc",
      title: t("tile.law"),
      detail: `${reply.legalBasis[0]?.sourceTitle ?? ""} · ${passageIds.length === 1 ? t("tile.law.d1") : t("tile.law.d", { n: passageIds.length })}`,
    },
    {
      key: "do",
      bg: "var(--b-pandan-50)",
      fg: "var(--b-pandan-deep)",
      icon: "hand",
      title: t("tile.do"),
      detail: steps === 0 ? t("tile.do.none") : steps === 1 ? t("tile.do.d1") : t("tile.do.d", { n: steps }),
    },
    { key: "more", bg: "var(--b-dalandan-50)", fg: "var(--b-dalandan-deep)", icon: "book", title: t("tile.more"), detail: reply.learnMore.title },
  ];
  const readingLabel = voice.reading?.segments[voice.reading.index].label;

  return (
    <>
      <div className="in" style={{ gap: 10 }}>
        <Focus />
        <div className="row">
          <BackButton onClick={props.onNew} />
          <div className="grow b">{t("answer.title")}</div>
          <Helpers onRead={readAloud} reading={voice.reading !== null} onSimple={() => void toggleSimple()} simple={simple} />
        </div>
        {reply.facts.length > 0 && <FactRow label={t("answer.using")} facts={reply.facts} onChange={props.onChangeFacts} />}
        {(simple || rewording || simplerFailed) && (
          <div className="row" role="status">
            {rewording ? (
              <span className="row xs mut b">
                <span className="spin" />
                {t("simpler.working")}
              </span>
            ) : simplerFailed ? (
              <span className="xs mut b">{t("simpler.failed")}</span>
            ) : (
              <>
                <span className="tag ai">
                  <Icon name="simple" />
                  {t("simpler.tag")}
                </span>
                <div className="grow" />
                <button type="button" className="xs b" style={{ color: "var(--b-ube)" }} onClick={() => void toggleSimple()}>
                  {t("a.showOriginal")}
                </button>
              </>
            )}
          </div>
        )}
        <div className="hero ube banig" style={{ padding: "18px 16px 16px", minHeight: 190 }}>
          <span className={`stamp${stamp.cls}`}>
            {t(stamp.word)} <small>{t(stamp.small)}</small>
          </span>
          <p style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.02em", marginTop: 12, maxWidth: "11.5em" }}>
            {reply.shortAnswer}
          </p>
          <Lolo width={92} style={{ position: "absolute", right: -6, bottom: -30 }} />
        </div>
        <div className="tiles board">
          {tiles.map((tile) => {
            const highlighted = sheet === tile.key || (readingLabel !== undefined && readingLabel === tile.title);
            const inner = (
              <>
                <span className="ic" style={{ color: tile.fg }}>
                  <Icon name={tile.icon} />
                </span>
                <span>
                  <span className="t">{tile.title}</span>
                  <span className={`d${rewording && tile.key === "why" ? " busy" : ""}`}>{tile.detail}</span>
                </span>
              </>
            );
            return tile.key === "more" ? (
              <Link key={tile.key} className="tile" style={{ background: tile.bg }} href={`/learn/lesson/${reply.learnMore.lessonId}`}>
                {inner}
              </Link>
            ) : (
              <button
                key={tile.key}
                type="button"
                className={`tile${highlighted ? " hl" : ""}`}
                style={{ background: tile.bg }}
                onClick={() => {
                  setLawStart(undefined);
                  setSheet(tile.key as "why" | "do" | "law");
                }}
              >
                {inner}
              </button>
            );
          })}
        </div>
        <div className="row" style={{ flexWrap: "wrap", gap: 6 }}>
          <AiTag />
          <TrustTags trust={reply.trust} />
        </div>
        <div className="fill" />
        {voice.reading || voice.problem ? (
          <Player reading={voice.reading} problem={voice.problem} onPause={voice.togglePause} onStop={voice.stop} />
        ) : (
          <AskAnother label={t("answer.another")} onClick={props.onNew} />
        )}
      </div>

      {sheet === "why" && (
        <Sheet label={t("tile.why")} onClose={() => setSheet(null)}>
          <SheetHead tone="warn" icon="info" label={t("tile.why")} onClose={() => setSheet(null)} />
          <h2>{reply.shortAnswer}</h2>
          {shown.text.split(/\n\s*\n/).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <p className="xs mut b">{t(shown.generation === "live" ? "answer.byAI" : "answer.byTeam")}</p>
          <SourceChips
            passageIds={passageIds}
            onOpen={(pid) => {
              setLawStart(pid);
              setSheet("law");
            }}
          />
          <div className="row">
            <button type="button" className="btn soft sm grow" style={{ paddingInline: 10 }} onClick={() => setSheet("law")}>
              {t("tile.law")}
            </button>
            {steps > 0 && (
              <button type="button" className="btn soft sm grow" style={{ paddingInline: 10 }} onClick={() => setSheet("do")}>
                {t("tile.do")}
              </button>
            )}
          </div>
        </Sheet>
      )}
      {sheet === "do" && (
        <Sheet label={t("tile.do")} onClose={() => setSheet(null)}>
          <SheetHead tone="ok" icon="hand" label={t("tile.do")} onClose={() => setSheet(null)} />
          {steps === 0 && <p className="mut">{t("tile.do.none")}</p>}
          {reply.whatYouCanDo.map((step, i) => (
            <div key={i} className="row" style={{ alignItems: "flex-start", gap: 12 }}>
              <span
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "var(--b-pandan-deep)",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 800,
                  flex: "none",
                }}
              >
                {i + 1}
              </span>
              <div>
                <p className="b">{step.text}</p>
                {step.referralUrl && (
                  <a className="sm b" style={{ color: "var(--b-dagat-deep)" }} href={step.referralUrl} target="_blank" rel="noopener noreferrer">
                    {new URL(step.referralUrl).hostname}
                  </a>
                )}
              </div>
            </div>
          ))}
        </Sheet>
      )}
      {sheet === "law" && <SourceSheet passageIds={passageIds} start={lawStart} onClose={() => setSheet(null)} />}
    </>
  );
}

interface Wording {
  text: string;
  generation: "live" | "prepared";
}
