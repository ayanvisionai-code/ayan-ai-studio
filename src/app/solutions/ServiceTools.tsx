"use client";

import dynamic from "next/dynamic";
import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, X } from "lucide-react";
import type { Service } from "@/data/services";
import styles from "./page.module.css";

const InquiryForm = dynamic(() => import("../start/Inquiry").then(m => m.InquiryForm), {
  loading: () => <p role="status">Loading inquiry…</p>,
});

const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

const stages = [
  ["Enquiry", "A visitor submits their company, location and request through your website."],
  ["Check details", "Your contact list shows whether you already know this customer."],
  ["Find a match", "The form finds the team that serves this area. A person checks special cases."],
  ["Save the request", "The request goes on a team member’s list with a due date."],
  ["Follow-up", "A reminder helps your team reply on time."],
];

export function RoutingExample() {
  const [active, setActive] = useState(0);
  return (
    <details className={styles.example}>
      <summary>Follow a new request</summary>
      <div>
        {stages.map(([label], i) => (
          <button key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {i + 1}. {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">{stages[active][1]}</p>
      <Link href="/transformations/automations">See a working example →</Link>
    </details>
  );
}

function estimate(id: Service["id"], [volume, current, target, rate, sale]: number[]) {
  switch (id) {
    case "automation": {
      const hours = volume * (current - target) / 60;
      return { baseline: volume * current / 60, goal: volume * target / 60, metric: "Hours spent per working day", amount: hours * rate, units: hours, unit: "hours freed per working day",
        formula: "We add up the minutes you save and use your hourly cost to show what that time is worth." };
    }
    case "websites": {
      const leads = volume * (target - current) / 100;
      return { baseline: volume * current / 100, goal: volume * target / 100, metric: "Quote requests per month", amount: leads * rate / 100 * sale, units: leads, unit: "more quote requests a month",
        formula: "We use the share of requests that turn into sales and the value of each sale." };
    }
    case "local-seo": {
      const bookings = (current - volume) * target / 100;
      return { baseline: volume * target / 100, goal: current * target / 100, metric: "Monthly bookings", amount: bookings * rate, units: bookings, unit: "more jobs a month",
        formula: "We multiply extra bookings by the value of a job." };
    }
    case "chat-assistants": {
      const conversations = volume * current / 100;
      return { baseline: volume, goal: volume - conversations, metric: "Unanswered chats per month", amount: conversations * target / 100 * rate, units: conversations, unit: "more chats answered a month",
        formula: "We use the share of chats that lead to a sale and the value of each sale." };
    }
  }
}

export function ImpactEstimate({ service }: { service: Service }) {
  const [values, setValues] = useState(() => service.defaults.map(String));
  const [currency, setCurrency] = useState("USD");
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const time = service.id === "automation";
  const max = (i: number) => service.inputs[i].includes("%") ? 100 : 10000000;
  const invalid = (v: string, i: number) => !v || !Number.isFinite(+v) || +v < 0 || +v > max(i);
  const result = estimate(service.id, values.map(Number));
  const valid = !values.some(invalid);
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2, minimumFractionDigits: 0 });
  const meaningful = valid && result.amount >= 0 && result.units >= 0;
  const scenario = [
    `Illustrative estimate (${currency})`,
    service.inputs.map((label, i) => label + " " + values[i]).join(" · "),
    `${result.metric} from ${number.format(result.baseline)} to ${number.format(result.goal)}`,
    money.format(result.amount) + (time ? " in daily time value" : " in possible monthly gross revenue"),
  ].join("\n");
  return (
    <div id={`estimate-${service.id}`} className={styles.estimate}>
      <div>
        <h4>{time ? "What is the time worth?" : "What could change in a month?"}</h4>
        <p>Replace the example values with your own. Sharing your figures is optional.</p>
        <div className={styles.fields}>
          {service.inputs.map((label, i) => (
            <label key={label}>{label}
              <input type="number" inputMode="decimal" min={0} max={max(i)} step="any"
                aria-invalid={invalid(values[i], i)} value={values[i]}
                onChange={e => setValues(values.map((v, j) => j === i ? e.target.value : v))} />
            </label>
          ))}
          <label>Currency
            <select value={currency} onChange={e => setCurrency(e.target.value)}>
              {["USD", "INR", "GBP", "EUR", "CAD", "AUD"].map(code => <option key={code}>{code}</option>)}
            </select>
          </label>
        </div>
        <button className={styles.reset} onClick={() => { setValues(service.defaults.map(String)); setCurrency("USD"); }}>
          <RotateCcw size={14} /> Reset example
        </button>
      </div>
      <div className={styles.result}>
        {valid && (
          <div className={styles.bars}>
            <strong>{result.metric}</strong>
            {[result.baseline, result.goal].map((v, i) => (
              <div key={i}>
                <span>{i ? "Target" : "Today"}</span>
                <div aria-hidden="true"><i style={{ width: 100 * v / (Math.max(result.baseline, result.goal) || 1) + "%" }} /></div>
                <strong>{number.format(v)}</strong>
              </div>
            ))}
          </div>
        )}
        <span>{time ? "Value of time saved each day" : "Potential extra sales value"}</span>
        <output aria-live="polite">
          {!valid ? "Use numbers from 0 to 10,000,000 and percentages from 0 to 100." :
            result.amount < 0 || result.units < 0 ? "Try a goal that saves time or brings more sales." :
            <><b>{money.format(result.amount)}</b>
              {number.format(result.units)} {result.unit}
              {(service.id === "websites" || service.id === "chat-assistants") && (
                <small>Possible extra sales a month · {number.format(result.units * Number(values[service.id === "websites" ? 3 : 2]) / 100)}</small>
              )}
              {!time && <small>About {money.format(result.amount / 30)} per day over 30 days.</small>}
            </>}
        </output>
        <p>{result.formula} {!time && "This example shows sales before costs. Your results can vary."}</p>
        <p>Get one change to try first and a way to measure it by email.</p>
        <button className={styles.review} onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}>Request my review <ArrowRight size={16} /></button>
        <dialog className={styles.dialog} ref={dialog} onClose={() => setOpen(false)} aria-label="Request an email review">
          <button type="button" className={styles.close} aria-label="Close inquiry" onClick={() => dialog.current?.close()}><X size={20} /></button>
          {open && <InquiryForm serviceId={service.id} scenario={meaningful ? scenario : undefined} onClose={() => dialog.current?.close()} />}
        </dialog>
      </div>
    </div>
  );
}
