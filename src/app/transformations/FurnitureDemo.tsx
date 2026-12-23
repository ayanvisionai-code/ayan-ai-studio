import Link from "next/link";
import { ChevronDown } from "lucide-react";
import FurnitureEvidence from "./FurnitureEvidence";
import styles from "./FurnitureDemo.module.css";

const transcript = [
  ["Assistant", "What are you looking for?"],
  ["Shopper", "Office furniture (desks, office chairs)"],
  ["Assistant", "What matters most to you in your new furniture?"],
  ["Shopper", "Better comfort and posture"],
  ["Assistant", "What’s your budget, and do you have any size or space requirements?"],
  ["Shopper", "my budget is 700$"],
  ["Assistant", "Based on your needs — better comfort and posture with a $700 budget — the best match is the Ergonomic Chair Pro ($499)."],
];

export default function FurnitureDemo() {
  return (
    <section id="chat-assistants" className={styles.demo} aria-labelledby="furniture-title">
      <div className={styles.copy}>
          <small>AI Chat Assistants · Retail demo</small>
          <h2 id="furniture-title">Which chair fits <span>my budget?</span></h2>
          <p>A shopper has $700 and wants better back support for long days at a desk. A page of similar chairs leaves them comparing specs. They could close the tab before a salesperson gets a chance to help.</p>
        </div>
      <div className={styles.match}>
        <div><small>What matters</small><h3>Comfort and posture</h3><p>The assistant asks where the chair goes, what matters most and how much the shopper wants to spend.</p></div>
        <div><small>Demo recommendation</small><h3>$499 · Ergonomic Chair Pro</h3><p>The assistant explains the adjustable back support and shares the product link. The shopper can check the chair and still has $201 in their budget.</p></div>
      </div>
      <FurnitureEvidence />
      <details className={styles.transcript}>
        <summary>Read the office chair transcript excerpt <ChevronDown aria-hidden /></summary>
        <ol>{transcript.map(([speaker, message]) => (
          <li key={message}><b>{speaker}</b>{message}</li>
        ))}</ol>
      </details>
      <div className={styles.cta}>
        <div><h3>From comparing to choosing</h3><p>With routine questions covered, staff can focus on shoppers who need personal advice. Track clicks on suggested products and how many lead to orders.</p></div>
        <Link className="btn-growrev-primary" href="/start?service=chat-assistants">Plan my chat assistant →</Link>
      </div>
    </section>
  );
}
