"use client";

import { Focus } from "@/lib/ui/focus";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon, type IconName } from "@/components/Icon";
import { Lolo, StepsHeader, ToggleRow } from "@/components/ui";
import { updatePrefs } from "@/lib/ui/store";
import type { StringKey } from "@/lib/ui/strings";
import { PrefControls } from "./PrefControls";

const meet: { icon: IconName; bg: string; fg: string; title: StringKey; detail: StringKey }[] = [
  { icon: "simple", bg: "var(--b-mangga-50)", fg: "var(--b-mangga-ink)", title: "o2.a.t", detail: "o2.a.d" },
  { icon: "doc", bg: "var(--b-dagat-50)", fg: "var(--b-dagat-deep)", title: "o2.b.t", detail: "o2.b.d" },
  { icon: "spark", bg: "var(--b-ube-50)", fg: "var(--b-ube)", title: "o2.c.t", detail: "o2.c.d" },
];

const privacy: { icon: IconName; title: StringKey; detail: StringKey }[] = [
  { icon: "user", title: "o4.a.t", detail: "o4.a.d" },
  { icon: "chat", title: "o4.b.t", detail: "o4.b.d" },
  { icon: "mic", title: "o4.c.t", detail: "o4.c.d" },
  { icon: "spark", title: "o4.d.t", detail: "o4.d.d" },
];

/** First run: welcome, meet Lolo, preferences, privacy. Shown once per device. No account. */
export function Onboarding() {
  const { prefs, t } = useApp();
  const router = useRouter();
  const [step, setStep] = useState(0);

  if (step === 0) {
    return (
      <>
        <Focus />
        <div className="banig" style={{ position: "absolute", inset: 0, backgroundColor: "var(--b-ube)" }} />
        <div key={step} className="in" style={{ position: "relative", color: "#fff", paddingTop: 40 }}>
          <p className="cap" style={{ color: "var(--b-mangga)" }}>
            {t("o1.cap")}
          </p>
          <h1 style={{ fontSize: 80, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            Law<span style={{ color: "var(--b-mangga)" }}>Lo</span>
          </h1>
          <p style={{ fontSize: 20, fontWeight: 600, maxWidth: "14em", lineHeight: 1.25 }}>{t("app.tagline")}</p>
          <div className="fill" style={{ position: "relative", minHeight: 260 }}>
            <div
              className="bubble"
              style={{ position: "absolute", left: 0, top: 24, maxWidth: 190, color: "var(--b-ink)", fontWeight: 700, fontSize: 15.5 }}
            >
              {t("o1.hello")}
              <br />
              <span className="tag ai" style={{ marginTop: 8 }}>
                <Icon name="spark" />
                {t("tag.aiNotLawyer")}
              </span>
            </div>
            <Lolo width={250} style={{ position: "absolute", right: -24, bottom: -6 }} />
          </div>
        </div>
        <div
          style={{
            position: "relative",
            background: "var(--b-ink)",
            padding: "0 16px max(22px, env(safe-area-inset-bottom, 0px))",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div className="inabel" style={{ margin: "0 -16px" }} />
          <button type="button" className="btn cta full" style={{ marginTop: 6 }} onClick={() => setStep(1)}>
            {t("o1.start")}
          </button>
          <p className="xs" style={{ color: "rgba(255,255,255,.75)", textAlign: "center" }}>
            {t("o1.fine")}
          </p>
        </div>
      </>
    );
  }

  const header = <StepsHeader label={t("o.step", { n: step })} step={step} of={3} onBack={() => setStep(step - 1)} />;

  if (step === 1) {
    return (
      <div key={step} className="in">
        <Focus />
        {header}
        <div className="row" style={{ alignItems: "flex-end", gap: 0 }}>
          <Lolo width={128} style={{ marginLeft: -8 }} />
          <div className="grow" style={{ paddingBottom: 14 }}>
            <h1>{t("o2.title")}</h1>
            <p className="mut">{t("o2.sub")}</p>
          </div>
        </div>
        {meet.map((row) => (
          <div key={row.title} className="list" style={{ alignItems: "flex-start" }}>
            <span className="ic" style={{ background: row.bg, color: row.fg }}>
              <Icon name={row.icon} />
            </span>
            <span>
              <span className="t">{t(row.title)}</span>
              <span className="m">{t(row.detail)}</span>
            </span>
          </div>
        ))}
        <div className="note warn">
          <Icon name="info" />
          <span>{t("o2.note")}</span>
        </div>
        <div className="fill" />
        <button type="button" className="btn cta full" onClick={() => setStep(2)}>
          {t("a.continue")}
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div key={step} className="in">
        <Focus />
        {header}
        <h1>{t("o3.title")}</h1>
        <p className="mut" style={{ marginTop: -6 }}>
          {t("o3.sub")}
        </p>
        <PrefControls order="level-first" />
        <div className="card" style={{ padding: "4px 16px" }}>
          <ToggleRow
            title={t("set.readAloud.t")}
            detail={t("set.readAloud.d")}
            on={prefs.readAloud}
            onChange={(on) => updatePrefs({ readAloud: on })}
          />
          <ToggleRow
            title={t("set.simpler.t")}
            detail={t("set.simpler.d")}
            on={prefs.simpler}
            onChange={(on) => updatePrefs({ simpler: on })}
          />
        </div>
        <div className="fill" />
        <button type="button" className="btn cta full" onClick={() => setStep(3)}>
          {t("a.continue")}
        </button>
      </div>
    );
  }

  return (
    <div key={step} className="in">
      <Focus />
      {header}
      <h1>{t("o4.title")}</h1>
      <p className="mut" style={{ marginTop: -6 }}>
        {t("o4.sub")}
      </p>
      <div className="card col" style={{ gap: 12 }}>
        {privacy.map((row) => (
          <div key={row.title} className="row" style={{ alignItems: "flex-start", gap: 10 }}>
            <Icon name={row.icon} />
            <p className="sm">
              <b>{t(row.title)}</b> {t(row.detail)}
            </p>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: "4px 16px" }}>
        <ToggleRow
          title={t("set.save.t")}
          detail={t("set.save.d")}
          on={prefs.saveProgress}
          onChange={(on) => updatePrefs({ saveProgress: on })}
        />
      </div>
      <Link className="sm b acc-t" style={{ alignSelf: "flex-start" }} href="/about">
        {t("o4.notice")}
      </Link>
      <div className="fill" />
      <button
        type="button"
        className="btn cta full"
        onClick={() => {
          updatePrefs({ onboarded: true });
          router.replace("/");
        }}
      >
        {t("o4.ok")}
      </button>
    </div>
  );
}
