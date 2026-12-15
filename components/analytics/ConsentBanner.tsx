"use client";

import { useEffect, useState } from "react";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("lgpd-consent")) {
      setVisible(true);
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    localStorage.setItem("lgpd-consent", value);
    window.dispatchEvent(
      new CustomEvent("lgpd-consent-change", { detail: value }),
    );
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Aviso de cookies"
      className="bg-navy fixed bottom-0 left-0 right-0 z-50 border-t border-gold/40 px-5 py-5 shadow-[0_-8px_24px_rgba(0,0,0,0.25)] md:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="max-w-prose">
          <p className="text-ivory font-sans text-base font-medium">
            Este site usa cookies
          </p>
          <p className="text-ivory/80 mt-1 font-sans text-sm leading-relaxed">
            Eles ajudam a medir as visitas e a mostrar informações sobre
            tratamentos da coluna para quem já conhece o trabalho do Dr.
            Deoclides. Você pode aceitar ou recusar. Saiba mais na{" "}
            <a
              href="/privacidade"
              className="text-ivory underline underline-offset-2 hover:text-gold-soft transition-colors"
            >
              política de privacidade
            </a>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col-reverse gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => choose("declined")}
            className="border-ivory/30 text-ivory/85 hover:border-ivory hover:text-ivory rounded border px-5 py-3 font-sans text-sm transition-colors"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            autoFocus
            className="bg-gold hover:bg-gold-soft text-navy rounded px-6 py-3 font-sans text-sm font-semibold transition-colors"
          >
            Aceitar e continuar
          </button>
        </div>
      </div>
    </div>
  );
}
