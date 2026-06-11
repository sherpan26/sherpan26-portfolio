"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "motion/react";

/** Stiff, low-mass spring — gives presses a crisp, tactile rebound. */
const PRESS_SPRING = { type: "spring" as const, stiffness: 400, damping: 18, mass: 0.7 };
/** Looser spring for the tilt so it trails the cursor smoothly. */
const TILT_SPRING = { stiffness: 150, damping: 18, mass: 0.6 };

/** Max rotation in degrees at the card edges — subtle on purpose. */
const MAX_TILT = 6;

type TiltCardProps = Omit<HTMLMotionProps<"div">, "children"> & {
  children?: ReactNode;
  /** Tint of the cursor-following glow (defaults to a sage forest green). */
  glow?: string;
};

/**
 * Wraps content in a card surface that tilts toward the cursor with a soft
 * highlight that tracks the pointer, plus a stiff-spring press compression.
 *
 * The fancy 3D behavior only runs on devices with a fine pointer (mouse) and
 * when the user hasn't asked to reduce motion — touch devices fall back to a
 * plain tap compression so the press still feels physical.
 */
export default function TiltCard({
  children,
  className,
  glow = "rgba(82, 125, 73, 0.18)",
  style,
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !reduceMotion;

  // Normalized cursor position within the card (0–1 on each axis).
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateX = useSpring(
    useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]),
    TILT_SPRING
  );
  const rotateY = useSpring(
    useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]),
    TILT_SPRING
  );

  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const glowBackground = useMotionTemplate`radial-gradient(220px circle at ${glowX} ${glowY}, ${glow}, transparent 65%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };

  const resetTilt = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      // Snap back to neutral on press so a shared-layout open starts flat.
      onPointerDown={resetTilt}
      whileTap={{ scale: 0.97 }}
      transition={PRESS_SPRING}
      style={
        enabled
          ? { rotateX, rotateY, transformPerspective: 900, ...style }
          : style
      }
      className={className}
      {...rest}
    >
      {children}

      {/* Cursor-following highlight — desktop only, never intercepts input. */}
      {enabled && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glowBackground }}
        />
      )}
    </motion.div>
  );
}
