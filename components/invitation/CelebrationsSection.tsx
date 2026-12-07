"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { events } from "@/lib/wedding";
import { cx } from "@/lib/utils";
import styles from "./CelebrationsSection.module.css";

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

export function CelebrationsSection() {
  return (
    <section
      id="celebrations"
      className={styles.section}
      aria-labelledby="celebrations-title"
    >
      <div className={styles.texture} aria-hidden="true" />
      <div className={styles.spotlight} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.header
          className={styles.header}
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowRule} />
            THE CELEBRATION
            <span className={styles.eyebrowRule} />
          </p>
          <h2 id="celebrations-title" className={styles.heading}>
            Four nights.
            <span className={styles.script}>One grand story.</span>
          </h2>
          <p className={styles.lede}>
            Every great film has its unforgettable scenes. These are ours — and you
            are invited to every one. Come for the vows, stay for the dancing.
          </p>
          <div className={styles.meta}>
            <span>15 — 17 JANUARY 2027</span>
            <i aria-hidden="true">✦</i>
            <span>RAJKOT · GUJARAT</span>
          </div>
          <span className={styles.headerRule} aria-hidden="true" />
        </motion.header>

        <div className={styles.grid}>
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              className={cx(
                styles.card,
                styles[event.accent],
                index % 2 === 1 && styles.offset,
              )}
              initial={{ opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{
                duration: 0.85,
                delay: (index % 2) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
            >
              <div className={styles.imageFrame}>
                <div className={styles.filmEdge} aria-hidden="true" />
                <div className={styles.imageInner}>
                  <Image
                    src={event.image}
                    alt={event.alt}
                    fill
                    sizes="(max-width: 860px) 90vw, (max-width: 1200px) 44vw, 540px"
                    className={styles.image}
                  />
                  <div className={styles.imageShade} aria-hidden="true" />
                </div>
                <div className={styles.actTab}>
                  <span>{event.act}</span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.cardHead}>
                  <div>
                    <p className={styles.cardKicker}>{event.subtitle}</p>
                    <h3 className={styles.cardTitle}>{event.name}</h3>
                  </div>
                  <span className={styles.cardNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className={styles.description}>{event.description}</p>

                <div className={styles.details}>
                  <div className={styles.detail}>
                    <span>DATE</span>
                    <p>{event.date}</p>
                  </div>
                  <div className={styles.detail}>
                    <span>TIME</span>
                    <p>{event.time}</p>
                  </div>
                  <div className={cx(styles.detail, styles.detailWide)}>
                    <span>VENUE</span>
                    <p>
                      {event.venue} · {event.location}
                    </p>
                  </div>
                  <div className={styles.detail}>
                    <span>DRESS CODE</span>
                    <p>{event.dress}</p>
                  </div>
                </div>

                <div className={styles.ticketDivider} aria-hidden="true">
                  <span />
                  <i>✦</i>
                  <span />
                </div>

                <div className={styles.cardFooter}>
                  <p>{event.note}</p>
                  <span className={styles.admit}>ADMIT TWO</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className={styles.quote}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.quoteMark} aria-hidden="true">
            “
          </span>
          <p>The best scenes are still to come.</p>
          <span className={styles.quoteBy}>A NOTE FROM THE DIRECTORS</span>
        </motion.div>
      </div>

      <div className={styles.fade} aria-hidden="true" />
    </section>
  );
}
