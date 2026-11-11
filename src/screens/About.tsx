"use client";

import { Focus } from "@/lib/ui/focus";
import { useRouter } from "next/navigation";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { BackButton, Face } from "@/components/ui";
import type { StringKey } from "@/lib/ui/strings";

const sections: [StringKey, StringKey][] = [
  ["about.is.t", "about.is.d"],
  ["about.isnt.t", "about.isnt.d"],
  ["about.ai.t", "about.ai.d"],
  ["about.data.t", "about.data.d"],
];

/** What LawLo is and is not, how the AI is used, and what happens to a student's data. */
export function About() {
  const { content, t } = useApp();
  const router = useRouter();
  return (
    <div className="in">
      <Focus />
      <BackButton onClick={() => router.back()} />
      <div className="row" style={{ gap: 12 }}>
        <Face size={56} />
        <div>
          <p style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1 }}>
            Law<span style={{ color: "var(--b-ube)" }}>Lo</span>
          </p>
          <p className="xs mut b">{t("about.proto")}</p>
        </div>
      </div>
      {sections.map(([title, detail]) => (
        <div key={title} className="card col" style={{ gap: 6 }}>
          <h3>{t(title)}</h3>
          <p className="sm">{t(detail)}</p>
        </div>
      ))}
      <div className="note warn">
        <Icon name="info" />
        <span>{t("about.note")}</span>
      </div>
      <p className="xs mut">{t("about.version", { v: content.releaseVersion })}</p>
    </div>
  );
}
