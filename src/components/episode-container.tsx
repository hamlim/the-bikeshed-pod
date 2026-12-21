import { CommentSection } from "@hamstack/bluesky-comments";
import { BlueskyPostEmbed } from "@hamstack/bluesky-embed-rsc";

import { formatMinutes, toTrack } from "#utils/episodes";

import { hosts } from "../hosts";
import { episodePaint, paintVars } from "../paints";
import type { HydratedFrontmatter } from "../types";
import type { Host } from "../types";
import { Anchor } from "./anchor";
import { ApplePodcasts } from "./apple-podcasts";
import { PlayButton } from "./audio/player";
import { BlockText } from "./blocks";
import { SeeDiscussionOnBluesky, ShareToBluesky } from "./bluesky-social";
import { EpisodeMeta } from "./episode-meta";
import { Spotify } from "./spotify";

let formatDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "America/New_York",
}).format;

export function EpisodeContainer({
  children,
  rawMetadata,
}: {
  children: React.ReactNode;
  rawMetadata: any;
}) {
  let frontmatter: HydratedFrontmatter = {
    ...rawMetadata,
    hosts: rawMetadata.hosts
      .map((host: string): Host | undefined => hosts[host])
      .filter(Boolean) as Array<Host>,
  };

  return (
    <article style={paintVars(episodePaint(frontmatter.episodeId))}>
      <EpisodeMeta frontmatter={frontmatter} />
      <header className="episode-header">
        <div className="wrap">
          <BlockText text={frontmatter.episodeId} className="episode-number" />
          <div>
            <h1>
              <span className="sr-only">Episode {frontmatter.episodeId}: </span>
              {frontmatter.title}
            </h1>
            <p>{frontmatter.shortDescription}</p>
            <PlayButton track={toTrack(frontmatter)}>
              Play, {formatMinutes(frontmatter.duration)}
            </PlayButton>
          </div>
        </div>
      </header>
      <div className="wrap episode-body">
        <section className="prose dark:prose-invert">{children}</section>
        <aside>
          <dl>
            <dt>Released</dt>
            <dd>
              <time dateTime={new Date(frontmatter.publishTime).toISOString()}>
                {formatDate(frontmatter.publishTime)}
              </time>
            </dd>
            <dt>Hosts</dt>
            {frontmatter.hosts.map((host: Host) => (
              <dd key={host.name}>
                <Anchor href={host.socials.website}>{host.name}</Anchor>
              </dd>
            ))}
            <dt>Listen in your app</dt>
            <dd>
              <Anchor href="https://podcasts.apple.com/us/podcast/the-bikeshed-pod/id1802688284">
                <ApplePodcasts className="w-4 h-4 mr-2" /> Apple Podcasts
              </Anchor>
            </dd>
            <dd>
              <Anchor href="https://open.spotify.com/show/7njrdM3LvNPnqSftswTkjn?si=5cc424416eaa4b35">
                <Spotify className="w-4 h-4 mr-2" /> Spotify
              </Anchor>
            </dd>
            <dt>Disagree with us</dt>
            <dd>
              <ShareToBluesky
                title={`The Bikeshed Podcast episode: ${frontmatter.episodeId} - ${frontmatter.title}`}
              >
                Share on Bluesky
              </ShareToBluesky>
            </dd>
            <dd>
              <SeeDiscussionOnBluesky>
                See the discussion
              </SeeDiscussionOnBluesky>
            </dd>
          </dl>
        </aside>
        {frontmatter.blueskyPostUri ? (
          <section className="episode-comments">
            <h2>Comments from Bluesky</h2>
            <BlueskyPostEmbed src={frontmatter.blueskyPostUri}>
              {null}
            </BlueskyPostEmbed>
            <CommentSection uri={frontmatter.blueskyPostUri} />
          </section>
        ) : null}
      </div>
    </article>
  );
}
