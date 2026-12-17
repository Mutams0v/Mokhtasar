import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

/** Lightweight: one rotating word + a two-column contrast. No per-item animation. */
export function ChoiceVisual() {
  const { t } = useLanguage();
  const v = t.about.visual;
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % v.words.length), 1600);
    return () => clearInterval(id);
  }, [v.words.length]);

  return (
    <div className="mx-auto mt-8 max-w-3xl">
      <p className="font-heading text-center text-2xl font-bold leading-snug text-primary md:text-4xl">
        <span key={i} className="inline-block animate-[fadeword_1.6s_ease] text-primary/40 line-through decoration-accent decoration-2">
          {v.words[i]}
        </span>
        <span className="mx-2 text-accent">←</span>
        <span className="text-accent">{v.answer}</span>
      </p>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        <div className="rounded-sm border border-primary/10 bg-white/60 p-5">
          <p className="text-sm font-semibold text-primary/50">{v.oldLabel}</p>
          <ul className="mt-3 space-y-2">
            {v.old.map((x) => (
              <li key={x} className="flex items-start gap-2 text-sm text-text-muted">
                <X size={16} className="mt-0.5 shrink-0 text-primary/30" /> {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-sm bg-primary p-5 ring-1 ring-accent/50">
          <p className="text-sm font-bold text-accent">{v.newLabel}</p>
          <ul className="mt-3 space-y-2">
            {v.new.map((x) => (
              <li key={x} className="flex items-start gap-2 text-sm text-white">
                <Check size={16} className="mt-0.5 shrink-0 text-accent" /> {x}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
