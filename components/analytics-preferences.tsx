"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/lib/language-context";
import { startAnalytics, stopAnalytics, trackContactClick } from "@/lib/contact-analytics";

const preferenceKey = "ryzq-analytics-preference";
const preferenceChanged = "ryzq:analytics-preference";
type Preference = "granted" | "denied";
let sessionPreference: Preference | null = null;

function readPreference(): Preference | null {
  if (sessionPreference !== null) return sessionPreference;
  try {
    const stored = window.localStorage.getItem(preferenceKey);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    return null;
  }
  return null;
}

function subscribeToPreference(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(preferenceChanged, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(preferenceChanged, callback);
  };
}

export function AnalyticsPreferences() {
  const { language } = useLanguage();
  const preference = useSyncExternalStore(subscribeToPreference, readPreference, () => undefined);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const english = language === "en";

  useEffect(() => {
    if (preference !== "granted") {
      if (preference !== undefined) stopAnalytics();
      return;
    }

    startAnalytics();
    document.addEventListener("click", trackContactClick, true);
    document.addEventListener("auxclick", trackContactClick, true);
    return () => {
      document.removeEventListener("click", trackContactClick, true);
      document.removeEventListener("auxclick", trackContactClick, true);
    };
  }, [preference]);

  function choosePreference(choice: Preference) {
    if (choice === "denied") stopAnalytics();
    try {
      window.localStorage.setItem(preferenceKey, choice);
      sessionPreference = null;
    } catch {
      sessionPreference = choice;
    }
    window.dispatchEvent(new Event(preferenceChanged));
    setPreferencesOpen(false);
  }

  const showPreferences = preference === null || preferencesOpen;
  return (
    <>
      <button
        type="button"
        onClick={() => setPreferencesOpen((open) => !open)}
        aria-expanded={showPreferences}
        className="text-left transition-colors hover:text-foreground"
      >
        {english ? "Cookie settings" : "Préférences de cookies"}
      </button>
      {showPreferences && (
        <section
          aria-label={english ? "Audience measurement" : "Mesure d’audience"}
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-2xl border border-border bg-card p-5 text-foreground shadow-xl sm:p-6"
        >
          <h2 className="text-base font-bold">
            {english ? "Audience measurement" : "Mesure d’audience"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {english
              ? "With your permission, Google Analytics uses cookies (up to six months) to measure visits and clicks on our WhatsApp and email links. You can change this choice in Cookie settings at any time."
              : "Avec votre accord, Google Analytics utilise des cookies pendant six mois au maximum pour mesurer les visites et les clics sur nos liens WhatsApp et e-mail. Vous pouvez modifier votre choix à tout moment dans les préférences de cookies."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => choosePreference("denied")}
              className="rounded-lg border border-border bg-panel px-3 py-2 text-sm font-semibold hover:border-foreground/50"
            >
              {english ? "Decline analytics" : "Refuser les statistiques"}
            </button>
            <button
              type="button"
              onClick={() => choosePreference("granted")}
              className="rounded-lg border border-border bg-panel px-3 py-2 text-sm font-semibold hover:border-foreground/50"
            >
              {english ? "Allow analytics" : "Autoriser les statistiques"}
            </button>
          </div>
        </section>
      )}
    </>
  );
}
