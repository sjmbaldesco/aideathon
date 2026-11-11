"use client";

import { useApp } from "@/components/AppProvider";
import { Segmented } from "@/components/ui";
import { updatePrefs } from "@/lib/ui/store";

/** Language, reading level, civic familiarity and text size. Shared by first run and Settings. */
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
  // Self-reported and revisable. It only changes how explanations are pitched; scores come from the answer keys.
  const familiarity = (
    <>
      <p className="lbl">{t("set.familiarity")}</p>
      <Segmented
        label={t("set.familiarity")}
        value={prefs.familiarity}
        options={[
          { value: "new", label: t("set.fam.new") },
          { value: "some", label: t("set.fam.some") },
          { value: "familiar", label: t("set.fam.familiar") },
        ]}
        onChange={(value) => updatePrefs({ familiarity: value })}
      />
      <p className="xs mut" style={{ marginTop: -4 }}>
        {t("set.fam.note")}
      </p>
    </>
  );
  return (
    <>
      {order === "level-first" ? level : language}
      {order === "level-first" ? familiarity : null}
      {order === "level-first" ? language : level}
      {order === "language-first" ? familiarity : null}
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
