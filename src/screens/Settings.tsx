"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { Sheet, ToggleRow } from "@/components/ui";
import { clearProgress, resetPrefs, updatePrefs } from "@/lib/ui/store";
import type { StringKey } from "@/lib/ui/strings";
import { PrefControls } from "./PrefControls";

/** Everything from first run can be changed here. Clearing progress and resetting preferences are separate. */
export function Settings() {
  const { prefs, t } = useApp();
  const [confirm, setConfirm] = useState<"clear" | "reset" | null>(null);
  const [done, setDone] = useState<StringKey | null>(null);

  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => setDone(null), 2600);
    return () => window.clearTimeout(timer);
  }, [done]);

  return (
    <>
      <div className="in">
        <h1>{t("set.title")}</h1>
        <PrefControls order="language-first" />
        <div className="card" style={{ padding: "2px 16px" }}>
          <ToggleRow
            title={t("set.readAloud.t")}
            detail={t("set.readAloud.device")}
            on={prefs.readAloud}
            onChange={(on) => updatePrefs({ readAloud: on })}
          />
          <ToggleRow title={t("set.simpler.t")} on={prefs.simpler} onChange={(on) => updatePrefs({ simpler: on })} />
          <ToggleRow title={t("set.save.t")} on={prefs.saveProgress} onChange={(on) => updatePrefs({ saveProgress: on })} />
        </div>
        <div className="card" style={{ padding: "2px 16px" }}>
          <button type="button" className="set" onClick={() => setConfirm("clear")}>
            <span className="t" style={{ color: "var(--b-gumamela-deep)" }}>
              {t("set.clear")}
            </span>
            <Icon name="chev" />
          </button>
          <button type="button" className="set" onClick={() => setConfirm("reset")}>
            <span className="t">{t("set.reset")}</span>
            <Icon name="chev" />
          </button>
          <Link className="set" href="/about">
            <span className="t">{t("set.about")}</span>
            <Icon name="chev" />
          </Link>
        </div>
      </div>
      {done && (
        <div className="note dark toast" role="status">
          <Icon name="check" />
          <span>{t(done)}</span>
        </div>
      )}
      {confirm === "clear" && (
        <Sheet label={t("clear.title")} onClose={() => setConfirm(null)}>
          <span
            style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: "var(--b-gumamela-50)",
              color: "var(--b-gumamela-deep)",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Icon name="trash" />
          </span>
          <h2>{t("clear.title")}</h2>
          <p className="mut">{t("clear.d")}</p>
          <button
            type="button"
            className="btn danger full"
            onClick={() => {
              clearProgress();
              setConfirm(null);
              setDone("clear.done");
            }}
          >
            {t("clear.do")}
          </button>
          <button type="button" className="btn soft full" onClick={() => setConfirm(null)}>
            {t("a.cancel")}
          </button>
        </Sheet>
      )}
      {confirm === "reset" && (
        <Sheet label={t("reset.title")} onClose={() => setConfirm(null)}>
          <h2>{t("reset.title")}</h2>
          <p className="mut">{t("reset.d")}</p>
          <button
            type="button"
            className="btn dark full"
            onClick={() => {
              resetPrefs();
              setConfirm(null);
              setDone("reset.done");
            }}
          >
            {t("reset.do")}
          </button>
          <button type="button" className="btn soft full" onClick={() => setConfirm(null)}>
            {t("a.cancel")}
          </button>
        </Sheet>
      )}
    </>
  );
}
