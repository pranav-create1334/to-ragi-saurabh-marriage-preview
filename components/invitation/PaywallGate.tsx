"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { downloadWeddingCalendar } from "@/lib/calendar";
import { includes, wedding } from "@/lib/wedding";
import {
  CalendarIcon,
  CheckIcon,
  LockIcon,
} from "@/components/ui/Icons";
import { cx } from "@/lib/utils";
import { PaymentModal } from "./PaymentModal";
import styles from "./PaywallGate.module.css";

const STORAGE_KEY = "rs-invitation-unlocked";
const NAME_KEY = "rs-invitation-guest";

function readStorage(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable in private browsing. The session still unlocks.
  }
}

export function PaywallGate() {
  const [unlocked, setUnlocked] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [nudging, setNudging] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState(false);
  const [guestName, setGuestName] = useState("");
  const nudgeTimer = useRef<number | null>(null);
  const celebrationTimer = useRef<number | null>(null);
  const lastNudge = useRef(0);
  const pendingCelebrate = useRef(false);

  useEffect(() => {
    const url = new URL(window.location.href);
    let nextUnlocked = readStorage(STORAGE_KEY) === "1";
    const storedName = readStorage(NAME_KEY) ?? "";

    if (url.searchParams.has("reset")) {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
        window.localStorage.removeItem(NAME_KEY);
      } catch {
        // ignore
      }
      nextUnlocked = false;
      url.searchParams.delete("reset");
    }

    if (url.searchParams.has("unlock")) {
      nextUnlocked = true;
      writeStorage(STORAGE_KEY, "1");
      url.searchParams.delete("unlock");
    }

    if (url.search !== window.location.search) {
      window.history.replaceState(
        null,
        "",
        `${url.pathname}${url.search}${url.hash}`,
      );
    }

    setUnlocked(nextUnlocked);
    setGuestName(nextUnlocked ? storedName : "");
    setHydrated(true);
  }, []);

  const nudge = useCallback(() => {
    const now = Date.now();
    if (now - lastNudge.current < 850) return;
    lastNudge.current = now;
    setNudging(true);
    if (nudgeTimer.current) window.clearTimeout(nudgeTimer.current);
    nudgeTimer.current = window.setTimeout(() => setNudging(false), 900);
  }, []);

  useEffect(() => {
    if (unlocked) return;

    const atBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 3;

    let touchStartY = 0;

    const onWheel = (event: WheelEvent) => {
      if (modalOpen) return;
      if (event.deltaY > 0 && atBottom()) {
        event.preventDefault();
        nudge();
      }
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (modalOpen) return;
      const currentY = event.touches[0]?.clientY ?? 0;
      if (currentY < touchStartY && atBottom()) {
        event.preventDefault();
        nudge();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (modalOpen) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.closest("button") ||
          target.closest("a") ||
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (
        (event.key === "PageDown" ||
          event.key === " " ||
          event.key === "ArrowDown") &&
        atBottom()
      ) {
        event.preventDefault();
        nudge();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen, nudge, unlocked]);

  useEffect(() => {
    return () => {
      if (nudgeTimer.current) window.clearTimeout(nudgeTimer.current);
      if (celebrationTimer.current) window.clearTimeout(celebrationTimer.current);
    };
  }, []);

  const handlePaid = useCallback((name: string) => {
    writeStorage(STORAGE_KEY, "1");
    writeStorage(NAME_KEY, name);
    setGuestName(name);
    setUnlocked(true);
    pendingCelebrate.current = true;
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    if (pendingCelebrate.current) {
      pendingCelebrate.current = false;
      setJustUnlocked(true);
      if (celebrationTimer.current) window.clearTimeout(celebrationTimer.current);
      celebrationTimer.current = window.setTimeout(
        () => setJustUnlocked(false),
        3400,
      );
    }
  }, []);

  const firstName = guestName.trim().split(/\s+/)[0] || "friend";

  return (
    <footer
      id="access"
      className={cx(styles.paywall, unlocked && styles.isUnlocked)}
      aria-labelledby="access-title"
    >
      <div className={styles.ambient} aria-hidden="true" />

      <div className={styles.inner} data-ready={hydrated}>
        {unlocked ? (
          <div className={styles.unlockedWrap}>
            {justUnlocked ? (
              <div className={styles.confetti} aria-hidden="true">
                {Array.from({ length: 22 }).map((_, index) => (
                  <span
                    key={index}
                    style={{ "--i": index } as CSSProperties}
                    className={index % 4 === 0 ? styles.confettiStar : undefined}
                  />
                ))}
              </div>
            ) : null}

            <div className={styles.unlockedSeal} aria-hidden="true">
              <CheckIcon size={30} />
            </div>

            <p className={styles.eyebrow}>
              <span />
              THE CURTAIN RISES
              <span />
            </p>

            <h2 id="access-title" className={styles.heading}>
              Welcome to the
              <span className={styles.script}>celebration.</span>
            </h2>

            <p className={styles.copy}>
              Your invitation is unlocked, {firstName}. We can’t wait to celebrate
              with you in Rajkot — and we’re so glad you’ll be part of our story.
            </p>

            <div className={styles.pass}>
              <div className={styles.passTop}>
                <span>GUEST PASS</span>
                <span>ADMIT TWO</span>
              </div>
              <div className={styles.passName}>{guestName || "Guest of Honour"}</div>
              <div className={styles.passBottom}>
                <span>RAGI &amp; SAURABH</span>
                <span>17 · 01 · 2027 · RAJKOT</span>
              </div>
              <div className={styles.barcode} aria-hidden="true" />
            </div>

            <div className={styles.unlockedActions}>
              <button
                type="button"
                className={styles.ctaSmall}
                onClick={downloadWeddingCalendar}
              >
                <CalendarIcon size={14} />
                Add to Calendar
              </button>
              <a href="#premiere" className={styles.ghost}>
                Back to the Beginning
              </a>
            </div>

            <p className={styles.saved}>
              YOUR ACCESS IS SAVED ON THIS DEVICE
            </p>

            <div className={styles.signature}>
              With love, <span>Ragi &amp; Saurabh</span>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.lockStage}>
              <span className={styles.lockHalo} aria-hidden="true" />
              <span className={styles.lockHalo2} aria-hidden="true" />
              <span
                className={cx(
                  styles.lockSeal,
                  nudging && styles.lockSealNudge,
                )}
                aria-hidden="true"
              >
                <LockIcon size={26} />
              </span>
              <p
                className={cx(styles.lockLabel, nudging && styles.lockLabelNudge)}
                aria-live="polite"
              >
                {nudging ? "UNLOCK TO CONTINUE" : "THE NEXT ACT IS LOCKED"}
              </p>
            </div>

            <div className={styles.card}>
              <p className={styles.eyebrow}>
                <span />
                INTERMISSION
                <span />
              </p>

              <h2 id="access-title" className={styles.heading}>
                The best scenes are
                <span className={styles.script}>still to come.</span>
              </h2>

              <p className={styles.copy}>
                You’ve watched the opening act. Unlock the complete invitation to
                step inside our love story — the full schedule, venue guide, gallery
                and your personal RSVP.
              </p>

              <ul className={styles.includes}>
                {includes.map((item) => (
                  <li key={item}>
                    <span className={styles.check} aria-hidden="true">
                      <CheckIcon size={11} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className={styles.ctaWrap}>
                <button
                  type="button"
                  className={styles.cta}
                  onClick={() => setModalOpen(true)}
                >
                  <span>Unlock the Full Invitation</span>
                  <span className={styles.price}>{wedding.price}</span>
                </button>
                <p className={styles.secure}>
                  <LockIcon size={10} />
                  SECURE PAYMENT · INSTANT ACCESS
                </p>
                <p className={styles.note}>
                  Exact venue addresses are shared with confirmed guests.
                </p>
              </div>

              <div className={styles.signature}>
                With love, <span>Ragi &amp; Saurabh</span>
              </div>
            </div>
          </>
        )}
      </div>

      <PaymentModal
        open={modalOpen}
        onClose={handleCloseModal}
        onPaid={handlePaid}
      />
    </footer>
  );
}
