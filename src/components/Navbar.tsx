import { useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { href: '#hero', label: '01 // Core' },
  { href: '#domains', label: '02 // Domains' },
  { href: '#projects', label: '03 // Project Lab' },
  { href: '#electronics-lab', label: '04 // 3D Lab' },
  { href: '#knowledge', label: '05 // Knowledge' },
  { href: '#experience', label: '06 // Timeline' },
  { href: '#documentation', label: '07 // Docs (22)' },
  { href: '#contact', label: '08 // Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#070b12]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#hero" className="flex items-center gap-2.5 text-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <span className="font-display text-sm font-bold tracking-wider">E-CORE</span>
            <span className="block font-mono-tech text-[10px] text-slate-400">{PROFILE.fullName}</span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Laboratory Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 font-mono-tech text-[11px] text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-tech text-[11px] text-emerald-300 sm:inline-flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            LAB ONLINE
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 p-2 text-slate-200 lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-cyan-500/15 bg-[#090f1a] px-4 py-3 lg:hidden" aria-label="Mobile Navigation">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md border border-slate-800 px-3 py-2 font-mono-tech text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
