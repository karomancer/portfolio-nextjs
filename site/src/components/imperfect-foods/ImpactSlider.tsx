/* eslint-disable @next/next/no-img-element */
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { useInView } from "@/components/supergood/useInView";
import { IMPERFECT_ASSETS } from "./assets";
import SpoolingNumber from "./SpoolingNumber";
import styles from "./ImpactSlider.module.scss";

const ART = `${IMPERFECT_ASSETS}/impact`;

type Impact = { min: number; max?: number; units: string };
type Period = {
  name: string;
  food: Impact;
  water: Impact;
  time: Impact;
  co2: Impact;
};

const PERIODS: Period[] = [
  {
    name: "1 week",
    food: { min: 6, max: 8, units: "lbs" },
    water: { min: 214, max: 218, units: "gal" },
    time: { min: 47, units: "mins" },
    co2: { min: 4, max: 6, units: "lbs" },
  },
  {
    name: "1 month",
    food: { min: 24, max: 32, units: "lbs" },
    water: { min: 850, units: "+ gal" },
    time: { min: 3, units: "hrs" },
    co2: { min: 16, max: 24, units: "lbs" },
  },
  {
    name: "1 year",
    food: { min: 288, max: 384, units: "lbs" },
    water: { min: 9000, units: "+ gal" },
    time: { min: 38, units: "hrs" },
    co2: { min: 192, max: 288, units: "lbs" },
  },
];
const LAST = PERIODS.length - 1;

type Keyframe = { scale: number; translate: [number, number]; opacity: number };

const toStyle = ({ scale, translate, opacity }: Keyframe): CSSProperties => ({
  opacity,
  transform: `scale(${scale}) translate(${translate[0]}%, ${translate[1]}%)`,
});

// Each entry is one position per slider stop, carried over from the original.
const DROPS: Keyframe[][] = [
  [
    { scale: 0.2, translate: [80, -140], opacity: 1 },
    { scale: 0.4, translate: [50, -30], opacity: 1 },
    { scale: 0.7, translate: [30, 20], opacity: 1 },
  ],
  [
    { scale: 0.3, translate: [220, 0], opacity: 0.7 },
    { scale: 0.4, translate: [170, 40], opacity: 0.7 },
    { scale: 0.5, translate: [130, 80], opacity: 0.7 },
  ],
  [
    { scale: 0.2, translate: [-80, -320], opacity: 0 },
    { scale: 0.2, translate: [-80, -150], opacity: 0.5 },
    { scale: 0.2, translate: [-95, -10], opacity: 0.7 },
  ],
  [
    { scale: 0.15, translate: [420, -400], opacity: 0 },
    { scale: 0.15, translate: [420, -250], opacity: 0.5 },
    { scale: 0.15, translate: [420, -40], opacity: 0.5 },
  ],
  [
    { scale: 0.2, translate: [460, -300], opacity: 0 },
    { scale: 0.2, translate: [460, -120], opacity: 0.8 },
    { scale: 0.2, translate: [460, -60], opacity: 0.8 },
  ],
  [
    { scale: 0.15, translate: [850, -300], opacity: 0 },
    { scale: 0.15, translate: [850, -110], opacity: 1 },
    { scale: 0.22, translate: [580, 20], opacity: 1 },
  ],
  [
    { scale: 0.3, translate: [180, -300], opacity: 0 },
    { scale: 0.3, translate: [180, -300], opacity: 0 },
    { scale: 0.3, translate: [180, -100], opacity: 0.5 },
  ],
  [
    { scale: 0.15, translate: [0, -320], opacity: 0 },
    { scale: 0.15, translate: [0, -320], opacity: 0 },
    { scale: 0.15, translate: [0, -200], opacity: 1 },
  ],
];

const CLOUDS: { src: string; stops: Keyframe[] }[] = [
  {
    src: "smallcloud1",
    stops: [
      { scale: 1, translate: [240, 400], opacity: 1 },
      { scale: 0.82, translate: [240, 430], opacity: 1 },
      { scale: 0.62, translate: [240, 430], opacity: 0 },
    ],
  },
  {
    src: "smallcloud2",
    stops: [
      { scale: 1, translate: [15, 100], opacity: 1 },
      { scale: 0.82, translate: [80, 260], opacity: 0 },
      { scale: 0.62, translate: [80, 260], opacity: 0 },
    ],
  },
  {
    src: "whitecloud",
    stops: [
      { scale: 1, translate: [140, 40], opacity: 1 },
      { scale: 0.82, translate: [145, 100], opacity: 1 },
      { scale: 0.62, translate: [165, 135], opacity: 1 },
    ],
  },
  {
    src: "graycloud",
    stops: [
      { scale: 1, translate: [-10, 50], opacity: 1 },
      { scale: 0.82, translate: [-4, 60], opacity: 1 },
      { scale: 0.62, translate: [0, 70], opacity: 1 },
    ],
  },
];

