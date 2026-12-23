import type { CSSProperties } from "react";
import { ArrowRight, Gauge } from "lucide-react";
import type { Service } from "@/data/services";
import { paths } from "@/data/customerPaths";
import styles from "./OutcomeStory.module.css";

export default function OutcomeStory({ service }: { service: Service }) {
  const story = paths[service.id];
  return (
    <figure className={styles.story} style={{ "--tone": service.accent } as CSSProperties}>
      <figcaption><small>{story.label}</small><strong>{story.title}</strong></figcaption>
      <table>
        <thead><tr><th scope="col">Step</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
        <tbody>{story.rows.map(([step, before, after], i) => (
          <tr key={step}>
            <th scope="row"><span>0{i+1}</span>{step}</th>
            <td>{before}</td>
            <td><ArrowRight size={17} aria-hidden />{after}</td>
          </tr>
        ))}</tbody>
      </table>
      <div><Gauge aria-hidden size={22} /><p><b>What to track</b> {story.measure}</p></div>
    </figure>
  );
}
