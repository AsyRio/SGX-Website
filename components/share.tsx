"use client";

import { useState } from "react";
import { dict } from "@/lib/i18n";
import type { Locale } from "@/lib/paths";

export function ShareButton({ title, lang }: { title: string; lang: Locale }) {
  const [status, setStatus] = useState("");
  const t = dict(lang).player;

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus(t.copied);
    } catch (error) {
      // Menutup lembar bagikan bukan kegagalan.
      if ((error as Error).name !== "AbortError") setStatus(t.copyFailed);
    }
  }

  return (
    <div className="share">
      <button type="button" className="button button-line" onClick={share}>
        {t.share}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
