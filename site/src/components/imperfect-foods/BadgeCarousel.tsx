/* eslint-disable @next/next/no-img-element */
import { useState, type CSSProperties } from "react";
import { useInView } from "@/components/supergood/useInView";
import { BADGES, type Badge } from "./badge-artwork";
import { IMPERFECT_ASSETS } from "./assets";
import styles from "./BadgeCarousel.module.scss";

const ART = `${IMPERFECT_ASSETS}/badges`;
const RING =
  "M115.963 55.9162C115.55 44.4523 111.748 33.368 105.036 24.0651C98.3247 14.7622 89.0051 7.65842 78.2561 3.65214C67.5071 -0.354136 55.8115 -1.08299 44.6483 1.55774C33.485 4.19846 23.3556 10.0902 15.5408 18.4878C7.72603 26.8855 2.57694 37.4119 0.744676 48.7359C-1.08759 60.06 0.479262 71.673 5.24709 82.1066C10.0149 92.5402 17.7696 101.326 27.5305 107.352C37.2913 113.378 48.62 116.375 60.0839 115.963C67.6957 115.689 75.179 113.919 82.1066 110.753C89.0342 107.587 95.2705 103.088 100.459 97.5123C105.648 91.9365 109.688 85.3932 112.348 78.2562C115.008 71.1191 116.236 63.528 115.963 55.9162ZM59.1859 90.9834C52.6624 91.218 46.2159 89.5128 40.6615 86.0836C35.1071 82.6543 30.6944 77.6551 27.9813 71.7179C25.2682 65.7808 24.3765 59.1724 25.4192 52.7285C26.4618 46.2847 29.3918 40.2947 33.8388 35.516C38.2857 30.7374 44.0498 27.3847 50.4022 25.882C56.7545 24.3793 63.4099 24.794 69.5265 27.0738C75.6432 29.3535 80.9464 33.3958 84.7657 38.6896C88.585 43.9833 90.7487 50.2908 90.9832 56.8142C91.139 61.1457 90.4401 65.4654 88.9264 69.5267C87.4127 73.588 85.1139 77.3114 82.1612 80.4843C79.2086 83.6572 75.6599 86.2175 71.7178 88.0189C67.7756 89.8203 63.5173 90.8277 59.1859 90.9834Z";

// Six badges spaced an eighth of a half turn apart, centered on three o'clock.
const semicircle = (i: number) => {
  const angle = (Math.PI / 8) * (i - 2.5);
  return {
    "--x": (300 * Math.cos(angle) - 98) * 1.094,
    "--y": (519 + 300 * Math.sin(angle) - 36) * 1.094,
  } as CSSProperties;
};

function BadgeButton({
  badge,
  active,
  onClick,
}: {
  badge: Badge;
  active: boolean;
  onClick: () => void;
}) {
  const mask = (part: string) => {
    const image = `url(${ART}/badge/${badge.key}-${part}.svg)`;
    return { maskImage: image, WebkitMaskImage: image };
  };
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={badge.label}
      onClick={onClick}
      className={styles.badge}
      style={{ "--badge": badge.badgeColor } as CSSProperties}
    >
      <svg viewBox="0 0 116 116" aria-hidden="true">
        <circle cx="58" cy="58" r="41.5" className={styles.white} />
        <path d={RING} className={styles.ring} />
        <circle cx="58" cy="58" r="29.9" className={styles.center} />
        <circle cx="58" cy="58" r="29.9" className={styles.hover} />
      </svg>
      <span className={styles.icon} style={mask("icon")} />
      <span className={styles.text} style={mask("text")} />
    </button>
  );
}

const placed = (
  box: { x: number; y: number; w: number; h: number },
  extra: Record<string, string | number>
) =>
  ({
    "--x": box.x,
    "--y": box.y,
    "--w": box.w,
    "--h": box.h,
    ...extra,
  }) as CSSProperties;

export default function BadgeCarousel() {
  const [active, setActive] = useState(0);
  const { ref, reveal } = useInView<HTMLDivElement>();
  const badge = BADGES[active];

  return (
    <div
      ref={ref}
      className={styles.frame}
      data-reveal={reveal}
      style={
        {
          "--background": badge.background,
          "--circle": badge.circle,
        } as CSSProperties
      }
    >
      <div className={styles.stage}>
        <svg
          className={styles.slopes}
          viewBox="0 0 1920 953"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0H1920V-9C857 4 286 43 0 43Z" />
          <path d="M0 855C79 855 807 834 1920 806V954H0Z" />
        </svg>

        <div className={styles.artwork} key={`art-${badge.key}`}>
          {badge.pieces.map((piece, i) => (
            <span
              key={i}
              className={styles.piece}
              style={placed(piece, {
                "--to": `${piece.rotate ?? 0}deg`,
                "--from": `${(piece.rotate ?? 0) + (piece.spin ?? 0)}deg`,
              })}
            >
              <img
                src={piece.src}
                alt=""
                style={piece.flip ? { transform: "scaleX(-1)" } : undefined}
              />
            </span>
          ))}
          <img
            src={`${ART}/products/${badge.key}.webp`}
            alt={badge.product.alt}
            className={styles.product}
            style={placed(badge.product, {
              "--start-scale": badge.product.startScale,
            })}
          />
        </div>

        <div className={styles.circle} />

        <div className={styles.copy} aria-live="polite">
          <div key={badge.key} className={styles.fade}>
            <p className={styles.title}>{badge.title}</p>
            <p className={styles.subtitle}>{badge.subtitle}</p>
            <p className={styles.body}>{badge.body}</p>
          </div>
        </div>

        <p className={styles.explore}>Explore all 6!</p>

        <ul className={styles.badges}>
          {BADGES.map((b, i) => (
            <li key={b.key} style={semicircle(i)}>
              <BadgeButton
                badge={b}
                active={i === active}
                onClick={() => setActive(i)}
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
