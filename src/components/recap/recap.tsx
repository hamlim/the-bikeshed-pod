/** @jsxImportSource hono/jsx/dom */
import { render } from "hono/jsx/dom";

import { MentionsChart } from "./chart";

const root = document.getElementById("mentions-chart");
if (root?.dataset.episodes) {
  render(
    <MentionsChart
      episodes={JSON.parse(root.dataset.episodes)}
      episode={new URLSearchParams(location.search).get("episode") ?? ""}
    />,
    root,
  );
}
