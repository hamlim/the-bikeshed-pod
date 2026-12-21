import type { SVGProps } from "react";

// The show's own lettering. Each glyph fills a 100 x 100 square, so that it can
// stretch to cover a pair of boards on the shed.
let glyphs: Record<string, string> = {
  B: "M0 0H72Q100 0 100 26Q100 44 88 50Q100 56 100 74Q100 100 72 100H0ZM37 26H63V37H37ZM37 63H63V74H37Z",
  I: "M0 0H100V28H69V72H100V100H0V72H31V28H0Z",
  K: "M0 0H38V38L58 0H100L73 50L100 100H58L38 62V100H0Z",
  E: "M0 0H100V26H38V37H92V63H38V74H100V100H0Z",
  S: "M26 0H100V26H37V37H74Q100 37 100 62V74Q100 100 74 100H0V74H63V63H26Q0 63 0 38V26Q0 0 26 0Z",
  H: "M0 0H38V36H62V0H100V100H62V64H38V100H0Z",
  D: "M0 0H62Q100 0 100 38V62Q100 100 62 100H0ZM38 27H54Q62 27 62 36V64Q62 73 54 73H38Z",
  "0": "M30 0H70Q100 0 100 30V70Q100 100 70 100H30Q0 100 0 70V30Q0 0 30 0ZM38 27H62V73H38Z",
  "1": "M8 0H69V74H100V100H0V74H31V27H8Z",
  "2": "M0 0H74Q100 0 100 26V38Q100 63 74 63H37V74H100V100H0V62Q0 37 26 37H63V26H0Z",
  "3": "M0 0H74Q100 0 100 24V36Q100 46 90 50Q100 54 100 64V76Q100 100 74 100H0V74H62V63H24V37H62V26H0Z",
  "4": "M0 0H38V38H62V0H100V100H62V64H0Z",
  "5": "M0 0H100V26H38V37H74Q100 37 100 62V74Q100 100 74 100H0V74H62V63H0Z",
  "6": "M30 0H100V26H38V37H74Q100 37 100 62V74Q100 100 74 100H26Q0 100 0 74V30Q0 0 30 0ZM38 63H62V74H38Z",
  "7": "M0 0H100V30L68 100H26L58 27H0Z",
  "8": "M26 0H74Q100 0 100 24V36Q100 46 90 50Q100 54 100 64V76Q100 100 74 100H26Q0 100 0 76V64Q0 54 10 50Q0 46 0 36V24Q0 0 26 0ZM38 26H62V37H38ZM38 63H62V74H38Z",
  "9": "M70 100H0V74H62V63H26Q0 63 0 38V26Q0 0 26 0H74Q100 0 100 26V70Q100 100 70 100ZM38 26H62V37H38Z",
};

export function BlockGlyph({
  char,
  x,
  y,
  width,
  height,
}: {
  char: string;
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return (
    <path
      d={glyphs[char] ?? ""}
      fillRule="evenodd"
      transform={`translate(${x} ${y}) scale(${width / 100} ${height / 100})`}
    />
  );
}

/** One line of block lettering. It is decorative: put real text next to it. */
export function BlockText({
  text,
  ...props
}: { text: string } & SVGProps<SVGSVGElement>) {
  let step = 110;
  return (
    <svg
      viewBox={`0 0 ${text.length * step - 10} 100`}
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      {[...text].map((char, i) => (
        <BlockGlyph
          key={i}
          char={char}
          x={i * step}
          y={0}
          width={100}
          height={100}
        />
      ))}
    </svg>
  );
}

/** The logo mark: a shed roof above two wheels. */
export function Mark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 90"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 43L50 11L95 43" strokeWidth="15" strokeLinejoin="miter" />
      <circle cx="27" cy="69" r="15" strokeWidth="11" />
      <circle cx="73" cy="69" r="15" strokeWidth="11" />
    </svg>
  );
}
