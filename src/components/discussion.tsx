/** @jsxImportSource hono/jsx/dom */
import { render } from "hono/jsx/dom";

type Thread = {
  // Blocked and deleted posts have no post object.
  post?: {
    uri: string;
    author: { handle: string; displayName?: string };
    record: { text: string };
    likeCount: number;
  };
  replies?: Thread[];
};

function Post({ thread }: { thread: Thread }) {
  const { post, replies } = thread;
  if (!post) return null;
  const { author, record, uri } = post;
  const url = `https://bsky.app/profile/${author.handle}/post/${uri.split("/").at(-1)}`;
  return (
    <article className="space-y-2 break-words">
      <a href={url} target="_blank" rel="noopener" className="hover:underline">
        <strong>{author.displayName || author.handle}</strong>{" "}
        <span className="text-sm text-muted-foreground">@{author.handle}</span>
      </a>
      <p className="whitespace-pre-wrap">{record.text}</p>
      <p className="text-sm text-muted-foreground">
        {post.likeCount} {post.likeCount === 1 ? "like" : "likes"}
      </p>
      {replies?.length ? (
        <div className="space-y-4 border-l-2 pl-3 pt-2 text-sm">
          {replies.map((reply) => (
            <Post thread={reply} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

async function loadDiscussion(root: HTMLElement, postUrl: string) {
  root.textContent = "Loading discussion…";
  try {
    const [, , handle, , key] = new URL(postUrl).pathname.split("/");
    const params = new URLSearchParams({
      uri: `at://${handle}/app.bsky.feed.post/${key}`,
      depth: "6",
      parentHeight: "0",
    });
    const response = await fetch(
      `https://public.api.bsky.app/xrpc/app.bsky.feed.getPostThread?${params}`,
    );
    if (!response.ok) throw new Error("Could not load thread");
    const { thread }: { thread: Thread } = await response.json();
    if (!thread.post) throw new Error("Post unavailable");
    render(<Post thread={thread} />, root);
  } catch {
    root.textContent = "Could not load the discussion.";
  }
}

const root = document.getElementById("discussion");
if (root?.dataset.post) loadDiscussion(root, root.dataset.post);
