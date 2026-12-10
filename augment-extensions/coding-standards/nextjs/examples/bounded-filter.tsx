'use client';

import { useState } from 'react';

type Item = { id: string; name: string };

export function BoundedFilter({ items }: { items: readonly Item[] }) {
  const [query, setQuery] = useState('');
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const visibleItems = items.filter((item) =>
    item.name.toLocaleLowerCase().includes(normalizedQuery)
  );

  return (
    <section aria-labelledby="catalog-filter-heading">
      <h2 id="catalog-filter-heading">Filter catalog</h2>
      <label htmlFor="catalog-filter">Name contains</label>
      <input
        id="catalog-filter"
        value={query}
        onChange={(event) => setQuery(event.currentTarget.value)}
      />
      <ul>
        {visibleItems.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
    </section>
  );
}
