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
  { x: "34%", y: "-40%", rotate: 0 },
  { x: "40%", y: "38%", rotate: 0 },
];

export function ProjectStage({
  href,
  name,
  category,
  fan,
  children,
  label,
}: {
  href: string;
  name: string;
  category: string;
  fan: Shot[];
  children: ReactNode;
  label: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const [hover, setHover] = useState(false);
  const [tracked, setTracked] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const blurPx = useTransform(scrollYProgress, [0, 0.12, 0.62, 0.92], [6, 0, 0, 16]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.6, 1], [0.94, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.08, 0.86, 1], [0, 1, 1, 0.2]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 380, damping: 32, mass: 0.4 });

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set(e.clientX - r.left + 18);
    py.set(e.clientY - r.top + 14);
    if (!tracked) {
      sx.jump(e.clientX - r.left + 18);
      sy.jump(e.clientY - r.top + 14);
      setTracked(true);
    }
  }

  const spring = { type: "spring" as const, stiffness: 260, damping: 26 };
  const hasFan = fan.length > 0 && !reduce;

  return (
    <Link
      ref={ref}
      href={href}
      className="stage"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setTracked(false);
      }}
      onPointerMove={onMove}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <motion.div
        className="stage-object"
        style={reduce ? undefined : { filter, scale, opacity }}
      >
        <div className="stage-fan">
          {hasFan &&
            fan.slice(0, 2).map((shot, i) => (
              <motion.div
                key={shot.src}
                className="fan-card"
                data-device={shot.device}
                initial={false}
                animate={
                  hover
                    ? { x: fanSpots[i].x, y: fanSpots[i].y, opacity: 1, scale: 0.62 }
                    : { x: "0%", y: "0%", opacity: 0, scale: 0.5 }
                }
                transition={{ ...spring, delay: hover ? i * 0.04 : 0 }}
              >
                <Image
                  src={shot.src}
                  alt=""
                  width={shot.width}
                  height={shot.height}
                  sizes="360px"
                />
              </motion.div>
            ))}
          <motion.div
            className="stage-main"
            animate={hasFan && hover ? { x: "-14%", scale: 0.92 } : { x: "0%", scale: 1 }}
            transition={spring}
          >
            {children}
          </motion.div>
        </div>
        <div className="stage-shadow" aria-hidden />
      </motion.div>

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
      <span className="tag tag-static" aria-hidden>
        {name} <span>{category}</span>
      </span>
    </Link>
  );
}
