import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { AppProvider } from "@/components/AppProvider";
import { Shell } from "@/components/Shell";
import { toPublicContent } from "@/lib/content/views";
import { getContent, usingSampleContent } from "@/lib/server/content";
import "./globals.css";

/** Geom, the typeface the team chose. Open Font License; see ./fonts/OFL.txt. */
const geom = localFont({
  src: "./fonts/Geom-VariableFont_wght.ttf",
  variable: "--font-geom",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LawLo",
  description:
    "Practice your rights with real situations Filipino students face. Every answer points to the law it comes from.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#16112E",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The browser gets lessons, questions and sources, but never an answer key.
  const content = toPublicContent(getContent(), usingSampleContent());
  return (
    <html lang="en" className={geom.variable}>
      <body>
        <AppProvider content={content}>
          <Suspense>
            <Shell>{children}</Shell>
          </Suspense>
        </AppProvider>
      </body>
    </html>
  );
}
