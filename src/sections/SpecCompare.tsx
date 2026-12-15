import { useReducedMotion } from "framer-motion";
import { AppWindow, ChefHat, DoorOpen, Sun } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "../components/Reveal";
import { SmartImage } from "../components/SmartImage";
import { images } from "../data/images";

const ICONS: Record<string, typeof DoorOpen> = {
  windows: AppWindow,
  doors: DoorOpen,
  kitchen: ChefHat,
  skylight: Sun,
};

export function SpecCompare() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section id="specs" className="section-pad bg-primary">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t.specs.eyebrow}</p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white md:text-5xl">{t.specs.title}</h2>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2">
          {t.specs.items.map((item, i) => {
            const Icon = ICONS[item.id] ?? DoorOpen;
            return (
              <Reveal key={item.id} delay={reduce ? 0 : (i % 2) * 0.08} className="bg-primary">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <SmartImage
                    src={images.specs[item.id] ?? images.hero}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                </div>
                <div className="px-7 pb-7 md:px-9 md:pb-9">
                  <div className="flex items-center gap-3">
                    <Icon size={22} strokeWidth={1.6} className="text-accent" />
                    <h3 className="font-heading text-xl font-semibold text-white">{item.title}</h3>
                  </div>

                  <div className="mt-6 rounded-sm border border-white/10 p-4">
                    <p className="text-xs font-semibold tracking-wide text-white/45">{t.specs.toggleMarket}</p>
                    <ul className="mt-3 space-y-2">
                      {item.market.map((line) => (
                        <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-white/50">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/25" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-3 rounded-sm border border-accent/40 bg-accent/[0.07] p-4">
                    <p className="text-xs font-bold tracking-wide text-accent">{t.specs.toggleUs}</p>
                    <ul className="mt-3 space-y-2">
                      {item.us.map((line) => (
                        <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-white md:text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-white/50">{t.specs.note}</p>
      </div>
    </section>
  );
}
