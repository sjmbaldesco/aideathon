"use client";

import { Focus } from "@/lib/ui/focus";
import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { BackButton, Empty, Face, TrustTags } from "@/components/ui";
import { lessonState, useProgress } from "@/lib/ui/store";
import { NotFound } from "./NotFound";
import { lessonsOf, topicLook, weakestTrust } from "./topics";

const stateTag = {
  done: { tone: "ok", key: "topic.done" },
  in_progress: { tone: "warn", key: "topic.inProgress" },
  new: { tone: "info", key: "topic.new" },
} as const;

/** One topic: its lessons, each a short read followed by practice. */
export function TopicScreen({ topicId }: { topicId: string }) {
  const { content, t, tl } = useApp();
  const progress = useProgress();
  const topic = content.topics.find((tp) => tp.id === topicId);
  if (!topic) return <NotFound />;
  const look = topicLook[topic.icon];
  const lessons = lessonsOf(content, topic);
  const trust = weakestTrust(lessons.map((l) => l.trust));

  return (
    <div className="in">
      <Focus />
      <BackButton href="/learn" />
      <div className="hero" style={{ background: "var(--b-mangga)", minHeight: 132 }}>
        <span style={{ width: 44, height: 44, borderRadius: 14, background: "rgba(255,255,255,.75)", display: "grid", placeItems: "center" }}>
          <Icon name={look.icon} />
        </span>
        <h1 style={{ fontSize: 30 }}>{tl(topic.title)}</h1>
        <p className="sm b">
          {lessons.length === 0 ? t("learn.soon") : lessons.length === 1 ? t("learn.lesson1") : t("learn.lessons", { n: lessons.length })}
        </p>
      </div>
      {trust && (
        <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
          <TrustTags trust={trust} />
        </div>
      )}
      {lessons.length === 0 && <Empty pose="thinking" title={t("topic.soon.t")} detail={t("topic.soon.d")} />}
      {lessons.map((lesson) => {
        const tag = stateTag[lessonState(progress[lesson.id], lesson.questions.map((q) => q.id))];
        const n = lesson.questions.length;
        return (
          <Link key={lesson.id} className="list" href={`/learn/lesson/${lesson.id}`}>
            <span className="ic" style={{ background: "var(--b-dalandan-50)", color: "var(--b-dalandan-deep)" }}>
              <Icon name={lesson.reading ? "book" : "hand"} />
            </span>
            <span className="grow">
              <span className="t">{tl(lesson.title)}</span>
              <span className="m">
                {t(lesson.reading ? "topic.read" : "topic.practice")} · {n === 1 ? t("topic.question1") : t("topic.questions", { n })}
              </span>
            </span>
            <span className={`tag ${tag.tone}`}>{t(tag.key)}</span>
          </Link>
        );
      })}
      {lessons.length > 0 && <div className="fill" />}
      {content.askAvailable && (
        <Link className="list" style={{ background: "var(--b-ube-50)", boxShadow: "none" }} href="/">
          <Face size={44} style={{ background: "#fff" }} />
          <span className="grow">
            <span className="t">{t("topic.own")}</span>
            <span className="m">{t("topic.switch")}</span>
          </span>
          <Icon name="chev" />
        </Link>
      )}
    </div>
  );
}
