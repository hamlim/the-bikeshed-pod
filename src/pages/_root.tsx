import type { ReactNode } from "react";

import "../styles.css";
import { PlayerBar } from "#components/audio/player";

import { Footer } from "../footer";
import { Nav } from "../nav";
import { paintCSS } from "../paints";

// Runs before the first paint, so that the saved color does not flash.
function themeCheck() {
  let root = document.documentElement;
  let prefersDarkModeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  let setTheme = () => {
    root.classList.toggle("dark", prefersDarkModeQuery.matches);
    root.classList.toggle("light", !prefersDarkModeQuery.matches);
  };
  setTheme();
  prefersDarkModeQuery.addEventListener("change", setTheme);
  try {
    let paint = localStorage.getItem("paint");
    if (paint) {
      root.dataset.paint = paint;
    }
  } catch {
    // Storage can be blocked. The default color is fine.
  }
}

export default function Root({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head suppressHydrationWarning>
        <style dangerouslySetInnerHTML={{ __html: paintCSS }} />
        <link rel="icon" type="image/svg+xml" href="/icon-2026.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon-2026.png" />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: `(${themeCheck.toString()})()` }}
        />
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Nav />
        <div id="content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <PlayerBar />
      </body>
    </html>
  );
}
