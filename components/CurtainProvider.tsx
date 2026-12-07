"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { sleep } from "@/lib/utils";
import styles from "./CurtainTransition.module.css";

type Phase = "idle" | "closing" | "opening";

type CurtainContextValue = {
  play: (href: string) => void;
  busy: boolean;
};

const CurtainContext = createContext<CurtainContextValue | null>(null);

export function useCurtain() {
  const value = useContext(CurtainContext);
  if (!value) {
    throw new Error("useCurtain must be used inside CurtainProvider");
  }
  return value;
}

const panelTransition = {
  duration: 0.85,
  ease: [0.76, 0, 0.24, 1] as const,
};

export function CurtainProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [visible, setVisible] = useState(false);
  const busyRef = useRef(false);

  const play = useCallback(
    (href: string) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setVisible(true);
      setPhase("closing");

      const root = document.documentElement;
      const previousOverflow = root.style.overflow;
      root.style.overflow = "hidden";

      void (async () => {
        await sleep(820);
        router.push(href);
        window.scrollTo(0, 0);
        await sleep(520);
        setPhase("opening");
        await sleep(980);
        root.style.overflow = previousOverflow;
        setVisible(false);
        setPhase("idle");
        busyRef.current = false;
      })();
    },
    [router],
  );

  const value = useMemo<CurtainContextValue>(
    () => ({ play, busy: phase !== "idle" }),
    [play, phase],
  );

  return (
    <CurtainContext.Provider value={value}>
      <MotionConfig reducedMotion="user">
        {children}
        <AnimatePresence>
          {visible ? (
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <motion.div
                className={`${styles.panel} ${styles.left}`}
                initial={{ x: "-101%" }}
                animate={{ x: phase === "opening" ? "-101%" : "0%" }}
                transition={panelTransition}
              >
                <div className={styles.trim} />
                <div className={styles.fringe} />
              </motion.div>
              <motion.div
                className={`${styles.panel} ${styles.right}`}
                initial={{ x: "101%" }}
                animate={{ x: phase === "opening" ? "101%" : "0%" }}
                transition={panelTransition}
              >
                <div className={`${styles.trim} ${styles.trimRight}`} />
                <div className={styles.fringe} />
              </motion.div>

              <motion.div
                className={styles.center}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: phase === "closing" ? 1 : 0,
                  scale: phase === "closing" ? 1 : 0.96,
                }}
                transition={{
                  duration: 0.45,
                  delay: phase === "closing" ? 0.55 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles.crest}>
                  <span className={styles.crestMonogram}>
                    R<span>&amp;</span>S
                  </span>
                </div>
                <p className={styles.crestKicker}>THE PREMIERE BEGINS</p>
                <span className={styles.crestRule} />
              </motion.div>

              <div className={styles.spotlight} />
              <div className={styles.seam} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </CurtainContext.Provider>
  );
}
