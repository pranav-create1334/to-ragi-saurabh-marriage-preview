"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import { downloadWeddingCalendar } from "@/lib/calendar";
import { wedding } from "@/lib/wedding";
import { ArrowDownIcon, CalendarIcon, LotusMark, StarIcon } from "@/components/ui/Icons";
import styles from "./HeroSection.module.css";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.25,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const nameLine: Variants = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
  },
};

const amp: Variants = {
  hidden: { opacity: 0, scale: 0.72, rotate: -10 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HeroSection() {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-2%", "6%"]);

  return (
    <section
      id="premiere"
      ref={ref}
      className={styles.hero}
      aria-labelledby="premiere-title"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.sunburst} />
        <div className={styles.archRings}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.watermark}>R&amp;S</div>
        <span className={`${styles.sparkle} ${styles.sparkle1}`}>
          <StarIcon size={8} />
        </span>
        <span className={`${styles.sparkle} ${styles.sparkle2}`}>
          <StarIcon size={6} />
        </span>
        <span className={`${styles.sparkle} ${styles.sparkle3}`}>
          <StarIcon size={9} />
        </span>
        <span className={`${styles.sparkle} ${styles.sparkle4}`}>
          <StarIcon size={5} />
        </span>
      </div>

      <div className={styles.inner}>
        <motion.div
          className={styles.copy}
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.p className={styles.eyebrow} variants={fadeUp}>
            <span className={styles.eyebrowRule} />
            A BOLLYWOOD WEDDING PREMIERE
            <span className={styles.eyebrowRule} />
          </motion.p>

          <motion.p className={styles.families} variants={fadeUp}>
            Together with our families
          </motion.p>

          <h1 id="premiere-title" className={styles.names}>
            <span className={styles.nameMask}>
              <motion.span className={styles.name} variants={nameLine}>
                Ragi Nandha
              </motion.span>
            </span>
            <motion.span className={styles.amp} variants={amp} aria-hidden="true">
              &amp;
            </motion.span>
            <span className={styles.nameMask}>
              <motion.span className={styles.name} variants={nameLine}>
                Saurabh Singh
              </motion.span>
            </span>
          </h1>

          <motion.div className={styles.dateRow} variants={fadeUp}>
            <span className={styles.dateRule} aria-hidden="true" />
            <span>{wedding.dateLong.toUpperCase()}</span>
            <span className={styles.dateDot} aria-hidden="true" />
            <span>
              {wedding.city.toUpperCase()} · {wedding.region.toUpperCase()}
            </span>
          </motion.div>

          <motion.p className={styles.lede} variants={fadeUp}>
            Some stories are written in the stars. Ours has been six years in the
            making — and now it is ready for its grand premiere. Join us in Rajkot
            for vows, vintage glamour and a little Bollywood magic.
          </motion.p>

          <motion.div className={styles.actions} variants={fadeUp}>
            <a href="#celebrations" className={styles.primary}>
              <span>Explore the Celebrations</span>
              <ArrowDownIcon size={15} />
            </a>
            <button
              type="button"
              className={styles.secondary}
              onClick={downloadWeddingCalendar}
            >
              <CalendarIcon size={15} />
              <span>Save the Date</span>
            </button>
          </motion.div>

          <motion.p className={styles.note} variants={fadeUp}>
            <span className={styles.noteStar} aria-hidden="true">
              ✦
            </span>
            BLACK TIE MEETS BANDHGALA · DANCING SHOES STRONGLY RECOMMENDED
          </motion.p>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.visualGlow} aria-hidden="true" />

          <div className={styles.archWrap}>
            <div className={styles.archFrame}>
              <div className={styles.archImage}>
                <motion.div
                  className={styles.archImageInner}
                  style={reduceMotion ? undefined : { y: imageY }}
                >
                  <Image
                    src="/images/2.webp"
                    alt="Ragi and Saurabh standing together beneath a glowing floral arch"
                    fill
                    priority
                    sizes="(max-width: 980px) 82vw, 440px"
                    className={styles.heroImage}
                  />
                </motion.div>
                <div className={styles.archShade} aria-hidden="true" />
                <motion.div
                  className={styles.archReveal}
                  initial={{ y: "0%" }}
                  animate={{ y: "-101%" }}
                  transition={{ duration: 1.15, delay: 0.55, ease: [0.76, 0, 0.24, 1] }}
                  aria-hidden="true"
                />
              </div>
              <div className={styles.archInnerLine} aria-hidden="true" />
            </div>

            <div className={styles.archOuterLine} aria-hidden="true" />
            <div className={styles.crest} aria-hidden="true">
              <LotusMark className={styles.lotus} />
            </div>

            <motion.div
              className={styles.medallion}
              initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.medallionKicker}>THE</span>
              <span className={styles.medallionDay}>17</span>
              <span className={styles.medallionDate}>JAN · 2027</span>
            </motion.div>

            <motion.div
              className={styles.slate}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>SCENE 01</span>
              <span className={styles.slateDot} aria-hidden="true">
                ✦
              </span>
              <span>TAKE FOREVER</span>
            </motion.div>

            <p className={styles.verticalNote} aria-hidden="true">
              THE GREATEST STORY EVER TOLD
            </p>
          </div>
        </motion.div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[0, 1].map((group) => (
            <div className={styles.marqueeGroup} key={group}>
              {[0, 1, 2].map((item) => (
                <span key={item}>
                  A LOVE STORY <i>✦</i> NOW SHOWING <i>✦</i> 17 JANUARY 2027{" "}
                  <i>✦</i> RAJKOT <i>✦</i> RAGI &amp; SAURABH <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
