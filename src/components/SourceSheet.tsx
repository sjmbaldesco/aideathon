"use client";

import { useState } from "react";
import type { PublicPassage, PublicSource } from "@/lib/content/views";
import { useApp } from "./AppProvider";
import { Icon } from "./Icon";
import { Sheet, SheetHead } from "./ui";

/**
 * The exact text behind an answer or a lesson. Opens from any source chip.
 * The passage is shown as it stands in the content bundle, with where it came
 * from and how far its review has gone.
 */
export function SourceSheet({ passageIds, start, onClose }: { passageIds: string[]; start?: string; onClose: () => void }) {
  const { content, t } = useApp();
  const found = passageIds.flatMap((pid) => {
    for (const source of content.sources) {
      const passage = source.passages.find((p) => p.id === pid);
      if (passage) return [{ source, passage }];
    }
    return [];
  });
  const [current, setCurrent] = useState(start && found.some((f) => f.passage.id === start) ? start : found[0]?.passage.id);
  const shown = found.find((f) => f.passage.id === current) ?? found[0];
  if (!shown) return null;
  const { source, passage } = shown;
  const severalSources = new Set(found.map((f) => f.source.id)).size > 1;

  return (
    <Sheet label={t("tile.law")} onClose={onClose}>
      <SheetHead tone="info" icon="doc" label={t("tile.law")} onClose={onClose} />
      <div>
        <h2>
          {source.shortTitle}, {passage.locator}
        </h2>
        <p className="sm mut">
          {source.title} · {source.authority}
        </p>
      </div>
      {found.length > 1 && (
        <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
          {found.map((f) => (
            <button
              key={f.passage.id}
              type="button"
              className={`pill${f.passage.id === passage.id ? " dark" : ""}`}
              aria-pressed={f.passage.id === passage.id}
              onClick={() => setCurrent(f.passage.id)}
            >
              {severalSources ? `${f.source.shortTitle} ${f.passage.locator}` : f.passage.locator}
            </button>
          ))}
        </div>
      )}
      <PassageDetail source={source} passage={passage} />
    </Sheet>
  );
}

/** The exact text, where it was copied from, how far its review has gone, and the official link. */
export function PassageDetail({ source, passage }: { source: PublicSource; passage: PublicPassage }) {
  const { t, formatDate } = useApp();
  return (
    <>
      <div className="excerpt">
        <span className="mock" style={{ color: "var(--b-dagat-deep)" }}>
          {t("law.exact")}
        </span>
        {passage.text}
      </div>
      <div className="card" style={{ padding: "4px 16px" }}>
        <div className="set">
          <span className="t">{t("law.copied")}</span>
          <b className="sm">{formatDate(source.retrievedAt)}</b>
        </div>
        <div className="set">
          <span className="t">{t("law.checked")}</span>
          {source.sourceCheckedAt ? (
            <b className="sm">{formatDate(source.sourceCheckedAt)}</b>
          ) : (
            <span className="tag warn">{t("tag.pending")}</span>
          )}
        </div>
        <div className="set">
          <span className="t">{t("law.lawyer")}</span>
          {source.trust === "legal_reviewed" ? (
            <span className="tag ok">{t("law.yes")}</span>
          ) : (
            <span className="tag warn">{t("tag.pending")}</span>
          )}
        </div>
      </div>
      <a className="btn line full" href={source.url} target="_blank" rel="noopener noreferrer">
        <Icon name="ext" />
        {t("law.open")}
      </a>
    </>
  );
}

/** Source chips that open the sheet. One chip per passage, labelled like "RA 11314 Sec. 3". */
export function SourceChips({ passageIds, onOpen }: { passageIds: string[]; onOpen: (passageId: string) => void }) {
  const { content } = useApp();
  const chips = passageIds.flatMap((pid) => {
    const source = content.sources.find((s) => s.passages.some((p) => p.id === pid));
    const passage = source?.passages.find((p) => p.id === pid);
    return source && passage ? [{ pid, source, passage }] : [];
  });
  return (
    <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
      {chips.map((chip, i) => (
        <button key={chip.pid} type="button" className="pill" style={{ color: "var(--b-dagat-deep)" }} onClick={() => onOpen(chip.pid)}>
          <Icon name="doc" />
          {/* The source is named once; later chips from the same source show only the section. */}
          {chips[i - 1]?.source.id === chip.source.id ? chip.passage.locator : `${chip.source.shortTitle} ${chip.passage.locator}`}
        </button>
      ))}
    </div>
  );
}
