"use client";

import { Focus } from "@/lib/ui/focus";
import Link from "next/link";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { PassageDetail } from "@/components/SourceSheet";
import { BackButton, TrustTags } from "@/components/ui";
import { NotFound } from "./NotFound";

/** One law: the passages LawLo uses, each as exact text, with dates and where it is used. */
export function LawDetail({ sourceId }: { sourceId: string }) {
  const { content, t, tl } = useApp();
  const source = content.sources.find((s) => s.id === sourceId);
  const [current, setCurrent] = useState(source?.passages[0]?.id);
  if (!source) return <NotFound />;
  const passage = source.passages.find((p) => p.id === current) ?? source.passages[0];
  const lessons = content.lessons.filter((l) => source.lessonIds.includes(l.id));

  return (
    <div className="in">
      <Focus />
      <BackButton href="/library" />
      <div className="hero" style={{ background: "var(--b-mangga)", minHeight: 120 }}>
        <p className="cap">{source.shortTitle}</p>
        <h1 style={{ fontSize: 26 }}>{source.title}</h1>
        <p className="sm b">
          {source.authority}
          {source.effectiveDate ? ` · ${source.effectiveDate.slice(0, 4)}` : ""}
        </p>
      </div>
      <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
        <TrustTags trust={source.trust} />
      </div>
      {source.passages.length > 1 && (
        <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
          {source.passages.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`pill${p.id === passage?.id ? " dark" : ""}`}
              aria-pressed={p.id === passage?.id}
              onClick={() => setCurrent(p.id)}
            >
              {p.locator}
            </button>
          ))}
        </div>
      )}
      {passage && (
        <>
          {source.passages.length === 1 && <p className="cap mut">{passage.locator}</p>}
          <PassageDetail source={source} passage={passage} />
        </>
      )}
      {lessons.length > 0 && (
        <>
          <p className="cap mut">{t("law.usedIn")}</p>
          {lessons.map((lesson) => (
            <Link key={lesson.id} className="list" href={`/learn/lesson/${lesson.id}`}>
              <span className="ic" style={{ background: "var(--b-dalandan-50)", color: "var(--b-dalandan-deep)" }}>
                <Icon name="book" />
              </span>
              <span className="grow">
                <span className="t">{tl(lesson.title)}</span>
                <span className="m">{tl(lesson.summary)}</span>
              </span>
              <Icon name="chev" />
            </Link>
          ))}
        </>
      )}
    </div>
  );
}
