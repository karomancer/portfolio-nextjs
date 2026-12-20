import styles from "./SpoolingNumber.module.scss";

const MAX_DIGITS = 4;
const SPINS = 4;
const REEL = Array.from({ length: SPINS * 10 }, (_, i) => 9 - (i % 10));

/**
 * An odometer. Every digit is a tall reel of 9 to 0 repeated, and each slider
 * stop lands one full turn further along it, so the digits always roll through
 * the numbers in between instead of swapping.
 */
export default function SpoolingNumber({
  value,
  step,
  shown,
}: {
  value: number;
  step: number;
  shown: boolean;
}) {
  const digits = String(value).split("").map(Number);

  return (
    <span
      className={styles.reels}
      style={{ width: `${digits.length * 0.62}em` }}
    >
      {Array.from({ length: MAX_DIGITS }, (_, i) => {
        const digit = digits[i];
        const visible = shown && digit !== undefined;
        const row = visible
          ? 9 - digit + 10 * (SPINS - 1 - step)
          : SPINS * 10 - 1;
        return (
          <span
            key={i}
            className={styles.reel}
            style={{
              opacity: visible ? 1 : 0,
              transform: `translateY(calc(var(--row) * -${row}))`,
            }}
          >
            {REEL.map((n, r) => (
              <span key={r}>{n}</span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
