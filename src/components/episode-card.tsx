import { Link } from "waku";

import { episodePath, formatMinutes } from "#utils/episodes";

import { episodePaint, paintVars } from "../paints";
import type { EpisodeMetadata } from "../types";
import { BlockText } from "./blocks";

/** An episode as a paint chip from a hardware store. */
export function EpisodeCard({ episode }: { episode: EpisodeMetadata }) {
  return (
    <li className="chip" style={paintVars(episodePaint(episode.episodeId))}>
      <Link to={episodePath(episode) as "/"}>
        <span className="chip-color">
          <BlockText text={episode.episodeId} />
        </span>
        <span className="chip-label">
          <span className="sr-only">Episode {episode.episodeId}: </span>
          <span className="chip-title">{episode.title}</span>
          <span className="chip-length">{formatMinutes(episode.duration)}</span>
        </span>
      </Link>
    </li>
  );
}

export function EpisodeGrid({
  episodes,
}: {
  episodes: Array<EpisodeMetadata>;
}) {
  return (
    <ul className="chips">
      {episodes.map((episode) => (
        <EpisodeCard key={episode.episodeId} episode={episode} />
      ))}
    </ul>
  );
}
