import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "../components/Reveal";

const PHOTOS = ["site-kitchen-island", "site-wardrobe", "site-walkin", "site-kitchen-galley", "site-window", "site-kitchen", "site-hall", "site-frames"] as const;

export function SiteGallery() {
  const { t } = useLanguage();
  return (
    <section id="site" className="section-pad bg-secondary">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{t.site.eyebrow}</p>
          <h2 className="font-heading mt-3 text-3xl font-bold text-primary md:text-4xl">{t.site.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-muted">{t.site.subtitle}</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {PHOTOS.map((id, i) => (
            <Reveal key={id} delay={(i % 4) * 0.06}>
              <figure className="overflow-hidden rounded-sm bg-secondary-muted">
                <img
                  src={`/images/${id}.webp`}
                  alt={t.site.captions[i]}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="px-3 py-2.5 text-xs leading-snug text-text-muted md:text-sm">{t.site.captions[i]}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
