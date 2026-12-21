import { BlockText, Mark } from "#components/blocks";

export function Nav() {
  return (
    <header className="site-header">
      <nav aria-label="Main">
        <a href="/" className="site-logo" aria-label="The Bikeshed, home">
          <Mark />
          <BlockText text="BIKESHED" />
        </a>
        <div className="site-links">
          <a href="/episodes">Episodes</a>
          <a href="/about">About</a>
          <a href="/search">Search</a>
        </div>
      </nav>
    </header>
  );
}
