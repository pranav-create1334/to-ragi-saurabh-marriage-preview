import Image from "next/image";
import { wedding } from "@/lib/wedding";
import { Bulbs } from "@/components/ui/Bulbs";
import { cx } from "@/lib/utils";
import styles from "@/components/cinema.module.css";

export function HeroSection() {
  return (
    <section id="premiere" className={styles.hero} aria-labelledby="hero-title">
      <Image
        src="/images/theatre.webp"
        alt=""
        fill
        priority
        sizes="480px"
        className={styles.heroBg}
      />

      <p className={cx(styles.kicker, styles.pill)}>
        NOW SHOWING · {wedding.city.toUpperCase()}, GUJARAT
      </p>

      <div className={styles.marqueeBoard}>
        <Bulbs />
        <div className={styles.marqueeInner}>
          <p className={cx(styles.italic, styles.heroTag)}>Coming soon to a mandap near you</p>
          <h1 id="hero-title" className={cx(styles.marquee, styles.heroNames)}>
            {wedding.brideFirst} &amp; {wedding.groomFirst}
          </h1>
          <div className={styles.rule} />
          <p className={styles.heroDate}>17 JANUARY 2027</p>
          <p className={cx(styles.italic, styles.heroQuote)}>
            “One Shaadi. Two Hearts. Zero Interval.”
          </p>
        </div>
        <Bulbs />
      </div>

      <p className={styles.scrollCue}>SCROLL FOR SHOWTIMES</p>
    </section>
  );
}
