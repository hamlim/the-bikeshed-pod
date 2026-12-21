import { EpisodeGrid } from "#components/episode-card";
import { EpisodeSearch } from "#components/episode-search";
import { SiteMeta } from "#components/site-meta";
import episodeMetadata from "#episode-metadata";

import type { EpisodeMetadata } from "../../types";

export default function EpisodesPage() {
  return (
    <main className="wrap section page">
      <SiteMeta title="The Bikeshed Pod - All Episodes" />
      <div className="page-head">
        <h1>All {episodeMetadata.length} episodes</h1>
        <EpisodeSearch />
      </div>
      <EpisodeGrid episodes={episodeMetadata as Array<EpisodeMetadata>} />
    </main>
  );
}
