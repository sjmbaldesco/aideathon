"use client";

import { Focus } from "@/lib/ui/focus";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { SourceChips, SourceSheet } from "@/components/SourceSheet";
import { AiTag, Choice, Helpers, Lolo, Player, Sheet, SheetHead, StepsHeader, ToggleRow, TrustTags } from "@/components/ui";
import type { Feedback } from "@/lib/assistant/feedback";
import type { PublicLesson, PublicQuestion } from "@/lib/content/views";
import { postJson } from "@/lib/ui/api";
import { useReadAloud } from "@/lib/ui/speech";
import { markRead, recordResult, updatePrefs, type QuestionResult } from "@/lib/ui/store";
import { NotFound } from "./NotFound";

type Phase =
  | { at: "reading" }
  /** `retry` is a prepared question on the same rule, asked after a wrong answer. */
  | { at: "question"; index: number; retry?: { question: PublicQuestion; repeat: boolean } }
  | {
      at: "feedback";
      index: number;
      question: PublicQuestion;
      isRetry: boolean;
      selected: string[];
      feedback: Feedback;
      /** The personal explanation: still being written, written by the model, or the team's text. */
      personal: "none" | "loading" | "live" | "team" | "team_fallback";
    }
  | { at: "done" };

export function LessonFlow({ lessonId }: { lessonId: string }) {
  const { content } = useApp();
  const lesson = content.lessons.find((l) => l.id === lessonId);
  if (!lesson) return <NotFound />;
  return <Lesson key={lesson.id} lesson={lesson} />;
}

/**
 * One lesson: a short reading, then practice. The answer key and every
 * explanation come from the server; the browser never holds a key. A wrong
 * answer shows the key at once, then an explanation, then a prepared retry.
 */
