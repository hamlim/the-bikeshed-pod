import { HostList } from "#components/host-list";

export default function AboutPage() {
  return (
    <main className="wrap section page">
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
      </div>
      <h2 className="about-hosts">The hosts</h2>
      <HostList />
    </main>
  );
}
