import type { Child } from "hono/jsx";

import { Pause, Play, RotateCcw, RotateCw, X } from "#components/icons";
import type { Track } from "#utils/episodes";

function PlayIcons() {
  return (
    <>
      <Play className="icon-play" />
      <Pause className="icon-pause" />
    </>
  );
}

/** A link to the audio file. `src/site.ts` turns it into a play button. */
export function PlayButton({
  track,
  children,
}: {
  track: Track;
  /** Visible label. Without it, the button shows only an icon. */
  children?: Child;
}) {
  return (
    <a
      className={children ? "play-button" : "play-button play-button-icon"}
      href={track.audioURL}
      aria-label={`Play ${track.title}`}
      data-track={JSON.stringify(track)}
    >
      <PlayIcons />
      {children ? <span>{children}</span> : null}
    </a>
  );
}

/** Hidden until `src/site.ts` has something to play. */
export function PlayerBar() {
  return (
    <section id="player" className="player" aria-label="Audio player" hidden>
      <button type="button" className="play-button play-button-icon">
        <PlayIcons />
      </button>
      <div className="player-main">
        <p className="player-title" aria-live="polite">
          <a href="/episodes" />
          <span />
        </p>
        <div className="player-seek">
          <span data-time>0:00</span>
          <input
            type="range"
            aria-label="Position"
            min="0"
            step="1"
            value="0"
          />
          <span data-duration />
        </div>
      </div>
      <div className="player-controls">
        <button
          type="button"
          className="player-skip"
          aria-label="Go back 15 seconds"
          data-skip="-15"
        >
          <RotateCcw />
        </button>
        <button
          type="button"
          className="player-skip"
          aria-label="Skip forward 30 seconds"
          data-skip="30"
        >
          <RotateCw />
        </button>
        <button type="button" data-speed>
          1x
        </button>
        <button type="button" aria-label="Close player" data-close>
          <X />
        </button>
      </div>
    </section>
  );
}
