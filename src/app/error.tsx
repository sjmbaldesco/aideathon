"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { Icon } from "@/components/Icon";
import { Lolo } from "@/components/ui";

/** Shown when a screen crashes, so a demo never lands on the framework's default error page. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { t } = useApp();
  return (
    <div className="in" role="alert">
      <div className="fill" style={{ display: "grid", placeItems: "center" }}>
        <div className="col center" style={{ gap: 12 }}>
          <Lolo pose="worried" width={160} />
          <h1 style={{ fontSize: 28 }}>{t("err.page.title")}</h1>
          <p className="sm mut" style={{ maxWidth: "17em" }}>
            {t("err.page.d")}
          </p>
        </div>
      </div>
      <button type="button" className="btn cta full" onClick={reset}>
        <Icon name="refresh" />
        {t("a.tryAgain")}
      </button>
      <Link className="btn soft full" href="/">
        {t("nf.ask")}
      </Link>
    </div>
  );
}
