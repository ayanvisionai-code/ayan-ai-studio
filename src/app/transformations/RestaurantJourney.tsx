"use client";

import { useState } from "react";
import { CalendarCheck, MessagesSquare, Utensils } from "lucide-react";
import EvidenceGallery, { type Capture } from "./EvidenceGallery";
import styles from "./AutomationStories.module.css";

const moments = [
  { icon: Utensils, start: 0, title: "Choosing where to eat",
    question: "What can my vegetarian friend order?",
    before: "The menu on Google is out of date. The owner is serving a full dining room and there’s no one on chat. The guest may book with the restaurant that replies first.",
    after: "The assistant shares the menu, suggests stuffed mushrooms and explains today’s specials. It can also answer questions about hours, seating and parking using the restaurant’s own details." },
  { icon: CalendarCheck, start: 2, title: "Booking a table",
    question: "Can we come tomorrow at eight?",
    before: "A server catches the message between orders. By the time they ask for the party size and check the date, the guest may have made other plans.",
    after: "In the demo, the assistant collects the date, time and party size in chat. The guest gets a confirmation for two at 8 pm. Staff can keep looking after the tables in front of them." },
  { icon: MessagesSquare, start: 3, title: "Making things right",
    question: "The food was good, but why was it so dark?",
    before: "The guest sends feedback after dinner. If it sits unread, they may feel ignored and share that frustration in a public review. That can affect ratings and future bookings.",
    after: "The assistant acknowledges the concern right away, asks what happened and sends the owner a short report. The owner can check the lighting and reply personally while the visit is still fresh." },
];

export default function RestaurantJourney({ captures }: { captures: Capture[] }) {
  const [index, setIndex] = useState(0);
  const active = index >= moments[2].start ? 2 : index >= moments[1].start ? 1 : 0;
  const moment = moments[active];
  return (
    <div className={styles.journey}>
      <div className={styles.moments} role="group" aria-label="Explore the guest journey">
        {moments.map(({ icon: Icon, title, start }, i) => (
          <button key={title} type="button" aria-pressed={i === active} onClick={() => setIndex(start)}>
            <Icon aria-hidden size={22} />{title}
          </button>
        ))}
      </div>
      <div className={styles.split}>
        <div aria-live="polite">
          <div key={active} className={styles.scene}>
            <small>Example guest question · 0{active + 1} / 03</small>
            <h3>“{moment.question}”</h3>
            <small>Before</small><p>{moment.before}</p>
            <small>With the assistant</small><p>{moment.after}</p>
          </div>
        </div>
        <EvidenceGallery captures={captures} prefix="/studio/automation/view-" selected={index} onSelect={setIndex} />
      </div>
    </div>
  );
}
