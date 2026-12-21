// Behavior for every page: the paint tins, the player, and "Surprise me".
import type { Track } from "./utils/episodes";

function find<T extends Element>(
  selector: string,
  parent: Element | Document = document,
) {
  return parent.querySelector<T>(selector);
}

// Paint

let shed = find<SVGElement>(".shed");
let tins = [...document.querySelectorAll<HTMLButtonElement>("[data-paint-id]")];

function showPaint(tin: HTMLButtonElement) {
  for (let other of tins) {
    other.setAttribute("aria-pressed", String(other === tin));
  }
  let name = find(".tins-verdict strong");
  let objection = find(".tins-verdict span");
  if (name && objection) {
    name.textContent = `${tin.ariaLabel}.`;
    objection.textContent = tin.dataset.objection ?? "";
  }
}

for (let tin of tins) {
  let id = tin.dataset.paintId ?? "";
  // An inline script in `_root.tsx` has already applied a saved paint.
  if (id === document.documentElement.dataset.paint) {
    showPaint(tin);
  }
  tin.addEventListener("click", () => {
    if (!shed || tin.getAttribute("aria-pressed") === "true") {
      return;
    }
    let old = shed.querySelectorAll<SVGElement>(".shed-old rect");
    shed.querySelectorAll(".shed-coat rect").forEach((board, i) => {
      old[i]?.style.setProperty("fill", getComputedStyle(board).fill);
    });
    document.documentElement.dataset.paint = id;
    try {
      localStorage.setItem("paint", id);
    } catch {
      // Storage can be blocked. The choice then lasts until the next page.
    }
    showPaint(tin);
    // Restart the animation, also when the last one has not finished.
    shed.classList.remove("shed-painting");
    shed.getBoundingClientRect();
    shed.classList.add("shed-painting");
  });
}

// Player

type Saved = { track: Track; time: number; speed: number; playing: boolean };

let storageKey = "player";
let speeds = [1, 1.25, 1.5, 1.75, 2];
let bar = find<HTMLElement>("#player");

