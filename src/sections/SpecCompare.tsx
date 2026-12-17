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

  return (
    <section id="specs" className="section-pad bg-primary">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t.specs.eyebrow}</p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-white md:text-5xl">{t.specs.title}</h2>
        </Reveal>

        <div className="rail mx-auto mt-12 max-w-5xl md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-sm md:border md:border-white/10 md:bg-white/10">
          {t.specs.items.map((item) => {
            const Icon = ICONS[item.id] ?? DoorOpen;
            return (
              <div key={item.id} className="overflow-hidden rounded-sm border border-white/10 bg-primary md:rounded-none md:border-0">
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
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm text-white/50">{t.specs.note}</p>
      </div>
    </section>
  );
}
