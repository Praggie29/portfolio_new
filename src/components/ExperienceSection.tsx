import { motion } from 'framer-motion';
import { Briefcase, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function ExperienceSection() {
  const { experience, education, achievements } = portfolioConfig;

  return (
    <section id="achievements" className="border-b border-zinc-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            03 / Milestones &amp; Background
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Achievements &amp; Education
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Consistent algorithmic problem solving backed by strong academic fundamentals in
            Electronics, Communication, and Computer Science.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Competitive Programming & DSA Achievements */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
              <Trophy className="h-4 w-4 text-emerald-400" />
              Competitive Programming &amp; DSA
            </div>

            {achievements.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition hover:border-zinc-700"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300">
                      {item.metric}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-zinc-100">{item.title}</h3>
                    <p className="mt-0.5 font-mono text-xs text-zinc-400">{item.platform}</p>
                  </div>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${item.platform} profile`}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Education Timeline */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
              <GraduationCap className="h-4 w-4 text-emerald-400" />
              Education
            </div>

            <div className="relative space-y-4 border-l border-zinc-800 pl-6">
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="relative rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6"
                >
                  <span className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-500/50 bg-[#09090b]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">{edu.degree}</h3>
                      <p className="mt-0.5 text-sm font-medium text-emerald-300">
                        {edu.institution}
                      </p>
                    </div>
                    <span className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-zinc-400">
                      {edu.period}
                    </span>
                  </div>

                  <div className="mt-3 inline-flex rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 font-mono text-xs text-zinc-200">
                    {edu.score}
                  </div>

                  {edu.details && (
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">{edu.details}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Optional Experience Section (renders automatically if items are added to portfolio.ts) */}
        {experience.length > 0 && (
          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
              <Briefcase className="h-4 w-4 text-emerald-400" />
              Experience
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {experience.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">{item.role}</h3>
                      <p className="text-sm text-emerald-300">
                        {item.company} · {item.location}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-zinc-400">{item.period}</span>
                  </div>
                  <p className="mt-3 text-sm text-zinc-300">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
