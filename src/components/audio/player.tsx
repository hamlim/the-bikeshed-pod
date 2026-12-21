"use client";

import { Pause, Play, RotateCcw, RotateCw, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type Track = {
  episodeId: string;
  title: string;
  audioURL: string;
  captionURL: string;
  duration: number;
  href: string;
};

type PlayerState = {
  track: Track | null;
  playing: boolean;
  failed: boolean;
};

// The state lives outside React, so that every play button on the page and the
// player bar share one audio element, and audio continues between pages.
let initialState: PlayerState = { track: null, playing: false, failed: false };
let state = initialState;
let listeners = new Set<() => void>();
let audio: HTMLAudioElement | null = null;

function update(next: Partial<PlayerState>) {
  state = { ...state, ...next };
  for (let listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePlayer(): PlayerState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => initialState,
  );
}

function toggle(track: Track) {
  if (!audio) {
    return;
  }
  let isCurrent = state.track?.episodeId === track.episodeId;
  if (isCurrent && !audio.paused) {
    audio.pause();
    return;
  }
  if (!isCurrent || state.failed) {
    audio.src = track.audioURL;
  }
  update({ track, failed: false });
  audio.play().catch((error: unknown) => {
    // A new source or a pause interrupts `play()`. That is not a failure.
    if (error instanceof DOMException && error.name === "AbortError") {
      return;
    }
    update({ playing: false, failed: true });
  });
}

function close() {
  audio?.pause();
  audio?.removeAttribute("src");
  audio?.load();
  update(initialState);
}

function formatTime(time: number) {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return hours > 0
    ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds}`
    : `${minutes}:${seconds}`;
}

export function PlayButton({
  track,
  children,
  className = "",
}: {
  track: Track;
  /** Visible label. Without it, the button shows only an icon. */
  children?: React.ReactNode;
  className?: string;
}) {
  let { track: current, playing } = usePlayer();
  let isPlaying = playing && current?.episodeId === track.episodeId;
  let Icon = isPlaying ? Pause : Play;

  return (
    <button
      type="button"
      className={`play-button ${children ? "" : "play-button-icon"} ${className}`}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${track.title}`}
      onClick={() => toggle(track)}
    >
      <Icon fill="currentColor" aria-hidden="true" />
      {children ? <span>{isPlaying ? "Pause" : children}</span> : null}
    </button>
  );
}

let speeds = [1, 1.25, 1.5, 1.75, 2];

export function PlayerBar() {
  let { track, playing, failed } = usePlayer();
  let audioRef = useRef<HTMLAudioElement>(null);
  let [time, setTime] = useState(0);
  let [speed, setSpeed] = useState(1);

  useEffect(() => {
    audio = audioRef.current;
    return () => {
      audio = null;
    };
  }, []);

  useEffect(() => {
    if (!track || !("mediaSession" in navigator)) {
      return;
    }
    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: "The Bikeshed Podcast",
      artwork: [{ src: "/cover-2026.png", sizes: "1400x1400" }],
    });
  }, [track]);

  function seek(next: number) {
    if (audioRef.current && track) {
      let clamped = Math.min(Math.max(next, 0), track.duration);
      audioRef.current.currentTime = clamped;
      setTime(clamped);
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        onPlay={(event) => {
          event.currentTarget.playbackRate = speed;
          update({ playing: true });
        }}
        onPause={() => update({ playing: false })}
        onEnded={() => update({ playing: false })}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onEmptied={() => setTime(0)}
      >
        {track?.captionURL ? (
          <track kind="captions" src={track.captionURL} />
        ) : null}
      </audio>
      {track ? (
        <section className="player" aria-label="Audio player">
          <PlayButton track={track} />
          <div className="player-main">
            <p className="player-title" aria-live="polite">
              {failed ? (
                "This episode did not load. Check your connection, then press play."
              ) : (
                <a href={track.href}>{track.title}</a>
              )}
            </p>
            <div className="player-seek">
              <span>{formatTime(time)}</span>
              <input
                type="range"
                aria-label="Position"
                aria-valuetext={`${formatTime(time)} of ${formatTime(track.duration)}`}
                min={0}
                max={track.duration}
                step={1}
                value={time}
                onChange={(event) => seek(Number(event.target.value))}
              />
              <span>{formatTime(track.duration)}</span>
            </div>
          </div>
          <div className="player-controls">
            <button
              type="button"
              className="player-skip"
              aria-label="Go back 15 seconds"
              onClick={() => seek(time - 15)}
            >
              <RotateCcw aria-hidden="true" />
            </button>
            <button
              type="button"
              className="player-skip"
              aria-label="Skip forward 30 seconds"
              onClick={() => seek(time + 30)}
            >
              <RotateCw aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Playback speed ${speed}x`}
              onClick={() => {
                let next =
                  speeds[(speeds.indexOf(speed) + 1) % speeds.length] ?? 1;
                setSpeed(next);
                if (audioRef.current) {
                  audioRef.current.playbackRate = next;
                }
              }}
            >
              {speed}x
            </button>
            <button type="button" aria-label="Close player" onClick={close}>
              <X aria-hidden="true" />
            </button>
          </div>
          <span className="sr-only">{playing ? "Playing" : "Paused"}</span>
        </section>
      ) : null}
    </>
  );
}
