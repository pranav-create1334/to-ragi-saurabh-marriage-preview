"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { wedding } from "@/lib/wedding";
import { CheckIcon, CloseIcon, LockIcon } from "@/components/ui/Icons";
import { cx, sleep } from "@/lib/utils";
import styles from "./PaymentModal.module.css";

type Stage = "summary" | "processing" | "success";
type Method = "upi" | "card" | "netbanking";

type PaymentModalProps = {
  open: boolean;
  onClose: () => void;
  onPaid: (name: string) => void;
};

const methods: Array<{ id: Method; label: string; hint: string }> = [
  { id: "upi", label: "UPI", hint: "GPay · PhonePe" },
  { id: "card", label: "Card", hint: "Visa · RuPay" },
  { id: "netbanking", label: "Net Banking", hint: "All banks" },
];

export function PaymentModal({ open, onClose, onPaid }: PaymentModalProps) {
  const [stage, setStage] = useState<Stage>("summary");
  const [name, setName] = useState("");
  const [method, setMethod] = useState<Method>("upi");
  const [error, setError] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    setStage("summary");
    setError("");
    previousFocus.current = document.activeElement as HTMLElement | null;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 420);

    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timer);
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      previousFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && stage !== "processing") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, stage]);

  const handlePay = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please add your name for the guest list.");
      inputRef.current?.focus();
      return;
    }

    setError("");
    setStage("processing");
    await sleep(1900);
    if (!mounted.current) return;
    setStage("success");
    onPaid(trimmed);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className={styles.overlay}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && stage !== "processing") {
              onClose();
            }
          }}
        >
          <motion.div
            ref={panelRef}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-title"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 22, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.topBar}>
              <span className={styles.topMonogram}>
                R<span>&amp;</span>S
              </span>
              <span className={styles.topKicker}>SECURE CHECKOUT</span>
              <button
                type="button"
                className={styles.close}
                onClick={onClose}
                disabled={stage === "processing"}
                aria-label="Close checkout"
              >
                <CloseIcon size={14} />
              </button>
            </div>

            {stage === "summary" ? (
              <form className={styles.body} onSubmit={handlePay}>
                <p className={styles.eyebrow}>YOUR INVITATION</p>
                <h2 id="payment-title" className={styles.title}>
                  Reserve your seat
                </h2>
                <p className={styles.subtitle}>
                  Ragi &amp; Saurabh · The Full Invitation
                </p>

                <div className={styles.order}>
                  <div>
                    <p className={styles.orderName}>The Full Invitation</p>
                    <p className={styles.orderMeta}>One-time access · saved on this device</p>
                  </div>
                  <span className={styles.orderPrice}>{wedding.price}</span>
                </div>

                <div className={styles.field}>
                  <label htmlFor="guest-name">YOUR NAME ON THE GUEST LIST</label>
                  <input
                    ref={inputRef}
                    id="guest-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={60}
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="e.g. Aarav Mehta"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "guest-name-error" : undefined}
                  />
                  {error ? (
                    <p id="guest-name-error" className={styles.error} role="alert">
                      {error}
                    </p>
                  ) : null}
                </div>

                <div className={styles.methodsField}>
                  <span className={styles.label}>PAYMENT METHOD</span>
                  <div className={styles.methods} role="group" aria-label="Payment method">
                    {methods.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className={cx(styles.method, method === item.id && styles.methodActive)}
                        onClick={() => setMethod(item.id)}
                        aria-pressed={method === item.id}
                      >
                        <span>{item.label}</span>
                        <small>{item.hint}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className={styles.pay}>
                  <LockIcon size={14} />
                  <span>Pay {wedding.price} securely</span>
                </button>

                <p className={styles.secure}>
                  <LockIcon size={10} />
                  256-BIT ENCRYPTED CHECKOUT
                </p>
                <p className={styles.fine}>
                  One-time payment for full invitation access on this device. Exact
                  venue addresses are shared with confirmed guests.
                </p>
              </form>
            ) : null}

            {stage === "processing" ? (
              <div className={styles.stageCenter} aria-live="polite">
                <span className={styles.bigSpinner} aria-hidden="true" />
                <div>
                  <h2 id="payment-title" className={styles.stageTitle}>
                    Confirming your seat
                  </h2>
                  <p className={styles.stageText}>
                    This will only take a moment.
                  </p>
                </div>
              </div>
            ) : null}

            {stage === "success" ? (
              <div className={styles.stageCenter} aria-live="polite">
                <div className={styles.successSeal} aria-hidden="true">
                  <CheckIcon size={30} />
                </div>
                <div>
                  <p className={styles.eyebrow}>PAYMENT CONFIRMED</p>
                  <h2 id="payment-title" className={styles.stageTitle}>
                    You’re on the guest list.
                  </h2>
                  <p className={styles.successName}>Welcome, {name.trim()}.</p>
                  <p className={styles.stageText}>
                    Your invitation is now unlocked and saved on this device.
                  </p>
                </div>
                <button type="button" className={styles.enter} onClick={onClose}>
                  Enter the Celebration
                </button>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
