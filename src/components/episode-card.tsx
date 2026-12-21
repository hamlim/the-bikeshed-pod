import type { EpisodeMetadata } from "../types";
import { ArrowRight } from "./icons";
import { Sleeve } from "./sleeve";

export function episodePath(episode: EpisodeMetadata) {
  return `/episodes/${episode.episodeId.toLowerCase()}/${episode.slug}`;
}
export function EpisodeCard({ episode }: { episode: EpisodeMetadata }) {
  return (
    <section className="track">
      <Sleeve id={episode.episodeId} />
      <div className="track-copy">
        <div className="stamp">
          EP {episode.episodeId} ·{" "}
          {new Date(episode.publishTime).toLocaleDateString("en-US", {
            timeZone: "America/New_York",
            month: "short",
            day: "numeric",
            year: "numeric",
          })}{" "}
          · {Math.round(episode.duration / 60)} min
        </div>
        <h3>
          <a href={episodePath(episode)}>{episode.title}</a>
        </h3>
        <p>{episode.shortDescription}</p>
      </div>
      <ArrowRight />
    </section>
  );
}
