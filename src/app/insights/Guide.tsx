"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Service } from "@/data/services";
import { guides } from "@/data/guides";
import styles from "./page.module.css";

const InquiryForm = dynamic(() => import("../start/Inquiry").then(m => m.InquiryForm), {
  loading: () => <p role="status">Loading inquiry…</p>,
});

export default function Guide({ id }: { id: Service["id"] }) {
  const guide = guides[id];
  const [index, select] = useState<number | null>(null);
  const [review, setReview] = useState(false);
  const choice = index === null ? null : guide.choices[index];
  return (
    <div className={styles.panel}>
      {review && choice ? (
        <div>
          <p>{choice[0]}</p>
          <InquiryForm serviceId={id} context={choice[0]} onClose={() => setReview(false)} />
        </div>
      ) : (
        <>
          <strong>What do you notice?</strong>
          {guide.choices.map(([issue], i) => (
            <button key={issue} className={styles.choice} aria-pressed={i === index} onClick={() => select(i)}>{issue}</button>
          ))}
          <div aria-live="polite">
            {choice && <div className={styles.answer}>
              <small>Try this first</small><p>{choice[1]}</p>
              <small>Check the change</small><p>{guide.track}</p>
              <p>Want help with this? Share your goal and timing. We’ll email you one change to try and a way to check it.</p>
              <button className="btn-growrev-primary" onClick={() => setReview(true)}>Request my email review →</button>
            </div>}
          </div>
          <Link href={`/methodologies#${id}`}>Compare before and after →</Link>
          <Link href={`/solutions#estimate-${id}`}>Estimate the impact →</Link>
        </>
      )}
    </div>
  );
}
