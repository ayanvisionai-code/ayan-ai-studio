"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import styles from "./ProjectGallery.module.css";

const projects = [
  { slug: "privet-jets", name: "Privet Jets", image: "/privet-jets-hero.jpg" },
  { slug: "paper-museum", name: "Paper Museum", image: "/paper-museum-hero.jpg" },
  { slug: "sweet-dishes", name: "Sweet Dishes", image: "/sweet-dishes-hero.jpg" },
];

export default function ProjectGallery() {
  const [active, setActive] = useState(0);
  const startX = useRef<number | null>(null);
  const current = projects[active];
  const href = "/transformations/website#" + current.slug;

  function move(by: number) {
    setActive(i => (i + by + projects.length) % projects.length);
  }

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const deck = e.currentTarget;
    const rect = deck.getBoundingClientRect();
    deck.style.setProperty("--yaw", `${(e.clientX - rect.left) / rect.width * 14 - 7}deg`);
    deck.style.setProperty("--pitch", `${5 - (e.clientY - rect.top) / rect.height * 10}deg`);
  }

  return (
    <section className={styles.gallery} aria-label="Featured websites" aria-roledescription="carousel">
      <div className={styles.deck}
        onPointerMove={tilt}
        onPointerLeave={e => {
          e.currentTarget.style.removeProperty("--yaw");
          e.currentTarget.style.removeProperty("--pitch");
        }}
        onTouchStart={e => { startX.current = e.touches[0].clientX; }}
        onTouchCancel={() => { startX.current = null; }}
        onTouchEnd={e => {
          if (startX.current === null) return;
          const distance = e.changedTouches[0].clientX - startX.current;
          startX.current = null;
          if (Math.abs(distance) > 40) move(distance < 0 ? 1 : -1);
        }}
      >
        <div className={styles.stack}>
          {projects.map(({ slug, image, name }, i) => (
            <Link key={slug} className={styles.screen} href={"/transformations/website#" + slug}
              data-layer={(i - active + projects.length) % projects.length}
              aria-label={`View ${name} case study`} aria-hidden={i !== active} tabIndex={i === active ? 0 : -1}>
              <span className={styles.chrome}><i /><i /><i /></span>
              <Image src={image} alt="" width={960} height={600} draggable={false}
                sizes="(max-width: 760px) 78vw, (max-width: 1400px) 35vw, 470px"
                loading="eager" fetchPriority={i === 0 ? "high" : "low"} />
            </Link>
          ))}
        </div>
      </div>
      <div className={styles.controls}>
        <div aria-live="polite" aria-atomic="true">
          <span>0{active + 1} / 0{projects.length}</span>
          <Link href={href}>{current.name} <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
        <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={19} /></button>
        <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={19} /></button>
      </div>
    </section>
  );
}
