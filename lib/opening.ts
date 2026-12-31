// Shared by the opening animation (components/home/Intro.tsx) and the slideshow, which waits for it.
// The state is kept on <html data-intro="...">: "on" while the logo draws, "closing", then "done".

export const OPENED = "truffles:opened";
/** Safety net: if anything goes wrong, the page is shown after this time. */
export const LIMIT_MS = 8000;

export const isOpening = () => document.documentElement.dataset.intro === "on";

/** Runs before the first paint. Plays only when the home page itself is opened and motion is allowed. */
export const openingScript = `(function () {
  var html = document.documentElement;
  if (location.pathname !== "/" || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  html.dataset.intro = "on";
  setTimeout(function () { if (html.dataset.intro === "on") html.dataset.intro = "done"; }, ${LIMIT_MS});
})()`;
