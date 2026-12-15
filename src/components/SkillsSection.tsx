import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, X } from 'lucide-react';
import { portfolioConfig, type SkillItem } from '../data/portfolio';
import { IconMapper } from './IconMapper';

const tierStyles: Record<SkillItem['tier'], { badge: string; barWidth: string }> = {
  Core: {
    badge: 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300',
    barWidth: '92%',
  },
  Proficient: {
    badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    barWidth: '80%',
  },
  Applied: {
    badge: 'border-zinc-700 bg-zinc-800/80 text-zinc-300',
    barWidth: '72%',
  },
};

export function SkillsSection() {
  const { competencies, skillCategories } = portfolioConfig;
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyCore, setOnlyCore] = useState<boolean>(false);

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
          if (onlyCore && !skill.featured) return false;
          if (!q) return true;
          return (
            skill.name.toLowerCase().includes(q) ||
            skill.context.toLowerCase().includes(q) ||
            skill.tier.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [skillCategories, selectedCategory, searchQuery, onlyCore]);

  return (
    <section id="skills" className="border-b border-zinc-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 / Technical Capabilities
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Skills &amp; Engineering Matrix
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Core languages, computer science fundamentals, backend scaling, and cloud/DevOps
            tooling — filterable by domain or keyword.
          </p>
        </div>

        {/* Core competency pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {competencies.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/70"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400 transition group-hover:border-emerald-500/40">
                <IconMapper name={pillar.icon} className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-100">{pillar.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                {pillar.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-zinc-800/80 bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive filter bar */}
        <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-zinc-100 text-zinc-950'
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
                    ? 'bg-zinc-100 text-zinc-950'
                    : 'text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-200'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyCore((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                onlyCore
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
              title="Show highlighted primary skills only"
            >
              <Star className={`h-3.5 w-3.5 ${onlyCore ? 'fill-emerald-400 text-emerald-400' : ''}`} />
              Highlights
            </button>

            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills..."
                aria-label="Filter skills"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 pr-7 pl-8 text-xs text-zinc-200 placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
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
        </div>

        {/* Skills Grid */}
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
                setOnlyCore(false);
              }}
              className="mt-3 text-xs font-medium text-emerald-400 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6"
              >
                <div className="flex items-start justify-between gap-4 border-b border-zinc-800/70 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
                      <IconMapper name={category.icon} className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-100">
                        {category.title}
                      </h3>
                      <p className="text-xs text-zinc-400">{category.summary}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {category.skills.map((skill) => {
                    const style = tierStyles[skill.tier];
                    return (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-medium text-zinc-100">{skill.name}</span>
                          <span
                            className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] ${style.badge}`}
                          >
                            {skill.tier}
                          </span>
                        </div>

                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800/90">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: style.barWidth }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300"
                          />
                        </div>

                        <p className="mt-1.5 text-xs text-zinc-500 transition-colors group-hover:text-zinc-400">
                          {skill.context}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
