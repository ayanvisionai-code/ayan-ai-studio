"use client";

import styles from "./InsightsBook.module.css";

export default function InsightsBook() {
  return (
    <a className={styles.stage} href="#explore" aria-label="Read the customer playbook guides"
      onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const stage = event.currentTarget;
        const rect = stage.getBoundingClientRect();
        stage.style.setProperty("--turn", `${(event.clientX - rect.left) / rect.width * 24 - 12}deg`);
        stage.style.setProperty("--lift", `${6 - (event.clientY - rect.top) / rect.height * 12}deg`);
      }}
      onPointerLeave={event => {
        event.currentTarget.style.removeProperty("--turn");
        event.currentTarget.style.removeProperty("--lift");
      }}>
      <div className={styles.book} aria-hidden="true">
        <div className={styles.back} />
        <div className={styles.pages} />
        <div className={styles.bottom} />
        <div className={styles.cover}>
          <svg viewBox="0 0 300 400" fill="white">
            <defs>
              <linearGradient id="insight-ink" x2="100%" y2="30%">
                <stop stopColor="#23ffea" />
                <stop offset=".5" stopColor="#439eff" />
                <stop offset="1" stopColor="#ac85ff" />
              </linearGradient>
            </defs>
            <text x="35" y="44" fontSize="10" letterSpacing="2" fontWeight="600">AYAN AI STUDIO</text>
            <path d="M35 60H277" stroke="#c1e3ff" opacity=".45" />
            <text x="33" y="110" fontSize="42" letterSpacing="-2" fontWeight="600">
              Customer<tspan x="33" dy="43">Playbook</tspan>
            </text>
            <g fill="none" stroke="url(#insight-ink)" strokeWidth="1.2">
              {Array.from({ length: 50 }, (_, i) => (
                <path key={i} d={`M-10 ${194+i*3} C95 ${152+i*4} 127 ${423-i*4} 206 ${245+i} S280 ${198+i*3} 335 ${176+i*2}`} />
              ))}
            </g>
            <text x="35" y="372" fontSize="10" letterSpacing="2">STUDIO INSIGHTS</text>
            <path d="M258 374l16-16m-14 0h14v14" stroke="white" strokeWidth="2" fill="none" />
          </svg>
        </div>
      </div>
    </a>
  );
}
