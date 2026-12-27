import type { EpisodeMetadata, HydratedFrontmatter } from "../types";

type Episode = EpisodeMetadata | HydratedFrontmatter;

/** What the player in `src/site.ts` needs to know about an episode. */
export type Track = {
  episodeId: string;
  title: string;
  audioURL: string;
  duration: number;
  href: string;
};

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
    duration: episode.duration,
    href: episodePath(episode),
  };
}
