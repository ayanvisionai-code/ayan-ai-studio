"use client";

import { CalendarCheck, MessagesSquare, Send, UserCheck, CalendarDays } from "lucide-react";
import type { PointerEvent } from "react";
import styles from "./CustomerJourney.module.css";

const steps = [
  { icon: Send, label: "Request sent" },
  { icon: MessagesSquare, label: "Details shared" },
  { icon: UserCheck, label: "Staff notified" },
  { icon: CalendarDays, label: "Time agreed" },
  { icon: CalendarCheck, label: "Visit booked" },
];

export default function CustomerJourney() {
  function tilt(event: PointerEvent<HTMLDivElement>) {
    const stage = event.currentTarget;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.style.setProperty("--pitch", `${-y * 14}deg`);
    stage.style.setProperty("--yaw", `${x * 18}deg`);
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--pitch");
    event.currentTarget.style.removeProperty("--yaw");
  }

  return (
    <div className={styles.stage} onPointerMove={tilt} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset}>
      <div className={styles.stack}>
        {steps.map(({ icon: Icon, label }, index) => (
          <div key={label} className={styles.step}>
            {index < steps.length - 1 && (
              <svg className={styles.link} viewBox="0 0 110 100" fill="none">
                <path pathLength="100" d="M5 0 V22 Q5 50 33 50 H77 Q105 50 105 78 V100" />
                <path pathLength="100" d="M5 0 V22 Q5 50 33 50 H77 Q105 50 105 78 V100" />
              </svg>
            )}
            <div className={styles.plate}>
              <div className={styles.face}>
                <span className={styles.icon}><Icon strokeWidth={1.7} /></span>
                <span className={styles.label}>{label}</span>
                <span className={styles.number}>0{index + 1}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
