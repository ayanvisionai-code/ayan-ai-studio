import { ArrowRight } from "lucide-react";

export default function RoutingDiagram({ nodes }: { nodes: string[] }) {
  return (
    <ol className="story-steps">
      {nodes.map((node, i) => (
        <li key={node}>
          <span>{i + 1}</span>{node}
          {i < nodes.length - 1 && <ArrowRight aria-hidden size={20} />}
        </li>
      ))}
    </ol>
  );
}
