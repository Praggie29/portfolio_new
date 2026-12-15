import { useState } from 'react';
import { Check, Copy, Menu, Terminal, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

const navLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${portfolioConfig.profile.email}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-pink-200/10 bg-[#0c090e]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="group flex items-center gap-2.5 text-sm font-medium text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-pink-300/20 bg-zinc-900/90 text-pink-300 transition-colors group-hover:border-pink-300/45">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono tracking-tight">
            {portfolioConfig.profile.handle}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? 'bg-pink-300/15 text-pink-100'
                    : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-200'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300 transition hover:border-pink-300/30 hover:text-zinc-100 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-pink-300" />
                <span className="text-pink-200">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                <span>Copy email</span>
              </>
            )}
          </button>
          <a
            href="#contact"
            className="rounded-lg bg-pink-200 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-pink-300"
          >
            Get in touch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 md:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-pink-200/10 bg-[#0c090e] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm ${
                  activeSection === link.id
                    ? 'bg-pink-300/15 text-pink-100'
                    : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 border-t border-zinc-800/70 pt-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 font-mono text-xs text-zinc-300"
              >
                {copied ? 'Email copied!' : portfolioConfig.profile.email}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
