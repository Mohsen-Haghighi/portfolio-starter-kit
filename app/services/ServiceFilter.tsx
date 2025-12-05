"use client";

import { useState } from "react";
import Link from "next/link";

export default function ServiceFilter({ services }: any) {
  const [query, setQuery] = useState("");

  const filtered = services.filter((s: any) =>
    s.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        className="border p-2 rounded mb-4 w-full"
        placeholder="Search service..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ul className="space-y-3">
        {filtered.map((service: any) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="text-blue-600 underline"
            >
              {service.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
