export function EpisodeSearch({ query = "" }: { query?: string }) {
  return (
    <search>
      <form className="search-form" action="/search">
        <label className="sr-only" htmlFor="episode-search">
          Search episodes by title, description, or keyword
        </label>
        <input
          id="episode-search"
          type="search"
          name="query"
          placeholder="React, code review, slop"
          defaultValue={query}
        />
        <button type="submit">Search</button>
      </form>
    </search>
  );
}
