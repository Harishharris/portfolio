import { Cpu, Database, Globe, Server, Terminal } from "lucide-react";
import { BentoShell } from "@/components/BentoShell";
import { GitHubIcon } from "@/components/GitHubIcon";
import { MetricBadges, TagList } from "@/components/PortfolioBadges";
import { SectionBar } from "@/components/SectionBar";
import {
  experiences,
  projects,
  siteConfig,
  skills,
} from "@/data/portfolio";

interface SkillColumnConfig {
  title: string;
  items: string[];
  variant: "tiles" | "tags";
  showCount: boolean;
}

const skillColumns: SkillColumnConfig[] = [
  {
    title: "Languages",
    items: skills.languages,
    variant: "tiles",
    showCount: true,
  },
  {
    title: "Backend & Cloud",
    items: skills.backendCloud,
    variant: "tiles",
    showCount: true,
  },
  {
    title: "Engineering Focus",
    items: skills.engineeringFocus,
    variant: "tags",
    showCount: false,
  },
];

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const singleExperience = experiences.length === 1;

  return (
    <BentoShell>
      {/* Top Status / Identity Header */}
      <header className="md:col-span-12 relative bg-chassis p-5 sm:p-6">
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-1 bg-indicator"
        />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pl-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <h1 className="font-sans text-2xl md:text-3xl font-bold tracking-tight text-signal">
              {siteConfig.name}
            </h1>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#303030] bg-[#161616] px-3 py-1 text-xs text-muted">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>{siteConfig.status}</span>
            </span>
          </div>

          <div className="md:text-right">
            <p className="text-xs text-dim">{siteConfig.location}</p>
            <p className="text-xs text-indicator font-bold tracking-widest mt-0.5">
              {siteConfig.lastUpdated}
            </p>
          </div>
        </div>
      </header>

      {/* Hero Split Row (8 + 4) */}
      <section className="md:col-span-8 bg-void p-6 sm:p-8 md:p-14 flex flex-col justify-center md:min-h-[400px]">
        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-[1.03] text-signal/95">
          {siteConfig.heroHeadline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p className="mt-6 max-w-xl text-sm sm:text-base text-muted leading-relaxed">
          {siteConfig.heroSummary}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            title={siteConfig.email}
            className="inline-flex items-center justify-center min-h-11 px-8 py-3 border border-structure bg-chassis text-xs font-bold tracking-widest text-signal hover:bg-indicator hover:border-indicator transition-colors w-full sm:w-auto"
          >
            Contact
          </a>

          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-11 px-7 py-3 border border-structure bg-chassis text-xs font-bold tracking-widest text-signal hover:bg-signal hover:text-void hover:border-signal transition-colors w-full sm:w-auto"
          >
            <Globe className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </section>

      <aside className="md:col-span-4 bg-structure flex flex-col gap-px">
        <div className="flex-1 bg-chassis p-6 md:p-8 flex flex-col justify-center hover:bg-[#191919] transition-colors">
          <Server className="w-4 h-4 text-indicator mb-2.5" />
          <p className="text-[11px] uppercase font-bold tracking-widest text-dim">
            Primary Stack
          </p>
          <p className="font-sans text-xl md:text-2xl font-bold text-signal mt-1.5">
            {siteConfig.primaryStack}
          </p>
        </div>

        <div className="flex-1 bg-chassis p-6 md:p-8 flex flex-col justify-center hover:bg-[#191919] transition-colors">
          <Cpu className="w-4 h-4 text-indicator mb-2.5" />
          <p className="text-[11px] uppercase font-bold tracking-widest text-dim">
            Focus
          </p>
          <p className="font-sans text-lg md:text-xl font-bold text-signal mt-1.5 leading-snug">
            {siteConfig.focus}
          </p>
        </div>
      </aside>

      {/* Professional Experience */}
      <SectionBar
        icon={<Terminal className="w-3.5 h-3.5" />}
        title="Professional Experience"
      />

      {experiences.map((exp) => (
        <article
          key={`${exp.company}-${exp.period}`}
          className={`${
            singleExperience ? "md:col-span-12" : "md:col-span-6"
          } bg-void p-6 md:p-8 group hover:bg-[#090909] transition-colors`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-sans text-xl md:text-2xl font-bold text-signal group-hover:text-indicator transition-colors">
                {exp.company}
              </h3>
              <p className="text-xs sm:text-sm text-indicator font-medium mt-1">
                {exp.role}
              </p>
            </div>

            <span className="text-[10px] uppercase tracking-wider border border-structure bg-chassis px-2.5 py-1 text-muted shrink-0">
              {exp.period}
            </span>
          </div>

          <ul
            className={`mt-6 ${
              singleExperience
                ? "grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3"
                : "space-y-3"
            }`}
          >
            {exp.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-xs sm:text-sm text-muted leading-relaxed"
              >
                <span className="text-indicator shrink-0" aria-hidden="true">
                  ➜
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}

      {/* Featured Projects */}
      <SectionBar
        icon={<Database className="w-3.5 h-3.5" />}
        title="Featured Projects"
        action={{ label: "View All", href: "/projects" }}
      />

      {featuredProjects.map((project) => (
        <article
          key={project.slug}
          className="md:col-span-6 bg-void p-6 md:p-8 flex flex-col group hover:bg-[#090909] transition-colors"
        >
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold text-signal group-hover:text-indicator transition-colors">
              {project.title}
            </h3>

            <div className="flex items-start gap-2 shrink-0">
              <MetricBadges metrics={project.metrics} layout="stack" />
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="w-9 h-9 inline-flex items-center justify-center text-muted hover:text-signal transition-colors"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          <p className="mt-5 text-xs sm:text-sm text-muted leading-relaxed">
            {project.description}
          </p>

          <TagList tags={project.tags} className="mt-auto pt-6" />
        </article>
      ))}

      {/* Technical Skills */}
      <SectionBar
        icon={<Cpu className="w-3.5 h-3.5" />}
        title="Technical Skills"
      />

      {skillColumns.map((column) => (
        <div key={column.title} className="md:col-span-4 bg-void p-6 md:p-8">
          <div className="flex items-center justify-between border-b border-structure pb-2 mb-5">
            <h3 className="text-xs uppercase font-bold tracking-widest text-muted">
              {column.title}
            </h3>
            {column.showCount && (
              <span className="text-xs font-bold text-indicator">
                {column.items.length}
              </span>
            )}
          </div>

          {column.variant === "tiles" ? (
            <div className="grid grid-cols-2 gap-3">
              {column.items.map((skill) => (
                <div
                  key={skill}
                  className="bg-chassis border border-structure p-3 text-center text-xs sm:text-sm font-bold text-signal/90 cursor-crosshair hover:border-indicator hover:text-signal transition-colors"
                >
                  {skill}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {column.items.map((skill) => (
                <span
                  key={skill}
                  className="bg-chassis border border-structure px-3 py-1.5 text-xs font-bold text-signal/90 hover:border-indicator hover:text-signal transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Education / Footer Bar */}
      <footer className="md:col-span-12 bg-chassis p-6 md:p-8 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-xs text-dim tracking-widest">Education</p>
          <p className="text-sm font-bold text-signal mt-1">
            {siteConfig.education.institution}
          </p>
          <p className="text-xs text-muted mt-0.5">
            {siteConfig.education.degree}
          </p>
        </div>

        <p className="text-[10px] text-dim tracking-[0.3em] uppercase">
          {siteConfig.lastUpdated}
        </p>
      </footer>
    </BentoShell>
  );
}
