"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/types/linkme";
import { LinkCard } from "@/components/LinkCard";

const CLICKS_STORAGE_KEY = "linkme-click-counts";

interface LinkCardListProps {
  links: LinkItem[];
}

function buildInitialCounts(links: LinkItem[]): Record<string, number> {
  return links.reduce<Record<string, number>>((acc, link) => {
    acc[link.id] = link.initialClicks;
    return acc;
  }, {});
}

/**
 * Renders the vertical list of link cards and persists per-link click counts locally.
 */
export function LinkCardList({ links }: LinkCardListProps) {
  const [clickCounts, setClickCounts] = useState<Record<string, number>>(() =>
    buildInitialCounts(links),
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CLICKS_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as Record<string, unknown>;
      setClickCounts((prev) => {
        const merged = { ...prev };
        for (const link of links) {
          const val = parsed[link.id];
          if (typeof val === "number" && Number.isFinite(val) && val >= 0) {
            merged[link.id] = Math.max(link.initialClicks, val);
          }
        }
        return merged;
      });
    } catch {
      // Ignore malformed localStorage state.
    }
  }, [links]);

  const handleSelectLink = (id: string) => {
    setClickCounts((prev) => {
      const next = { ...prev, [id]: (prev[id] ?? 0) + 1 };
      try {
        localStorage.setItem(CLICKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in restricted contexts.
      }
      return next;
    });
  };

  return (
    <section aria-label="링크 카드 목록" className="mt-7 w-full">
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard
              link={link}
              clickCount={clickCounts[link.id] ?? link.initialClicks}
              onSelect={handleSelectLink}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
