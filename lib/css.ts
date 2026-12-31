import type { CSSProperties } from "react";

/** Passes values to the stylesheet as custom properties: cssVars({ "--at": "50%" }). */
export const cssVars = (vars: Record<`--${string}`, string | number>) => vars as CSSProperties;
