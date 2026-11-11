"use client";

import Link from "next/link";
import { useApp } from "@/components/AppProvider";
import { Lolo } from "@/components/ui";

export function NotFound() {
  const { t } = useApp();
  return (
    <div className="in">
      <div className="fill" style={{ display: "grid", placeItems: "center" }}>
        <div className="col center" style={{ gap: 12 }}>
          <Lolo pose="worried" width={160} />
          <h1 style={{ fontSize: 28 }}>{t("nf.title")}</h1>
          <p className="sm mut">{t("nf.d")}</p>
          <div className="row">
            <Link className="btn dark" href="/">
              {t("nf.ask")}
            </Link>
            <Link className="btn soft" href="/learn">
              {t("nf.learn")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
