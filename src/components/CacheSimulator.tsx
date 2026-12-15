import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Database, Filter, Play, RotateCcw, ShieldCheck, Zap } from 'lucide-react';

const BLOOM_SIZE = 16;
const LRU_CAPACITY = 4;
const TTL_SECONDS = 15;

// Keys present in the simulated MongoDB store
const VALID_DB_KEYS = [
  'resume:pragnya',
  'jd:sde-backend',
  'roadmap:sys-design',
  'jd:fde-genai',
  'q:lru-cache',
] as const;

const SAMPLE_KEYS = [
  { key: 'resume:pragnya', label: 'resume:pragnya', valid: true },
  { key: 'jd:sde-backend', label: 'jd:sde-backend', valid: true },
  { key: 'roadmap:sys-design', label: 'roadmap:sys-design', valid: true },
  { key: 'jd:fde-genai', label: 'jd:fde-genai', valid: true },
  { key: 'q:lru-cache', label: 'q:lru-cache', valid: true },
  { key: 'invalid:probe-404', label: 'invalid:probe-404', valid: false },
];

function hashKey(key: string): [number, number] {
  let h1 = 5381;
  let h2 = 2166136261;
  for (let i = 0; i < key.length; i++) {
    const c = key.charCodeAt(i);
    h1 = (h1 * 33 + c) >>> 0;
    h2 = ((h2 ^ c) * 16777619) >>> 0;
  }
  const idx1 = h1 % BLOOM_SIZE;
  let idx2 = h2 % BLOOM_SIZE;
  if (idx2 === idx1) idx2 = (idx2 + 5) % BLOOM_SIZE;
  return [idx1, idx2];
}

function buildInitialBloom(): boolean[] {
  const bits = Array<boolean>(BLOOM_SIZE).fill(false);
  for (const key of VALID_DB_KEYS) {
    const [a, b] = hashKey(key);
    bits[a] = true;
    bits[b] = true;
  }
  return bits;
}

interface CacheEntry {
  key: string;
  expiresAt: number;
}

interface TraceEvent {
  id: number;
  key: string;
  outcome: 'CACHE_HIT' | 'BLOOM_BLOCKED' | 'DB_FETCH';
  latencyMs: number;
  evicted?: string;
  hashes: [number, number];
}

