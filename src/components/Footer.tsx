import { ArrowUp } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

export function Footer() {
  const { profile } = portfolioConfig;

  return (
    <footer className="border-t border-pink-200/10 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-mono text-zinc-300">{profile.name}</span>
          <span>·</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-4">
          <span>Built with React, TypeScript &amp; Tailwind CSS</span>
          <a
            href="#overview"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-zinc-300 transition hover:border-pink-300/30 hover:text-pink-100"
          >
            Top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
