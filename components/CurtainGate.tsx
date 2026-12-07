"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCurtain } from "@/components/CurtainProvider";
import { Bulbs } from "@/components/ui/Bulbs";
import { cx } from "@/lib/utils";
import { wedding } from "@/lib/wedding";
import styles from "./cinema.module.css";

export function CurtainGate() {
  const router = useRouter();
  const { play, busy } = useCurtain();
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    router.prefetch("/invitation");
  }, [router]);

  const open = () => {
    if (opening || busy) return;
    setOpening(true);
    play("/invitation");
  };

  return (
    <main className={styles.curtains}>
      <section className={styles.openerCard} data-opening={opening} aria-labelledby="opener-title">
        <Bulbs count={9} />
        <p className={cx(styles.kicker)} style={{ marginTop: 18 }}>
          AAIYEJI TALKIES PRESENTS
        </p>
        <h1 id="opener-title" className={cx(styles.marquee, styles.openerTitle)}>
          {wedding.brideFirst} &amp; {wedding.groomFirst}
        </h1>
        <p className={cx(styles.italic, styles.openerTag)}>Our Love Story</p>
        <p className={styles.openerMeta}>A Bollywood Premiere in {wedding.city} · 2027</p>
        <button type="button" className={styles.pinkBtn} onClick={open}>
          Open the Curtains
        </button>
        <Bulbs count={9} />
      </section>
    </main>
  );
}
