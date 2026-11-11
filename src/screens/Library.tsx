"use client";

import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { Empty, Segmented } from "@/components/ui";
import type { PublicSource } from "@/lib/content/views";
import { useProgress } from "@/lib/ui/store";
import { doneCount, lessonsOf, topicLook } from "./topics";

/** The laws Lolo can cite and every lesson, each with its honest review status. */
export function Library() {
  const { content, t, tl } = useApp();
  const progress = useProgress();
  const [tab, setTab] = useState<"laws" | "lessons">("laws");
  const [query, setQuery] = useState("");

  const needle = query.trim().toLowerCase();
  const matches = (source: PublicSource) =>
    needle.length === 0 ||
    [source.title, source.shortTitle, source.authority, ...source.passages.flatMap((p) => [p.locator, p.text])].some((text) =>
      text.toLowerCase().includes(needle),
    );
  const sources = content.sources.filter(matches);
  const anyDraft = content.sources.some((s) => s.trust === "ai_draft_unchecked" || s.trust === "draft_unchecked");
  const allReviewed = content.sources.every((s) => s.trust === "legal_reviewed");

  const lookFor = (source: PublicSource) => {
    const lesson = content.lessons.find((l) => source.lessonIds.includes(l.id));
    const topic = content.topics.find((tp) => tp.id === lesson?.topicId);
    const look = topicLook[topic?.icon ?? "school"];
    return { ...look, bg: look.bg === "var(--b-mangga)" ? "var(--b-mangga-50)" : look.bg, fg: look.fg === "var(--b-ink)" ? "var(--b-mangga-ink)" : look.fg };
  };

  return (
    <div className="in">
      <h1>{t("lib.title")}</h1>
      <Segmented
        label={t("lib.title")}
        value={tab}
        options={[
          { value: "laws", label: t("lib.laws") },
          { value: "lessons", label: t("lib.lessons") },
        ]}
        onChange={setTab}
      />

      {tab === "laws" && content.sources.length === 0 && <Empty pose="thinking" title={t("lib.empty.t")} detail={t("lib.empty.d")} />}

      {tab === "laws" && content.sources.length > 0 && (
        <>
          <label className={`field${needle ? " filled" : ""}`} style={{ flex: "none", ["--acc" as string]: "var(--b-ink)" }}>
            <Icon name="search" />
            <span className="sr">{t("lib.search")}</span>
            <input type="search" placeholder={t("lib.search")} value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          {sources.length === 0 ? (
            <Empty
              title={t("lib.none.t", { q: query.trim() })}
              detail={t("lib.none.d", {
                topics: content.topics
                  .filter((topic) => topic.lessonIds.length > 0)
                  .map((topic) => tl(topic.title))
                  .join(", "),
              })}
            >
              <button type="button" className="btn soft" onClick={() => setQuery("")}>
                {t("lib.clear")}
              </button>
            </Empty>
          ) : (
            <>
              {!allReviewed && (
                <div className="note warn">
                  <Icon name="info" />
                  <span>{t(anyDraft ? "lib.note.draft" : "lib.note.checked")}</span>
                </div>
              )}
              {sources.map((source) => {
                const look = lookFor(source);
                const n = source.passages.length;
                return (
                  <Link key={source.id} className="list" href={`/library/${source.id}`}>
                    <span className="ic" style={{ background: look.bg, color: look.fg }}>
                      <Icon name={look.icon} />
                    </span>
                    <span className="grow">
                      <span className="t">{source.shortTitle}</span>
                      {/* Full statute names run five lines; two is enough to recognise one. The detail page has the rest. */}
                      <span className="m clamp2" title={source.title}>
                        {source.title}
                      </span>
                      <span className="m b">{n === 1 ? t("lib.passage1") : t("lib.passages", { n })}</span>
                    </span>
                    <Icon name="chev" />
                  </Link>
                );
              })}
            </>
          )}
        </>
      )}

      {tab === "lessons" &&
        content.topics.map((topic) => {
          const look = topicLook[topic.icon];
          const lessons = lessonsOf(content, topic);
          const done = doneCount(lessons, progress);
          const count = lessons.length === 1 ? t("learn.lesson1") : t("learn.lessons", { n: lessons.length });
          return (
            <Link key={topic.id} className="list" href={`/learn/${topic.id}`} style={lessons.length === 0 ? { opacity: 0.75 } : undefined}>
              <span className="ic" style={{ background: lessons.length === 0 ? "#EFEDF4" : look.bg, color: lessons.length === 0 ? "var(--b-ink)" : look.fg }}>
                <Icon name={look.icon} />
              </span>
              <span className="grow">
                <span className="t">{tl(topic.title)}</span>
                <span className="m">
                  {lessons.length === 0
                    ? t("learn.soon")
                    : done > 0
                      ? `${count} · ${t("learn.doneOf", { a: done, b: lessons.length })}`
                      : count}
                </span>
              </span>
              <Icon name="chev" />
            </Link>
          );
        })}
    </div>
  );
}
