import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Image that grows from an inset, rounded frame to full width as it scrolls into view. Transform-only. */
export function ExpandingImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.78, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <div ref={ref} className="mt-12 w-full">
      <motion.div
        style={reduce ? undefined : { scale, borderRadius: radius }}
        className="mx-auto aspect-[4/5] w-full overflow-hidden will-change-transform md:aspect-[16/8]"
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          style={reduce ? undefined : { scale: imgScale }}
          className="h-full w-full object-cover"
        />
      </motion.div>
    </div>
  );
}
