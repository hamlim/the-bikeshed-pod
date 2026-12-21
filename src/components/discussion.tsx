/** @jsxImportSource hono/jsx/dom */
import { render } from "hono/jsx/dom";

import { Heart, MessageCircle, Repeat, Quote, LinkIcon } from "./icons";

type Post = {
  uri: string;
  author: { handle: string; displayName?: string; avatar?: string };
  record: { text: string; createdAt: string };
  embed?: {
    external?: {
      uri: string;
      title: string;
      description: string;
      thumb?: string;
    };
  };
  likeCount: number;
  replyCount: number;
  repostCount: number;
  quoteCount: number;
};

type Thread = {
  // Blocked and deleted posts have no post object.
  post?: Post;
  replies?: Thread[];
};

const card = "rounded-xl border bg-gray-50 dark:bg-gray-900 p-4 space-y-2";
const external = { target: "_blank", rel: "noopener noreferrer" };

function Author({
  author,
  compact = false,
}: {
  author: Post["author"];
  compact?: boolean;
}) {
  return (
    <a
      href={`https://bsky.app/profile/${author.handle}`}
      {...external}
      className="flex items-center gap-2 hover:underline"
    >
      {author.avatar && (
        <img
          alt=""
          src={author.avatar}
          className={compact ? "size-4 rounded-full" : "size-12 rounded-full"}
        />
      )}
      <span>
        {compact ? (
          author.displayName || author.handle
        ) : (
          <strong className="block">
            {author.displayName || author.handle}
          </strong>
        )}{" "}
        <span className="text-slate-500 dark:text-slate-400">
          @{author.handle}
        </span>
      </span>
    </a>
  );
}

function Reactions({
  post,
  compact = false,
}: {
  post: Post;
  compact?: boolean;
}) {
  return (
    <div
      className={
        compact
          ? "flex gap-8 text-xs text-muted-foreground"
          : "flex justify-between text-slate-600 dark:text-slate-300"
      }
    >
      <span className="flex items-center gap-1">
        <MessageCircle className="size-4" />
        {post.replyCount}
        <span className="sr-only"> replies</span>
      </span>
      <span className="flex items-center gap-1">
        <Heart className="size-4" />
        {post.likeCount}
        <span className="sr-only"> likes</span>
      </span>
      <span className="flex items-center gap-1">
        <Repeat className="size-4" />
        {post.repostCount}
        <span className="sr-only"> reposts</span>
      </span>
      {!compact && (
        <span className="flex items-center gap-1">
          <Quote className="size-4" />
          {post.quoteCount}
          <span className="sr-only"> quotes</span>
        </span>
      )}
    </div>
  );
}

function Reply({ thread }: { thread: Thread }) {
  const { post, replies } = thread;
  if (!post) return null;
  return (
    <article className="space-y-2 py-3 text-sm">
      <Author author={post.author} compact />
      <a
        className="block whitespace-pre-wrap hover:underline"
        href={`https://bsky.app/profile/${post.author.handle}/post/${post.uri.split("/").at(-1)}`}
        {...external}
      >
        {post.record.text}
      </a>
      <Reactions post={post} compact />
      {replies?.length ? (
        <div className="border-l pl-3">
          {replies.map((reply) => (
            <Reply thread={reply} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

function Discussion({
  post,
  replies = [],
  url,
}: {
  post: Post;
  replies?: Thread[];
  url: string;
}) {
  const preview = post.embed?.external;
  return (
    <>
      <article className={card}>
        <Author author={post.author} />
        <p className="whitespace-pre-wrap">{post.record.text}</p>
        {preview && /^https?:\/\//i.test(preview.uri) && (
          <a
            href={preview.uri}
            {...external}
            className="block rounded-xl border overflow-hidden hover:border-slate-400"
          >
            {preview.thumb && (
              <img
                src={preview.thumb}
                alt=""
                className="w-full h-60 bg-white object-contain"
              />
            )}
            <div className="space-y-1 p-3 text-sm">
              <strong>{preview.title}</strong>
              <p className="line-clamp-2 text-slate-600 dark:text-slate-300">
                {preview.description}
              </p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <LinkIcon className="size-3 shrink-0" />
                <span className="truncate">{preview.uri}</span>
              </div>
            </div>
          </a>
        )}
        <div className="flex justify-between text-sm text-muted-foreground">
          <time dateTime={post.record.createdAt}>
            {new Date(post.record.createdAt).toLocaleDateString("en-US", {
              dateStyle: "medium",
            })}
          </time>
          <a href={url} {...external} className="hover:underline">
            View on bsky.app
          </a>
        </div>
        <Reactions post={post} />
      </article>
      <div className={card}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1">
            <Heart className="size-4 fill-pink-300 text-pink-300" />
            {post.likeCount} {post.likeCount === 1 ? "like" : "likes"}
          </span>
          <span className="flex items-center gap-1">
            <Repeat className="size-4 text-green-600" />
            {post.repostCount} {post.repostCount === 1 ? "repost" : "reposts"}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="size-4 fill-sky-400 text-sky-400" />
            {post.replyCount} {post.replyCount === 1 ? "reply" : "replies"}
          </span>
        </div>
        <h4 className="pt-4 text-xl font-bold">Comments</h4>
        <p className="text-sm">
          Join the conversation by{" "}
          <a className="underline" href={url} {...external}>
            replying on bsky
          </a>
          .
        </p>
        {replies.length > 0 && (
          <div className="border-t pt-3 space-y-4">
            {replies
              .toSorted(
                (a, b) => (b.post?.likeCount ?? 0) - (a.post?.likeCount ?? 0),
              )
              .map((reply) => (
                <Reply thread={reply} />
              ))}
          </div>
        )}
      </div>
    </>
  );
}

async function loadDiscussion(root: HTMLElement, postUrl: string) {
  root.setAttribute("aria-busy", "true");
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
    render(
      <Discussion
        post={thread.post}
        replies={thread.replies ?? []}
        url={postUrl}
      />,
      root,
    );
  } catch {
    root.prepend("Could not load the discussion. ");
  } finally {
    root.removeAttribute("aria-busy");
  }
}

const root = document.getElementById("discussion");
if (root?.dataset.post) loadDiscussion(root, root.dataset.post);
