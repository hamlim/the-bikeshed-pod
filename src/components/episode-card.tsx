import { Heading } from "#components/heading";
import { Card, CardContent } from "#components/ui/card";
import { ButtonLink } from "#ui/button";

import type { EpisodeMetadata } from "../types";

export function EpisodeCard({ episode }: { episode: EpisodeMetadata }) {
  return (
    <Card>
      <CardContent className="p-6">
        <Heading level={4}>
          {episode.episodeId} - {episode.title}
        </Heading>
        <div className="flex justify-between items-start pt-4">
          <div className="grow">
            <p className="mb-4">{episode.shortDescription}</p>
            <div className="flex gap-2 justify-end">
              <ButtonLink
                variant="outline"
                size="sm"
                href={`/episodes/${episode.episodeId.toLowerCase()}/${episode.slug}`}
              >
                View Details
              </ButtonLink>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
