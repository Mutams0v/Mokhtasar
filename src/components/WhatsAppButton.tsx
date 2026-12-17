import { useEffect, useState } from "react";
import { MessageCircle, Ruler } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { site } from "../data/site";
import { scrollToId } from "../lib/scroll";

/**
 * Desktop: floating WhatsApp button.
 * Mobile: a slim bottom action bar (book a measurement + WhatsApp) that
 * appears once the visitor scrolls past the hero, and hides near the form.
 */
export function WhatsAppButton() {
  const { t } = useLanguage();
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t.whatsapp.message)}`;
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.7;
      const form = document.getElementById("measure");
      const atForm = form ? form.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setShow(past && !atForm);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp.ariaLabel}
        className="fixed bottom-5 left-5 z-[90] hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 active:scale-95 md:flex"
      >
        <MessageCircle size={28} strokeWidth={2} />
      </a>

      <div
        className={`fixed inset-x-0 bottom-0 z-[90] border-t border-primary/10 bg-secondary/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 md:hidden ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollToId("measure")}
            className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-accent py-3 text-sm font-bold text-primary active:scale-[0.98]"
          >
            <Ruler size={16} /> {t.whatsapp.book}
          </button>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsapp.ariaLabel}
            className="flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-5 py-3 text-sm font-bold text-white active:scale-[0.98]"
          >
            <MessageCircle size={18} /> {t.whatsapp.short}
          </a>
        </div>
      </div>
    </>
  );
}
