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
    <section id="documentation" className="border-b border-white/10 py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs text-amber-300">Verified documents</p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#edeae4] sm:text-4xl">
              Certificates &amp; offer letters ({filtered.length} of {CREDENTIALS.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#6e7785]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by Datheon, EWB, GUVI..."
                aria-label="Search verified credentials"
                className="rounded-lg border border-white/15 bg-[#111720] py-2 pl-9 pr-3 text-xs text-[#edeae4] placeholder:text-[#6e7785] focus:border-amber-400 focus:outline-none"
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
                className={`rounded-md px-3 py-2 text-xs font-medium transition ${
                  folderFilter === btn.id
                    ? 'bg-[#e07a38] text-[#0b0f14]'
                    : 'border border-white/10 text-[#a1a8b3] hover:border-white/30 hover:text-[#edeae4]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="lab-panel rounded-xl p-8 text-center text-sm text-[#a1a8b3]">
            No matching documents found for "{query}".
          </div>
        ) : (
          <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#111720]">
            {filtered.map((item) => (
              <a
                key={item.id}
                href={encodeURI(item.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-[#17202c]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0 text-[#6e7785] group-hover:text-[#e07a38]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[#edeae4] group-hover:text-amber-200">
                      {item.title}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#6e7785]">
                      {item.issuer} · {item.ext.toUpperCase()}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#6e7785] group-hover:text-[#edeae4]" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