// Back to front, with the stop at which each item pops up out of the box.
const GROCERIES: {
  src: string;
  from: number;
  place: CSSProperties;
  packed: string;
  shown: string;
}[] = [
  { src: "squash", from: 2, place: { left: -27.2, bottom: 36.8 }, packed: "translate(20%, 50%) rotate(8deg)", shown: "rotate(-3deg)" },
  { src: "quinoa", from: 2, place: { right: -4, bottom: 40 }, packed: "translate(-5px, 50%) rotate(-8deg)", shown: "none" },
  { src: "pretz", from: 1, place: { left: 0 }, packed: "translate(5px, 55%) rotate(8deg)", shown: "none" },
  { src: "zucchini", from: 1, place: { right: "12%", bottom: 32 }, packed: "translate(-5px, 50%) rotate(-8deg)", shown: "none" },
  { src: "apple", from: 0, place: { left: -16, bottom: 22.4 }, packed: "scale(0.6)", shown: "scale(0.6)" },
  { src: "broc", from: 2, place: { right: -27.2, bottom: 33.6 }, packed: "translate(-50%, 50%) rotate(-8deg)", shown: "none" },
  { src: "insulation", from: 0, place: { right: -1.6, bottom: 19.2 }, packed: "none", shown: "none" },
  { src: "grapefruit", from: 2, place: { left: 6.4, bottom: 24 }, packed: "translate(5px, 50%) rotate(8deg) scale(0.6)", shown: "scale(0.6)" },
];

const MINUTE_TURNS = [30, 1245, 5230];
const HOUR_TURNS = [-45, 30, 620];

function FoodCircle({ step }: { step: number }) {
  return (
    <div className={styles.circle}>
      <div
        className={styles.foodBox}
        style={{ transform: `scale(${0.62 + step / 6})` }}
      >
        <img src={`${ART}/boxback.webp`} alt="" className={styles.box} />
        {GROCERIES.map(({ src, from, place, packed, shown }) => (
          <img
            key={src}
            src={`${ART}/${src}.webp`}
            alt=""
            className={styles.grocery}
            style={{ ...place, transform: step >= from ? shown : packed }}
          />
        ))}
        <img src={`${ART}/boxfront.webp`} alt="" className={styles.box} />
      </div>
    </div>
  );
}

function WaterCircle({ step }: { step: number }) {
  return (
    <div className={`${styles.circle} ${styles.clipped}`}>
      <svg
        className={styles.waterline}
        viewBox="0 0 124 56"
        width="360"
        height="140"
        fill="none"
      >
        <path
          d="M42 20C53.957 28.4022 59.9093 11.3235 69 12.5631C83.3883 14.525 95.9701 23.8944 107 25C128.071 27.1121 123 -8.56305 139 1.99999C155 12.563 177.273 7.82841 183 1.99993V73.9999H-155.5V60.9999C-147.417 53.1502 -142.19 49.7097 -124.5 55.1249C-109.548 58.0122 -102.492 57.2169 -93.5 49.2499C-83.4984 42.8262 -77.495 40.0028 -62.5 43.3749C-47.6103 49.777 -40.5503 49.344 -31.5 37.4999C-20.5 21.4999 -4.14473 17.592 9.5 12.5631C23.0238 9.24247 30.043 11.5978 42 20Z"
          fill="#5FBCE2"
          opacity="0.7"
          style={{
            transform: `translate(${100 - 75 * step}%, ${20 * (step - 2)}%) rotate(${2 * step - 4}deg)`,
          }}
        />
      </svg>
      {DROPS.map((stops, i) => (
        <img
          key={i}
          src={`${ART}/waterdrop.webp`}
          alt=""
          className={styles.drop}
          style={toStyle(stops[step])}
        />
      ))}
    </div>
  );
}

function TimeCircle({ step }: { step: number }) {
  const grow = 1 + 0.1 * step;
  return (
    <div className={styles.circle}>
      <div className={styles.watch} style={{ transform: `scale(${grow})` }}>
        <img
          src={`${ART}/minhand.svg`}
          alt=""
          className={styles.hand}
          style={{
            transform: `translate(-0.2px, 37px) scale(${0.9 * grow}) rotate(${MINUTE_TURNS[step]}deg)`,
          }}
        />
        <img
          src={`${ART}/hourhand.svg`}
          alt=""
          className={styles.hand}
          style={{
            transform: `translate(-0.9px, 49px) scale(${grow}) rotate(${HOUR_TURNS[step]}deg)`,
          }}
        />
      </div>
    </div>
  );
}