function formatTime(time: number) {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = String(Math.floor(time % 60)).padStart(2, "0");
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}`
    : `${minutes}:${seconds}`;
}

function startPlayer(bar: HTMLElement) {
  let audio = new Audio();
  audio.preload = "none";
  let track: Track | null = null;
  let speed = 1;
  let failed = false;

  let barButton = find<HTMLButtonElement>(".play-button", bar)!;
  let titleLink = find<HTMLAnchorElement>(".player-title a", bar)!;
  let message = find<HTMLElement>(".player-title span", bar)!;
  let time = find<HTMLElement>("[data-time]", bar)!;
  let duration = find<HTMLElement>("[data-duration]", bar)!;
  let range = find<HTMLInputElement>("input", bar)!;
  let speedButton = find<HTMLButtonElement>("[data-speed]", bar)!;

  // The page has links to the audio files, for when JavaScript is off.
  let buttons = [
    ...document.querySelectorAll<HTMLAnchorElement>("a[data-track]"),
  ].map((link) => {
    let button = document.createElement("button");
    button.type = "button";
    button.className = link.className;
    button.innerHTML = link.innerHTML;
    link.replaceWith(button);
    let target = JSON.parse(link.dataset.track ?? "") as Track;
    let label = find<HTMLElement>("span", button);
    button.addEventListener("click", () => toggle(target));
    return { button, target, label, text: label?.textContent ?? "" };
  });

  function showButton(button: HTMLElement, title: string, playing: boolean) {
    button.toggleAttribute("data-playing", playing);
    button.setAttribute("aria-label", `${playing ? "Pause" : "Play"} ${title}`);
  }

  function showTime() {
    let now = audio.currentTime;
    time.textContent = formatTime(now);
    range.value = String(now);
    range.setAttribute(
      "aria-valuetext",
      `${formatTime(now)} of ${formatTime(track?.duration ?? 0)}`,
    );
  }

  function show() {
    let playing = track !== null && !audio.paused;
    bar.hidden = !track;
    shed?.classList.toggle("shed-riding", playing);
    for (let { button, target, label, text } of buttons) {
      let isPlaying = playing && target.episodeId === track?.episodeId;
      showButton(button, target.title, isPlaying);
      if (label) {
        label.textContent = isPlaying ? "Pause" : text;
      }
    }
    if (!track) {
      return;
    }
    showButton(barButton, track.title, playing);
    titleLink.hidden = failed;
    titleLink.href = track.href;
    titleLink.textContent = track.title;
    message.textContent = failed
      ? "This episode did not load. Check your connection, then press play."
      : "";
    duration.textContent = formatTime(track.duration);
    range.max = String(track.duration);
    speedButton.textContent = `${speed}x`;
    speedButton.setAttribute("aria-label", `Playback speed ${speed}x`);
    showTime();
  }

  function load(next: Track, startAt = 0) {
    track = next;
    audio.src = next.audioURL;
    audio.currentTime = startAt;
    audio.defaultPlaybackRate = speed;
    audio.playbackRate = speed;
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: next.title,
        artist: "The Bikeshed Podcast",
        artwork: [{ src: "/cover-2026.png", sizes: "1400x1400" }],
      });
    }
  }

  function play() {
    audio.play().catch((error: unknown) => {
      let name = error instanceof DOMException ? error.name : "";
      // A new source interrupts `play()`, and a browser can refuse to continue
      // after a page change. The episode did load, so show no message.
      if (name !== "AbortError" && name !== "NotAllowedError") {
        failed = true;
      }
      show();
    });
  }

  function toggle(target: Track) {
    if (track?.episodeId === target.episodeId && !failed) {
      if (audio.paused) {
        play();
      } else {
        audio.pause();
      }
      return;
    }
    // Try a failed episode again from the point where it stopped.
    let isRetry = track?.episodeId === target.episodeId;
    let startAt = isRetry ? audio.currentTime : 0;
    failed = false;
    load(target, startAt);
    play();
    show();
  }

  function seek(next: number) {
    if (track) {
      audio.currentTime = Math.min(Math.max(next, 0), track.duration);
      showTime();
    }
  }

  function save() {
    try {
      if (track) {
        let saved: Saved = {
          track,
          time: audio.currentTime,
          speed,
          playing: !audio.paused,
        };
        sessionStorage.setItem(storageKey, JSON.stringify(saved));
      } else {
        sessionStorage.removeItem(storageKey);
      }
    } catch {
      // Storage can be blocked. Playback then stops at a page change.
    }
  }

  function restore() {
    try {
      let saved = JSON.parse(
        sessionStorage.getItem(storageKey) ?? "null",
      ) as Saved | null;
      if (saved) {
        speed = saved.speed;
        load(saved.track, saved.time);
        if (saved.playing) {
          play();
        }
      } else {
        track = null;
      }
    } catch {
      track = null;
    }
    show();
  }

  audio.addEventListener("play", show);
  audio.addEventListener("pause", show);
  audio.addEventListener("ended", show);
  audio.addEventListener("timeupdate", showTime);
  barButton.addEventListener("click", () => track && toggle(track));
  range.addEventListener("input", () => seek(Number(range.value)));
  for (let button of bar.querySelectorAll<HTMLElement>("[data-skip]")) {
    button.addEventListener("click", () =>
      seek(audio.currentTime + Number(button.dataset.skip)),
    );
  }
  speedButton.addEventListener("click", () => {
    speed = speeds[(speeds.indexOf(speed) + 1) % speeds.length] ?? 1;
    audio.defaultPlaybackRate = speed;
    audio.playbackRate = speed;
    show();
  });
  find("[data-close]", bar)?.addEventListener("click", () => {
    audio.pause();
    track = null;
    show();
  });

  // Continue on the next page from the same point.
  window.addEventListener("pagehide", () => {
    save();
    audio.pause();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      restore();
    }
  });
  restore();
}

if (bar) {
  startPlayer(bar);
}

// Surprise me

let shuffle = find<HTMLButtonElement>("#shuffle");
shuffle?.addEventListener("click", () => {
  let paths = JSON.parse(shuffle.dataset.paths ?? "[]") as Array<string>;
  let path = paths[Math.floor(Math.random() * paths.length)];
  if (path) {
    location.assign(path);
  }
});
