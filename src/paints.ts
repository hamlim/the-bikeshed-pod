import type { CSSProperties } from "react";

export type Paint = {
  id: string;
  name: string;
  /** Main colour: the shed wall. */
  wall: string;
  /** Second colour: the sky, and anything painted on the wall. */
  sky: string;
  /** Darkest shade: the ground, the roof, and body text. */
  deep: string;
  /** Text colours with at least 4.5:1 contrast on the wall and the sky. */
  onWall: string;
  onSky: string;
};

export type ShedPaint = Paint & { objection: string };

let white = "#ffffff";

// The first paint is the default one. It is close to the original brand green.
export let shedPaints: Array<ShedPaint> = [
  {
    id: "original-green",
    name: "Original green",
    wall: "#0B7D45",
    sky: "#FFB8D6",
    deep: "#062B1A",
    onWall: white,
    onSky: "#062B1A",
    objection: "It was green before. What did the meeting achieve?",
  },
  {
    id: "merge-conflict",
    name: "Merge conflict red",
    wall: "#DB2B1F",
    sky: "#BFE4FF",
    deep: "#3B0A0C",
    onWall: white,
    onSky: "#3B0A0C",
    objection: "People will think the shed failed CI.",
  },
  {
    id: "deprecation-notice",
    name: "Deprecation notice yellow",
    wall: "#FFC21A",
    sky: "#3A2BD0",
    deep: "#17104F",
    onWall: "#17104F",
    onSky: white,
    objection: "Everyone will see it, and everyone will ignore it.",
  },
  {
    id: "unvisited-link",
    name: "Unvisited link blue",
    wall: "#1F3BE0",
    sky: "#FFB48A",
    deep: "#0C1552",
    onWall: white,
    onSky: "#0C1552",
    objection: "Now people keep trying to click the shed.",
  },
  {
    id: "nitpick",
    name: "Nitpick pink",
    wall: "#FF7DB8",
    sky: "#7D0F35",
    deep: "#3D0619",
    onWall: "#3D0619",
    onSky: white,
    objection: "Non-blocking, but have you considered salmon?",
  },
  {
    id: "dark-mode",
    name: "Dark mode aubergine",
    wall: "#34204F",
    sky: "#FF9A3D",
    deep: "#1C0F2E",
    onWall: white,
    onSky: "#1C0F2E",
    objection: "Nobody can find the shed after 5 pm.",
  },
  {
    id: "tech-debt",
    name: "Tech debt brown",
    wall: "#7B4522",
    sky: "#A5E3D0",
    deep: "#2E180A",
    onWall: white,
    onSky: "#2E180A",
    objection: "That is just the wood. We never painted it.",
  },
];

/** Not a real paint: each board gets a different colour. */
export let compromise: ShedPaint = {
  id: "compromise",
  name: "Compromise",
  wall: "#5A2A82",
  sky: "#FFF0C2",
  deep: "#22103A",
  onWall: white,
  onSky: "#22103A",
  objection: "Everyone got a board. Nobody is happy.",
};

let compromiseBoards = [
  "#0B7D45",
  "#DB2B1F",
  "#1F3BE0",
  "#B8336A",
  "#34204F",
  "#B34700",
  "#7B4522",
  "#00707A",
];

export let BOARD_COUNT = compromiseBoards.length;

export let allShedPaints = [...shedPaints, compromise];

export function boardColors(paint: ShedPaint): Array<string> {
  return compromiseBoards.map((color) =>
    paint.id === compromise.id ? color : paint.wall,
  );
}

export function paintVars(paint: Paint): CSSProperties {
  return {
    "--wall": paint.wall,
    "--sky": paint.sky,
    "--deep": paint.deep,
    "--on-wall": paint.onWall,
    "--on-sky": paint.onSky,
  } as CSSProperties;
}

/** CSS that maps `<html data-paint="...">` to the colours of each paint. */
export let paintCSS = allShedPaints
  .map((paint, index) => {
    let selector = `[data-paint="${paint.id}"]`;
    let vars = [
      ...Object.entries(paintVars(paint)),
      ...boardColors(paint).map((color, i) => [`--board-${i}`, color]),
    ];
    return `${index === 0 ? `:root,${selector}` : `:root${selector}`}{${vars
      .map(([key, value]) => `${key}:${value}`)
      .join(";")}}`;
  })
  .join("");

// More colours, so that the wall of episode chips has enough variety.
let chipPaints: Array<Paint> = [
  ...shedPaints,
  {
    id: "teal",
    name: "Teal",
    wall: "#00707A",
    sky: "#FFD48A",
    deep: "#04282C",
    onWall: white,
    onSky: "#04282C",
  },
  {
    id: "lilac",
    name: "Lilac",
    wall: "#C6A5FF",
    sky: "#3F1A80",
    deep: "#200A45",
    onWall: "#200A45",
    onSky: white,
  },
  {
    id: "orange",
    name: "Orange",
    wall: "#FF7A2E",
    sky: "#4A1030",
    deep: "#2E0A1D",
    onWall: "#2E0A1D",
    onSky: white,
  },
  {
    id: "light-blue",
    name: "Light blue",
    wall: "#84CBFF",
    sky: "#0B357F",
    deep: "#071C46",
    onWall: "#071C46",
    onSky: white,
  },
];

export function episodePaint(episodeId: string): Paint {
  // A step of 5 through 11 colours keeps neighbours in the grid different.
  let index = (Number(episodeId) * 5) % chipPaints.length;
  return chipPaints[index] ?? (chipPaints[0] as Paint);
}
