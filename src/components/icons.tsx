import { jsx } from "hono/jsx";
import * as icons from "lucide";

function icon(nodes: icons.IconNode) {
  return (props: { className?: string }) => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {nodes.map(([tag, attrs]) => jsx(tag, attrs))}
    </svg>
  );
}
export const ChevronLeft = icon(icons.ChevronLeft);
export const ChevronRight = icon(icons.ChevronRight);
export const ArrowUpRight = icon(icons.ArrowUpRight);
export const PlayCircle = icon(icons.PlayCircle);
export const Shuffle = icon(icons.Shuffle);
export const Pause = icon(icons.Pause);
export const Play = icon(icons.Play);
export const RotateCcw = icon(icons.RotateCcw);
export const RotateCw = icon(icons.RotateCw);
export const X = icon(icons.X);
