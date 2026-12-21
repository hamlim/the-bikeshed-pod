"use client";

import { useState, useSyncExternalStore } from "react";

import {
  BOARD_COUNT,
  allShedPaints,
  boardColors,
  compromise,
  shedPaints,
} from "../paints";
import type { ShedPaint } from "../paints";
import { usePlayer } from "./audio/player";
import { BlockGlyph } from "./blocks";

let defaultPaint = shedPaints[0] as ShedPaint;
let listeners = new Set<() => void>();

// An inline script in `_root.tsx` sets this attribute before the first paint.
function readPaint(): ShedPaint {
  let id = document.documentElement.dataset.paint;
  return allShedPaints.find((paint) => paint.id === id) ?? defaultPaint;
}

function applyPaint(paint: ShedPaint) {
  document.documentElement.dataset.paint = paint.id;
  try {
    localStorage.setItem("paint", paint.id);
  } catch {
    // Storage can be blocked. The choice then lasts until the next page load.
  }
  for (let listener of listeners) {
    listener();
  }
}

function usePaint() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    readPaint,
    () => defaultPaint,
  );
}

let wallLeft = 80;
let boardWidth = 105;
let boards = Array.from({ length: BOARD_COUNT }, (_, i) => i);

function ShedDrawing({
  previous,
  coat,
}: {
  previous: ShedPaint | null;
  coat: number;
}) {
  let { playing } = usePlayer();
  let previousColors = previous ? boardColors(previous) : null;

  return (
    <svg className="shed" viewBox="0 0 1000 620" aria-hidden="true">
      <clipPath id="shed-wall">
        <path d="M80 620V190L500 24L920 190V620Z" />
      </clipPath>
      <g clipPath="url(#shed-wall)">
        {boards.map((i) => {
          let x = wallLeft + i * boardWidth;
          let box = { x, y: 0, width: boardWidth + 0.5, height: 620 };
          return (
            <g key={i}>
              {previousColors ? (
                <rect {...box} fill={previousColors[i]} />
              ) : null}
              <rect
                // A new key restarts the painting animation.
                key={coat}
                {...box}
                className={previousColors ? "shed-coat" : undefined}
                style={{
                  fill: `var(--board-${i})`,
                  animationDelay: `${i * 70}ms`,
                }}
              />
            </g>
          );
        })}
        {boards.slice(1).map((i) => (
          <path
            key={i}
            d={`M${wallLeft + i * boardWidth} 0V620`}
            className="shed-gap"
          />
        ))}
      </g>
      <g className="shed-letters">
        {[..."BIKESHED"].map((char, i) => (
          <BlockGlyph
            key={i}
            char={char}
            x={wallLeft + 14 + (i % 4) * boardWidth * 2}
            y={i < 4 ? 222 : 410}
            width={182}
            height={174}
          />
        ))}
      </g>
      <g className={playing ? "shed-wheel shed-wheel-on" : "shed-wheel"}>
        <circle cx="500" cy="134" r="44" />
        {[0, 45, 90, 135].map((angle) => (
          <path
            key={angle}
            d="M500 90V178"
            transform={`rotate(${angle} 500 134)`}
          />
        ))}
      </g>
      <path className="shed-roof" d="M24 217L500 28L976 217" />
    </svg>
  );
}

function Bike() {
  return (
    <svg className="shed-bike" viewBox="0 0 330 200" aria-hidden="true">
      <circle cx="66" cy="134" r="58" />
      <circle cx="264" cy="134" r="58" />
      <path d="M66 134L118 62H222L150 134ZM150 134L104 40M264 134L214 36M84 38H126M214 36H250Q262 38 258 54" />
    </svg>
  );
}

function PaintTin({ paint }: { paint: ShedPaint }) {
  let isCompromise = paint.id === compromise.id;
  return (
    <svg viewBox="0 0 64 72" aria-hidden="true">
      <path className="tin-handle" d="M8 16C8 -4 56 -4 56 16" />
      <path className="tin-body" d="M6 14V60C6 74 58 74 58 60V14Z" />
      {isCompromise ? (
        boardColors(paint).map((color, i) => (
          <path
            key={color}
            fill={color}
            d={`M${6 + i * 6.5} 27H${12.6 + i * 6.5}V56H${6 + i * 6.5}Z`}
          />
        ))
      ) : (
        <path
          fill={paint.wall}
          d="M6 25C6 35 58 35 58 25V54C58 64 6 64 6 54Z"
        />
      )}
      <ellipse className="tin-rim" cx="32" cy="14" rx="26" ry="9" />
      <ellipse
        cx="32"
        cy="14"
        rx="21"
        ry="6"
        fill={isCompromise ? "#8B7F6B" : paint.wall}
      />
    </svg>
  );
}

/** The hero: a shed that the visitor can paint. The whole site follows. */
export function Shed({ children }: { children: React.ReactNode }) {
  let paint = usePaint();
  let [previous, setPrevious] = useState<ShedPaint | null>(null);
  let [coat, setCoat] = useState(0);

  return (
    <section className="hero">
      <h1 className="sr-only">The Bikeshed Podcast</h1>
      <div className="hero-stage">
        <ShedDrawing previous={previous} coat={coat} />
        <Bike />
      </div>
      <div className="hero-ground">
        <fieldset className="tins">
          <legend>What color should we paint the shed?</legend>
          <div className="tins-row">
            {allShedPaints.map((option) => (
              <button
                key={option.id}
                type="button"
                className="tin"
                aria-label={option.name}
                title={option.name}
                aria-pressed={option.id === paint.id}
                onClick={() => {
                  if (option.id === paint.id) {
                    return;
                  }
                  setPrevious(paint);
                  setCoat(coat + 1);
                  applyPaint(option);
                }}
              >
                <PaintTin paint={option} />
              </button>
            ))}
          </div>
          <p className="tins-verdict" aria-live="polite">
            <strong>{paint.name}.</strong> {paint.objection}
          </p>
        </fieldset>
        {children}
      </div>
    </section>
  );
}
