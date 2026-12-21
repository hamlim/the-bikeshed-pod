import { Hono } from "hono";
import { raw } from "hono/html";
import { jsxRenderer } from "hono/jsx-renderer";
import { trimTrailingSlash } from "hono/trailing-slash";

import episodes from "#episode-metadata";

import { EpisodeContainer } from "./components/episode-container";
import { EpisodeMeta } from "./components/episode-meta";
import content from "./episode-content.json";
import Home from "./pages";
import Recap from "./pages/2026-recap";
import Root from "./pages/_root";
import About from "./pages/about";
import Episodes from "./pages/episodes";
import Search from "./pages/search";

const app = new Hono();
app.use(
  jsxRenderer(undefined, (c) => ({
    stream: c.req.path.startsWith("/episodes/")
      ? { "Content-Type": "text/html; charset=UTF-8" }
      : false,
  })),
);
app.use(trimTrailingSlash());
app.use(async (c, next) => {
  const visitor = c.req.header("cf-visitor");
  const http = visitor
    ? /"scheme"\s*:\s*"http"/.test(visitor)
    : c.req.header("x-forwarded-proto") === "http";
  if (http) {
    const url = new URL(c.req.url);
    url.protocol = "https:";
    return c.redirect(url.href, 301);
  }
  await next();
});
const canonical = (path: string) => `https://bikeshedpod.com${path}`;
app.get("/", (c) =>
  c.render(
    <Root url={canonical("/")} title="The Bikeshed Pod">
      <Home />
    </Root>,
  ),
);
app.get("/about", (c) =>
  c.render(
    <Root url={canonical("/about")} title="About The Bikeshed Pod">
      <About />
    </Root>,
  ),
);
app.get("/episodes", (c) =>
  c.render(
    <Root url={canonical("/episodes")} title="The Bikeshed Pod - All Episodes">
      <Episodes />
    </Root>,
  ),
);
app.get("/search", (c) =>
  c.render(
    <Root url={canonical("/search")} title="Search The Bikeshed Pod Episodes">
      <Search query={c.req.query("query") ?? ""} />
    </Root>,
  ),
);
app.get("/2026-recap", (c) =>
  c.render(
    <Root
      url={canonical("/2026-recap")}
      title="2026 Recap · The Bikeshed Pod"
      description="A year of The Bikeshed Pod in episodes, predictions and mentions of AI. Explore the chart and hear the original predictions."
    >
      <Recap episode={c.req.query("episode") ?? ""} />
    </Root>,
  ),
);
app.get("/episodes/:id/:slug", (c) => {
  const { id, slug } = c.req.param();
  const episode = episodes.find(
    (e) => e.episodeId.toLowerCase() === id && e.slug === slug,
  );
  if (!episode) return c.notFound();
  const page = content[episode.episodeId as keyof typeof content];
  const url = canonical(c.req.path);
  return c.render(
    <Root
      url={url}
      title={`Bikeshed Podcast - ${episode.episodeId} ${episode.title}`}
      description={episode.shortDescription}
      head={<EpisodeMeta frontmatter={episode} />}
    >
      <EpisodeContainer
        frontmatter={episode}
        url={url}
        discussion={page.blueskyPostUri}
      >
        {raw(page.html)}
      </EpisodeContainer>
    </Root>,
  );
});
export default app;
