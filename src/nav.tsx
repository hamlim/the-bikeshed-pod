import { Link } from "waku";

import { BlockText, Mark } from "#components/blocks";

export function Nav() {
  return (
    <header className="site-header">
      <nav aria-label="Main">
        <Link to="/" className="site-logo" aria-label="The Bikeshed, home">
          <Mark />
          <BlockText text="BIKESHED" />
        </Link>
        <div className="site-links">
          <Link to="/episodes">Episodes</Link>
          <Link to="/about">About</Link>
          <Link to="/search">Search</Link>
        </div>
      </nav>
    </header>
  );
}
