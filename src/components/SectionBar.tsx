import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionBarProps {
  icon: ReactNode;
  title: string;
  action?: {
    label: string;
    href: string;
  };
}

export function SectionBar({ icon, title, action }: SectionBarProps) {
  return (
    <div className="md:col-span-12 bg-panel px-4 py-3 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 text-xs uppercase font-bold tracking-widest text-muted">
        <span className="text-dim">{icon}</span>
        <span>{title}</span>
      </div>
      {action && (
        <Link
          href={action.href}
          className="inline-flex items-center gap-1.5 py-1 text-xs uppercase font-bold tracking-widest text-muted hover:text-signal transition-colors"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 text-indicator" />
        </Link>
      )}
    </div>
  );
}
