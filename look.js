/** Looking and cutting without the browser's help. Normally the browser holds the mouse (pointer lock) and the hidden pointer never reaches an edge.
 *  Some browsers refuse it, or never answer: then every movement of the mouse still turns the view, near an edge of the window it keeps turning, and a click still cuts.
 *  The next click asks the browser again. Works on window.G alone, so the first version uses this same file. */
const EDGE = .07, SPEED = 900; // the share of the window that counts as its edge; how fast the view turns there, in mouse steps a second
let x = .5, y = .5, last = 0, since = 0;
const $ = s => document.querySelector(s);
const auto = /[?&]bot\b/.test(location.search);
const playing = G => G && G.ready && !auto && !G.paused && !G.over && !G.input.virtual && $('#title').classList.contains('off') && !$('#title').classList.contains('card');
const loose = G => playing(G) && !G.input.locked;
addEventListener('mousemove', e => {
  x = e.clientX / innerWidth; y = e.clientY / innerHeight; const G = window.G; if (!loose(G)) return;
  if (Math.abs(e.movementX) > 400 || Math.abs(e.movementY) > 400) return; G.input.dx += e.movementX; G.input.dy += e.movementY;
});
addEventListener('mousedown', e => { const G = window.G; if (e.button === 0 && loose(G) && performance.now() - since > 300) G.input._s = true; });
document.addEventListener('mouseleave', () => { if (!document.fullscreenElement) x = y = .5; });
const push = v => v < EDGE ? -(EDGE - v) / EDGE : v > 1 - EDGE ? (v - 1 + EDGE) / EDGE : 0;
(function turn(now) {
  requestAnimationFrame(turn); const G = window.G, dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (!playing(G)) { since = now; document.documentElement.classList.remove('loose'); return; }
  const l = !G.input.locked && now - since > 1500; document.documentElement.classList.toggle('loose', l); if (!l) return; // the browser gets a moment to answer first
  G.input.dx += push(x) * SPEED * dt; G.input.dy += push(y) * SPEED * .5 * dt;
})(0);
