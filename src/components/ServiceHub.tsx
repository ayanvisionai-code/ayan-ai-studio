"use client";

import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";
import { Workflow, PanelsTopLeft, MapPin, MessagesSquare } from "lucide-react";
import { services, type Service } from "@/data/services";
import styles from "./ServiceHub.module.css";

const trace = "M45 0 H91 Q103 0 112 9 L151 48 Q160 57 160 69 V77";

const nodes = {
  automation: { Icon: Workflow, label: "Automation", x: 18, y: 19 },
  websites: { Icon: PanelsTopLeft, label: "Websites", x: 82, y: 19 },
  "local-seo": { Icon: MapPin, label: "Local SEO", x: 18, y: 76 },
  "chat-assistants": { Icon: MessagesSquare, label: "AI chat", x: 82, y: 76 },
} satisfies Record<Service["id"], { Icon: typeof Workflow; label: string; x: number; y: number }>;

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty("--yaw", `${((event.clientX - bounds.left) / bounds.width - .5) * 16}deg`);
  stage.style.setProperty("--pitch", `${(.5 - (event.clientY - bounds.top) / bounds.height) * 12}deg`);
}

function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--yaw");
  event.currentTarget.style.removeProperty("--pitch");
}

export default function ServiceHub() {
  return (
    <nav className={styles.stage} aria-label="Jump to a service"
      onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className={styles.board}>
        <svg viewBox="0 0 500 500" className={styles.traces} aria-hidden="true">
          {services.map(({ id, accent }) => {
            const { x, y } = nodes[id];
            return (
              <g key={id} transform={`translate(250 250) scale(${x < 50 ? -1 : 1} ${y < 50 ? -1 : 1})`} stroke={accent}>
                {[-8, 0, 8].map(offset => (
                  <path key={offset} transform={`translate(${offset} ${-offset})`}
                    d={trace} />
                ))}
                <path className={styles.pulse} pathLength="100" d={trace} />
              </g>
            );
          })}
        </svg>
        <div className={styles.core} aria-hidden="true">
          <div className={styles.layer} />
          <div className={styles.layer} />
          <div className={styles.layer}><Image className={styles.logo} src="/ayan-ai-studio-logo-transparent.png" alt="" width={132} height={132} loading="eager" /></div>
        </div>
        {services.map(({ id, name, accent }) => {
          const { Icon, label, x, y } = nodes[id];
          return (
            <a key={id} href={`#${id}`} aria-label={name}
              style={{ left: x + "%", top: y + "%", "--accent": accent } as CSSProperties}>
              <span className={styles.tile}><Icon aria-hidden="true" strokeWidth={1.6} /></span>
              <span className={styles.caption}>{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
