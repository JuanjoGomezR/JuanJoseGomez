"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

export type DockItem = {
  slug: string;
  name: string;
  category: string;
  href: string;
  thumb: ReactNode;
};

const ease = [0.22, 0.8, 0.2, 1] as const;
const MotionLink = motion.create(Link);

export function ProjectsDock({
  items,
  current,
  label,
  homeHref,
  closeLabel,
  openAtTop = true,
}: {
  items: DockItem[];
  current?: string;
  label: string;
  homeHref: string;
  closeLabel: string;
  openAtTop?: boolean;
}) {
  const [atTop, setAtTop] = useState(true);
  const [forced, setForced] = useState(false);
  const forcedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 48);
      if (forced && Math.abs(y - forcedAt.current) > 160) setForced(false);
    };
    onScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setForced(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [forced]);

  const open = (openAtTop && atTop) || forced;
  const closeIcon = (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
      <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );

  return (
    <LayoutGroup id="projects-nav">
      <AnimatePresence initial={false} mode="popLayout">
        {open ? (
          <motion.div
            key="dock"
            layoutId="projects-shell"
            className="dock-wrap"
            transition={{ layout: { duration: 0.5, ease } }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            {openAtTop ? (
              <Link href={homeHref} className="dock-close" aria-label={closeLabel}>
                {closeIcon}
              </Link>
            ) : (
              <button
                type="button"
                className="dock-close"
                aria-label={closeLabel}
                onClick={() => setForced(false)}
              >
                {closeIcon}
              </button>
            )}
            <Dock items={items} current={current} label={label} />
          </motion.div>
        ) : (
          <motion.button
            key="pill"
            type="button"
            layoutId="projects-shell"
            className="nav-link pill"
            onClick={() => {
              forcedAt.current = window.scrollY;
              setForced(true);
            }}
            aria-expanded={false}
            transition={{ layout: { duration: 0.5, ease } }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <motion.span layout="position">{label}</motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}

function Dock({ items, current, label }: { items: DockItem[]; current?: string; label: string }) {
  const mouseX = useMotionValue(Infinity);
  const [hovered, setHovered] = useState<string | null>(null);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <nav
      className="dock"
      aria-label={label}
      onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)}
      onPointerLeave={() => {
        mouseX.set(Infinity);
        setHovered(null);
      }}
    >
      {items.map((item) => (
        <DockIcon
          key={item.slug}
          item={item}
          mouseX={mouseX}
          base={small ? 44 : 56}
          active={item.slug === current}
          showLabel={hovered === item.slug}
          onHover={() => setHovered(item.slug)}
        />
      ))}
    </nav>
  );
}

function DockIcon({
  item,
  mouseX,
  base,
  active,
  showLabel,
  onHover,
}: {
  item: DockItem;
  mouseX: MotionValue<number>;
  base: number;
  active: boolean;
  showLabel: boolean;
  onHover: () => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !Number.isFinite(x)) return 999;
    return x - (r.left + r.width / 2);
  });
  const raw = useTransform(distance, [-160, 0, 160], [base, base * 1.5, base], { clamp: true });
  const width = useSpring(raw, { stiffness: 320, damping: 26, mass: 0.3 });

  return (
    <MotionLink
      ref={ref}
      href={item.href}
      className="dock-icon"
      style={reduce ? undefined : { width }}
      aria-current={active ? "page" : undefined}
      onPointerEnter={onHover}
      onFocus={onHover}
    >
      <span className="dock-thumb">{item.thumb}</span>
      <AnimatePresence>
        {showLabel && (
          <motion.span
            className="tag dock-label"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            {item.name} <span>{item.category}</span>
          </motion.span>
        )}
      </AnimatePresence>
      <span className="sr-only">{item.name}</span>
    </MotionLink>
  );
}
