import { useEffect, useState } from 'react';

interface PreloaderProps {
  onComplete: () => void;
}

const STAGES = [
  {
    percent: '10%',
    fillWidth: 37.624,
    quote: '“ Consulting My Brain Cells “',
  },
  {
    percent: '35%',
    fillWidth: 166,
    quote: '“ Cooking up a response “',
  },
  {
    percent: '85%',
    fillWidth: 350,
    quote: '“ Almost worth the wait “',
  },
  {
    percent: '100%',
    fillWidth: 454,
    quote: '“ Almost worth the wait “',
  },
] as const;

export function Preloader({ onComplete }: PreloaderProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStageIndex(1), 1100);
    const t2 = window.setTimeout(() => setStageIndex(2), 1950);
    const t3 = window.setTimeout(() => setStageIndex(3), 2650);
    const t4 = window.setTimeout(() => setExiting(true), 2950);
    const t5 = window.setTimeout(() => onComplete(), 3400);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
    };
  }, [onComplete]);

  const stage = STAGES[stageIndex];

  return (
    <div
      className={`preloader-overlay ${exiting ? 'preloader-exiting' : ''}`}
      aria-label="Loading portfolio"
    >
      <div className="preloader-box">
        <p className="preloader-percent">{stage.percent}</p>
        <p className="preloader-name">PRITHIVI KANNAH</p>
        <div className="preloader-track">
          <div
            className="preloader-fill"
            style={{ width: `${(stage.fillWidth / 454) * 100}%` }}
          />
        </div>
        <p className="preloader-quote">{stage.quote}</p>
      </div>
      <button
        type="button"
        className="preloader-skip"
        onClick={() => {
          setExiting(true);
          window.setTimeout(onComplete, 250);
        }}
      >
        Skip
      </button>
    </div>
  );
}
