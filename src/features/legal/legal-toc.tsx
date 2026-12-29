"use client";

import { useEffect, useState } from "react";

export interface LegalTocItem {
  readonly id: string;
  readonly label: string;
}

interface LegalTocProps {
  label: string;
  items: readonly LegalTocItem[];
}

/**
 * Sticky table-of-contents scroll-spy shared by /privacy, /cookies, and /terms.
 * Matches original bundle module 98155: IntersectionObserver with rootMargin
 * "-30% 0px -69% 0px", marking the first visible section with aria-current="location".
 */
export function LegalToc({ label, items }: LegalTocProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const intersecting = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersecting.set(entry.target.id, entry.isIntersecting);
        }

        const firstActive =
          items.find((item) => intersecting.get(item.id))?.id ?? null;

        if (firstActive !== null) {
          setActiveId(firstActive);
        }
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <nav className="dc-toc" aria-label={label} data-pg="true">
      <p className="dc-toc__label" data-pr="el">
        {label}
      </p>
      <ol className="dc-toc__list">
        {items.map((item) => (
          <li key={item.id} data-pr="el">
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
