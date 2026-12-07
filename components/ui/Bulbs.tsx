import styles from "@/components/cinema.module.css";

/** Row of marquee light bulbs; odd ones glow and blink. */
export function Bulbs({ count = 14 }: { count?: number }) {
  return (
    <div className={styles.bulbs} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}
