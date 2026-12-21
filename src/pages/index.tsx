import { EpisodeCard, episodePath } from "#components/episode-card";
import { ArrowRight, Shuffle } from "#components/icons";
import { Sleeve } from "#components/sleeve";
import episodes from "#episode-metadata";

export default function Home() {
  const latest = episodes[0];
  return (
    <main className="home">
      <section className="hero wrap">
        <div className="intro">
          {latest && (
            <div className="release">
              <div className="catalog">
                Latest episode　/　{latest.episodeId}　·　
                {Math.round(latest.duration / 60)} min
              </div>
              <h1>
                <a href={episodePath(latest)}>{latest.title}</a>
              </h1>
              <p>
                {latest.shortDescription.match(/^.*?[.!?](?= |$)/)?.[0] ??
                  latest.shortDescription}
              </p>
            </div>
          )}
          <div className="actions">
            {latest && (
              <a
                className="play"
                href={episodePath(latest)}
                data-audio={latest.audioURL}
              >
                <span aria-hidden="true">▶</span> Play latest
              </a>
            )}
            <button
              hidden
              id="shuffle"
              data-paths={JSON.stringify(episodes.map(episodePath))}
            >
              <Shuffle /> Surprise me
            </button>
          </div>
        </div>
        {latest && (
          <div className="turntable">
            <div className="disc" aria-hidden="true" />
            <details>
              <summary>
                <Sleeve id={latest.episodeId} />
                <span className="flip">
                  <span className="front-label">↻ Flip sleeve</span>
                  <span className="back-label">↻ Flip back</span>
                </span>
              </summary>
              <div
                className="liner"
                tabindex={0}
                role="region"
                aria-label="Liner notes"
              >
                <strong>Side B　/　Liner notes</strong>
                <p>{latest.shortDescription}</p>
                <a href={episodePath(latest)}>Full episode notes ↗</a>
              </div>
            </details>
          </div>
        )}
      </section>
      <section className="shelf">
        <div className="wrap">
          <div className="shelf-head">
            <h2>Previous releases</h2>
            <a href="/episodes">
              All episodes <ArrowRight />
            </a>
          </div>
          {episodes.slice(1, 4).map((episode) => (
            <EpisodeCard episode={episode} />
          ))}
          <a className="recap-link" href="/2026-recap">
            2026 Recap <ArrowRight />
          </a>
        </div>
      </section>
    </main>
  );
}