function CloudCircle({ step }: { step: number }) {
  return (
    <div className={styles.circle}>
      {CLOUDS.map(({ src, stops }) => (
        <img
          key={src}
          src={`${ART}/${src}.webp`}
          alt=""
          className={styles.cloud}
          style={toStyle(stops[step])}
        />
      ))}
    </div>
  );
}

function ImpactStat({
  art,
  label,
  impact,
  step,
  shown,
}: {
  art: ReactNode;
  label: ReactNode;
  impact: Impact;
  step: number;
  shown: boolean;
}) {
  const { min, max, units } = impact;
  return (
    <li>
      <div aria-hidden="true">{art}</div>
      <p className={styles.amount}>
        <span className={styles.srOnly}>
          {max ? `${min} to ${max}` : min} {units}
        </span>
        <span aria-hidden="true" className={styles.reels}>
          <SpoolingNumber value={min} step={step} shown={shown} />
          {max && (
            <>
              -<SpoolingNumber value={max} step={step} shown={shown} />
            </>
          )}
          <span className={styles.units}>{units}</span>
        </span>
      </p>
      <p className={styles.label}>{label}</p>
    </li>
  );
}

function PeriodSlider({
  step,
  onChange,
}: {
  step: number;
  onChange: (step: number) => void;
}) {
  const track = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);

  const stepAt = (clientX: number) => {
    const rail = track.current!.getBoundingClientRect();
    const knob = handle.current!.offsetWidth;
    const along = (clientX - rail.left - knob / 2) / (rail.width - knob);
    return Math.round(Math.min(1, Math.max(0, along)) * LAST);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    handle.current?.focus({ preventScroll: true });
    onChange(stepAt(e.clientX));
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      onChange(stepAt(e.clientX));
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const next = {
      ArrowRight: step + 1,
      ArrowUp: step + 1,
      PageUp: step + 1,
      ArrowLeft: step - 1,
      ArrowDown: step - 1,
      PageDown: step - 1,
      Home: 0,
      End: LAST,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onChange(Math.min(LAST, Math.max(0, next)));
  };

  return (
    <div
      ref={track}
      className={styles.track}
      style={{ "--at": step / LAST } as CSSProperties}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      <div className={styles.fill} />
      {PERIODS.map((period, i) => (
        <span
          key={period.name}
          className={styles.stop}
          style={{ "--stop": i / LAST } as CSSProperties}
        />
      ))}
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label="Time shopping with Imperfect"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={LAST}
        aria-valuenow={step}
        aria-valuetext={PERIODS[step].name}
        className={styles.handle}
        onKeyDown={onKeyDown}
      >
        {PERIODS[step].name}
      </div>
    </div>
  );
}

export default function ImpactSlider() {
  const [step, setStep] = useState(0);
  const { ref, reveal } = useInView<HTMLDivElement>();
  const shown = reveal !== "hidden";
  const period = PERIODS[step];

  return (
    <div ref={ref} className={styles.section}>
      <p className={styles.heading}>Taking a bite out of food waste</p>
      <p className={styles.intro}>
        35% of the U.S. food supply went unsold or uneaten in 2019. When you
        shop with Imperfect, you save food from waste, which conserves the
        resources that go into growing it.
      </p>
      <div className={styles.impacts}>
        <ul className={styles.list}>
          <ImpactStat
            art={<FoodCircle step={step} />}
            label="Food recovered"
            impact={period.food}
            step={step}
            shown={shown}
          />
          <ImpactStat
            art={<WaterCircle step={step} />}
            label="Water conserved"
            impact={period.water}
            step={step}
            shown={shown}
          />
          <ImpactStat
            art={<TimeCircle step={step} />}
            label="Time saved"
            impact={period.time}
            step={step}
            shown={shown}
          />
          <ImpactStat
            art={<CloudCircle step={step} />}
            label={
              <>
                CO<sub>2</sub>e conserved
              </>
            }
            impact={period.co2}
            step={step}
            shown={shown}
          />
        </ul>
        <PeriodSlider step={step} onChange={setStep} />
      </div>
      <p className={styles.instructions}>Slide to see how your impact grows</p>
    </div>
  );
}
