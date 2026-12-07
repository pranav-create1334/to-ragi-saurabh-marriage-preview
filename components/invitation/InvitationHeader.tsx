"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cx } from "@/lib/utils";
import styles from "./InvitationHeader.module.css";

export function InvitationHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 48;
    setScrolled((previous) => (previous === next ? previous : next));
  });

  return (
    <motion.header
      className={cx(styles.header, scrolled && styles.scrolled)}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.inner}>
        <a href="#premiere" className={styles.brand} aria-label="Back to the top">
          <span className={styles.brandRing}>
            <span className={styles.monogram}>
              R<span>&amp;</span>S
            </span>
          </span>
        </a>

        <p className={styles.kicker}>A BOLLYWOOD WEDDING PREMIERE</p>

        <div className={styles.right}>
          <span className={styles.date}>17 · 01 · 2027</span>
          <a href="#access" className={styles.rsvp}>
            RSVP
          </a>
        </div>
      </div>
    </motion.header>
  );
}
