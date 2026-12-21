import { Anchor } from "#components/anchor";
const label =
  "font-mono font-bold tracking-widest text-green-700 dark:text-green-400";
export function Stories() {
  return (
    <div className="space-y-7 mt-8">
      <div>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 mt-1">
          Scott almost got his wish
        </h3>
        <p>
          Scott predicted one show without a mention of AI. Only{" "}
          <Anchor href="#ep30">#30</Anchor> had zero matches. Then again, Scott
          mentioned Claude Code at 00:24, and the hosts discussed agents near
          the end.
        </p>
      </div>
      <article className="border-t pt-7">
        <small className={label}>01 / THE BILL</small>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 mt-1">
          From $300 in four hours to a spending limit
        </h3>
        <p>
          Dillon’s Opus bill in <Anchor href="#ep24">#24</Anchor> put a price on
          experimentation. By <Anchor href="#ep31">#31</Anchor>, Matt’s company
          had made Sonnet the default. In <Anchor href="#ep33">#33</Anchor>, the
          hosts asked who gets to choose the model when one service routes every
          request.
        </p>
      </article>
      <article className="border-t pt-7">
        <small className={label}>02 / THE MAINTAINERS</small>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 mt-1">
          Who owns 19,000 lines of code?
        </h3>
        <p>
          A Node.js contribution in <Anchor href="#ep25">#25</Anchor> raised a
          question about who could sign off on code that Claude wrote. A Rust
          rewrite of TypeScript in <Anchor href="#ep38">#38</Anchor> made it
          personal. Would the hosts trust it enough to depend on it?
        </p>
      </article>
      <article className="border-t pt-7">
        <small className={label}>03 / THE LAST MILE</small>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 mt-1">
          From 42 classes on one div to a better product
        </h3>
        <p>
          The Tailwind and StyleX debate in <Anchor href="#ep34">#34</Anchor>{" "}
          was about how code reads. By <Anchor href="#ep39">#39</Anchor>, the
          hosts were asking how the product feels. Their advice was simple. Use
          it yourself and leave time to fix the small things.
        </p>
      </article>
      <article className="border-t pt-7">
        <small className={label}>STANDUP / OFF THE CLOCK</small>
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-2 mt-1">
          A wedding, a powerlifting meet and a 16–0 loss
        </h3>
        <p>
          There was also a case for giving the Super Bowl MVP award to the
          kicker, a Project Hail Mary spoiler and a plan to try a reindeer hot
          dog in Bergen.
        </p>
      </article>
    </div>
  );
}
