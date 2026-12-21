import { EpisodeCard } from "#components/episode-card";
import { Heading } from "#components/heading";
import episodeMetadata from "#episode-metadata";

export default function EpisodesPage() {
  return (
    <main className="py-10 container max-w-[90vw] md:max-w-4xl mx-auto grow">
      <Heading level={2}>All Episodes</Heading>
      <div className="grid gap-6 mt-8">
        {episodeMetadata.map((episode) => (
          <EpisodeCard key={episode.episodeId} episode={episode} />
        ))}
      </div>
    </main>
  );
}
