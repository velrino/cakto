import type { CSSProperties } from "react";
export default function ChapterTitle({ lines }: { lines: string[] }) {
  return (
    <h1 aria-label={lines.join(" ")}>
      {lines.map((line, row) => (
        <span className="block" key={line} aria-hidden>
          {Array.from(line, (char, i) => (
            <span
              className="glyph"
              key={i}
              style={
                {
                  "--delay": ((i * 7 + row * 4) % 13) * 22 + "ms",
                } as CSSProperties
              }
            >
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
