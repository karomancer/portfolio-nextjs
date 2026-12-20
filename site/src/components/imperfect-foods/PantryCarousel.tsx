/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { useInView } from "@/components/supergood/useInView";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { IMPERFECT_ASSETS } from "./assets";
import styles from "./PantryCarousel.module.scss";

const ROTATE_INTERVAL = 3000;

const AISLES = [
  {
    key: "pantry",
    name: "Pantry",
    color: "#74d0c7",
    description: "Your favorite staples at affordable prices.",
  },
  {
    key: "produce",
    name: "Produce",
    color: "#ffce6b",
    description:
      '"Ugly" produce with quirky shapes & sizes, always fresh & delicious.',
  },
  {
    key: "snacks",
    name: "Snacks",
    color: "#f3b5e4",
    description:
      "Sweet, salty, upcycled, and rescued treats to sustainably brighten your day.",
  },
  {
    key: "plant-based",
    name: "Plant-based",
    color: "#f3c6cf",
    description: "Meat & dairy alternatives at prices you can afford.",
  },
  {
    key: "dairy",
    name: "Dairy",
    color: "#e5e5de",
    description: "Eggselent quality items from sustainable dairies near you.",
  },
  {
    key: "protein",
    name: "Meat & Fish",
    color: "#ffb5b2",
    description: "Responsibly sourced proteins from producers we trust.",
  },
  {
    key: "wellness",
    name: "and more",
    color: "#a8e1e9",
    description: "Items for home, health, and the whole family.",
  },
];

export default function PantryCarousel() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reducedMotion = usePrefersReducedMotion();
  const { ref, reveal } = useInView<HTMLDivElement>();
  const rotating = playing && !reducedMotion;

  useEffect(() => {
    if (!rotating || reveal === "hidden") return;
    const timer = setInterval(
      () => setActive((i) => (i + 1) % AISLES.length),
      ROTATE_INTERVAL,
    );
    return () => clearInterval(timer);
  }, [rotating, reveal]);

  return (
    <div ref={ref} className={styles.frame}>
      <div
        className={styles.section}
        style={{ backgroundColor: AISLES[active].color }}
      >
        <div className={styles.stage}>
          <div className={styles.photos}>
            {AISLES.map((aisle, i) => (
              <img
                key={aisle.key}
                src={`${IMPERFECT_ASSETS}/pantry/${aisle.key}.webp`}
                alt={i === active ? `Photo of ${aisle.name} products` : ""}
                className={styles.photo}
                style={{ visibility: i === active ? "visible" : "hidden" }}
              />
            ))}
          </div>

          <div className={styles.content}>
            <div className={styles.header}>
              <p className={styles.eyebrow}>See what we offer</p>
              {!reducedMotion && (
                <button
                  type="button"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((p) => !p)}
                  className={styles.playPause}
                >
                  <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
                    <circle
                      cx="18"
                      cy="18"
                      r="17"
                      stroke="#000"
                      strokeWidth="1.5"
                    />
                    {playing ? (
                      <path
                        d="M12.7 13a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1zM19.8 13a1 1 0 0 1 1-1h1.5a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1z"
                        fill="#000"
                      />
                    ) : (
                      <path
                        d="M16 12.8a1 1 0 0 0-1.5.8v8.8a1 1 0 0 0 1.5.8l6.9-4.4a1 1 0 0 0 0-1.6z"
                        fill="#000"
                      />
                    )}
                  </svg>
                </button>
              )}
            </div>

            <ul className={styles.list}>
              {AISLES.map((aisle, i) => {
                const selected = i === active;
                return (
                  <li key={aisle.key}>
                    <button
                      type="button"
                      aria-expanded={selected}
                      onClick={() => {
                        setActive(i);
                        setPlaying(false);
                      }}
                      className={`${styles.aisle} ${selected ? styles.selected : ""}`}
                    >
                      {aisle.name}
                    </button>
                    {selected && (
                      <p className={styles.description}>{aisle.description}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <svg
          className={styles.waveTop}
          viewBox="0 0 1440 57"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M1440 45.2406C1357 53.2723 1316 56.2842 1198 48.7544C1080 41.2247 965.5 12.6114 765.5 35.7028C565.5 58.7943 362 -36.5829 0 16.1255V-1H1440Z" />
        </svg>
        <svg
          className={styles.waveBottom}
          viewBox="0 925 1440 119"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 1041.68C223.5 924.719 316 953.834 500 984.957C684 1016.08 770.507 943.794 920.504 952.83C1070.5 961.865 1173.5 1053.73 1440 997.004V1045H0Z" />
        </svg>
      </div>
    </div>
  );
}
