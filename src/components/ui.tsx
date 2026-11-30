"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { TrustLabel } from "@/lib/content/release";
import type { Reading, ReadAloudProblem } from "@/lib/ui/speech";
import { useApp } from "./AppProvider";
import { Icon, type IconName } from "./Icon";

/* Small shared pieces, named after the classes in the approved mockups. */

const art = { thinking: "/lolo/lolo-thinking.webp", worried: "/lolo/lolo-worried.webp" } as const;

/** Lolo, the mascot. Decorative: the words beside him carry the meaning. */
export function Lolo({ pose = "thinking", width, style }: { pose?: keyof typeof art; width: number; style?: React.CSSProperties }) {
  // eslint-disable-next-line @next/next/no-img-element -- small local art, sized by the layout
  return <img className="lolo" src={art[pose]} alt="" style={{ width, ...style }} />;
}

export function Face({ size, style }: { size?: number; style?: React.CSSProperties }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small local art
    <img className="face" src={art.thinking} alt="Lolo" style={size ? { width: size, height: size, ...style } : style} />
  );
}

export function AiTag() {
  const { t } = useApp();
  return (
    <span className="tag ai">
      <Icon name="spark" />
      {t("tag.aiGuide")}
    </span>
  );
}

/** The honest review status of a piece of content. Never rounds up. */
export function TrustTags({ trust }: { trust: TrustLabel }) {
  const { t } = useApp();
  if (trust === "legal_reviewed") {
    return (
      <span className="tag ok">
        <Icon name="check" />
        {t("trust.lawyerReviewed")}
      </span>
    );
  }
  return (
    <>
      {trust === "source_checked" ? (
        <span className="tag ok">
          <Icon name="check" />
          {t("trust.checked")}
        </span>
      ) : (
        <span className="tag bad">
          <Icon name="alert" />
          {t(trust === "ai_draft_unchecked" ? "trust.aiDraft" : "trust.draft")}
        </span>
      )}
      <span className="tag warn">
        <Icon name="info" />
        {t("trust.lawyerPending")}
      </span>
    </>
  );
}

export function BackButton({ href, onClick }: { href?: string; onClick?: () => void }) {
  const { t } = useApp();
  if (href) {
    return (
      <Link className="ib" href={href} aria-label={t("a.back")}>
        <Icon name="back" />
      </Link>
    );
  }
  return (
    <button type="button" className="ib" aria-label={t("a.back")} onClick={onClick}>
      <Icon name="back" />
    </button>
  );
}

