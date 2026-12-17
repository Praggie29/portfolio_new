import { motion } from 'framer-motion';
import { ArrowRight, Code2, Github, Linkedin, MapPin } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function Hero() {
  const { profile } = portfolioConfig;

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-pink-200/10 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle Midnight Sakura radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full bg-pink-400/14 blur-[135px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          {profile.availableForWork && (
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-300/30 bg-pink-300/10 px-4 py-1.5 text-xs font-medium text-pink-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pink-300 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-pink-300" />
              </span>
              {profile.availabilityText}
            </div>
          )}

          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-400">
            {profile.role}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {profile.headline}
          </h1>

          <div className="mx-auto mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-zinc-300 sm:text-lg">
            {profile.about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#skills"
              className="inline-flex items-center gap-2 rounded-xl bg-pink-200 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-pink-300"
            >
              Explore Technical Skills
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-pink-200/15 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-pink-300/35 hover:bg-zinc-900"
            >
              Featured Projects
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-pink-300/70" />
              {profile.location} ({profile.timezone})
            </span>
            <span className="hidden h-3 w-px bg-zinc-800 sm:inline-block" />
            <div className="flex items-center gap-4">
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-pink-200"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-pink-200"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-400 transition hover:text-pink-200"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
