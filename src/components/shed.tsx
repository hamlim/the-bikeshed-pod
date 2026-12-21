import type { Child } from "hono/jsx";

import {
  BOARD_COUNT,
  allShedPaints,
  boardColors,
  compromise,
  shedPaints,
} from "../paints";
import type { ShedPaint } from "../paints";
import { BlockGlyph } from "./blocks";

let defaultPaint = shedPaints[0] as ShedPaint;
let wallLeft = 80;
let boardWidth = 105;
let boards = Array.from({ length: BOARD_COUNT }, (_, i) => i);

function ShedDrawing() {
  return (
    <svg className="shed" viewBox="0 0 1000 620" aria-hidden="true">
      <clipPath id="shed-wall">
        <path d="M80 620V190L500 24L920 190V620Z" />
      </clipPath>
      <g style="clip-path:url(#shed-wall)">
        {/* `src/site.ts` moves the old color to the first layer, then paints
            the new color over it. */}
        {["shed-old", "shed-coat"].map((layer) => (
          <g className={layer}>
            {boards.map((i) => (
              <rect
                x={wallLeft + i * boardWidth}
                y="0"
                width={boardWidth + 0.5}
                height="620"
                style={`fill:var(--board-${i});animation-delay:${i * 70}ms`}
              />
            ))}
          </g>
        ))}
        {boards.slice(1).map((i) => (
          <path
            d={`M${wallLeft + i * boardWidth} 0V620`}
            className="shed-gap"
          />
        ))}
      </g>
      <g className="shed-letters">
        {[..."BIKESHED"].map((char, i) => (
          <BlockGlyph
            char={char}
            x={wallLeft + 14 + (i % 4) * boardWidth * 2}
            y={i < 4 ? 222 : 410}
            width={182}
            height={174}
          />
        ))}
      </g>
      <g className="shed-wheel">
        <circle cx="500" cy="134" r="44" />
        {[0, 45, 90, 135].map((angle) => (
          <path d="M500 90V178" transform={`rotate(${angle} 500 134)`} />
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
export function Shed({ children }: { children: Child }) {
  return (
    <section className="hero">
      <h1 className="sr-only">The Bikeshed Podcast</h1>
      <div className="hero-stage">
        <ShedDrawing />
        <Bike />
      </div>
      <div className="hero-ground">
        <fieldset className="tins">
          <legend>What color should we paint the shed?</legend>
          <div className="tins-row">
            {allShedPaints.map((paint) => (
              <button
                type="button"
                className="tin"
                aria-label={paint.name}
                title={paint.name}
                aria-pressed={paint === defaultPaint ? "true" : "false"}
                data-paint-id={paint.id}
                data-objection={paint.objection}
              >
                <PaintTin paint={paint} />
              </button>
            ))}
          </div>
          <p className="tins-verdict" aria-live="polite">
            <strong>{defaultPaint.name}.</strong>{" "}
            <span>{defaultPaint.objection}</span>
          </p>
        </fieldset>
        {children}
      </div>
    </section>
  );
}
