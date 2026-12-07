import Image from "next/image";
import { wedding } from "@/lib/wedding";
import { Bulbs } from "@/components/ui/Bulbs";
import { cx } from "@/lib/utils";
import styles from "@/components/cinema.module.css";

const INSTAGRAM_DM = "https://ig.me/m/aaiyeji.in";
const reel = ["/images/3.webp", "/images/4.webp", "/images/5.webp"];

export function PaywallGate() {
  return (
    <section id="access" className={styles.paywall} aria-labelledby="access-title">
      {/* Decorative teaser of the locked sections, blurred and hidden from assistive tech. */}
      <div className={styles.locked} aria-hidden="true" inert>
        <div className={styles.section}>
          <p className={styles.kicker}>STARRING IN LEAD ROLES</p>
          <h3 className={cx(styles.marquee, styles.sectionTitle)}>The Heroine &amp; The Hero</h3>
          <Image className={styles.arch} src="/images/2.webp" alt="" width={220} height={260} />
          <p className={cx(styles.marquee, styles.ticketName)}>{wedding.bride}</p>
        </div>
        <div className={styles.section}>
          <p className={styles.kicker}>REEL 01 · THE STORYBOARD</p>
          <h3 className={cx(styles.marquee, styles.sectionTitle)}>Scenes From Forever</h3>
        </div>
        <div className={styles.reel}>
          {reel.map((src) => (
            <Image key={src} src={src} alt="" width={300} height={200} />
          ))}
        </div>
        <div className={styles.section}>
          <p className={styles.kicker}>BOX OFFICE</p>
          <h3 className={cx(styles.marquee, styles.sectionTitle)}>Book Your Seats</h3>
          <div className={styles.fakeField} />
          <div className={styles.fakeField} />
          <div className={styles.fakeField} />
        </div>
      </div>

      <div className={styles.overlay}>
        <div className={styles.payCard}>
          <Bulbs />
          <div className={styles.payInner}>
            <p className={styles.kicker}>INTERMISSION</p>
            <h2 id="access-title" className={cx(styles.marquee, styles.payTitle)}>
              Pay <span>{wedding.price}</span> to unlock the full experience
            </h2>
            <p className={cx(styles.italic, styles.payCopy)}>
              or customise it for your own wedding.
            </p>
            <a className={styles.pinkBtn} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
              Message us on Instagram
            </a>
            <p className={styles.handle}>@aaiyeji.in</p>
          </div>
          <Bulbs />
        </div>
      </div>
    </section>
  );
}
