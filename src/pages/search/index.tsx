import { create, insert, search } from "@orama/orama";
import type { Orama, Results as OramaResults } from "@orama/orama";

import { EpisodeGrid } from "#components/episode-card";
import { EpisodeSearch } from "#components/episode-search";
import episodeMetadata from "#episode-metadata";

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
    <main className="wrap section page">
      <div className="page-head">
        <h1>Search episodes</h1>
        <EpisodeSearch query={query} />
      </div>
      {results.length > 0 ? <EpisodeGrid episodes={results} /> : null}
      {query && results.length === 0 ? (
        <p>
          No episodes match "{query}". Try a broader word, or{" "}
          <a href="/episodes">look through all episodes</a>.
        </p>
      ) : null}
      {query ? null : <p>Search by title, description, or keyword.</p>}
    </main>
  );
}
