"use client";

import { MapPin } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function LocalPresence() {
  const { t } = useLanguage();

  return (
    <section
      id="local-presence"
      aria-labelledby="local-presence-title"
      className="w-full max-w-6xl border-y border-border py-8 sm:py-10"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-muted-foreground" />
        <div className="space-y-1">
          <h2 id="local-presence-title" className="text-sm font-semibold text-foreground sm:text-base">
            {t.localPresence.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{t.localPresence.description}</p>
        </div>
      </div>
    </section>
  );
}
