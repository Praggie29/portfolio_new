import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, Layers, Play, X } from 'lucide-react';
import { portfolioConfig, type ProjectItem } from '../data/portfolio';
import { CacheSimulator } from './CacheSimulator';

const categories = ['All', 'GenAI & Backend', 'Real-Time & Cloud', 'DevOps & CI/CD'] as const;

export function ProjectsSection() {
  const { projects } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category === selectedCategory),
    [projects, selectedCategory]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="border-b border-pink-200/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-pink-300">
              02 / Proof of Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Backend-heavy systems, real-time collaborative apps, and automated CI pipelines —
              click any card to inspect the architecture and benchmarks.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-pink-200 text-zinc-950'
                    : 'border border-zinc-800/80 bg-[#130e17]/70 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              onClick={() => setActiveProject(project)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-pink-200/10 bg-[#130e17]/70 p-6 transition hover:border-pink-300/40 hover:bg-[#17111d]/90"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-md border border-pink-200/15 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-pink-200">
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-400 transition group-hover:text-pink-200">
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-zinc-100 group-hover:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

                {/* Metrics row */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-pink-200/10 bg-zinc-950/60 p-2.5"
                    >
                      <div className="font-mono text-xs font-semibold text-zinc-100">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[10px] text-zinc-500">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-pink-200/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-zinc-800/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 4 && (
                    <span className="rounded-md bg-zinc-800/40 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                      +{project.stack.length - 4}
                    </span>
                  )}
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.id === 'interview-prep-platform' && (
                    <a
                      href="#cache-simulator"
                      className="inline-flex items-center gap-1 rounded-lg border border-pink-300/30 bg-pink-300/10 px-2 py-1 font-mono text-[10px] text-pink-200 transition hover:bg-pink-300/20"
                    >
                      <Play className="h-2.5 w-2.5" />
                      Try Demo
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} source repository`}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition hover:border-pink-300/35 hover:text-pink-100"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 p-1.5 text-zinc-400 transition hover:border-pink-300/35 hover:text-pink-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <CacheSimulator />
      </div>

      {/* Architecture / Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-pink-200/15 bg-[#120d16] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-md border border-pink-300/25 bg-pink-300/10 px-2 py-0.5 font-mono text-xs text-pink-200">
                  {activeProject.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 text-2xl font-bold text-zinc-50"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400">{activeProject.tagline}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close modal"
                className="rounded-lg border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {activeProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-pink-200/10 bg-zinc-950 p-3"
                >
                  <div className="font-mono text-sm font-bold text-pink-200 sm:text-base">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeProject.description}
                </p>
              </div>

              <div className="rounded-xl border border-pink-200/10 bg-zinc-950/80 p-4">
                <div className="flex items-center gap-2 font-mono text-xs text-pink-300">
                  <Layers className="h-3.5 w-3.5" />
                  Architecture Flow
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-zinc-300">
                  {activeProject.architecture}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Stack
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-800 pt-5">
              {activeProject.repoUrl && (
                <a
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Profile
                </a>
              )}
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-pink-200 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-pink-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
