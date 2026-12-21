import type { AppBskyFeedDefs } from "@atcute/bluesky";
import { Comment, PostSummary } from "@hamstack/bluesky-comments";
import { BlueskyPostEmbed } from "@hamstack/bluesky-embed-rsc";
import type { Child } from "hono/jsx";

import { Anchor } from "./anchor";

async function getThread(url: string) {
  const [, , handle, , key] = new URL(url).pathname.split("/");
  const params = new URLSearchParams({
    uri: `at://${handle}/app.bsky.feed.post/${key}`,
    depth: "6",
    parentHeight: "0",
  });
  const response = await fetch(
    `https://public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?${params}`,
  );
  if (!response.ok) return null;
  const { thread } = await response.json<{
    thread: AppBskyFeedDefs.ThreadViewPost;
  }>();
  return thread;
}

export async function Discussion({ url }: { url: string }) {
  const fallback = <Anchor href={url}>View the thread on Bluesky</Anchor>;
  const [post, thread] = await Promise.all([
    BlueskyPostEmbed({ src: url, children: null }).catch(() => null),
    getThread(url).catch(() => null),
  ]);
  const replies = (thread?.replies ?? [])
    .filter((reply) => "post" in reply)
    .sort((a, b) => (b.post.likeCount ?? 0) - (a.post.likeCount ?? 0));
  // Wrangler aliases the packages' React JSX runtime to Hono.
  const comments = replies.map((comment) => Comment({ comment }) as Child);
  return (
    <>
      {(post as Child) || fallback}
      {thread?.post && (
        <div className="rounded-xl border bg-gray-50 p-4 dark:bg-gray-900">
          {PostSummary({ postUrl: url, post: thread.post }) as Child}
          {comments.length > 0 && (
            <div className="mt-2 flex flex-col gap-2 border-t pt-2">
              {comments.slice(0, 5)}
              {comments.length > 5 && (
                <details>
                  <summary className="cursor-pointer text-sm underline">
                    Show more comments
                  </summary>
                  {comments.slice(5)}
                </details>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
