import type { Track } from "#components/audio/player";

import type { EpisodeMetadata, HydratedFrontmatter } from "../types";

type Episode = EpisodeMetadata | HydratedFrontmatter;

export function episodePath(
  episode: Pick<Episode, "episodeId" | "slug">,
): string {
  return `/episodes/${episode.episodeId.toLowerCase()}/${episode.slug}`;
}

export function formatMinutes(seconds: number): string {
  return `${Math.round(seconds / 60)} min`;
}

export function toTrack(episode: Episode): Track {
  return {
    episodeId: episode.episodeId,
    title: episode.title,
    audioURL: episode.audioURL,
    captionURL: episode.captionURL,
    duration: episode.duration,
    href: episodePath(episode),
  };
}
