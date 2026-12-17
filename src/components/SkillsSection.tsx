import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';
import { IconMapper } from './IconMapper';

export function SkillsSection() {
  const { skillCategories } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const totalSkillsCount = useMemo(
    () => skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0),
    [skillCategories]
  );

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter((skill) => {
          if (!q) return true;
          return (
            skill.name.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            cat.summary.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [skillCategories, selectedCategory, searchQuery]);

  return (
    <section id="skills" className="border-b border-pink-200/10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-pink-300">
            01 / Core Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Languages, core computer science fundamentals, backend &amp; real-time web systems,
            databases, caching, and cloud tooling.
          </p>
        </div>

        {/* Filter tabs & search */}
        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-pink-200/10 bg-[#130e17]/60 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-pink-200 text-zinc-950'
                  : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-200'
              }`}
            >
              All ({totalSkillsCount})
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-pink-200 text-zinc-950'
                    : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-60">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills..."
              aria-label="Search technical skills"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 pr-7 pl-8 text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-pink-300/50 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Categorized Technical Skills Grid (no ranges/bars) */}
        {filteredCategories.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-800 py-12 text-center">
            <p className="text-sm text-zinc-400">
              No skills matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 text-xs font-medium text-pink-300 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex flex-col rounded-2xl border border-pink-200/10 bg-[#130e17]/75 p-6 transition hover:border-pink-300/30"
              >
                <div className="flex items-start justify-between gap-3 border-b border-pink-200/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-pink-200/15 bg-zinc-950 text-pink-300">
                      <IconMapper name={category.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isMatch =
                      searchQuery.trim().length > 0 &&
                      skill.name.toLowerCase().includes(searchQuery.trim().toLowerCase());
                    return (
                      <span
                        key={skill.name}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                          isMatch
                            ? 'border-pink-300/60 bg-pink-300/20 text-pink-100'
                            : 'border-pink-200/10 bg-zinc-950/75 text-zinc-200 hover:border-pink-300/30 hover:text-pink-100'
                        }`}
                      >
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
