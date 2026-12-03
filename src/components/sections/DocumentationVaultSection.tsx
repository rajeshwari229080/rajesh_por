import { useMemo, useState } from 'react';
import { ExternalLink, FileText, Search } from 'lucide-react';
import { CREDENTIALS } from '../../data/credentials';

export function DocumentationVaultSection() {
  const [query, setQuery] = useState('');
  const [folderFilter, setFolderFilter] = useState<'all' | 'Internship' | 'cer course'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CREDENTIALS.filter((item) => {
      const matchFolder = folderFilter === 'all' || item.folder === folderFilter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchFolder && matchQuery;
    });
  }, [query, folderFilter]);

  return (
    <section id="documentation" className="border-b border-cyan-500/15 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
              07 // ENGINEERING DOCUMENTATION &amp; CREDENTIAL VAULT
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
              Verified Records &amp; Technical Certificates ({filtered.length} of {CREDENTIALS.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Datheon, EWB, GUVI, ML..."
                aria-label="Search verified credentials"
                className="rounded-lg border border-slate-700 bg-slate-900/90 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {(
              [
                { id: 'all', label: `All (${CREDENTIALS.length})` },
                { id: 'Internship', label: 'Internships (16)' },
                { id: 'cer course', label: 'Courses (6)' },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFolderFilter(btn.id)}
                aria-pressed={folderFilter === btn.id}
                className={`rounded-lg px-3 py-2 font-mono-tech text-xs transition ${
                  folderFilter === btn.id
                    ? 'bg-cyan-400 font-semibold text-slate-950'
                    : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400/40'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="lab-panel rounded-xl p-8 text-center text-sm text-slate-400">
            No matching verified records found for "{query}".
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <a
                key={item.id}
                href={encodeURI(item.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="lab-panel group flex items-start justify-between gap-3 rounded-xl p-4 transition hover:border-cyan-400/45"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase text-cyan-300">
                    <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.ext} · {item.issuer}</span>
                  </div>
                  <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-slate-100 group-hover:text-cyan-200">
                    {item.title}
                  </h3>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-cyan-300" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
