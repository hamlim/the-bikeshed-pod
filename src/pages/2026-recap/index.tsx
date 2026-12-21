import { Anchor } from "#components/anchor";
import { ArrowUpRight, PlayCircle } from "#components/icons";
import { MentionsChart } from "#components/recap/chart";
import { shows, predictions } from "#components/recap/data";
import { RecordArt } from "#components/recap/record";
import { Stories } from "#components/recap/story";
import { ButtonLink } from "#ui/button";

const minutes = Math.round(shows.reduce((sum, e) => sum + e.duration, 0) / 60);
const stats = [
  [shows.length, "episodes"],
  [`${Math.floor(minutes / 60)}h ${minutes % 60}m`, "on the mic"],
  [shows.reduce((sum, e) => sum + e.count, 0), "mentions of “AI”"],
];
const heading = "text-3xl sm:text-4xl font-bold tracking-tight mb-3";
const link =
  "text-green-700 dark:text-green-400 hover:underline underline-offset-4";
export default function Recap({ episode }: { episode: string }) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-3 pb-14">
      <header className="relative isolate overflow-hidden rounded-xl bg-stone-900 text-white p-5 sm:p-10">
        <RecordArt />
        <div className="relative">
          <p className="font-mono uppercase tracking-widest text-[10px] sm:text-xs text-lime-300 font-bold">
            Scott / Dillon / Matt
          </p>
          <h1 className="text-[clamp(3.5rem,12vw,7rem)] leading-[.9] tracking-[-.065em] font-black mt-4 mb-8">
            2026
            <br />
            <span className="text-lime-300">on air.</span>
          </h1>
          <dl className="flex gap-6 sm:gap-10 max-sm:mt-12 w-fit max-sm:py-2">
            {stats.map(([value, name]) => (
              <div key={name} className="flex flex-col-reverse">
                <dt className="text-xs sm:text-sm text-stone-300">{name}</dt>
                <dd className="text-xl sm:text-3xl font-bold tracking-tight">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>
      <div className="recap-sections max-w-3xl mx-auto leading-relaxed">
        <nav
          aria-label="Recap sections"
          className="grid grid-cols-3 border-b my-6 text-center text-sm sm:text-base font-semibold text-muted-foreground"
        >
          {Object.entries({
            story: "The recap",
            bets: "Predictions",
            list: `All ${shows.length} shows`,
          }).map(([id, title]) => (
            <a
              key={id}
              href={"#" + id}
              className="border-b-3 border-transparent py-3 hover:text-foreground"
            >
              {title}
            </a>
          ))}
        </nav>
        <section id="story">
          <h2 className={heading}>Who reviews all that code?</h2>
          <p>
            In January, Claude helped the hosts write their own performance
            reviews. By May, the hosts had a different review problem. Dillon
            went from about <Anchor href="#ep26">20 open pull requests</Anchor>{" "}
            to <Anchor href="#ep28">50</Anchor> in two episodes.
          </p>
          <div
            id="mentions-chart"
            data-episodes={JSON.stringify(
              shows.map(({ number, title, count, note }) => ({
                number,
                title,
                count,
                note,
              })),
            )}
          >
            <MentionsChart episode={episode} episodes={shows} />
          </div>
          <script type="module" src="/recap.js"></script>
          <Stories />
        </section>
        <section id="bets">
          <h2 className={heading}>From mayo to Diablo</h2>
          <p>
            In <Anchor href="#ep20">#20</Anchor>, the hosts rated each
            prediction for likelihood and spice. Matt gave AI in interviews a 9
            out of 10 for likelihood and only{" "}
            <mark className="px-1 rounded text-stone-900">Verde</mark> for
            spice. Select a time to hear the original audio.
          </p>
          {predictions.map((group) => (
            <div key={group.label}>
              <h3 className="font-bold text-xl mt-8 mb-3">{group.label}</h3>
              {group.items.map(({ time, host, text }) => {
                const seconds = time
                  .split(":")
                  .reduce((sum, v) => sum * 60 + Number(v), 0);
                return (
                  <article
                    key={time}
                    className="flex gap-4 border-t py-4 items-start"
                  >
                    <ButtonLink
                      variant="outline"
                      size="sm"
                      className="font-mono"

                      href={`https://assets.bikeshedpod.com/episodes/20/audio.mp3#t=${seconds}`}
                      aria-label={`Play ${host} at ${time}`}
                    >
                      <PlayCircle aria-hidden="true" />
                      {time}
                    </ButtonLink>
                    <p>
                      <strong>{host}</strong> · {text}
                    </p>
                  </article>
                );
              })}
            </div>
          ))}
        </section>
        <section id="list">
          <h2 className={heading}>The full year</h2>
          <p className="mb-5">
            Each title opens the episode and its show notes.
          </p>
          {shows.map((e) => (
            <article
              key={e.number}
              id={"ep" + e.number}
              className="scroll-mt-8 border-t py-5 px-3 rounded-md target:bg-green-700/10 dark:target:bg-green-400/15"
            >
              <p className="font-mono text-xs text-muted-foreground">
                #{e.number} · {e.date} · {Math.floor(e.duration / 60)}:
                {String(e.duration % 60).padStart(2, "0")} · {e.count} AI
                mentions
              </p>
              <h3 className="font-bold text-xl my-1">
                <a className={link} href={e.href}>
                  {e.title}{" "}
                  <ArrowUpRight className="inline size-4" aria-hidden="true" />
                </a>
              </h3>
              <p>{e.note}</p>
            </article>
          ))}
        </section>
        <p className="mt-10 pt-5 border-t text-sm text-muted-foreground">
          Based on the <Anchor href="/rss.xml">public feed</Anchor>, show notes
          and captions through {shows.at(-1)?.date} 2026. We counted the word
          “AI” in any letter case. Captions can miss spoken words.
        </p>
      </div>
    </main>
  );
}
