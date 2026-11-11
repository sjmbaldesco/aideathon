"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { Lolo } from "@/components/ui";
import { lessonState, useProgress } from "@/lib/ui/store";
import { doneCount, lessonsOf, orderedLessons, topicLook } from "./topics";

/** Learn home: the next lesson to practise, then the topics. No streaks, no scores. */
export function LearnHome() {
  const { content, prefs, t, tl } = useApp();
  const progress = useProgress();
  const lessons = orderedLessons(content);
  const state = (lessonId: string) => {
    const lesson = lessons.find((l) => l.id === lessonId)!;
    return lessonState(progress[lessonId], lesson.questions.map((q) => q.id));
  };
  const next = lessons.find((l) => state(l.id) !== "done") ?? lessons[0];
  const allDone = lessons.length > 0 && lessons.every((l) => state(l.id) === "done");
  const returning = !allDone && lessons.some((l) => state(l.id) !== "new");
  const count = (n: number) => (n === 1 ? t("learn.situation1") : t("learn.situations", { n }));

  // Topics with lessons come first, and the first of them gets the tall tile.
  const topics = [...content.topics].sort((a, b) => Number(b.lessonIds.length > 0) - Number(a.lessonIds.length > 0));

  return (
    <div className="in">
      <div className="row">
        <div className="grow">
          <p className="sm mut">{t(returning ? "learn.back" : "learn.hello")}</p>
          <h1 style={{ fontSize: 30 }}>{t(returning ? "learn.backTitle" : "learn.title")}</h1>
        </div>
        <Link className="pill" href="/settings" aria-label={`${t("set.language")}: ${t(`lang.${prefs.language}`)}`}>
          <Icon name="globe" />
          {t(`lang.${prefs.language}`)}
        </Link>
      </div>

      {next ? (
        <div className="hero dal banig" style={{ minHeight: 170 }}>
          <p className="cap">
            {t(allDone ? "learn.allDone" : state(next.id) === "new" ? "learn.startHere" : "learn.continue")}
          </p>
          <p style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.03em", maxWidth: "8.5em" }}>{tl(next.title)}</p>
          {state(next.id) === "in_progress" ? (
            <>
              <span className="meter" style={{ maxWidth: "12em", marginTop: 4 }}>
                <i style={{ width: `${(Object.keys(progress[next.id]?.results ?? {}).length / Math.max(1, next.questions.length)) * 100}%` }} />
              </span>
              <p className="xs b">{count(next.questions.length)}</p>
            </>
          ) : (
            <p className="sm b" style={{ maxWidth: "12em" }}>
              {count(next.questions.length)}
            </p>
          )}
          <Link className="btn dark sm" style={{ alignSelf: "flex-start", marginTop: 4 }} href={`/learn/lesson/${next.id}`}>
            {t(allDone ? "learn.again" : state(next.id) === "in_progress" ? "learn.keepGoing" : "learn.start")} <Icon name="chev" />
          </Link>
          <Lolo width={132} style={{ position: "absolute", right: -10, bottom: -34 }} />
        </div>
      ) : (
        <div className="hero dal banig" style={{ minHeight: 150 }}>
          <p className="cap">{t("learn.soon")}</p>
          <p style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: "8em" }}>{t("learn.empty.t")}</p>
          <p className="sm b" style={{ maxWidth: "14.5em" }}>
            {t("learn.empty.d")}
          </p>
          <Lolo width={110} style={{ position: "absolute", right: -10, bottom: -30 }} />
        </div>
      )}

      <div className="row">
        <p className="cap mut grow">{t("learn.topics")}</p>
        {prefs.saveProgress && (returning || allDone) && (
          <span className="tag plain">
            <Icon name="lock" />
            {t("learn.saved")}
          </span>
        )}
      </div>
      <div className="bento">
        {topics.map((topic, i) => {
          const look = topicLook[topic.icon];
          const topicLessons = lessonsOf(content, topic);
          const done = doneCount(topicLessons, progress);
          const open = topicLessons.length > 0;
          const big = i === 0;
          const meta = !open
            ? t("learn.soon")
            : done > 0
              ? t("learn.doneOf", { a: done, b: topicLessons.length })
              : topicLessons.length === 1
                ? t("learn.lesson1")
                : t("learn.lessons", { n: topicLessons.length });
          return (
            <Link
              key={topic.id}
              className="bt"
              href={`/learn/${topic.id}`}
              style={{
                gridRow: big ? "span 2" : undefined,
                background: open ? (big ? "var(--b-mangga)" : look.bg === "var(--b-mangga)" ? "var(--b-mangga-50)" : look.bg) : "#EFEDF4",
                opacity: open ? 1 : 0.75,
              }}
            >
              <span className="ic" style={{ color: open && !big ? look.fg : "var(--b-ink)" }}>
                <Icon name={look.icon} />
              </span>
              <span>
                <span className="t" style={big ? { fontSize: 20 } : undefined}>
                  {tl(topic.title)}
                </span>
                <span className="m" style={big && open ? { color: "var(--b-ink)" } : undefined}>
                  {meta}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
