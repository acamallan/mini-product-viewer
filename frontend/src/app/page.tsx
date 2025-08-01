'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useProductContext } from '../context/ProductContext';

export default function Home() {
  const { products, loading } = useProductContext();
  const [search, setSearch] = useState("");

  const filtered = products.filter((p: { title: string; }) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        className="border p-2 mb-4 w-full"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-4 gap-4">
          {filtered.map(p => (
            <Link key={p.id} href={`/product/${p.id}`} className="border p-2 rounded shadow">
              <img src={p.image} alt={p.title} className="w-100 h-50 object-cover" />
              <h2 className="font-bold">{p.title}</h2>
              <p>${p.price}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
