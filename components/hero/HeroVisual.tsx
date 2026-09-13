"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from "motion/react";

/**
 * Hero field-survey photograph with two restrained motion layers:
 *  - scroll parallax (subtle vertical drift as the hero leaves view)
 *  - pointer tilt (max ~4°, fine-pointer devices only)
 * Behind it, a soft canopy-gradient glow. All disabled under reduced-motion.
 */
export function HeroVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 64]);

  // Pointer tilt
  const rotX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.set(px * 8); // -4°..4°
    rotX.set(py * -8);
  }

  function handlePointerLeave() {
    rotX.set(0);
    rotY.set(0);
  }

  const frameStyle: MotionStyle = reduce
    ? {}
    : { y, rotateX: rotX, rotateY: rotY, transformPerspective: 1000 };

  return (
    <div ref={ref} className="relative" style={{ perspective: 1000 }}>
      {/* Canopy glow */}
      <div
        aria-hidden
        className="bg-canopy-soft absolute -inset-6 -z-10 opacity-30 blur-3xl"
      />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={frameStyle}
        {...(reduce
          ? {}
          : {
              initial: { clipPath: "inset(12% 10% 12% 10%)", opacity: 0 },
              animate: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
              transition: { duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
            })}
        className="relative overflow-hidden border border-outline-variant/40 shadow-[0_30px_60px_-30px_rgba(28,42,30,0.55)] will-change-transform"
      >
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { scale: 1.12 },
                animate: { scale: 1 },
                transition: { duration: 1.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] },
              })}
          className="h-full w-full"
        >
          <Image
            src="/assets/hero/impact-assessment-1.jpg"
            alt="SRCL environmental specialists conducting a field survey along a river in Bangladesh."
            width={1100}
            height={1300}
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