/** Back button, a caption and a segmented progress bar. */
export function StepsHeader(props: { label: string; step: number; of: number; backHref?: string; onBack?: () => void }) {
  return (
    <div className="row">
      <BackButton href={props.backHref} onClick={props.onBack} />
      <div className="grow" style={{ minWidth: 0 }}>
        {/* One line: a long lesson title is cut with an ellipsis instead of pushing the bar down. */}
        <p className="cap acc-t" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }} title={props.label}>
          {props.label}
        </p>
        <div className="segp" style={{ marginTop: 6 }}>
          {Array.from({ length: props.of }, (_, i) => (
            <i key={i} className={i < props.step ? "on" : undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Segmented<T extends string>(props: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="segc" role="radiogroup" aria-label={props.label}>
      {props.options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === props.value}
          className={option.value === props.value ? "on" : undefined}
          onClick={() => props.onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

/** A settings row that is one big switch. */
export function ToggleRow(props: { title: string; detail?: string; on: boolean; onChange: (on: boolean) => void }) {
  return (
    <button type="button" className="set" role="switch" aria-checked={props.on} onClick={() => props.onChange(!props.on)}>
      <span className="t">
        {props.title}
        {props.detail && <small>{props.detail}</small>}
      </span>
      <span className={`sw-t${props.on ? " on" : ""}`} />
    </button>
  );
}

/** Lets the close button in a sheet's head play the closing animation. */
const SheetClose = createContext<(() => void) | null>(null);

/** How long the sheet takes to drop away; matches --t-exit in globals.css. */
const SHEET_EXIT_MS = 180;

export function Sheet({ label, onClose, children }: { label: string; onClose: () => void; children: React.ReactNode }) {
  const [closing, setClosing] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // Plays the exit, then tells the parent. A second request while closing is ignored.
  const close = useCallback(() => {
    if (timer.current !== undefined) return;
    setClosing(true);
    timer.current = window.setTimeout(onClose, SHEET_EXIT_MS);
  }, [onClose]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);
  return (
    <SheetClose.Provider value={close}>
      <div className={closing ? "closing" : undefined} style={{ display: "contents" }}>
        <div className="scrim" onClick={close} />
        <div className="sheet" role="dialog" aria-modal="true" aria-label={label}>
          <div className="grab" />
          {children}
        </div>
      </div>
    </SheetClose.Provider>
  );
}

/** The title row of a sheet: a coloured tag and a close button. */
export function SheetHead(props: { tone: "warn" | "ok" | "info" | "bad"; icon: IconName; label: string; onClose: () => void }) {
  const { t } = useApp();
  const close = useContext(SheetClose) ?? props.onClose;
  return (
    <div className="row">
      <span className={`tag ${props.tone}`} style={{ fontSize: 13 }}>
        <Icon name={props.icon} />
        {props.label}
      </span>
      <div className="grow" />
      <button type="button" className="ib" aria-label={t("a.close")} onClick={close} autoFocus>
        <Icon name="x" />
      </button>
    </div>
  );
}

/** Read aloud and "say it simply", the two helpers beside a title. */
export function Helpers(props: { onRead?: () => void; reading?: boolean; onSimple?: () => void; simple?: boolean }) {
  const { t, prefs } = useApp();
  return (
    <>
      {prefs.readAloud && props.onRead && (
        <button type="button" className={`ib${props.reading ? " on" : ""}`} aria-label={t("a.readAloud")} aria-pressed={props.reading} onClick={props.onRead}>
          <Icon name="speaker" />
        </button>
      )}
      {props.onSimple && (
        <button type="button" className={`ib${props.simple ? " on" : ""}`} aria-label={t("a.sayItSimply")} aria-pressed={props.simple} onClick={props.onSimple}>
          <Icon name="simple" />
        </button>
      )}
    </>
  );
}

/** The read-aloud bar, or the notice that this device has no voice for the language. */
export function Player(props: { reading: Reading | null; problem: ReadAloudProblem | null; onPause: () => void; onStop: () => void }) {
  const { t, prefs } = useApp();
  const { reading, problem } = props;
  if (problem) {
    return (
      <div className="note dark" role="status">
        <Icon name="speaker" />
        <span>
          {problem === "unsupported"
            ? t("voice.unsupported")
            : t("voice.none", { lang: prefs.language === "en" ? "English" : "Filipino" })}
        </span>
      </div>
    );
  }
  if (!reading) return null;
  const current = reading.segments[reading.index];
  return (
    <div className="player" role="status">
      <button type="button" className="ib" aria-label={t(reading.paused ? "a.resume" : "a.pause")} onClick={props.onPause}>
        <Icon name={reading.paused ? "play" : "pause"} />
      </button>
      <div className="grow">
        <p className="sm b">
          {t("voice.reading")} · {current.label} · {t("lesson.of", { n: reading.index + 1, m: reading.segments.length })}
        </p>
        <div className="bar2">
          <i style={{ width: `${((reading.index + 1) / reading.segments.length) * 100}%` }} />
        </div>
      </div>
      <button type="button" className="ib" aria-label={t("a.stop")} onClick={props.onStop}>
        <Icon name="stop" />
      </button>
    </div>
  );
}

/** One answer option, in the states the mockups define. */
export function Choice(props: {
  text: string;
  state?: "sel" | "wrong" | "right";
  /** A small line under the text, for example "Your answer". */
  sub?: string;
  multi?: boolean;
  centered?: boolean;
  ghost?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}) {
  const mark = props.state === "wrong" ? "x" : props.state ? "check" : null;
  const classes = ["choice", props.multi && "multi", props.centered && "c", props.ghost && "ghost", props.state]
    .filter(Boolean)
    .join(" ");
  return (
    <button
      type="button"
      className={classes}
      role={props.multi ? "checkbox" : "radio"}
      aria-checked={props.state === "sel"}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {!props.centered && <span className="mk">{mark && <Icon name={mark} />}</span>}
      <span>
        {props.text}
        {props.sub && <small>{props.sub}</small>}
      </span>
    </button>
  );
}

/** The student's own words, quoted back. */
export function Said({ text, voice }: { text: string; voice: boolean }) {
  const { t } = useApp();
  return (
    <div className="said">
      <Icon name={voice ? "mic" : "chat"} />
      <div>
        <p className="xs mut b">{t(voice ? "said.voice" : "said.typed")}</p>
        <p className="b">“{text}”</p>
      </div>
    </div>
  );
}

/** A centred message with Lolo, used for empty, error and not-found states. */
export function Empty(props: { pose?: "thinking" | "worried"; title: string; detail?: string; children?: React.ReactNode }) {
  return (
    <div className="fill" style={{ display: "grid", placeItems: "center" }}>
      <div className="col center" style={{ gap: 12 }}>
        <Lolo pose={props.pose ?? "worried"} width={140} />
        <h2>{props.title}</h2>
        {props.detail && (
          <p className="sm mut" style={{ maxWidth: "19em" }}>
            {props.detail}
          </p>
        )}
        {props.children}
      </div>
    </div>
  );
}
