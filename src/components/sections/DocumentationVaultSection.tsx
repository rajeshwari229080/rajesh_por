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
    <section id="documentation" className="border-b border-[#e5e0d6] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs font-medium text-[#c25922]">Verified documents</p>
            <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
              Certificates &amp; offer letters ({filtered.length} of {CREDENTIALS.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#767b84]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by Datheon, EWB, GUVI..."
                aria-label="Search verified credentials"
                className="rounded-lg border border-[#cfc8ba] bg-white py-2 pl-9 pr-3 text-xs text-[#17191c] placeholder:text-[#767b84] focus:border-[#c25922] focus:outline-none"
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
                    ? 'bg-[#17191c] text-white'
                    : 'border border-[#cfc8ba] bg-white text-[#4b5058] hover:border-[#17191c] hover:text-[#17191c]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="lab-panel rounded-xl p-8 text-center text-sm text-[#4b5058]">
            No matching documents found for "{query}".
          </div>
        ) : (
          <div className="divide-y divide-[#e5e0d6] overflow-hidden rounded-xl border border-[#e5e0d6] bg-white">
            {filtered.map((item) => (
              <a
                key={item.id}
                href={encodeURI(item.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 px-4 py-3.5 transition hover:bg-[#faf8f5]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="h-4 w-4 shrink-0 text-[#767b84] group-hover:text-[#c25922]" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-[#17191c] group-hover:text-[#c25922]">
                      {item.title}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[#767b84]">
                      {item.issuer} · {item.ext.toUpperCase()}
                    </div>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#767b84] group-hover:text-[#17191c]" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
