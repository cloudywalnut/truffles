// The quiet opening sound: three soft bell notes as the logo comes in, and a low, warm one as the stamp lands.
// It is made in the browser, so there is no audio file to load.
const VOLUME = 0.1;

function ring(ctx: AudioContext, out: AudioNode, hz: number, at: number, level: number, length: number) {
  [
    [1, 1],
    [2, 0.22],
    [3, 0.06],
  ].forEach(([times, part]) => {
    const o = ctx.createOscillator(),
      g = ctx.createGain();
    o.frequency.value = hz * times;
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(level * part, at + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length / times ** 0.5);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + length);
  });
}

function play(ctx: AudioContext, whole: boolean, land: number) {
  const out = ctx.createGain(),
    soft = ctx.createBiquadFilter(),
    t = ctx.currentTime + 0.03;
  out.gain.value = VOLUME;
  soft.type = "lowpass";
  soft.frequency.value = 2200;
  soft.connect(out).connect(ctx.destination);
  if (whole) [293.66, 440, 587.33].forEach((hz, i) => ring(ctx, soft, hz, t + i * 0.2, 0.4, 1.5));
  const end = t + (whole ? land : 0);
  ring(ctx, soft, 146.83, end, 0.55, 1.4);
  ring(ctx, soft, 739.99, end, 0.22, 1.2);
  setTimeout(() => ctx.close(), ((whole ? land : 0) + 2) * 1000);
}

// Browsers only allow sound at once for visitors they already trust the site with. For everyone else the
// short version plays on the first click, tap or key press, if that comes within ten seconds.
export function chime(land: number) {
  if (typeof AudioContext === "undefined") return () => {};
  const ctx = new AudioContext(),
    events = ["pointerup", "keydown"] as const;
  let done = false;
  const stop = () => {
    events.forEach((e) => removeEventListener(e, late));
    clearTimeout(limit);
  };
  const late = () => {
    if (done) return;
    done = true;
    stop();
    ctx
      .resume()
      .then(() => play(ctx, false, 0))
      .catch(() => {});
  };
  const limit = setTimeout(() => {
    if (!done) {
      done = true;
      stop();
      ctx.close();
    }
  }, 10000);
  if (ctx.state === "running") {
    done = true;
    stop();
    play(ctx, true, land);
  } else {
    events.forEach((e) => addEventListener(e, late));
    ctx.addEventListener(
      "statechange",
      () => {
        if (!done && ctx.state === "running") {
          done = true;
          stop();
          play(ctx, true, land);
        }
      },
      { once: true },
    );
  }
  return () => {
    stop();
    if (!done) {
      done = true;
      ctx.close();
    }
  };
}
