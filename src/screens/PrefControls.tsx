"use client";

import { useApp } from "@/components/AppProvider";
import { Segmented } from "@/components/ui";
import { updatePrefs } from "@/lib/ui/store";

/** Language, reading level and text size. Shared by first run and Settings. */
export function PrefControls({ order }: { order: "level-first" | "language-first" }) {
  const { prefs, t } = useApp();
  const language = (
    <>
      <p className="lbl">{t("set.language")}</p>
      <Segmented
        label={t("set.language")}
        value={prefs.language}
        options={[
          { value: "fil", label: t("lang.fil") },
          { value: "en", label: t("lang.en") },
          { value: "taglish", label: t("lang.taglish") },
        ]}
        onChange={(value) => updatePrefs({ language: value })}
      />
    </>
  );
  const level = (
    <>
      <p className="lbl">{t("set.readingLevel")}</p>
      <Segmented
        label={t("set.readingLevel")}
        value={prefs.readingLevel}
        options={[
          { value: "high_school", label: t("set.hs") },
          { value: "college", label: t("set.college") },
        ]}
        onChange={(value) => updatePrefs({ readingLevel: value })}
      />
    </>
  );
  return (
    <>
      {order === "level-first" ? level : language}
      {order === "level-first" ? language : level}
      <p className="lbl">{t("set.textSize")}</p>
      <Segmented
        label={t("set.textSize")}
        value={prefs.textSize}
        options={[
          { value: "standard", label: t("set.standard") },
          { value: "large", label: t("set.large") },
          { value: "largest", label: t("set.largest") },
        ]}
        onChange={(value) => updatePrefs({ textSize: value })}
      />
    </>
  );
}
