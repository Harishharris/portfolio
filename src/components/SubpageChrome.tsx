import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

interface SubpageHeaderProps {
  backHref: string;
  backLabel: string;
  title?: string;
  entryBadge?: string;
  rightBadge?: {
    icon: ReactNode;
    label: string;
  };
  fullWidthSpan?: boolean;
}

export function SubpageHeader({
  backHref,
  backLabel,
  title,
  entryBadge,
  rightBadge,
  fullWidthSpan = true,
}: SubpageHeaderProps) {
  return (
    <header
      className={`${
        fullWidthSpan ? "md:col-span-12" : ""
      } relative bg-chassis p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4`}
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-1 bg-indicator"
      />
      <div className="flex items-center gap-4 pl-2">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-muted hover:text-signal transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{backLabel}</span>
        </Link>

        {(title || entryBadge) && (
          <span aria-hidden="true" className="h-5 w-px bg-structure" />
        )}

        {title && (
          <h1 className="font-sans text-2xl md:text-3xl font-bold tracking-tight uppercase text-signal">
            {title}
          </h1>
        )}

        {entryBadge && (
          <span className="text-xs uppercase font-bold tracking-widest text-indicator">
            {entryBadge}
          </span>
        )}
      </div>

      {rightBadge && (
        <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-muted">
          <span className="text-indicator">{rightBadge.icon}</span>
          <span>{rightBadge.label}</span>
        </div>
      )}
    </header>
  );
}

interface SubpageFooterProps {
  backHref?: string;
  backLabel?: string;
  rightHref?: string;
  rightLabel?: string;
  fullWidthSpan?: boolean;
}

export function SubpageFooter({
  backHref = "/",
  backLabel = "Back Home",
  rightHref,
  rightLabel,
  fullWidthSpan = true,
}: SubpageFooterProps) {
  return (
    <footer
      className={`${
        fullWidthSpan ? "md:col-span-12" : ""
      } bg-chassis px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-4`}
    >
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-muted hover:text-signal transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>{backLabel}</span>
      </Link>

      {rightHref && rightLabel ? (
        <Link
          href={rightHref}
          className="text-xs uppercase font-bold tracking-widest text-muted hover:text-signal transition-colors"
        >
          {rightLabel}
        </Link>
      ) : (
        <span className="text-[10px] text-dim tracking-[0.3em] uppercase">
          {siteConfig.lastUpdated}
        </span>
      )}
    </footer>
  );
}
