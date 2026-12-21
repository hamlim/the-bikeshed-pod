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
export const Github = icon(icons.Github);
export const Globe = icon(icons.Globe);
export const Mic2 = icon(icons.Mic2);
export const Twitter = icon(icons.Twitter);
export const ArrowUpRight = icon(icons.ArrowUpRight);
export const PlayCircle = icon(icons.PlayCircle);
export const Disc3 = icon(icons.Disc3);
export const Rss = icon(icons.Rss);
export const Search = icon(icons.Search);
export const Share = icon(icons.Share);
export const Heart = icon(icons.Heart);
export const MessageCircle = icon(icons.MessageCircle);
export const Repeat = icon(icons.Repeat2);
export const Quote = icon(icons.Quote);
export const LinkIcon = icon(icons.Link);
