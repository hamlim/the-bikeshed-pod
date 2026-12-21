import type { Child } from "hono/jsx";
import { Suspense } from "hono/jsx/streaming";

import { formatMinutes, toTrack } from "#utils/episodes";

import { episodePaint, paintVars } from "../paints";
import type { HydratedFrontmatter } from "../types";
import type { Host } from "../types";
import { Anchor } from "./anchor";
import { ApplePodcasts } from "./apple-podcasts";
import { BlockText } from "./blocks";
import { Bluesky } from "./bluesky";
import { Discussion } from "./discussion";
import { PlayButton } from "./player";
import { Spotify } from "./spotify";
import { YouTube, youtubeChannelUrl } from "./youtube";

let formatDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "America/New_York",
}).format;

export function EpisodeContainer({
  children,
  frontmatter,
  url,
  discussion,
}: {
  children: Child;
  frontmatter: HydratedFrontmatter;
  url: string;
  discussion?: string | undefined;
}) {
  const shareText = `The Bikeshed Podcast episode: ${frontmatter.episodeId} - ${frontmatter.title}: ${url}`;
  return (
    <article style={paintVars(episodePaint(frontmatter.episodeId))}>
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
              <time datetime={new Date(frontmatter.publishTime).toISOString()}>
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
            <dd>
              <Anchor href={youtubeChannelUrl}>
                <YouTube className="w-4 h-4 mr-2" /> YouTube
              </Anchor>
            </dd>
            <dt>Disagree with us</dt>
            <dd>
              <Anchor
                href={`https://bsky.app/intent/compose?text=${encodeURIComponent(shareText)}`}
              >
                <Bluesky className="w-4 h-4 mr-2" /> Share on Bluesky
              </Anchor>
            </dd>
            <dd>
              <Anchor
                href={
                  discussion ||
                  `https://bsky.app/search?q=${encodeURIComponent(url)}`
                }
              >
                <Bluesky className="w-4 h-4 mr-2" /> See the discussion
              </Anchor>
            </dd>
          </dl>
        </aside>
        {discussion && (
          <section
            className="episode-comments"
            aria-labelledby="discussion-title"
          >
            <h2 id="discussion-title">Comments from Bluesky</h2>
            <div
              id="discussion"
              aria-live="polite"
              className="space-y-4 wrap-anywhere"
            >
              <Suspense
                fallback={
                  <Anchor href={discussion}>View the thread on Bluesky</Anchor>
                }
              >
                <Discussion url={discussion} />
              </Suspense>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
