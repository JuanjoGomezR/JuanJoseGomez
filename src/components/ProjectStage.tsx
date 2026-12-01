"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { Shot } from "@/content/projects";

const fanSpots = [
  { x: "30%", y: "-38%" },
  { x: "36%", y: "36%" },
];

export function ProjectStage({
  href,
  name,
  category,
  year,
  tagline,
  cta,
  fan,
  children,
}: {
  href: string;
  name: string;
  category: string;
  year: string;
  tagline: string;
  cta: string;
  fan: Shot[];
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const [tracked, setTracked] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const blurPx = useTransform(scrollYProgress, [0, 0.14, 0.64, 0.94], [6, 0, 0, 14]);
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.62, 1], [0.94, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.8, 1], [0, 1, 1, 0.15]);
  const captionY = useTransform(scrollYProgress, [0, 0.5, 1], [40, 0, -40]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 380, damping: 32, mass: 0.4 });

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left + 18;
    const y = e.clientY - r.top + 14;
    px.set(x);
    py.set(y);
    if (!tracked) {
      sx.jump(x);
      sy.jump(y);
      setTracked(true);
    }
  }

  const spring = { type: "spring" as const, stiffness: 260, damping: 26 };
  const hasFan = fan.length > 0 && !reduce;

  return (
    <section
      ref={ref}
      className="stage"
      onPointerMove={onMove}
      onPointerLeave={() => {
        setHover(false);
        setTracked(false);
      }}
    >
      <motion.div className="stage-caption" style={reduce ? undefined : { opacity, y: captionY }}>
        <h2>
          <Link href={href}>{name}</Link>
        </h2>
        <p className="stage-meta">
          {category}, {year}
        </p>
        <p className="stage-tagline">{tagline}</p>
        <Link href={href} className="stage-cta">
          {cta}
        </Link>
      </motion.div>

      <Link
        href={href}
        className="stage-link"
        aria-label={`${name}. ${cta}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
      >
        <motion.div className="stage-object" style={reduce ? undefined : { filter, scale, opacity }}>
          <div className="stage-fan">
            {hasFan &&
              fan.slice(0, 2).map((s, i) => (
                <motion.div
                  key={s.src}
                  className="fan-card"
                  data-device={s.device}
                  initial={false}
                  animate={
                    hover
                      ? { x: fanSpots[i].x, y: fanSpots[i].y, opacity: 1, scale: 0.6 }
                      : { x: "0%", y: "0%", opacity: 0, scale: 0.5 }
                  }
                  transition={{ ...spring, delay: hover ? i * 0.04 : 0 }}
                >
                  <Image src={s.src} alt="" width={s.width} height={s.height} sizes="480px" />
                </motion.div>
              ))}
            <motion.div
              className="stage-main"
              animate={hasFan && hover ? { x: "-12%", scale: 0.92 } : { x: "0%", scale: 1 }}
              transition={spring}
            >
              {children}
            </motion.div>
          </div>
          <div className="stage-shadow" aria-hidden />
        </motion.div>
      </Link>

      <motion.span
        className="tag tag-cursor"
        style={{ x: sx, y: sy }}
        initial={false}
        animate={{ opacity: hover && tracked ? 1 : 0, scale: hover && tracked ? 1 : 0.9 }}
        transition={{ duration: 0.18 }}
        aria-hidden
      >
        {name} <span>{category}</span>
      </motion.span>
    </section>
  );
}
