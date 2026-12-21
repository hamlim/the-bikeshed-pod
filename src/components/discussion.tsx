/** @jsxImportSource hono/jsx/dom */
import {
  CommentSection as Comments,
  type CommentOptions,
} from "@hamstack/bluesky-comments";
import { BlueskyPostEmbed } from "@hamstack/bluesky-embed-rsc";
import { render, type FC } from "hono/jsx/dom";

// The browser build resolves both packages' React imports to Hono JSX DOM.
const CommentSection = Comments as FC<CommentOptions>;

async function loadDiscussion(root: HTMLElement, src: string) {
  const post = await BlueskyPostEmbed({ src, children: null }).catch(
    () => null,
  );
  if (!post) return;

  render(
    <>
      {post}
      <div className="rounded-xl border bg-gray-50 p-4 dark:bg-gray-900">
        <CommentSection uri={src} />
      </div>
    </>,
    root,
  );
}

const root = document.getElementById("discussion");
if (root?.dataset.post) loadDiscussion(root, root.dataset.post);
