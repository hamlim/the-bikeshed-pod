import { ApplePodcasts } from "#components/apple-podcasts";
import { BlockText } from "#components/blocks";
import { Bluesky } from "#components/bluesky";
import { Discord } from "#components/discord";
import { Rss } from "#components/rss";
import { Spotify } from "#components/spotify";
import { YouTube, youtubeChannelUrl } from "#components/youtube";

import { hosts } from "./hosts";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <h2>Get the next argument when it comes out</h2>
        <ul className="listen-links">
          <li>
            <a href="https://podcasts.apple.com/us/podcast/the-bikeshed-pod/id1802688284">
              <ApplePodcasts /> Apple Podcasts
            </a>
          </li>
          <li>
            <a href="https://open.spotify.com/show/7njrdM3LvNPnqSftswTkjn?si=5cc424416eaa4b35">
              <Spotify /> Spotify
            </a>
          </li>
          <li>
            <a href={youtubeChannelUrl}>
              <YouTube /> YouTube
            </a>
          </li>
          <li>
            <a href="/rss.xml">
              <Rss /> RSS
            </a>
          </li>
        </ul>
        <div className="footer-base">
          <p>
            Tell us we are wrong on{" "}
            <a href="https://discord.gg/fY7mJzvC2H">
              <Discord /> Discord
            </a>{" "}
            or{" "}
            <a href="https://bsky.app/profile/bikeshedpod.com">
              <Bluesky /> Bluesky
            </a>
            .
          </p>
          <p>
            &copy; {new Date().getFullYear()} The Bikeshed Podcast, by{" "}
            <a href={hosts.scott?.socials.website}>Scott</a>,{" "}
            <a href={hosts.dillon?.socials.website}>Dillon</a>, and{" "}
            <a href={hosts.matt?.socials.website}>Matt</a>
          </p>
        </div>
        <BlockText text="BIKESHED" className="footer-word" />
      </div>
    </footer>
  );
}
