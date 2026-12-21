import type { Child } from "hono/jsx";

import { Footer } from "../footer";
import { Nav } from "../nav";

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
    <html lang="en" className="h-full">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image"
          content="https://bikeshedpod.com/bikeshed-metadata-lm.png"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:image"
          content="https://bikeshedpod.com/bikeshed-metadata-lm.png"
        />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <script defer src="/shed.js"></script>
        <link rel="stylesheet" href="/styles.css" />
        {head}
      </head>
      <body className="h-full flex flex-col">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
