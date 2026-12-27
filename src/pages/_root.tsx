import type { Child } from "hono/jsx";

import { PlayerBar } from "#components/player";

import { Footer } from "../footer";
import { Nav } from "../nav";
import { paintCSS } from "../paints";

// Runs before the first paint, so that the saved color does not flash. This is
// a string because the Worker bundler can rename things inside a function.
let themeScript = `(() => {
  let root = document.documentElement;
  let dark = matchMedia("(prefers-color-scheme: dark)");
  let setTheme = () => root.classList.toggle("dark", dark.matches);
  root.classList.add("js");
  setTheme();
  dark.addEventListener("change", setTheme);
  try {
    let paint = localStorage.getItem("paint");
    if (paint) root.dataset.paint = paint;
  } catch {}
})()`;

export default function Root({
  children,
  title,
  description = "Where developers debate the small stuff that matters",
  url,
  head,
}: {
  children: Child;
  title: string;
  description?: string;
  url: string;
  head?: Child;
}) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image"
          content="https://bikeshedpod.com/social-card-2026.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:image"
          content="https://bikeshedpod.com/social-card-2026.png"
        />
        <link rel="icon" type="image/svg+xml" href="/icon-2026.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-2026.png" />
        <style dangerouslySetInnerHTML={{ __html: paintCSS }} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="module" src="/site.js"></script>
        <link rel="stylesheet" href="/styles.css" />
        {head}
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Nav />
        <div id="content" tabindex={-1}>
          {children}
        </div>
        <Footer />
        <PlayerBar />
      </body>
    </html>
  );
}