export function CacheSimulator() {
  const bloomBits = useMemo(() => buildInitialBloom(), []);
  const [now, setNow] = useState<number>(() => Date.now());
  const [cache, setCache] = useState<CacheEntry[]>(() => [
    { key: 'resume:pragnya', expiresAt: Date.now() + TTL_SECONDS * 1000 },
  ]);
  const [customKey, setCustomKey] = useState<string>('jd:sde-backend');
  const [activeHashes, setActiveHashes] = useState<[number, number] | null>(null);
  const [traces, setTraces] = useState<TraceEvent[]>([
    {
      id: 1,
      key: 'resume:pragnya',
      outcome: 'DB_FETCH',
      latencyMs: 46,
      hashes: hashKey('resume:pragnya'),
    },
  ]);
  const [stats, setStats] = useState({
    total: 1,
    hits: 0,
    bloomBlocked: 0,
    dbQueries: 1,
  });

  // Live 1s ticker so TTL countdowns update smoothly
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const runRequest = (rawKey: string) => {
    const key = rawKey.trim();
    if (!key) return;

    const timestamp = Date.now();
    setNow(timestamp);

    const hashes = hashKey(key);
    setActiveHashes(hashes);

    const bloomHit = bloomBits[hashes[0]] && bloomBits[hashes[1]];

    if (!bloomHit) {
      setStats((prev) => ({
        ...prev,
        total: prev.total + 1,
        bloomBlocked: prev.bloomBlocked + 1,
      }));
      setTraces((prev) => [
        {
          id: timestamp + Math.random(),
          key,
          outcome: 'BLOOM_BLOCKED',
          latencyMs: 0.4,
          hashes,
        },
        ...prev.slice(0, 5),
      ]);
      return;
    }

    // Prune expired entries on access & check O(1) LRU map
    const activeEntries = cache.filter((entry) => entry.expiresAt > timestamp);
    const hitIndex = activeEntries.findIndex((entry) => entry.key === key);

    if (hitIndex !== -1) {
      const hitEntry = activeEntries[hitIndex];
      const reordered = [
        hitEntry,
        ...activeEntries.slice(0, hitIndex),
        ...activeEntries.slice(hitIndex + 1),
      ];
      setCache(reordered);
      setStats((prev) => ({
        ...prev,
        total: prev.total + 1,
        hits: prev.hits + 1,
      }));
      setTraces((prev) => [
        {
          id: timestamp + Math.random(),
          key,
          outcome: 'CACHE_HIT',
          latencyMs: 1.4,
          hashes,
        },
        ...prev.slice(0, 5),
      ]);
      return;
    }

    // Simulated DB fetch (or Bloom false positive check)
    const isRealDbKey = (VALID_DB_KEYS as readonly string[]).includes(key);
    if (!isRealDbKey) {
      setStats((prev) => ({
        ...prev,
        total: prev.total + 1,
        dbQueries: prev.dbQueries + 1,
      }));
      setTraces((prev) => [
        {
          id: timestamp + Math.random(),
          key,
          outcome: 'DB_FETCH',
          latencyMs: 42,
          hashes,
        },
        ...prev.slice(0, 5),
      ]);
      return;
    }

    let evicted: string | undefined;
    let nextCache = activeEntries;
    if (nextCache.length >= LRU_CAPACITY) {
      evicted = nextCache[nextCache.length - 1].key;
      nextCache = nextCache.slice(0, LRU_CAPACITY - 1);
    }

    setCache([{ key, expiresAt: timestamp + TTL_SECONDS * 1000 }, ...nextCache]);
    setStats((prev) => ({
      ...prev,
      total: prev.total + 1,
      dbQueries: prev.dbQueries + 1,
    }));
    setTraces((prev) => [
      {
        id: timestamp + Math.random(),
        key,
        outcome: 'DB_FETCH',
        latencyMs: 48,
        evicted,
        hashes,
      },
      ...prev.slice(0, 5),
    ]);
  };

  const runTrafficBurst = () => {
    const timestamp = Date.now();
    setNow(timestamp);

    let workingCache = cache.filter((entry) => entry.expiresAt > timestamp);
    let hits = 0;
    let bloomBlocked = 0;
    let dbQueries = 0;
    let lastHashes: [number, number] | null = null;
    const burstTraces: TraceEvent[] = [];

    const burstPattern = [
      'resume:pragnya',
      'jd:sde-backend',
      'invalid:bot-91',
      'resume:pragnya',
      'roadmap:sys-design',
      'jd:sde-backend',
      'invalid:scan-7',
      'resume:pragnya',
      'jd:fde-genai',
      'jd:sde-backend',
      'q:lru-cache',
      'resume:pragnya',
    ];

    burstPattern.forEach((key, idx) => {
      const hashes = hashKey(key);
      lastHashes = hashes;
      const bloomHit = bloomBits[hashes[0]] && bloomBits[hashes[1]];

      if (!bloomHit) {
        bloomBlocked += 1;
        if (idx >= burstPattern.length - 3) {
          burstTraces.unshift({
            id: timestamp + idx,
            key,
            outcome: 'BLOOM_BLOCKED',
            latencyMs: 0.4,
            hashes,
          });
        }
        return;
      }

      const hitIdx = workingCache.findIndex((e) => e.key === key);
      if (hitIdx !== -1) {
        hits += 1;
        const hit = workingCache[hitIdx];
        workingCache = [
          hit,
          ...workingCache.slice(0, hitIdx),
          ...workingCache.slice(hitIdx + 1),
        ];
        if (idx >= burstPattern.length - 3) {
          burstTraces.unshift({
            id: timestamp + idx,
            key,
            outcome: 'CACHE_HIT',
            latencyMs: 1.3,
            hashes,
          });
        }
      } else {
        dbQueries += 1;
        let evicted: string | undefined;
        if (workingCache.length >= LRU_CAPACITY) {
          evicted = workingCache[workingCache.length - 1].key;
          workingCache = workingCache.slice(0, LRU_CAPACITY - 1);
        }
        workingCache = [{ key, expiresAt: timestamp + TTL_SECONDS * 1000 }, ...workingCache];
        if (idx >= burstPattern.length - 3) {
          burstTraces.unshift({
            id: timestamp + idx,
            key,
            outcome: 'DB_FETCH',
            latencyMs: 47,
            evicted,
            hashes,
          });
        }
      }
    });

    setCache(workingCache);
    setActiveHashes(lastHashes);
    setStats((prev) => ({
      total: prev.total + burstPattern.length,
      hits: prev.hits + hits,
      bloomBlocked: prev.bloomBlocked + bloomBlocked,
      dbQueries: prev.dbQueries + dbQueries,
    }));
    setTraces((prev) => [...burstTraces, ...prev].slice(0, 6));
  };

  const resetSimulator = () => {
    const timestamp = Date.now();
    setNow(timestamp);
    setCache([{ key: 'resume:pragnya', expiresAt: timestamp + TTL_SECONDS * 1000 }]);
    setActiveHashes(null);
    setStats({ total: 1, hits: 0, bloomBlocked: 0, dbQueries: 1 });
    setTraces([
      {
        id: timestamp,
        key: 'resume:pragnya',
        outcome: 'DB_FETCH',
        latencyMs: 46,
        hashes: hashKey('resume:pragnya'),
      },
    ]);
  };

  const dbSavedPct =
    stats.total > 0
      ? Math.round(((stats.hits + stats.bloomBlocked) / stats.total) * 100)
      : 0;

  return (
    <motion.div
      id="cache-simulator"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="mt-10 rounded-2xl border border-pink-200/15 bg-[#130e17]/80 p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-pink-200/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-md border border-pink-300/25 bg-pink-300/10 px-2.5 py-0.5 font-mono text-[11px] text-pink-200">
            <Activity className="h-3 w-3" />
            Interactive Architecture Demo
          </div>
          <h3 className="mt-2.5 text-xl font-bold text-zinc-50">
            Bloom Filter + O(1) LRU/TTL Cache Simulator
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
            Test the request-shielding pattern from my GenAI Interview Platform: invalid probes
            are stopped at the Bloom Filter, and hot keys resolve from the LRU cache without
            hitting MongoDB.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={runTrafficBurst}
            className="inline-flex items-center gap-1.5 rounded-xl bg-pink-200 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-pink-300 cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5" />
            Simulate 12-Req Spike
          </button>
          <button
            type="button"
            onClick={resetSimulator}
            aria-label="Reset simulator"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 transition hover:border-pink-300/30 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Controls, Bloom Filter & LRU Queue */}
        <div className="space-y-5 lg:col-span-7">
          {/* Request bar */}
          <div>
            <div className="flex gap-2">
              <input
                type="text"
                value={customKey}
                onChange={(e) => setCustomKey(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') runRequest(customKey);
                }}
                placeholder="Enter cache key (e.g. jd:sde-backend or fake:id)"
                aria-label="Cache key input"
                className="flex-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-100 placeholder:text-zinc-600 focus:border-pink-300/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => runRequest(customKey)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-pink-300/35 bg-pink-300/15 px-4 py-2 text-xs font-medium text-pink-100 transition hover:bg-pink-300/25 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                Send Request
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {SAMPLE_KEYS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setCustomKey(item.key);
                    runRequest(item.key);
                  }}
                  className={`rounded-md border px-2 py-1 font-mono text-[11px] transition cursor-pointer ${
                    item.valid
                      ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-pink-300/35 hover:text-pink-100'
                      : 'border-rose-400/25 bg-rose-400/10 text-rose-200 hover:border-rose-300/45'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 16-bit Bloom Filter */}
          <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pink-200">
                <Filter className="h-3.5 w-3.5 text-pink-300" />
                16-Bit Bloom Filter (2 Hash Probes)
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                {activeHashes ? `h1=${activeHashes[0]}, h2=${activeHashes[1]}` : 'idle'}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-8 gap-1.5 sm:grid-cols-16">
              {bloomBits.map((bit, idx) => {
                const isProbed =
                  activeHashes !== null &&
                  (activeHashes[0] === idx || activeHashes[1] === idx);
                return (
                  <div
                    key={idx}
                    className={`flex flex-col items-center rounded-md border py-1.5 font-mono text-[11px] transition ${
                      isProbed
                        ? bit
                          ? 'border-pink-300 bg-pink-300/25 text-pink-100'
                          : 'border-rose-400 bg-rose-500/25 text-rose-200'
                        : bit
                          ? 'border-pink-200/20 bg-pink-300/10 text-pink-200/90'
                          : 'border-zinc-800/80 bg-zinc-900/70 text-zinc-600'
                    }`}
                  >
                    <span className="font-semibold">{bit ? '1' : '0'}</span>
                    <span className="text-[9px] opacity-60">{idx}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* O(1) LRU Cache Slots */}
          <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-pink-200">
                <ShieldCheck className="h-3.5 w-3.5 text-pink-300" />
                O(1) LRU Cache (Capacity {LRU_CAPACITY} · TTL {TTL_SECONDS}s)
              </span>
              <span className="font-mono text-[11px] text-zinc-500">MRU → LRU</span>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {Array.from({ length: LRU_CAPACITY }).map((_, idx) => {
                const entry = cache[idx];
                const remainingSec = entry
                  ? Math.max(0, Math.ceil((entry.expiresAt - now) / 1000))
                  : 0;
                const expired = entry ? remainingSec === 0 : false;

                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2 font-mono text-xs ${
                      entry && !expired
                        ? 'border-pink-300/25 bg-pink-300/10 text-zinc-100'
                        : 'border-dashed border-zinc-800 bg-zinc-900/40 text-zinc-600'
                    }`}
                  >
                    <span className="truncate">
                      {entry ? entry.key : `Slot ${idx + 1} (empty)`}
                    </span>
                    {entry && (
                      <span
                        className={`ml-2 shrink-0 text-[10px] ${
                          expired ? 'text-rose-300' : 'text-pink-200'
                        }`}
                      >
                        {expired ? 'expired' : `${remainingSec}s`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Telemetry & Request Trace */}
        <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-3.5">
              <div className="font-mono text-xl font-bold text-pink-200">{dbSavedPct}%</div>
              <div className="mt-0.5 text-xs text-zinc-300">DB Lookups Avoided</div>
              <div className="mt-0.5 text-[11px] text-zinc-500">
                {stats.hits + stats.bloomBlocked} of {stats.total} reqs
              </div>
            </div>

            <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-3.5">
              <div className="font-mono text-xl font-bold text-zinc-100">{stats.hits}</div>
              <div className="mt-0.5 text-xs text-zinc-300">LRU Cache Hits</div>
              <div className="mt-0.5 text-[11px] text-zinc-500">~1.4 ms response</div>
            </div>

            <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-3.5">
              <div className="font-mono text-xl font-bold text-rose-200">
                {stats.bloomBlocked}
              </div>
              <div className="mt-0.5 text-xs text-zinc-300">Bloom Blocked</div>
              <div className="mt-0.5 text-[11px] text-zinc-500">0 DB hits on probes</div>
            </div>

            <div className="rounded-xl border border-pink-200/10 bg-zinc-950/70 p-3.5">
              <div className="font-mono text-xl font-bold text-zinc-100">
                {stats.dbQueries}
              </div>
              <div className="mt-0.5 text-xs text-zinc-300">MongoDB Reads</div>
              <div className="mt-0.5 text-[11px] text-zinc-500">~48 ms cold fetch</div>
            </div>
          </div>

          <div className="flex-1 rounded-xl border border-pink-200/10 bg-zinc-950/70 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-300">
                <Database className="h-3.5 w-3.5 text-pink-300" />
                Live Request Trace
              </span>
              <span className="font-mono text-[10px] text-zinc-500">newest first</span>
            </div>

            <div className="mt-3 space-y-2">
              {traces.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-800/80 bg-zinc-900/60 px-3 py-2 font-mono text-[11px]"
                >
                  <div className="min-w-0 truncate text-zinc-200">{t.key}</div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] ${
                        t.outcome === 'CACHE_HIT'
                          ? 'bg-pink-300/20 text-pink-200'
                          : t.outcome === 'BLOOM_BLOCKED'
                            ? 'bg-rose-400/20 text-rose-200'
                            : 'bg-zinc-800 text-zinc-300'
                      }`}
                    >
                      {t.outcome === 'CACHE_HIT'
                        ? 'LRU HIT'
                        : t.outcome === 'BLOOM_BLOCKED'
                          ? 'BLOOM 0'
                          : 'DB MISS'}
                    </span>
                    <span className="w-12 text-right text-zinc-400">{t.latencyMs}ms</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
