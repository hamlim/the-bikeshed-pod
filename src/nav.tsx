import { Anchor } from "#components/anchor.js";
import { ApplePodcasts } from "#components/apple-podcasts.js";
import { Search } from "#components/icons";
import { Logo } from "#components/logo";
import { Rss } from "#components/rss";
import { Spotify } from "#components/spotify.js";
import { YouTube, youtubeChannelUrl } from "#components/youtube";

export function Nav() {
  return (
    <header className="mast">
      <nav className="wrap">
        <a href="/" className="brand" aria-label="The Bikeshed Pod home">
          <Logo attributes={{ "aria-hidden": "true" }} />
        </a>
        <a href="/episodes">Episodes</a>
        <a href="/about">About</a>
        <a href="/search" aria-label="Search">
          <Search /> <span>Search</span>
        </a>
        <div className="services">
          <Anchor href="https://open.spotify.com/show/7njrdM3LvNPnqSftswTkjn?si=5cc424416eaa4b35">
            <Spotify className="w-6 h-6" />{" "}
            <span className="sr-only">Find us on Spotify</span>
          </Anchor>
          <Anchor href="https://podcasts.apple.com/us/podcast/the-bikeshed-pod/id1802688284">
            <ApplePodcasts className="w-6 h-6" />{" "}
            <span className="sr-only">Find us on Apple Podcasts</span>
          </Anchor>
          <Anchor href={youtubeChannelUrl}>
            <YouTube className="w-6 h-6" />
            <span className="sr-only">Find us on YouTube</span>
          </Anchor>
          <Anchor href="/rss.xml" target="_blank" rel="noreferrer">
            <Rss className="w-6 h-6" />{" "}
            <span className="sr-only">Follow our RSS feed</span>
          </Anchor>
        </div>
      </nav>
    </header>
  );
}
