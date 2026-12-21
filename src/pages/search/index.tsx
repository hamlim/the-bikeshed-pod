import { create, insert, search } from "@orama/orama";
import type { Orama, Results as OramaResults } from "@orama/orama";

import { EpisodeCard } from "#components/episode-card.js";
import { Heading } from "#components/heading";
import { Search } from "#components/icons";
import { Input } from "#components/ui/input";
import episodeMetadata from "#episode-metadata";
import { Button } from "#ui/button";

import type { EpisodeMetadata, SearchEpisodeMetadata } from "../../types";

let schema = {
  episodeId: "string",
  title: "string",
  shortDescription: "string",
  // unfortunately orama doesn't support an array of objects
  // so we'll stringify the Host type and search on the whole string
  hosts: "string[]",
  metadata: "string[]",
  publishTime: "number",
  duration: "number",
  longDescription: "string",
  audioURL: "string",
  captionURL: "string",
  slug: "string",
  fileSizeBytes: "number",
} as const;

let index: Orama<typeof schema>;

function makeIndex(
  episodeMetadata: Array<EpisodeMetadata>,
): Orama<typeof schema> {
  if (!index) {
    index = create({
      schema,
    }) as Orama<typeof schema>;

    for (let episode of episodeMetadata) {
      insert(index, {
        episodeId: episode.episodeId,
        title: episode.title,
        shortDescription: episode.shortDescription,
        hosts: episode.hosts.map((host) => host.name),
        metadata: episode.metadata,
        publishTime: episode.publishTime,
        duration: episode.duration,
        longDescription: episode.longDescription,
        audioURL: episode.audioURL,
        slug: episode.slug,
        fileSizeBytes: episode.fileSizeBytes,
      });
    }
  }

  return index as Orama<typeof schema>;
}

let searchIndex = makeIndex(episodeMetadata as Array<EpisodeMetadata>);

export default function SearchPage({ query }: { query: string }) {
  let results: Array<EpisodeMetadata> = [];

  if (query) {
    let res = search(searchIndex, {
      term: query,
      tolerance: 2,
    }) as OramaResults<SearchEpisodeMetadata>;

    results = res.hits.flatMap(({ document }) => {
      const episode = episodeMetadata.find(
        (e) => e.episodeId === document.episodeId,
      );
      return episode ? [episode] : [];
    });
  }
  return (
    <main className="container mx-auto max-w-[90vw] md:max-w-4xl py-12 grow">
      <Heading level={2}>Search</Heading>
      <search>
        <form className="flex gap-4 my-8" action="/search">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-stone-500" />
            <label>
              <span className="sr-only">
                Search episodes by title, description, or keywords
              </span>
              <Input
                name="query"
                placeholder="Search episodes..."
                className="pl-10"
                value={query}
              />
            </label>
          </div>
          <Button type="submit">Search</Button>
        </form>
      </search>

      <div className="grid gap-6">
        {query ? (
          <>
            {results.length > 0 ? (
              results.map((episode) => (
                <EpisodeCard key={episode.episodeId} episode={episode} />
              ))
            ) : (
              <div className="text-center text-stone-500">
                No results found for "{query}"
              </div>
            )}
          </>
        ) : (
          <div className="text-center text-stone-500">
            Search for episodes by title, description, or keywords
          </div>
        )}
      </div>
    </main>
  );
}
