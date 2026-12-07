"use client";

import type { CSSProperties } from "react";
import styles from "./Petals.module.css";

type Petal = {
  left: string;
  delay: string;
  duration: string;
  size: string;
  drift: string;
  rotate: string;
  opacity: string;
  kind: "petal" | "dust";
};

const petals: Petal[] = Array.from({ length: 26 }, (_, index) => {
  const a = ((index * 73 + 19) % 101) / 100;
  const b = ((index * 47 + 31) % 97) / 100;
  const c = ((index * 29 + 11) % 89) / 100;
  const kind = index % 4 === 0 ? "dust" : "petal";
  return {
    left: `${Math.round(a * 100)}%`,
    delay: `${-(b * 18).toFixed(1)}s`,
    duration: `${(12 + c * 14).toFixed(1)}s`,
    size: kind === "dust" ? `${2 + a * 3}px` : `${6 + a * 8}px`,
    drift: `${(a > 0.5 ? 1 : -1) * (20 + b * 80)}px`,
    rotate: `${Math.round(c * 360)}deg`,
    opacity: kind === "dust" ? `${0.22 + c * 0.35}` : `${0.25 + b * 0.4}`,
    kind,
  };
});

export function Petals({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.field} ${className}`} aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={index}
          className={petal.kind === "dust" ? styles.dust : styles.petal}
          style={
            {
              "--left": petal.left,
              "--delay": petal.delay,
              "--duration": petal.duration,
              "--size": petal.size,
              "--drift": petal.drift,
              "--rotate": petal.rotate,
              "--opacity": petal.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
