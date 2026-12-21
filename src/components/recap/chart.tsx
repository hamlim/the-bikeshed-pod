import { useState } from "hono/jsx";

import { ChevronLeft, ChevronRight } from "#components/icons";
import { ButtonLink } from "#ui/button";
import { Card } from "#ui/card";

import type { shows } from "./data";

export function MentionsChart({
  episodes,
  episode,
}: {
  episode: string;
  episodes: Pick<
    (typeof shows)[number],
    "number" | "title" | "count" | "note"
  >[];
}) {
  const peak = Math.max(...episodes.map((e) => e.count));
  const requested = episodes.findIndex((e) => String(e.number) === episode);
  const [index, select] = useState(
    requested < 0 ? episodes.findIndex((e) => e.count === peak) : requested,
  );
  function link(i: number) {
    const target = episodes[i];
    if (!target) return {};
    return {
      href: `?episode=${target.number}#mentions`,
      onClick(event: MouseEvent) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        select(i);
      },
    };
  }
  const selected = episodes[index];
  if (!selected) return null;
  return (
    <Card id="mentions" className="p-4 sm:p-6 my-7">
      <div className="flex justify-between gap-2 text-xs font-mono uppercase font-bold">
        <span>“AI” in the captions</span>
        <span>
          {episodes.filter((e) => e.count > 0).length} of {episodes.length}{" "}
          shows
        </span>
      </div>
      <div className="flex h-36 mt-4">
        {episodes.map((e, i) => (
          <a
            key={e.number}
            aria-label={`Episode ${e.number}, ${e.title}, ${e.count} mentions`}
            aria-current={e === selected ? "true" : undefined}
            {...link(i)}
            className="group flex flex-1 items-end px-px sm:px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-green-600"
          >
            <span
              className="block w-full rounded-t-sm bg-violet-400 group-hover:bg-violet-500 group-aria-[current=true]:bg-green-700 dark:group-aria-[current=true]:bg-lime-300"
              style={{ height: `max(4px, ${(100 * e.count) / peak}%)` }}
            />
          </a>
        ))}
      </div>
      <div className="flex justify-between border-t text-xs font-mono pt-2 text-muted-foreground">
        <span>#{episodes[0]?.number}</span>Select a bar
        <span>#{episodes.at(-1)?.number}</span>
      </div>
      <div className="mt-3 flex items-center justify-between sm:hidden">
        <ButtonLink
          size="icon"
          variant="outline"
          aria-label="Previous episode"
          aria-disabled={index === 0}
          {...link(index - 1)}
        >
          <ChevronLeft />
        </ButtonLink>
        <span className="text-sm">Episode {selected.number}</span>
        <ButtonLink
          size="icon"
          variant="outline"
          aria-label="Next episode"
          aria-disabled={index === episodes.length - 1}
          {...link(index + 1)}
        >
          <ChevronRight />
        </ButtonLink>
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
