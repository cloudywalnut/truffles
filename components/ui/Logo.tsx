import { flourish, primary, wordmark } from "@/lib/marks";
import { cssVars } from "@/lib/css";

// In both logos the first six shapes draw the script T. The capitals after it have holes, cut out with even-odd fills.
const SCRIPT = 6;
const HOLES_END = 12;

function shapes(letters: readonly string[], from: number, to?: number) {
  return letters.slice(from, to).map((d, i) => {
    const n = from + i;
    return (
      <path
        key={n}
        d={d}
        fillRule={n >= SCRIPT && n <= HOLES_END ? "evenodd" : "nonzero"}
        style={n >= SCRIPT ? cssVars({ "--i": n - SCRIPT }) : undefined}
      />
    );
  });
}

export function Wordmark() {
  return (
    <svg
      className="wordmark"
      viewBox={`0 0 ${wordmark.w} ${wordmark.h}`}
      role="img"
      aria-label="Truffles"
      fill="currentColor"
    >
      {shapes(wordmark.letters, 0)}
    </svg>
  );
}

/** The full logo. The groups let the opening animation move each part on its own. */
export function PrimaryLogo({ decorative }: { decorative?: boolean }) {
  return (
    <svg
      className="primary-logo"
      viewBox={`0 0 ${primary.w} ${primary.h}`}
      fill="currentColor"
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Truffles Event Design" })}
    >
      <g className="logo-script">{shapes(primary.letters, 0, SCRIPT)}</g>
      <g className="logo-rest">
        <g className="logo-capitals">{shapes(primary.letters, SCRIPT)}</g>
        <path className="logo-line" d={primary.line} pathLength={1} strokeWidth={primary.lineWidth} />
        <g className="logo-tag">
          {primary.dots.map((x) => (
            <circle key={x} cx={x} cy={primary.dotY} r={primary.dotR} />
          ))}
          <path d={primary.tag} />
        </g>
      </g>
    </svg>
  );
}

export function Flourish() {
  return (
    <svg className="flourish" viewBox={`0 0 ${flourish.w} ${flourish.h}`} aria-hidden="true">
      <path d={flourish.d} pathLength={1} />
    </svg>
  );
}
