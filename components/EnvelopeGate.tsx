"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useAnimationControls } from "motion/react";
import { useCurtain } from "@/components/CurtainProvider";
import { CornerFlourish, StarIcon } from "@/components/ui/Icons";
import { Petals } from "@/components/ui/Petals";
import { cx } from "@/lib/utils";
import styles from "./EnvelopeGate.module.css";

const SEAL_STYLE: CSSProperties = {
  left: "50.8%",
  top: "63.2%",
  width: "19.2%",
};

export function EnvelopeGate() {
  const router = useRouter();
  const { play, busy } = useCurtain();
  const [opening, setOpening] = useState(false);
  const [hinted, setHinted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const hintTimer = useRef<number | null>(null);
  const nudgeControls = useAnimationControls();

  useEffect(() => {
    router.prefetch("/invitation");
    return () => {
      if (hintTimer.current) window.clearTimeout(hintTimer.current);
    };
  }, [router]);

  const openInvitation = () => {
    if (opening || busy) return;
    setOpening(true);
    window.setTimeout(() => play("/invitation"), 980);
  };

  const nudge = () => {
    if (opening) return;
    void nudgeControls.start({
      rotate: [0, -0.65, 0.65, -0.4, 0.2, 0],
      transition: { duration: 0.55, ease: "easeInOut" },
    });
    setHinted(true);
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    hintTimer.current = window.setTimeout(() => setHinted(false), 900);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (opening || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 3.4, y: x * 4.2 });
  };

  return (
    <main className={styles.page} data-opening={opening}>
      <div className={styles.ambient} aria-hidden="true" />
      <Petals />

      <div className={styles.frame} aria-hidden="true">
        <CornerFlourish className={cx(styles.corner, styles.cornerTL)} />
        <CornerFlourish className={cx(styles.corner, styles.cornerTR)} />
        <CornerFlourish className={cx(styles.corner, styles.cornerBL)} />
        <CornerFlourish className={cx(styles.corner, styles.cornerBR)} />
      </div>

      <motion.header
        className={styles.header}
        initial={{ opacity: 0, y: -14 }}
        animate={opening ? { opacity: 0, y: -8 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: opening ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.brandRing}>
          <span className={styles.brandMonogram}>
            R<span>&amp;</span>S
          </span>
        </div>
        <p className={styles.brandKicker}>A BOLLYWOOD WEDDING PREMIERE</p>
      </motion.header>

      <section className={styles.stage} aria-label="Wedding invitation envelope">
        <motion.p
          className={styles.invited}
          initial={{ opacity: 0, y: 12 }}
          animate={opening ? { opacity: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: opening ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          TOGETHER WITH OUR FAMILIES
        </motion.p>

        <motion.div
          className={styles.envelopeStage}
          initial={{ opacity: 0, y: 30, scale: 0.965 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.15, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className={styles.nudgeWrap} animate={nudgeControls}>
            <div
              ref={stageRef}
              className={styles.tiltWrap}
              style={{
                transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ x: 0, y: 0 })}
              onClick={nudge}
            >
              <div className={cx(styles.envelope, opening && styles.isOpening)}>
                <Image
                  src="/images/wedding-enveloped.webp"
                  alt="A deep maroon and gold wedding envelope for Ragi and Saurabh, sealed with a golden Ganesha wax seal and dated 17 January 2027"
                  fill
                  priority
                  sizes="(max-width: 640px) 88vw, 560px"
                  className={styles.envelopeImage}
                />

                <div className={styles.flash} aria-hidden="true" />

                <button
                  type="button"
                  className={cx(
                    styles.seal,
                    hinted && styles.sealHinted,
                    opening && styles.sealOpening,
                  )}
                  style={SEAL_STYLE}
                  onClick={(event) => {
                    event.stopPropagation();
                    openInvitation();
                  }}
                  aria-label="Break the golden seal and open the wedding invitation"
                >
                  <span className={styles.sealHalo} aria-hidden="true" />
                  <span className={styles.sealRing} aria-hidden="true" />
                  <span className={styles.sealDashed} aria-hidden="true" />
                  <span className={styles.sealCore} aria-hidden="true" />
                  <span className={styles.sealSpark} aria-hidden="true">
                    <StarIcon size={9} />
                  </span>
                </button>

                {opening ? (
                  <div className={styles.burst} aria-hidden="true">
                    {Array.from({ length: 18 }).map((_, index) => (
                      <span
                        key={index}
                        style={{ "--i": index } as CSSProperties}
                        className={index % 3 === 0 ? styles.burstStar : undefined}
                      />
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.p
          className={styles.hint}
          initial={{ opacity: 0 }}
          animate={opening ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.8, delay: opening ? 0 : 1.15 }}
        >
          Press the golden seal to begin
        </motion.p>
      </section>

      <motion.footer
        className={styles.footer}
        initial={{ opacity: 0 }}
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.9, delay: opening ? 0 : 1.2 }}
      >
        <span className={styles.footerLine} aria-hidden="true" />
        <p>RAJKOT · GUJARAT · 2027</p>
        <span className={styles.footerLine} aria-hidden="true" />
      </motion.footer>
    </main>
  );
}
