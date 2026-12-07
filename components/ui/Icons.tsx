import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ArrowDownIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 4v15" />
      <path d="m6.5 13.5 5.5 5.5 5.5-5.5" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13.5 6.5 5.5 5.5-5.5 5.5" />
    </svg>
  );
}

export function CalendarIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <rect x="3.25" y="5" width="17.5" height="16" rx="2.5" />
      <path d="M3.25 9.5h17.5M8 3v4M16 3v4" />
      <path d="M7.5 13.5h3M13.5 13.5h3M7.5 17.5h3M13.5 17.5h3" />
    </svg>
  );
}

export function LockIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <rect x="4.25" y="10.25" width="15.5" height="11" rx="2.75" />
      <path d="M8 10.25V7.5a4 4 0 0 1 8 0v2.75" />
      <path d="M12 14.75v2.5" />
    </svg>
  );
}

export function CheckIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  );
}

export function CloseIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function SparkleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...props}>
      <path d="M12 3c.5 5.4 3.6 8.5 9 9-5.4.5-8.5 3.6-9 9-.5-5.4-3.6-8.5-9-9 5.4-.5 8.5-3.6 9-9Z" />
    </svg>
  );
}

export function StarIcon({ size = 10, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M12 1.8 14.6 9l7.4.2-5.9 4.5 2.1 7.1-6.2-4.1L5.8 21l2.1-7.1L2 9.2 9.4 9 12 1.8Z" />
    </svg>
  );
}

export function LotusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 72 36" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M36 30c-4.8-3.3-7.2-7.2-7.2-11.8 3.9 1.1 6.3 3.4 7.2 6.9.9-3.5 3.3-5.8 7.2-6.9 0 4.6-2.4 8.5-7.2 11.8Z" strokeWidth="1" />
      <path d="M36 30c-7.5-1.6-12-5.7-13.7-12.2 5.6-.1 9.8 2.4 12.5 7.5" strokeWidth="1" />
      <path d="M36 30c7.5-1.6 12-5.7 13.7-12.2-5.6-.1-9.8 2.4-12.5 7.5" strokeWidth="1" />
      <path d="M8 30h56" strokeWidth=".8" />
      <path d="M16 30c3-2.4 6-3.4 9-3M56 30c-3-2.4-6-3.4-9-3" strokeWidth=".8" />
    </svg>
  );
}

export function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" fill="none" stroke="currentColor">
      <path d="M3 117V30C3 15.1 15.1 3 30 3h87" strokeWidth="1" />
      <path d="M11 117V33c0-12.2 9.8-22 22-22h84" strokeWidth=".65" />
      <path d="M30 30c14 0 25 11 25 25 0-8 6.5-14.5 14.5-14.5" strokeWidth=".8" />
      <path d="M30 30c0 14 11 25 25 25-8 0-14.5 6.5-14.5 14.5" strokeWidth=".8" />
      <path d="m30 20 3.5 6.5L40 30l-6.5 3.5L30 40l-3.5-6.5L20 30l6.5-3.5L30 20Z" strokeWidth=".7" />
    </svg>
  );
}
