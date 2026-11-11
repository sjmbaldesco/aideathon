"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Localized } from "@/lib/content/schema";
import type { PublicContent } from "@/lib/content/views";
import { getJson } from "@/lib/ui/api";
import type { Conversation } from "@/lib/ui/ask-state";
import { defaultPrefs, usePrefs, type Prefs } from "@/lib/ui/store";
import { translator, type Translate } from "@/lib/ui/strings";

/** What this deployment can do right now, from /api/health. Null until it answers. */
export interface Capabilities {
  ai: boolean;
  speechToText: boolean;
}

interface Shared {
  content: PublicContent;
  capabilities: Capabilities | null;
  conversation: Conversation | null;
  setConversation: (conversation: Conversation | null) => void;
}

interface App extends Shared {
  /**
   * False on the server and while the page is being attached in the browser.
   * Until it is true every screen shows the same defaults the server sent, so
   * nothing that depends on this device may be read before then.
   */
  ready: boolean;
  prefs: Prefs;
  t: Translate;
  /** Picks authored text for the student's language. Filipino falls back to English. */
  tl: (text: Localized) => string;
  formatDate: (isoDate: string) => string;
}

const AppContext = createContext<Shared | null>(null);

export function AppProvider({ content, children }: { content: PublicContent; children: React.ReactNode }) {
  const [capabilities, setCapabilities] = useState<Capabilities | null>(null);
  const [conversation, setConversation] = useState<Conversation | null>(null);

  useEffect(() => {
    let current = true;
    getJson<{ ai: boolean; speechToText: string | null }>("/api/health").then((result) => {
      if (!current) return;
      setCapabilities(
        result.ok
          ? { ai: result.data.ai, speechToText: result.data.speechToText !== null }
          : { ai: false, speechToText: false },
      );
    });
    return () => {
      current = false;
    };
  }, []);

  const shared = useMemo<Shared>(
    () => ({ content, capabilities, conversation, setConversation }),
    [content, capabilities, conversation],
  );
  return <AppContext.Provider value={shared}>{children}</AppContext.Provider>;
}

/**
 * Preferences are read here, in each screen, and not once at the top. Parts of
 * a page attach to the server's HTML at different moments; reading in place
 * means each part starts from the server's defaults and switches afterwards.
 */
export function useApp(): App {
  const shared = useContext(AppContext);
  if (!shared) throw new Error("useApp needs AppProvider above it.");
  const stored = usePrefs();
  const prefs = stored ?? defaultPrefs;
  const ready = stored !== null;

  return useMemo<App>(() => {
    const dates = new Intl.DateTimeFormat(prefs.language === "en" ? "en-PH" : "fil-PH", {
      dateStyle: "medium",
      timeZone: "UTC",
    });
    return {
      ...shared,
      capabilities: ready ? shared.capabilities : null,
      ready,
      prefs,
      t: translator(prefs.language),
      tl: (text) => (prefs.language === "en" ? text.en : (text.fil ?? text.en)),
      formatDate: (isoDate) => {
        const date = new Date(`${isoDate}T00:00:00Z`);
        return Number.isNaN(date.getTime()) ? isoDate : dates.format(date);
      },
    };
  }, [shared, prefs, ready]);
}
