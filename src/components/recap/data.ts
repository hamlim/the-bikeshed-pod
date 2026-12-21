import episodes from "#episode-metadata";

// Counts of the standalone word “AI” in the published captions, ignoring case.
const highlights: Record<number, { count: number; note: string }> = {
  "18": {
    count: 12,
    note: "Claude drafted performance reviews. The harder question was who got the work that would earn a promotion.",
  },
  "19": {
    count: 14,
    note: "Anthropic restricted third-party tools. Tailwind cut jobs. What happens to a component business when a model can write the components?",
  },
  "20": {
    count: 51,
    note: "The hosts put jobs, interviews and the AI bubble on a Taco Bell sauce scale.",
  },
  "21": {
    count: 32,
    note: "The hosts compared plans, tests, type checks and a second review to catch bad code before it ships.",
  },
  "22": {
    count: 56,
    note: "Some teams paid for more AI tools while a few engineers had to fix the extra code. The hosts also made a case for the Super Bowl kicker.",
  },
  "23": {
    count: 23,
    note: "ClawdBot became OpenClaw. A marketplace full of third-party skills raised a question about who could access your accounts.",
  },
  "24": {
    count: 4,
    note: "A small change stalled when reviewers asked for the ideal version. Dillon also spent $300 on Opus in four hours.",
  },
  "25": {
    count: 25,
    note: "A 19,000-line Node.js contribution put authorship to the test. Who signs off when Claude writes much of the code?",
  },
  "26": {
    count: 26,
    note: "Dillon built one screen for tasks, pull requests, alerts and notes. By the end, he had about 20 open pull requests.",
  },
  "27": {
    count: 13,
    note: "Matt wanted the agent to ask better questions. A long plan could take more time than a working prototype.",
  },
  "28": {
    count: 42,
    note: "Dillon reached 50 pull requests. The hosts also debated whether TanStack Start followed the React Server Components specification.",
  },
  "29": {
    count: 20,
    note: "Uber expanded into travel. The hosts questioned claims about layoffs, checked on RoboBun and noticed the show had turned one.",
  },
  "30": {
    count: 0,
    note: "Which smoke tests should block a merge? The hosts disagreed about how much structure a browser test needs.",
  },
  "31": {
    count: 18,
    note: "Model prices, token counts and spending limits changed the tools teams could use. A 16–0 soccer loss made the standup.",
  },
  "32": {
    count: 5,
    note: "Scott’s team required a skill for tests. Matt rarely loaded one. Dillon worked somewhere in between.",
  },
  "33": {
    count: 15,
    note: "Who picks the model that answers a prompt? The hosts compared shared gateways and in-house tools. Matt had plans for a reindeer hot dog in Bergen.",
  },
  "34": {
    count: 7,
    note: "A move from Tailwind to StyleX raised questions about readability, bundle size and who maintains the tools.",
  },
  "35": {
    count: 28,
    note: "From is-even to curl, what would you let an agent replace? The hosts also asked how junior engineers would learn if teams stopped hiring them.",
  },
  "36": {
    count: 3,
    note: "PHP flaws, a certificate incident and a decade-old GitLab bug filled the agenda. Two hosts were on call.",
  },
  "37": {
    count: 4,
    note: "A short demo helped teams get support for a change. The search for a browser after Arc led to a warning about testing only in Chrome.",
  },
  "38": {
    count: 28,
    note: "A Rust rewrite of TypeScript tested the hosts’ bias against generated code. They weighed a small trial against years of maintenance.",
  },
  "39": {
    count: 20,
    note: "Why do small defects survive code review? The hosts argued for using the product, checking the design and making time to fix what feels wrong.",
  },
  "40": {
    count: 24,
    note: "The hosts asked whether software factories help customers and how engineers can keep up with the code their agents write.",
  },
};

export const shows = episodes
  .flatMap(({ episodeId, title, slug, duration, publishTime }) => {
    const number = Number(episodeId);
    const highlight = highlights[number];
    if (!highlight) return [];
    return [
      {
        ...highlight,
        number,
        title,
        href: `/episodes/${episodeId}/${slug}`,
        duration,
        date: new Date(publishTime).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "short",
          timeZone: "America/New_York",
        }),
      },
    ];
  })
  .sort((a, b) => a.number - b.number);

export const predictions = [
  {
    label: "The six main predictions",
    items: [
      {
        time: "01:49",
        host: "Dillon",
        text: "Product teams will ship a feature from one prompt. An agent will write and deploy the code without an engineer.",
      },
      {
        time: "11:00",
        host: "Scott",
        text: "Candidates will routinely use AI in engineering interviews.",
      },
      {
        time: "14:43",
        host: "Matt",
        text: "Companies will cut AI costs by dropping subscriptions that do the same job.",
      },
      {
        time: "20:32",
        host: "Dillon",
        text: "One host will get a new job and one will lose a job in a layoff. Both could happen to the same person. Scott also predicted the layoff. Matt rated this one Diablo.",
      },
      {
        time: "25:06",
        host: "Scott",
        text: "The AI bubble will burst in 2026. Dillon rated it Diablo. Matt gave it a 2 in 10 chance.",
      },
      {
        time: "27:37",
        host: "Matt",
        text: "AI will create or modify more than half of all social media content.",
      },
    ],
  },
  {
    label: "The speed round",
    items: [
      {
        time: "34:10",
        host: "Scott",
        text: "Python will become the highest-paid programming language because of demand for machine learning.",
      },
      {
        time: "35:09",
        host: "Scott",
        text: "At least one episode will go by without a mention of AI.",
      },
      {
        time: "35:27",
        host: "Matt",
        text: "By year-end, the hosts will talk less often about their former employer, Wayfair.",
      },
    ],
  },
  {
    label: "Two more ideas from the debate",
    items: [
      {
        time: "03:07",
        host: "Scott",
        text: "Companies that care about the result will pull ahead of those that rely on AI as a selling point.",
      },
      {
        time: "34:51",
        host: "Matt",
        text: "TypeScript might replace Python as the preferred language for machine learning.",
      },
    ],
  },
];
