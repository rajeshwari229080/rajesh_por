import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { href: '#hero', label: 'Home' },
  { href: '#domains', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#electronics-lab', label: '3D Bench' },
  { href: '#knowledge', label: 'Notes' },
  { href: '#experience', label: 'Timeline' },
  { href: '#documentation', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e0d6] bg-[#faf8f5]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#hero"
          className="flex items-baseline gap-2.5 text-[#17191c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c25922]"
        >
          <span className="font-serif-display text-2xl tracking-tight">{PROFILE.fullName}</span>
          <span className="hidden font-mono-tech text-[11px] text-[#767b84] sm:inline">
            B.E. ECE · Anna University
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1.5 text-xs font-medium text-[#4b5058] transition hover:text-[#17191c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c25922]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md border border-[#cfc8ba] bg-white px-3 py-1.5 text-xs font-semibold text-[#17191c] transition hover:border-[#c25922] hover:text-[#c25922] sm:inline-flex"
          >
            Resume (PDF)
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-md border border-[#cfc8ba] bg-white p-2 text-[#17191c] lg:hidden"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#e5e0d6] bg-[#faf8f5] px-4 py-3 lg:hidden" aria-label="Mobile navigation">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md border border-[#e5e0d6] bg-white px-3 py-2 text-xs font-medium text-[#17191c] hover:border-[#c25922]"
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
