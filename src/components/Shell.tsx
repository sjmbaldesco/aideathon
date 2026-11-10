"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "./AppProvider";
import { Icon } from "./Icon";

type Mode = "ask" | "learn" | "neutral";

function modeFor(pathname: string): Mode {
  if (pathname.startsWith("/learn")) return "learn";
  if (pathname.startsWith("/library") || pathname.startsWith("/settings") || pathname.startsWith("/about")) {
    return "neutral";
  }
  return "ask";
}

const sizeClass = { standard: "", large: " tx-l", largest: " tx-xl" } as const;

/**
 * The phone-width frame every screen sits in: the mode colour, the text size,
 * and the navigation pill. A screen that needs the whole height marks its
 * content with `data-focus`, and the pill steps aside.
 */
export function Shell({ children }: { children: React.ReactNode }) {
  const { ready, prefs, content, t } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const mode = modeFor(pathname);
  const firstRun = ready && !prefs.onboarded && pathname !== "/welcome" && pathname !== "/about";

  useEffect(() => {
    if (firstRun) router.replace("/welcome");
  }, [firstRun, router]);

  const lang = prefs.language === "en" ? "en" : "fil";

  if (!ready || firstRun) {
    return (
      <div className="scr ask" lang={lang}>
        <div className="banig" style={{ position: "absolute", inset: 0, backgroundColor: "var(--b-ube)" }} />
        <div className="in center" style={{ position: "relative", justifyContent: "center", color: "#fff" }}>
          <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 0.9 }}>
            Law<span style={{ color: "var(--b-mangga)" }}>Lo</span>
          </div>
        </div>
      </div>
    );
  }

  const on = pathname.startsWith("/library") ? "lib" : pathname.startsWith("/settings") ? "set" : mode;

  return (
    <div className={`scr ${mode}${sizeClass[prefs.textSize]}`} lang={lang}>
      {content.sample && <p className="sample">{t("sample.banner")}</p>}
      {children}
      <nav className="nav" aria-label={t("nav.main")}>
        <Link className={`side${on === "lib" ? " on" : ""}`} href="/library" aria-label={t("nav.library")}>
          <Icon name="library" />
        </Link>
        <div className="tog" role="group" aria-label={t("nav.mode")}>
          <Link href="/" aria-current={on === "ask" ? "page" : undefined}>
            <Icon name="chat" />
            ASK
          </Link>
          <Link href="/learn" aria-current={on === "learn" ? "page" : undefined}>
            <Icon name="book" />
            LEARN
          </Link>
        </div>
        <Link className={`side${on === "set" ? " on" : ""}`} href="/settings" aria-label={t("nav.settings")}>
          <Icon name="gearb" />
        </Link>
      </nav>
    </div>
  );
}
