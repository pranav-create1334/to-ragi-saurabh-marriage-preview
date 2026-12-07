import Image from "next/image";
import { wedding } from "@/lib/wedding";
import { LockIcon } from "@/components/ui/Icons";
import styles from "./PaywallGate.module.css";

const INSTAGRAM_DM = "https://ig.me/m/invites_aaiyeji.in";
const gallery = ["/images/1.webp", "/images/2.webp", "/images/3.webp", "/images/4.webp", "/images/5.webp", "/images/1.webp"];

export function PaywallGate() {
  return (
    <section id="access" className={styles.paywall} aria-labelledby="access-title">
      {/* Decorative teaser of the locked sections, blurred and hidden from assistive tech. */}
      <div className={styles.locked} aria-hidden="true" inert>
        <div className={styles.block}>
          <p className={styles.eyebrow}>OUR STORY</p>
          <h3 className={styles.title}>How it all began</h3>
          <p className={styles.text}>
            It started with a chance meeting, a long conversation and a cup of chai
            that went cold. Scene by scene, our story kept writing itself.
          </p>
        </div>
        <div className={styles.gallery}>
          {gallery.map((src, i) => (
            <Image key={i} src={src} alt="" width={400} height={400} />
          ))}
        </div>
        <div className={styles.block}>
          <p className={styles.eyebrow}>VENUE · GUEST GUIDE · RSVP</p>
          <h3 className={styles.title}>See you in {wedding.city}</h3>
          <p className={styles.text}>
            Addresses, travel tips, stay options and your personal RSVP for every
            celebration.
          </p>
        </div>
      </div>

      <div className={styles.overlay}>
        <div className={styles.card}>
          <span className={styles.lock} aria-hidden="true">
            <LockIcon size={22} />
          </span>
          <h2 id="access-title" className={styles.heading}>
            Pay {wedding.price} to unlock the full experience
          </h2>
          <p className={styles.copy}>or customise it for your own wedding.</p>
          <a className={styles.cta} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">
            Message us on Instagram
          </a>
          <p className={styles.handle}>@invites_aaiyeji.in</p>
        </div>
      </div>
    </section>
  );
}
