"use client";

import { useEffect, useRef, useState } from "react";
import type { LinkItem } from "@/types/linkme";
import { LinkCard } from "@/components/LinkCard";

interface LinkCardListProps {
  links: LinkItem[];
}

function buildZeroCounts(links: LinkItem[]): Record<string, number> {
  return links.reduce<Record<string, number>>((acc, link) => {
    acc[link.id] = 0;
    return acc;
  }, {});
}

/**
 * Renders the vertical list of link cards and syncs per-link click counts with MongoDB.
 */
export function LinkCardList({ links }: LinkCardListProps) {
  const [clickCounts, setClickCounts] = useState<Record<string, number>>(() =>
    buildZeroCounts(links),
  );
  const hasLoadedRef = useRef(false);
  const preLoadDeltasRef = useRef<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function fetchClickCounts() {
      try {
        const response = await fetch("/api/clicks", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) return;

        const data = (await response.json()) as {
          counts?: Record<string, unknown>;
        };
        const serverCounts = data.counts;
        if (!serverCounts || cancelled) return;

        hasLoadedRef.current = true;
        setClickCounts((prev) => {
          const next = { ...prev };
          for (const link of links) {
            const raw = serverCounts[link.id];
            const serverValue =
              typeof raw === "number" && Number.isFinite(raw) && raw >= 0 ? raw : 0;
            const localDelta = preLoadDeltasRef.current[link.id] ?? 0;
            next[link.id] = Math.max(prev[link.id] ?? 0, serverValue + localDelta);
          }
          return next;
        });
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error("Failed to load click counts:", error);
      }
    }

    fetchClickCounts();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [links]);

  const handleSelectLink = (id: string) => {
    const clickedBeforeLoad = !hasLoadedRef.current;
    if (clickedBeforeLoad) {
      preLoadDeltasRef.current[id] = (preLoadDeltasRef.current[id] ?? 0) + 1;
    }

    setClickCounts((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));

    void (async () => {
      try {
        const response = await fetch("/api/clicks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
          keepalive: true,
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = (await response.json()) as { clicks?: unknown };
        if (typeof data.clicks === "number" && Number.isFinite(data.clicks)) {
          const confirmedClicks = data.clicks;
          setClickCounts((prev) => ({
            ...prev,
            [id]: Math.max(prev[id] ?? 0, confirmedClicks),
          }));
        }
      } catch (error) {
        console.error("Failed to record link click:", error);
        if (clickedBeforeLoad) {
          preLoadDeltasRef.current[id] = Math.max(
            0,
            (preLoadDeltasRef.current[id] ?? 0) - 1,
          );
        }
        setClickCounts((prev) => ({
          ...prev,
          [id]: Math.max(0, (prev[id] ?? 0) - 1),
        }));
      }
    })();
  };

  return (
    <section aria-label="링크 카드 목록" className="mt-7 w-full">
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard
              link={link}
              clickCount={clickCounts[link.id] ?? 0}
              onSelect={handleSelectLink}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
