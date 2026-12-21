import { EpisodeGrid } from "#components/episode-card";
import { HostList } from "#components/host-list";
import { Shuffle } from "#components/icons";
import { PlayButton } from "#components/player";
import { Shed } from "#components/shed";
import episodeMetadata from "#episode-metadata";
import { episodePath, formatMinutes, toTrack } from "#utils/episodes";

import type { EpisodeMetadata } from "../types";

let episodes = episodeMetadata as Array<EpisodeMetadata>;
let latestEpisode = episodes[0];
let recentEpisodes = episodes.slice(0, 10);

// Older episodes that work well as a first listen, each as a single question.
let questions = [
  { episodeId: "27", question: "Should you stop using plan mode?" },
  { episodeId: "11", question: "Are five-minute deploys worth it?" },
  { episodeId: "15", question: "Build your internal tools, or buy them?" },
  { episodeId: "5", question: "Are tests worth the effort?" },
  { episodeId: "9", question: "Are React Server Components risky?" },
].flatMap(({ episodeId, question }) => {
  let episode = episodes.find((item) => item.episodeId === episodeId);
  return episode ? [{ episode, question }] : [];
});

let longest = Math.max(...questions.map(({ episode }) => episode.duration));

function TimeBar({ seconds, label }: { seconds: number; label: string }) {
  return (
    <span className="time-bar">
      <span style={{ width: `${(seconds / longest) * 100}%` }} />
      <span>{label}</span>
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <Shed>
        <div className="hero-pitch">
          <p className="hero-line">
            Three engineers argue about the small stuff in software.
          </p>
          {latestEpisode ? (
            <div className="hero-latest">
              <PlayButton track={toTrack(latestEpisode)}>
                Play the latest episode
              </PlayButton>
              <button
                type="button"
                id="shuffle"
                className="shuffle"
                data-paths={JSON.stringify(episodes.map(episodePath))}
              >
                <Shuffle /> Surprise me
              </button>
              <p>
                <a href={episodePath(latestEpisode)}>{latestEpisode.title}</a>,{" "}
                {formatMinutes(latestEpisode.duration)}
              </p>
            </div>
          ) : null}
        </div>
      </Shed>

      <section className="wrap section">
        <div className="section-intro">
          <h2>Small questions, and how long we spent on them</h2>
          <p>
            In 1957, C. Northcote Parkinson described a committee that approved
            a nuclear reactor in two and a half minutes, then debated a bike
            shed for forty-five. We skip the reactor.
          </p>
        </div>
        <ul className="questions">
          <li className="question-reactor">
            <div>
              <p className="question-text">Should we build the reactor?</p>
              <TimeBar
                seconds={150}
                label="2.5 min (their committee, not us)"
              />
            </div>
          </li>
          {questions.map(({ episode, question }) => (
            <li key={episode.episodeId}>
              <div>
                <a className="question-text" href={episodePath(episode)}>
                  {question}
                </a>
                <TimeBar
                  seconds={episode.duration}
                  label={formatMinutes(episode.duration)}
                />
              </div>
              <PlayButton track={toTrack(episode)} />
            </li>
          ))}
        </ul>
      </section>

      <section className="chip-section">
        <div className="wrap section">
          <div className="section-row">
            <h2>Recent episodes</h2>
            <a href="/episodes">See all {episodes.length} episodes</a>
          </div>
          <EpisodeGrid episodes={recentEpisodes} />
          <p className="recap-link">
            <a href="/2026-recap">Look back at our 2026 episodes</a>
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>The committee</h2>
        <HostList />
      </section>
    </main>
  );
}
