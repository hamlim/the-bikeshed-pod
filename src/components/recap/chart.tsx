"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Button } from "#ui/button";
import { Card } from "#ui/card";

import type { shows } from "./data";

export function MentionsChart({ episodes }: { episodes: typeof shows }) {
  const peak = Math.max(...episodes.map((e) => e.count));
  const [index, select] = useState(() =>
    episodes.findIndex((e) => e.count === peak),
  );
  const selected = episodes[index];
  if (!selected) return null;
  return (
    <Card className="p-4 sm:p-6 my-7">
      <div className="flex justify-between gap-2 text-xs font-mono uppercase font-bold">
        <span>“AI” in the captions</span>
        <span>
          {episodes.filter((e) => e.count > 0).length} of {episodes.length}{" "}
          shows
        </span>
      </div>
      <div className="flex h-36 mt-4">
        {episodes.map((e, i) => (
          <button
            key={e.number}
            type="button"
            aria-label={`Episode ${e.number}, ${e.title}, ${e.count} mentions`}
            aria-pressed={e === selected}
            onClick={() => select(i)}
            className="group flex flex-1 items-end px-px sm:px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-green-600"
          >
            <span
              className="block w-full rounded-t-sm bg-violet-400 group-hover:bg-violet-500 group-aria-pressed:bg-green-700 dark:group-aria-pressed:bg-lime-300"
              style={{ height: `max(4px, ${(100 * e.count) / peak}%)` }}
            />
          </button>
        ))}
      </div>
      <div className="flex justify-between border-t text-xs font-mono pt-2 text-muted-foreground">
        <span>#{episodes[0]?.number}</span>Select a bar
        <span>#{episodes.at(-1)?.number}</span>
      </div>
      <div className="mt-3 flex items-center justify-between sm:hidden">
        <Button
          size="icon"
          variant="outline"
          aria-label="Previous episode"
          disabled={index === 0}
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </Button>
        <span className="text-sm">Episode {selected.number}</span>
        <Button
          size="icon"
          variant="outline"
          aria-label="Next episode"
          disabled={index === episodes.length - 1}
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </Button>
      </div>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 text-sm leading-relaxed"
      >
        <div className="flex flex-wrap justify-between gap-x-3 font-bold mb-1">
          <a
            className="hover:underline text-green-700 dark:text-green-400"
            href={`#ep${selected.number}`}
          >
            #{selected.number} · {selected.title}
          </a>
          <span>{selected.count} mentions</span>
        </div>
        {selected.note}
      </div>
    </Card>
  );
}
