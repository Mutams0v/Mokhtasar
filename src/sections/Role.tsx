import { Ruler, Eye, Ship, Wrench } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "../components/Reveal";

const ICONS = [Ruler, Eye, Ship, Wrench];

export function Role() {
  const { t } = useLanguage();
  return (
    <section id="role" className="section-pad bg-secondary">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t.role.eyebrow}</p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-primary md:text-4xl">{t.role.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted">{t.role.subtitle}</p>
        </Reveal>
        <ol className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.role.steps.map((step, i) => {
            const Icon = ICONS[i];
            const client = i === 1;
            return (
              <Reveal key={step.title} delay={i * 0.06}>
                <li
                  className={`h-full rounded-sm p-6 ${
                    client ? "bg-primary text-white ring-1 ring-accent" : "bg-secondary-muted text-primary"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-sm font-bold text-accent">0{i + 1}</span>
                    <Icon size={20} strokeWidth={1.6} className="text-accent" />
                  </div>
                  <h3 className="font-heading mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${client ? "text-white/75" : "text-text-muted"}`}>{step.text}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
