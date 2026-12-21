import type { Child } from "hono/jsx";
import { Suspense } from "hono/jsx/streaming";

import { Heading } from "#components/heading";

import type { HydratedFrontmatter } from "../types";
import type { Host } from "../types";
import { Anchor } from "./anchor";
import { ApplePodcasts } from "./apple-podcasts";
import { Bluesky } from "./bluesky";
import { Discussion } from "./discussion";
import { Share } from "./icons";
import { Spotify } from "./spotify";
import { YouTube, youtubeChannelUrl } from "./youtube";

function getPreferredSocial(host: Host): { network: string; url: string } {
  const website = host.socials.website;
  return { network: "website", url: website };
}

let formatDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  timeZone: "America/New_York",
}).format;

function formatTime(time: number) {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = Math.floor(time % 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
}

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
    <article className="py-10 container max-w-[90vw] lg:max-w-4xl mx-auto">
      <div className="p-6 bg-[var(--uchu-yin-1)] dark:bg-[var(--uchu-yin-9)] rounded-md space-y-4">
        <hgroup className="space-y-4">
          <Heading level={1}>
            {frontmatter.episodeId} - {frontmatter.title}
          </Heading>
          <p>{frontmatter.shortDescription}</p>
          <p>Hosts:</p>
          <ul className="list-disc list-inside">
            {frontmatter.hosts.map((host: Host) => {
              let preferredSocial = getPreferredSocial(host);
              return (
                <li key={host.name}>
                  {host.name} -{" "}
                  <Anchor href={preferredSocial.url} target="_blank">
                    {preferredSocial.network}
                  </Anchor>
                </li>
              );
            })}
          </ul>
          <p>
            Released: <time>{formatDate(frontmatter.publishTime)}</time>
          </p>
          <p>Episode length: {formatTime(frontmatter.duration)}</p>
        </hgroup>
        <audio controls className="w-full">
          <source src={frontmatter.audioURL} type="audio/mpeg" />
          <track kind="captions" src={frontmatter.captionURL} />
        </audio>
        <div className="flex flex-col md:flex-row gap-2 justify-center">
          <Anchor href="https://open.spotify.com/show/7njrdM3LvNPnqSftswTkjn?si=5cc424416eaa4b35">
            <Spotify className="w-4 h-4 mr-2" /> Listen on Spotify
          </Anchor>
          <Anchor href="https://podcasts.apple.com/us/podcast/the-bikeshed-pod/id1802688284">
            <ApplePodcasts className="w-4 h-4 mr-2" /> Listen on Apple Podcasts
          </Anchor>
          <Anchor href={youtubeChannelUrl}>
            <YouTube className="w-4 h-4 mr-2" /> Find us on YouTube
          </Anchor>
        </div>
        <div className="flex flex-col md:flex-row gap-2 justify-center">
          <Anchor
            href={`https://bsky.app/intent/compose?text=${encodeURIComponent(shareText)}`}
          >
            <Share className="w-4 h-4 mr-2" />
            Share this episode on Bluesky
          </Anchor>
          <Anchor
            href={
              discussion ||
              `https://bsky.app/search?q=${encodeURIComponent(url)}`
            }
          >
            <Bluesky className="w-4 h-4 mr-2" />
            See discussion on Bluesky
          </Anchor>
        </div>
      </div>
      <hr className="my-8" />
      <section className="prose dark:prose-invert container max-w-4xl mx-auto">
        {children}
      </section>
      {discussion && (
        <section
          className="mt-8 border-t pt-10 space-y-4"
          aria-labelledby="discussion-title"
        >
          <Heading level={3}>
            <span id="discussion-title">Bluesky Post and Comments:</span>
          </Heading>
          <div
            id="discussion"
            aria-live="polite"
            className="mx-auto max-w-xl space-y-4 wrap-anywhere"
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
    </article>
  );
}
