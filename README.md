# The Bikeshed Podcast

[Hono](https://hono.dev/docs/guides/jsx) renders the pages on Cloudflare Workers.
The recap chart uses a Hono client component. With JavaScript off, the chart
links use the `episode` query parameter.

`src/paints.ts` holds the shed colors, their names, and the objections.
`src/site.ts` adds the paint tins and the audio player to each page. With
JavaScript off, the play buttons link to the audio files.

For episodes with a Bluesky post, the Worker streams the page first and then
sends the post and replies as HTML. Hono uses a small inline script to replace
the thread link. The link stays available if JavaScript is off.

Wrangler maps React imports in the Bluesky packages to Hono JSX. The Bun patch
uses HTML links and video controls in the post. Only a video loads `video.js`,
which imports `hls.js` if the browser needs it.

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