function Lesson({ lesson }: { lesson: PublicLesson }) {
  const { content, prefs, t, tl, capabilities } = useApp();
  const [phase, setPhase] = useState<Phase>(lesson.reading ? { at: "reading" } : { at: "question", index: 0 });
  const [selected, setSelected] = useState<string[]>([]);
  const [checking, setChecking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [outcomes, setOutcomes] = useState<Record<string, QuestionResult>>({});
  const [attempted, setAttempted] = useState<string[]>([]);
  const [sheet, setSheet] = useState<{ kind: "law"; passageIds: string[]; start?: string } | { kind: "notes" } | { kind: "do" } | null>(null);
  const [leaving, setLeaving] = useState(false);
  const [simple, setSimple] = useState<{ state: "off" | "loading" | "on" | "failed"; paragraphs?: string[] }>({ state: "off" });
  const voice = useReadAloud(prefs.language);
  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const topic = content.topics.find((tp) => tp.id === lesson.topicId);
  const backHref = topic ? `/learn/${topic.id}` : "/learn";
  const total = lesson.questions.length + (lesson.reading ? 1 : 0);
  const title = tl(lesson.title);

  const simplify = async () => {
    setSimple({ state: "loading" });
    const result = await postJson<{ paragraphs: string[]; generation: "live" | "prepared" }>("/api/reword", {
      target: "lesson",
      lessonId: lesson.id,
      language: prefs.language,
      readingLevel: prefs.readingLevel,
      simpler: true,
      familiarity: prefs.familiarity,
    });
    if (!alive.current) return;
    if (result.ok && result.data.generation === "live") setSimple({ state: "on", paragraphs: result.data.paragraphs });
    else setSimple({ state: "failed" });
  };

  // A student who asked for simpler words everywhere gets the reading that way without tapping.
  const wantsSimple = prefs.simpler && lesson.reading !== null && capabilities?.ai === true;
  const askedSimple = useRef(false);
  useEffect(() => {
    if (!wantsSimple || askedSimple.current) return;
    askedSimple.current = true;
    void simplify();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once, when the pref and the model are both known
  }, [wantsSimple]);

  const go = (next: Phase) => {
    voice.stop();
    voice.clearProblem();
    setSelected([]);
    setFailed(false);
    setSheet(null);
    setPhase(next);
  };

  // The app keeps a screen alive after leaving it, so a finished lesson is put back to its start on the way out.
  const restart = () => {
    setOutcomes({});
    setAttempted([]);
    go(lesson.reading ? { at: "reading" } : { at: "question", index: 0 });
  };

  const nextAfter = (index: number): Phase =>
    index + 1 < lesson.questions.length ? { at: "question", index: index + 1 } : { at: "done" };

  const check = async (question: PublicQuestion, index: number, isRetry: boolean) => {
    setChecking(true);
    setFailed(false);
    const body = {
      questionId: question.id,
      selectedIds: selected,
      language: prefs.language,
      readingLevel: prefs.readingLevel,
      simpler: prefs.simpler,
      attemptedIds: attempted,
    };
    // First the key and the team's explanation, with no model call, so nothing waits on AI.
    const scored = await postJson<Feedback>("/api/feedback", { ...body, personalize: false });
    if (!alive.current) return;
    setChecking(false);
    if (!scored.ok) {
      setFailed(true);
      return;
    }
    const feedback = scored.data;
    const base = lesson.questions[index].id;
    const result: QuestionResult = feedback.score.correct ? (isRetry || outcomes[base] === "seen" ? "retry" : "correct") : "seen";
    setOutcomes((o) => ({ ...o, [base]: result }));
    setAttempted((a) => [...a, question.id]);
    recordResult(lesson.id, base, result, content.releaseVersion);

    const aiOn = capabilities?.ai === true;
    const shown: Extract<Phase, { at: "feedback" }> = {
      at: "feedback",
      index,
      question,
      isRetry,
      selected,
      feedback,
      personal: feedback.score.correct ? "none" : aiOn ? "loading" : "team",
    };
    voice.stop();
    setPhase(shown);
    if (feedback.score.correct || !aiOn) return;

    // Then, after a wrong answer only, a personal explanation reworded from the same key.
    const personal = await postJson<Feedback>("/api/feedback", { ...body, personalize: true });
    if (!alive.current) return;
    setPhase((current) => {
      if (current.at !== "feedback" || current.question.id !== question.id || current.personal !== "loading") return current;
      if (personal.ok && personal.data.generation === "live") {
        return { ...current, personal: "live", feedback: { ...current.feedback, explanation: personal.data.explanation } };
      }
      return { ...current, personal: "team_fallback" };
    });
  };

  const sheets = (
    <>
      {leaving && (
        <Sheet label={t("leave.title")} onClose={() => setLeaving(false)}>
          <div className="col center" style={{ gap: 10 }}>
            <Lolo pose="worried" width={110} />
            <h2>{t("leave.title")}</h2>
            <p className="mut">{t("leave.d")}</p>
          </div>
          <button type="button" className="btn cta full" onClick={() => setLeaving(false)}>
            {t("leave.stay")}
          </button>
          <Link className="btn soft full" href={backHref}>
            {t("leave.go")}
          </Link>
        </Sheet>
      )}
      {sheet?.kind === "law" && <SourceSheet passageIds={sheet.passageIds} start={sheet.start} onClose={() => setSheet(null)} />}
      {phase.at === "feedback" && sheet?.kind === "notes" && (
        <Sheet label={t("fb.whyNot")} onClose={() => setSheet(null)}>
          <SheetHead tone="bad" icon="x" label={t("fb.whyNot")} onClose={() => setSheet(null)} />
          {phase.feedback.optionNotes.map((note) => (
            <div key={note.optionId} className="card col" style={{ gap: 4 }}>
              <p className="b">{note.text}</p>
              <p className="sm mut">{note.rationale}</p>
            </div>
          ))}
        </Sheet>
      )}
      {phase.at === "feedback" && sheet?.kind === "do" && (
        <Sheet label={t("tile.do")} onClose={() => setSheet(null)}>
          <SheetHead tone="ok" icon="hand" label={t("tile.do")} onClose={() => setSheet(null)} />
          {phase.feedback.whatYouCanDo.map((step, i) => (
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
              <p className="b">{step.text}</p>
            </div>
          ))}
        </Sheet>
      )}
    </>
  );
  const player = <Player reading={voice.reading} problem={voice.problem} onPause={voice.togglePause} onStop={voice.stop} />;

  // A new key per step remounts the screen body, so each step plays its entrance.
  const view =
    phase.at === "question"
      ? `q-${phase.index}-${phase.retry ? "retry" : "first"}`
      : phase.at === "feedback"
        ? `f-${phase.index}-${phase.isRetry ? "retry" : "first"}`
        : phase.at;

  /* ---------- reading ---------- */
  if (phase.at === "reading" && lesson.reading) {
    const reading = lesson.reading;
    const original = reading.paragraphs.map(tl);
    const paragraphs = simple.state === "on" && simple.paragraphs ? simple.paragraphs : original;
    const read = () => (voice.reading ? voice.stop() : void voice.start(paragraphs.map((text) => ({ label: title, text }))));
    return (
      <>
        <div key={view} className="in">
          <Focus />
          <StepsHeader label={`${t("lesson.of", { n: 1, m: total })} · ${title}`} step={1} of={total} backHref={backHref} />
          <div className="row">
            <h1 className="grow" style={{ fontSize: 29 }}>
              {title}
            </h1>
            <Helpers
              onRead={read}
              reading={voice.reading !== null}
              onSimple={() => (simple.state === "on" ? setSimple({ state: "off" }) : void simplify())}
              simple={simple.state === "on"}
            />
          </div>
          <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
            <TrustTags trust={lesson.trust} />
          </div>
          {simple.state !== "off" && (
            <div className="row" role="status">
              {simple.state === "loading" ? (
                <span className="row xs mut b">
                  <span className="spin" />
                  {t("simpler.working")}
                </span>
              ) : simple.state === "failed" ? (
                <span className="xs mut b">{t("simpler.failed")}</span>
              ) : (
                <>
                  <span className="tag ai">
                    <Icon name="simple" />
                    {t("simpler.tag")}
                  </span>
                  <div className="grow" />
                  <button type="button" className="xs b acc-t" onClick={() => setSimple({ state: "off" })}>
                    {t("a.showOriginal")}
                  </button>
                </>
              )}
            </div>
          )}
          <div
            className={`card col reading${simple.state === "loading" ? " busy" : ""}`}
            aria-busy={simple.state === "loading"}
            style={{ gap: 10, fontSize: simple.state === "on" ? 19 : 17.5 }}
          >
            {paragraphs.map((paragraph, i) => (
              <p key={i}>
                <span className={voice.reading?.index === i ? "hlp" : undefined}>{paragraph}</span>
              </p>
            ))}
            <SourceChips passageIds={reading.passageIds} onOpen={(pid) => setSheet({ kind: "law", passageIds: reading.passageIds, start: pid })} />
          </div>
          {reading.tip && !voice.reading && (
            <div className="row" style={{ alignItems: "flex-end", gap: 4 }}>
              <Lolo width={92} style={{ marginLeft: -8, flex: "none" }} />
              <div className="bubble grow">
                <b className="sm">Lolo</b>
                <p className="sm" style={{ marginTop: 4 }}>
                  {tl(reading.tip)}
                </p>
              </div>
            </div>
          )}
          <div className="fill" />
          {player}
          <button
            type="button"
            className="btn cta full"
            onClick={() => {
              markRead(lesson.id, content.releaseVersion);
              go({ at: "question", index: 0 });
            }}
          >
            {t("lesson.practise")}
          </button>
        </div>
        {sheets}
      </>
    );
  }

  /* ---------- a question ---------- */
  if (phase.at === "question") {
    const question = phase.retry?.question ?? lesson.questions[phase.index];
    const step = phase.index + 1 + (lesson.reading ? 1 : 0);
    const multi = question.kind === "multi";
    const pick = (id: string) =>
      setSelected((current) => (multi ? (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]) : [id]));
    const twoUp = !multi && question.options.length === 2 && question.options.every((o) => tl(o.text).length <= 12);
    const read = () =>
      voice.reading
        ? voice.stop()
        : void voice.start([
            { label: t("lesson.situation"), text: tl(question.situation) },
            { label: tl(question.title), text: `${tl(question.prompt)} ${question.options.map((o) => tl(o.text)).join(". ")}` },
          ]);
    return (
      <div key={view} className="in">
        <Focus />
        <StepsHeader
          label={phase.retry ? t(phase.retry.repeat ? "retry.capSame" : "retry.cap") : `${t("lesson.of", { n: step, m: total })} · ${title}`}
          step={step}
          of={total}
          onBack={() => setLeaving(true)}
        />
        {phase.retry && !phase.retry.repeat && (
          <span className="tag plain" style={{ alignSelf: "flex-start" }}>
            <Icon name="refresh" />
            {t("retry.tag")}
          </span>
        )}
        <div className="row">
          <h1 className="grow" style={{ fontSize: 29 }}>
            {tl(question.title)}
          </h1>
          <Helpers onRead={read} reading={voice.reading !== null} />
        </div>
        <div className="card">
          <p className="cap acc-t">{t("lesson.situation")}</p>
          <p style={{ marginTop: 4 }}>{tl(question.situation)}</p>
        </div>
        <h2 style={{ fontSize: 22 }}>{tl(question.prompt)}</h2>
        {multi && <p className="sm mut b">{t("lesson.tapFacts")}</p>}
        <div className={`choices${twoUp ? " two" : ""}`} role={multi ? "group" : "radiogroup"} aria-label={tl(question.prompt)}>
          {question.options.map((option) => (
            <Choice
              key={option.id}
              text={tl(option.text)}
              multi={multi}
              centered={twoUp}
              state={selected.includes(option.id) ? "sel" : undefined}
              disabled={checking}
              onClick={() => pick(option.id)}
            />
          ))}
        </div>
        {failed && (
          <div className="note bad" role="alert">
            <Icon name="alert" />
            <span>{t("lesson.failed")}</span>
          </div>
        )}
        <div className="fill" />
        {player}
        <button
          type="button"
          className="btn cta full"
          disabled={selected.length === 0 || checking}
          onClick={() => void check(question, phase.index, phase.retry !== undefined)}
        >
          {checking ? t("lesson.checking") : t("lesson.check")}
        </button>
        {sheets}
      </div>
    );
  }

  /* ---------- feedback ---------- */
  if (phase.at === "feedback") {
    const { feedback, question } = phase;
    const step = phase.index + 1 + (lesson.reading ? 1 : 0);
    const passageIds = feedback.legalBasis.map((c) => c.passageId);
    const openLaw = (start?: string) => setSheet({ kind: "law", passageIds, start });
    const last = phase.index + 1 >= lesson.questions.length;
    const nextLabel = t(last ? "fb.finish" : "fb.next");
    const header = (
      <StepsHeader label={`${t("lesson.of", { n: step, m: total })} · ${title}`} step={step} of={total} onBack={() => setLeaving(true)} />
    );
    const read = () =>
      voice.reading ? voice.stop() : void voice.start([{ label: t("fb.why"), text: feedback.explanation }]);

    if (feedback.score.correct) {
      const rightText =
        question.kind === "single"
          ? tl(question.options.find((o) => feedback.score.options.some((r) => r.id === o.id && r.correct))!.text)
          : question.options
              .filter((o) => feedback.score.options.some((r) => r.id === o.id && r.correct))
              .map((o) => tl(o.text))
              .join(" ");
      return (
        <>
          <div key={view} className="in" style={{ gap: 10 }}>
            <Focus />
            {header}
            <div className="hero" style={{ background: "var(--b-pandan-deep)", color: "#fff", minHeight: 150 }}>
              <span className="stamp" style={{ background: "#fff" }}>
                {t("stamp.right")} <small>{t("stamp.right.s")}</small>
              </span>
              <p style={{ fontSize: question.kind === "single" ? 21 : 17, fontWeight: 800, lineHeight: 1.15, marginTop: 10, maxWidth: question.kind === "single" ? "11em" : "13em" }}>
                {rightText}
              </p>
              <Lolo width={92} style={{ position: "absolute", right: -6, bottom: -28 }} />
            </div>
            <div className="card">
              <div className="row">
                <p className="cap grow" style={{ color: "var(--b-pandan-deep)" }}>
                  {t("fb.why")}
                </p>
                <span className="tag plain">{t("fb.notAI")}</span>
              </div>
              <p className="sm" style={{ marginTop: 4 }}>
                {feedback.explanation}
              </p>
            </div>
            <button type="button" className="list" style={{ background: "var(--b-dagat-50)", boxShadow: "none" }} onClick={() => openLaw()}>
              <span className="ic" style={{ background: "#fff", color: "var(--b-dagat-deep)" }}>
                <Icon name="doc" />
              </span>
              <span className="grow">
                <span className="t">{t("tile.law")}</span>
                <span className="m">{feedback.legalBasis.map((c) => `${c.sourceTitle} ${c.locator}`).join(" · ")}</span>
              </span>
              <Icon name="chev" />
            </button>
            {feedback.whatYouCanDo.length > 0 && (
              <button type="button" className="list" style={{ background: "var(--b-pandan-50)", boxShadow: "none" }} onClick={() => setSheet({ kind: "do" })}>
                <span className="ic" style={{ background: "#fff", color: "var(--b-pandan-deep)" }}>
                  <Icon name="hand" />
                </span>
                <span className="grow">
                  <span className="t">{t("tile.do")}</span>
                  <span className="m">{feedback.whatYouCanDo[0].text}</span>
                </span>
                <Icon name="chev" />
              </button>
            )}
            <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
              <TrustTags trust={feedback.trust} />
            </div>
            <div className="fill" />
            {player}
            <div className="row">
              <Helpers onRead={read} reading={voice.reading !== null} />
              <button type="button" className="btn cta grow" onClick={() => go(nextAfter(phase.index))}>
                {nextLabel}
              </button>
            </div>
          </div>
          {sheets}
        </>
      );
    }

    const canRetry = !phase.isRetry && feedback.retry !== null;
    return (
      <>
        <div key={view} className="in" style={{ gap: 10 }}>
          <Focus />
          {header}
          <div className="card">
            <p className="sm">{tl(question.situation)}</p>
          </div>
          <h2>{tl(question.prompt)}</h2>
          <div className={`choices${question.options.length === 2 ? " two" : ""}`}>
            {feedback.score.options.map((result) => {
              const option = question.options.find((o) => o.id === result.id)!;
              const state = result.correct ? "right" : result.selected ? "wrong" : undefined;
              const sub = result.correct
                ? t(question.kind === "multi" && !result.selected ? "fb.missed" : "fb.correct")
                : result.selected
                  ? t("fb.yours")
                  : undefined;
              return <Choice key={result.id} text={tl(option.text)} multi={question.kind === "multi"} state={state} sub={sub} disabled />;
            })}
          </div>
          {phase.personal === "loading" || phase.personal === "live" ? (
            <div style={{ display: "flex", gap: 4, alignItems: "flex-end" }}>
              <Lolo pose={phase.personal === "live" ? "worried" : "thinking"} width={92} style={{ marginLeft: -8, flex: "none" }} />
              <div className="bubble grow col" style={{ gap: 8 }} aria-live="polite">
                <div className="row" style={{ gap: 6 }}>
                  <b className="sm">Lolo</b>
                  <AiTag />
                </div>
                {phase.personal === "loading" ? (
                  <>
                    <div className="row sm mut">
                      <span className="spin" />
                      {t("fb.looking")}
                    </div>
                    <div className="skel" />
                    <div className="skel" style={{ width: "80%" }} />
                    <div className="skel" style={{ width: "55%" }} />
                  </>
                ) : (
                  <>
                    <p className="sm">{feedback.explanation}</p>
                    <p className="xs mut">{t("fb.byAI")}</p>
                    <SourceChips passageIds={passageIds} onOpen={openLaw} />
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="card col" style={{ gap: 8 }}>
                <div className="row">
                  <p className="cap acc-t grow">{t("fb.team")}</p>
                  <span className="tag plain">{t("fb.notAI")}</span>
                </div>
                <p>{feedback.explanation}</p>
                <SourceChips passageIds={passageIds} onOpen={openLaw} />
              </div>
              {phase.personal === "team_fallback" && (
                <div className="note info">
                  <Icon name="info" />
                  <span>{t("fb.fallback")}</span>
                </div>
              )}
            </>
          )}
          <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
            {feedback.optionNotes.length > 0 && (
              <button type="button" className="pill" onClick={() => setSheet({ kind: "notes" })}>
                <Icon name="x" />
                {t("fb.whyNot")}
              </button>
            )}
            <TrustTags trust={feedback.trust} />
          </div>
          <div className="fill" />
          {player}
          <div className="row">
            <Helpers onRead={phase.personal === "loading" ? undefined : read} reading={voice.reading !== null} />
            {canRetry ? (
              <>
                <button type="button" className="btn soft" onClick={() => go(nextAfter(phase.index))}>
                  {t("fb.skip")}
                </button>
                <button
                  type="button"
                  className="btn cta grow"
                  disabled={phase.personal === "loading"}
                  onClick={() => go({ at: "question", index: phase.index, retry: feedback.retry! })}
                >
                  {t(feedback.retry!.repeat ? "fb.trySame" : "fb.trySimilar")}
                </button>
              </>
            ) : (
              <button type="button" className="btn cta grow" onClick={() => go(nextAfter(phase.index))}>
                {nextLabel}
              </button>
            )}
          </div>
        </div>
        {sheets}
      </>
    );
  }

  /* ---------- done ---------- */
  const n = lesson.questions.length;
  const tags = {
    correct: { tone: "ok", icon: "check", key: "done.first" },
    retry: { tone: "info", icon: "refresh", key: "done.retry" },
    seen: { tone: "plain", icon: "book", key: "done.seen" },
  } as const;
  return (
    <div key={view} className="in">
      <Focus />
      <div className="hero dal banig center" style={{ minHeight: 230, justifyContent: "flex-end", paddingBottom: 18 }}>
        <Lolo width={140} />
        <h1>{t("done.title")}</h1>
        <p className="sm b">
          {title} · {n === 1 ? t("learn.situation1") : t("learn.situations", { n })}
        </p>
      </div>
      <div className="card" style={{ padding: "4px 16px" }}>
        {lesson.questions.map((question) => {
          const tag = tags[outcomes[question.id] ?? "seen"];
          return (
            <div key={question.id} className="set">
              <span className="t">{tl(question.title)}</span>
              <span className={`tag ${tag.tone}`}>
                <Icon name={tag.icon} />
                {t(tag.key)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="card" style={{ padding: "4px 16px" }}>
        <ToggleRow
          title={t("done.save.t")}
          detail={t(prefs.saveProgress ? "done.save.on" : "done.save.off")}
          on={prefs.saveProgress}
          onChange={(on) => updatePrefs({ saveProgress: on })}
        />
      </div>
      <div className="fill" />
      <div className="row">
        {content.askAvailable && (
          <Link className="btn soft grow" href="/" onClick={restart}>
            <Icon name="chat" />
            {t("done.ask")}
          </Link>
        )}
        <Link className="btn cta grow" href="/learn" onClick={restart}>
          {t("done.more")}
        </Link>
      </div>
    </div>
  );
}
