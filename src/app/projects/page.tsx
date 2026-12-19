import type { Metadata } from "next";
import { Database, Tag } from "lucide-react";
import { BentoShell } from "@/components/BentoShell";
import { GitHubIcon } from "@/components/GitHubIcon";
import { MetricBadges, TagList } from "@/components/PortfolioBadges";
import { SectionBar } from "@/components/SectionBar";
import { SubpageFooter, SubpageHeader } from "@/components/SubpageChrome";
import { projects, siteConfig } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.name}`,
  description: "Engineering projects and systems built by Harish Dhunaka.",
};

export default function ProjectsPage() {
  return (
    <BentoShell>
      <SubpageHeader
        backHref="/"
        backLabel="Return"
        title="Projects"
        rightBadge={{
          icon: <Database className="w-4 h-4" />,
          label: `${projects.length} Projects`,
        }}
      />

      <SectionBar
        icon={<Database className="w-3.5 h-3.5" />}
        title="All Projects"
      />

      {projects.map((project, index) => (
        <article
          key={project.slug}
          className="md:col-span-12 relative bg-void p-6 sm:p-8 group hover:bg-chassis/60 transition-colors"
        >
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bottom-0 w-1 bg-structure group-hover:bg-indicator transition-colors"
          />

          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pl-2">
            <div className="min-w-0 flex-1">
              <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold text-signal group-hover:text-indicator transition-colors">
                {project.title}
              </h2>

              <p className="mt-3 max-w-3xl text-xs sm:text-sm text-muted leading-relaxed">
                {project.description}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="mt-4 max-w-3xl space-y-2">
                  {project.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-muted leading-relaxed"
                    >
                      <span
                        className="text-indicator shrink-0"
                        aria-hidden="true"
                      >
                        ➜
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Tag className="w-3.5 h-3.5 text-dim shrink-0" />
                <TagList tags={project.tags} />
                <MetricBadges metrics={project.metrics} layout="inline" />
              </div>
            </div>

            <div className="flex items-center md:flex-col md:items-end justify-between gap-4 shrink-0">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="w-9 h-9 inline-flex items-center justify-center text-muted hover:text-signal transition-colors"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>

              <span
                aria-hidden="true"
                className="font-sans text-4xl md:text-5xl font-black text-[#1a1a1a] group-hover:text-[#2a2a2a] select-none leading-none transition-colors"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        </article>
      ))}

      <SubpageFooter backHref="/" backLabel="Back Home" />
    </BentoShell>
  );
}
