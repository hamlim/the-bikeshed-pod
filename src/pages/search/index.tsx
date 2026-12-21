import { create, insert, search } from "@orama/orama";
import type {
  Orama,
  Result as OramaResult,
  Results as OramaResults,
} from "@orama/orama";
import { Link } from "waku";
import type { PageProps } from "waku/router";

import { EpisodeGrid } from "#components/episode-card";
import { EpisodeSearch } from "#components/episode-search";
import { SiteMeta } from "#components/site-meta";
import episodeMetadata from "#episode-metadata";

import { hosts } from "../../hosts";
import type { EpisodeMetadata, Host, SearchEpisodeMetadata } from "../../types";

function stringifyHosts(hosts: Array<Host>): Array<string> {
  // return something like: `${hostName}<${hostBlueSkyURL}:${hostTwitterURL}:${hostXURL}>`
  // not perfect because if you search for `github`, you may end up getting weird results
  // TBD....
  // maybe we don't index their socials?
  // for now we'll not index the socials
  // if we want to add it back we can do something like this:
  // <${Object.values(host.socials).join(":")}>
  return hosts.map((host) => {
    return host.name;
  });
}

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
        hosts: stringifyHosts(episode.hosts),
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

export default async function SearchPage({
  query: queryString,
}: PageProps<"/search">) {
  let searchParams = new URLSearchParams(queryString);
  let query = searchParams.get("query") || "";

  let results: Array<EpisodeMetadata> = [];

  if (query) {
    let res = search(searchIndex, {
      term: query,
      tolerance: 2,
    }) as OramaResults<SearchEpisodeMetadata>;

    results =
      res.hits.map(
        (result: OramaResult<SearchEpisodeMetadata>): EpisodeMetadata => {
          return {
            ...result.document,
            hosts: result.document.hosts
              .map((host: string): Host | undefined => hosts[host])
              .filter(Boolean) as Array<Host>,
          };
        },
      ) || [];
  }

  return (
    <main className="wrap section page">
      <SiteMeta title="Search The Bikeshed Pod Episodes" />
      <div className="page-head">
        <h1>Search episodes</h1>
        <EpisodeSearch query={query} />
      </div>
      {results.length > 0 ? <EpisodeGrid episodes={results} /> : null}
      {query && results.length === 0 ? (
        <p>
          No episodes match "{query}". Try a broader word, or{" "}
          <Link to="/episodes">look through all episodes</Link>.
        </p>
      ) : null}
      {query ? null : <p>Search by title, description, or keyword.</p>}
    </main>
  );
}

export function getConfig() {
  return {
    render: "dynamic",
  } as const;
}
