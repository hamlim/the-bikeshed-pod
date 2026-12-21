import { HostList } from "#components/host-list";
import { SiteMeta } from "#components/site-meta";

export default function AboutPage() {
  return (
    <main className="wrap section page">
      <SiteMeta title="About The Bikeshed Pod" />
      <h1>We argue about the shed</h1>
      <div className="about-text">
        <p>
          The Bikeshed Pod is a weekly(ish) show where developers dive deep into
          the small but important details of software development that we all
          love to debate.
        </p>
        <p>
          Each episode takes one topic that developers can't help but have
          strong opinions about. From code formatting to naming conventions,
          from choice of tools to architectural decisions, we explore the
          reasons behind our preferences and practices.
        </p>
        <h2>Why a bike shed?</h2>
        <p>
          In <cite>Parkinson's Law</cite> (1957), C. Northcote Parkinson
          describes a finance committee. It approves an atomic reactor in two
          and a half minutes, because few members understand reactors. It then
          debates a bike shed for forty-five minutes, because everyone
          understands a shed. Developers call this bikeshedding.
        </p>
      </div>
      <h2 className="about-hosts">The committee</h2>
      <HostList />
    </main>
  );
}
