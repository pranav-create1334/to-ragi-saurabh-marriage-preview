"use client";

import { useEffect } from "react";
import { HeroSection } from "./HeroSection";
import { CelebrationsSection } from "./CelebrationsSection";
import { PaywallGate } from "./PaywallGate";
import styles from "@/components/cinema.module.css";

export function InvitationPage() {
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, []);

  return (
    <div className={styles.theatre}>
      <main className={styles.column}>
        <HeroSection />
        <CelebrationsSection />
        <PaywallGate />
        <p className={styles.credits}>MADE WITH LOVE BY AAIYEJI</p>
      </main>
    </div>
  );
}
