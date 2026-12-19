import type { MetricBadge } from "@/data/portfolio";

interface MetricBadgesProps {
  metrics: MetricBadge[];
  layout?: "stack" | "inline";
}

export function MetricBadges({
  metrics,
  layout = "stack",
}: MetricBadgesProps) {
  return (
    <div
      className={
        layout === "stack"
          ? "flex flex-col items-end gap-1"
          : "flex flex-wrap items-center gap-2"
      }
    >
      {metrics.map((metric) => (
        <span
          key={`${metric.label}-${metric.value}`}
          className="bg-chassis border border-structure px-2 py-0.5 text-[10px] uppercase tracking-wider leading-tight whitespace-nowrap"
        >
          <span className="text-dim">{metric.label}: </span>
          <span className="text-indicator font-bold">{metric.value}</span>
        </span>
      ))}
    </div>
  );
}

interface TagListProps {
  tags: string[];
  className?: string;
}

export function TagList({ tags, className = "" }: TagListProps) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-[11px] uppercase px-2 py-1 border border-structure bg-chassis text-muted hover:border-indicator hover:text-signal transition-colors"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
