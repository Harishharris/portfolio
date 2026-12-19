import type { ReactNode } from "react";
import { GridBackground } from "@/components/GridBackground";

interface BentoShellProps {
  children: ReactNode;
  narrow?: boolean;
}

/**
 * Outer page container using the animated diagonal wave grid backdrop and a
 * 1px hairline bento grid frame.
 */
export function BentoShell({ children, narrow = false }: BentoShellProps) {
  return (
    <main className="relative min-h-screen bg-void p-3 sm:p-5 md:p-12 font-mono text-sm">
      <GridBackground />
      <div
        className={`relative z-10 mx-auto grid grid-cols-1 gap-px bg-structure border border-structure shadow-2xl ${
          narrow ? "max-w-4xl" : "max-w-6xl md:grid-cols-12"
        }`}
      >
        {children}
      </div>
    </main>
  );
}
