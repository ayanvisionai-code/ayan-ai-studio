"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";
import styles from "./EvidenceGallery.module.css";

export type Capture = readonly [id:number, width:number, height:number, title:string, caption:string];

export default function EvidenceGallery({ captures, prefix, selected, onSelect }: {
  captures: readonly Capture[];
  prefix: string;
  selected?: number;
  onSelect?: (index: number) => void;
}) {
  const [localIndex, setLocalIndex] = useState(0);
  const index = selected ?? localIndex;
  const [actualSize, setActualSize] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [id, width, height, title, caption] = captures[index];
  function choose(next: number) {
    (onSelect ?? setLocalIndex)((next + captures.length) % captures.length);
    setActualSize(false);
  }
  const photo = <Image src={`${prefix}${id}.webp`} width={width} height={height}
    alt={caption} unoptimized />;
  const controls = (
    <>
      <button type="button" aria-label="Previous capture" onClick={() => choose(index-1)}><ArrowLeft size={18} /></button>
      <span>{index+1} / {captures.length}</span>
      <button type="button" aria-label="Next capture" onClick={() => choose(index+1)}><ArrowRight size={18} /></button>
    </>
  );

  return (
    <div className={styles.gallery}>
      <div className={styles.bar}>
        <select aria-label="Choose a demo screenshot" value={index} onChange={e => choose(Number(e.target.value))}>
          {captures.map(([key,,,label], i) => <option key={key} value={i}>{label}</option>)}
        </select>
        {controls}
        <button type="button" onClick={() => dialog.current?.showModal()} aria-label="Enlarge screenshot"><Expand size={18} /></button>
      </div>
      <button type="button" className={styles.preview} onClick={() => dialog.current?.showModal()} aria-label={`Open ${title} screenshot`}>
        {photo}
      </button>
      <p aria-live="polite">{caption}</p>
      <dialog ref={dialog} className={styles.zoom} aria-label="Enlarged demo screenshots"
        onClose={() => setActualSize(false)}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") choose(index-1);
          if (e.key === "ArrowRight") choose(index+1);
        }}>
        <div className={styles.bar}>
          {controls}
          <button type="button" aria-label={actualSize ? "Fit to screen" : "View original size"} onClick={() => setActualSize(!actualSize)}>
            {actualSize ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enlarged view"><X size={20} /></button>
        </div>
        <div key={id} className={styles.sheet} data-original={actualSize}>{photo}</div>
      </dialog>
    </div>
  );
}
