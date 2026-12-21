import styles from "./StudioRibbon.module.css";

export default function StudioRibbon() {
  return (
    <div className={styles.bottomLightContainer} aria-hidden="true">
      <svg className={styles.ribbon} viewBox="0 0 1600 160" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="contactRibbon" x1="0%" x2="100%">
            <stop stopColor="#14B8C4" stopOpacity="0" />
            <stop offset="30%" stopColor="#26C6D9" />
            <stop offset="50%" stopColor="#93D9FF" />
            <stop offset="72%" stopColor="#8882FF" />
            <stop offset="100%" stopColor="#7464DF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#contactRibbon)">
          {Array.from({ length: 13 }, (_, i) => {
            // Fan out at the crests and share a smooth tangent at the waist.
            const spread = i * 4;
            return (
              <path
                key={i}
                d={`M0 80 C340 ${48 + spread} 510 ${145 + spread} 800 80 S1260 ${112 - spread} 1600 80`}
                vectorEffect="non-scaling-stroke"
                strokeWidth={i === 0 ? 1.4 : 0.8}
                opacity={i === 0 ? 0.82 : 0.38 - i * 0.023}
              />
            );
          })}
        </g>
      </svg>
    </div>
  );
}
