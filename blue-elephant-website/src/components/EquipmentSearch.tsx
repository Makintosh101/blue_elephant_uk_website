'use client';
/* Search box on the equipment page. The list of item names is a small file built by the website's own server
   (src/app/equipment/search.json), fetched the first time the box is used. The catalogue API and its key stay on the server. */
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { itemPath, type CatalogueSearchData } from '@/lib/catalogue';

const shown = 24;

export function EquipmentSearch({ label }: { label: string }) {
  const [query, setQuery] = useState('');
  const [data, setData] = useState<CatalogueSearchData | null>(null);
  const [failed, setFailed] = useState(false);
  const request = useRef<Promise<void> | null>(null);

  const load = () => {
    request.current ??= fetch('/equipment/search.json')
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((body: CatalogueSearchData) => { setData(body); setFailed(false); })
      .catch(() => { request.current = null; setFailed(true); });
  };

  const text = useMemo(
    () => data?.items.map(([name, , category, group]) => `${name} ${data.categories[category]?.[1] ?? ''} ${data.groups[group] ?? ''}`.toLowerCase()) ?? [],
    [data],
  );
  const matches = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!data || words.length === 0) return [];
    return data.items.filter((_, position) => words.every((word) => text[position].includes(word)));
  }, [data, text, query]);

  const asked = query.trim() !== '';
  const status = !asked ? '' : failed ? 'Search is not available right now. Browse the categories below.'
    : !data ? 'Loading the equipment list'
    : matches.length === 0 ? 'No equipment matches that search.'
    : `${matches.length} ${matches.length === 1 ? 'item' : 'items'}${matches.length > shown ? `, showing the first ${shown}` : ''}`;

  return (
    <div className="search-box">
      <form className="search" role="search" onSubmit={(event) => { event.preventDefault(); load(); }}>
        <label className="be-label" htmlFor="q" hidden>{label}</label>
        <input
          className="be-field" id="q" name="q" type="search" autoComplete="off" placeholder="Search equipment"
          value={query} onFocus={load} onChange={(event) => { setQuery(event.target.value); load(); }}
        />
        <button className="be-btn be-btn--strong" type="submit">{label}</button>
      </form>
      <p className="be-data search-status" role="status">{status}</p>
      {data && matches.length > 0 && (
        <ul className="search-results be-card">
          {matches.slice(0, shown).map(([name, slug, category, group]) => (
            <li key={slug}>
              <Link href={itemPath({ category: data.categories[category][0], slug })}>
                <span>{name}</span>
                <span className="be-label">{[data.categories[category][1], data.groups[group]].filter(Boolean).join(' / ')}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
