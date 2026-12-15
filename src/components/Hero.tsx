import { motion } from 'framer-motion';
import { ArrowRight, Code2, Compass, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function Hero() {
  const { profile } = portfolioConfig;

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-zinc-800/70 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {profile.availableForWork && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availabilityText}
              </div>
            )}

            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
              {profile.name} · {profile.role}
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {profile.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#skills"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
              >
                Explore Skills Matrix
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-900"
              >
                Featured Projects
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {profile.location} ({profile.timezone})
              </span>
              <span className="h-3 w-px bg-zinc-800" />
              <div className="flex items-center gap-4">
                <a
                  href={profile.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-zinc-100"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-zinc-100"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.socials.leetcode.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-zinc-100"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>LeetCode</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right-hand profile & terminal spec card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 font-display text-sm font-bold text-emerald-300">
                    {profile.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-100">{profile.name}</p>
                    <p className="font-mono text-xs text-zinc-400">{profile.handle}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 font-mono text-[11px] text-zinc-400">
                  <Sparkles className="h-3 w-3 text-emerald-400" />
                  SDE · 2027
                </span>
              </div>

              <div className="mt-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-emerald-400">
                  Summary
                </p>
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-zinc-300">
                  {profile.about.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <Compass className="h-3.5 w-3.5 text-emerald-400" />
                    Current Focus
                  </span>
                  <span className="font-mono text-[11px] text-emerald-300">
                    Goal: {profile.longTermGoal}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {profile.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-zinc-800/80 pt-5">
                {profile.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-zinc-800/70 bg-zinc-950/60 p-3.5"
                  >
                    <div className="font-display text-xl font-bold text-zinc-100">
                      {stat.value}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-zinc-300">
                      {stat.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-zinc-500">{stat.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
