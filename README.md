# The Bikeshed Podcast

[Hono](https://hono.dev/docs/guides/jsx) renders the pages on Cloudflare Workers.
The browser uses standard links, forms, and audio controls. The recap chart and
Bluesky discussion use Hono client components. On episodes with a post URL,
the browser requests the post and replies from the public Bluesky API. If JavaScript is off, the chart links use the
`episode` query parameter to select a bar.

## Development

Run `bun install` and `bun run dev`. Open the local URL that Wrangler shows.
Run `bun run build` to generate the episode data, RSS feed, and CSS and to
check the Worker bundle without deploying it.

## Add an episode

Run `bun run new 41 "Episode Title"` with the episode number and title.
Edit the frontmatter and show notes in the new MDX file. Run `bun run prebuild`
to update the metadata and feed. Check the page at `/episodes/<number>/<slug>`.

The build renders the show notes with Hono JSX. The RSS generator uses React
at build time. The Worker uses [Orama](https://docs.orama.com/open-source)
to search the episode metadata and show notes at `/search?query=...`.
