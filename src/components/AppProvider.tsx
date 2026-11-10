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

interface App {
  content: PublicContent;
  /** False while the page is still the server's copy and preferences are not read yet. */
  ready: boolean;
  prefs: Prefs;
  t: Translate;
  /** Picks authored text for the student's language. Filipino falls back to English. */
  tl: (text: Localized) => string;
  formatDate: (isoDate: string) => string;
  capabilities: Capabilities | null;
  conversation: Conversation | null;
  setConversation: (conversation: Conversation | null) => void;
}

const AppContext = createContext<App | null>(null);

export function useApp(): App {
  const app = useContext(AppContext);
  if (!app) throw new Error("useApp needs AppProvider above it.");
  return app;
}

export function AppProvider({ content, children }: { content: PublicContent; children: React.ReactNode }) {
  const stored = usePrefs();
  const prefs = stored ?? defaultPrefs;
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

  const app = useMemo<App>(() => {
    const dates = new Intl.DateTimeFormat(prefs.language === "en" ? "en-PH" : "fil-PH", {
      dateStyle: "medium",
      timeZone: "UTC",
    });
    return {
      content,
      ready: stored !== null,
      prefs,
      t: translator(prefs.language),
      tl: (text) => (prefs.language === "en" ? text.en : (text.fil ?? text.en)),
      formatDate: (isoDate) => {
        const date = new Date(`${isoDate}T00:00:00Z`);
        return Number.isNaN(date.getTime()) ? isoDate : dates.format(date);
      },
      capabilities,
      conversation,
      setConversation,
    };
  }, [content, stored, prefs, capabilities, conversation]);

  return <AppContext.Provider value={app}>{children}</AppContext.Provider>;
}
