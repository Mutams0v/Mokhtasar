import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext";

// Deterministic pseudo-random so the "messy" side looks the same every load.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const MESSY_COLORS = ["#b9b3a8", "#8f8a80", "#d6d0c4", "#a39e94", "#c7c1b5"];
const MESSY = Array.from({ length: 20 }, (_, i) => ({
  x: 8 + rand(i + 1) * 84,
  y: 10 + rand(i + 50) * 78,
  r: -35 + rand(i + 99) * 70,
  s: 0.7 + rand(i + 7) * 0.6,
  c: MESSY_COLORS[i % MESSY_COLORS.length],
}));

// 300 = 5 categories × 60 (each a 12×5 block)
const COLS = 20;
const ROWS = 15;
const CATS = ["#c9a962", "#ab8c47", "#e0cfa0", "#8c7440", "#d9bf7f"];

export function ChoiceVisual() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const v = t.about.visual;

  return (
    <div className="mx-auto mt-10 grid max-w-3xl gap-4 md:grid-cols-[1fr_auto_1.4fr] md:items-center">
      {/* Messy */}
      <div className="rounded-sm border border-primary/10 bg-white/60 p-5">
        <div className="relative h-40">
          {MESSY.map((m, i) => (
            <motion.span
              key={i}
              className="absolute block h-4 w-4 rounded-[2px]"
              style={{ left: `${m.x}%`, top: `${m.y}%`, background: m.c }}
              initial={reduce ? false : { opacity: 0, rotate: 0 }}
              whileInView={{ opacity: 1, rotate: m.r, scale: m.s }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.02 }}
            />
          ))}
        </div>
        <p className="font-heading mt-3 text-center text-3xl font-bold text-primary/40" dir="ltr">≈ 20</p>
        <p className="text-center text-sm text-text-muted">{v.messy}</p>
      </div>

      <div className="flex justify-center text-2xl text-accent md:text-3xl" aria-hidden>
        <span className="md:hidden">↓</span>
        <span className="hidden md:inline">{t.meta.dir === "rtl" ? "←" : "→"}</span>
      </div>

      {/* Organized */}
      <div className="rounded-sm bg-primary p-5 ring-1 ring-accent/50">
        <div
          className="grid gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: COLS * ROWS }, (_, i) => {
            const row = Math.floor(i / COLS);
            const cat = Math.floor(row / 3);
            return (
              <motion.span
                key={i}
                className="block aspect-square rounded-[1px]"
                style={{ background: CATS[cat] }}
                initial={reduce ? false : { opacity: 0, scale: 0.3 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.3, delay: row * 0.06 + (i % COLS) * 0.008 }}
              />
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {v.cats.map((c, i) => (
            <span key={c} className="flex items-center gap-1.5 text-[0.7rem] text-white/70">
              <span className="h-2 w-2 rounded-[1px]" style={{ background: CATS[i] }} />
              {c}
            </span>
          ))}
        </div>
        <p className="font-heading mt-3 text-center text-3xl font-bold text-accent" dir="ltr">300+</p>
        <p className="text-center text-sm text-white/80">{v.organized}</p>
      </div>
    </div>
  );
}
