import type { Host, HydratedFrontmatter } from "../types";
import { SiteMeta } from "./site-meta";

let dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
}).format;

export function EpisodeMeta({
  frontmatter,
}: {
  frontmatter: HydratedFrontmatter;
}) {
  return (
    <>
      <SiteMeta
        title={`Bikeshed Podcast - ${frontmatter.episodeId} ${frontmatter.title}`}
        socialTitle={frontmatter.title}
        description={frontmatter.shortDescription}
      />
      <meta
        name="keywords"
        content={[
          "bikeshed-podcast",
          "podcast-episode",
          ...frontmatter.metadata,
        ].join(", ")}
      />
      <meta
        name="publishedDate"
        content={dateFormatter(frontmatter.publishTime)}
      />
      <meta
        name="author"
        content={frontmatter.hosts.map((host: Host) => host.name).join(", ")}
      />
      <meta property="of:type" content="podcast-episode" />
      <meta property="of:name" content={frontmatter.title} />
      <meta property="of:episode" content={frontmatter.episodeId} />
      {/* @TODO??? */}
      {/* <meta property="of:season" content={frontmatter.season} /> */}
      <meta property="of:episodeNumber" content={frontmatter.episodeId} />
      <meta property="of:duration" content={frontmatter.duration.toString()} />
    </>
  );
}
