"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { HeroSection } from "./HeroSection";
import { CelebrationsSection } from "./CelebrationsSection";
import { PaywallGate } from "./PaywallGate";
import { InvitationHeader } from "./InvitationHeader";
import styles from "./InvitationPage.module.css";

export function InvitationPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className={styles.page}>
      <motion.div
        className={styles.progress}
        style={{ scaleX }}
        aria-hidden="true"
      />
      <InvitationHeader />
      <main>
        <HeroSection />
        <CelebrationsSection />
        <PaywallGate />
      </main>
    </div>
  );
}
