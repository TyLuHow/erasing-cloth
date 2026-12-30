/* Notes on where players get stuck. Off unless the player says Yes on the title screen; the answer can be changed on the pause screen.
   Written down: a random number for this playthrough, rooms, what E did, failures, hints, every two seconds the place, the view and the frame rate, whether the browser holds the mouse, errors.
   Not written down: names, addresses, the kind of computer, pictures, sound. The page may only add notes, never read them. They are deleted after 60 days. */
(() => {
  const TO = 'https://oscegozcsdipzwuwpmxw.supabase.co/rest/v1/play_notes', KEY = 'sb_publishable_BdV__na7iAml23sIpWEF9w_iFY3ZPNG', MEM = 'erasing-cloth-notes';
  const version = location.pathname.includes('/first/') ? 'first' : 'full', $ = s => document.querySelector(s);
  if (/[?&](bot|nolog)\b/.test(location.search) || matchMedia('(hover: none) and (pointer: coarse)').matches) return;
  const run = [...crypto.getRandomValues(new Uint8Array(12))].map(v => (v % 36).toString(36)).join('');
  let answer = null; try { answer = localStorage.getItem(MEM); } catch { }
  let buf = [], n = 0, slow = 0, off = 0, began = 0, lastPic = 0; const on = () => answer === 'yes' && off < 3;
  const G = () => window.G, playing = () => G()?.ready && $('#title').classList.contains('off');
  const note = (what, more) => {
    if (!on() || !began) return; const g = G(), P = g.player, r = (v, k = 1) => +(+v || 0).toFixed(k);
    buf.push({ t: r((performance.now() - began) / 1000), what, more, room: g.level?.here?.id || g.level?.id, at: [r(P.pos.x), r(P.pos.y), r(P.pos.z)], yaw: r(P.yaw, 2), pitch: r(P.pitch, 2) }); if (buf.length >= 6) send();
  };
  const send = last => {
    if (!on() || !buf.length) return; const notes = buf.splice(0, 200);
    fetch(TO, { method: 'POST', keepalive: !!last, credentials: 'omit', referrerPolicy: 'no-referrer', headers: { apikey: KEY, 'content-type': 'application/json', prefer: 'return=minimal' }, body: JSON.stringify({ run, version, notes }) }).then(r => { off = r.ok ? 0 : off + 1; }, () => { off++; });
  };
  const pic = now => { requestAnimationFrame(pic); if (!on() || !began) { lastPic = 0; return; } if (lastPic) { n++; if (now - lastPic > 20) slow++; } lastPic = now; }; requestAnimationFrame(pic);
  setInterval(() => {
    const g = G(); if (!g?.ready) return;
    if (!began && playing()) { began = performance.now(); note('begins', { saved: !!g.memo?.failures?.length }); n = slow = 0; return; }
    if (began && on() && !document.hidden) { note('.', { fps: Math.round(n / 2), slow, sees: g.level?.use?.target?.id, paused: g.paused || undefined, mouse: g.input.locked ? 'held' : 'free' }); } n = slow = 0;
  }, 2000);
  const hook = () => {
    const g = G(); if (!g?.on) return setTimeout(hook, 50);
    g.on('enter', l => note('level', l.id)); g.on('checkpoint', r => note('room', r.id)); g.on('used', o => note('E', [o.verb, o.id, o.thing].filter(Boolean).join(' '))); g.on('nothing', () => note('E for nothing'));
    g.on('fail', f => note('fail', f.room + ' ' + f.kind + ' -> ' + f.change?.verb)); g.on('fell', () => note('fell')); g.on('aligned', () => note('lined up')); g.on('bow', () => note('bow')); g.on('levelDone', l => note('level done', l.id)); g.on('finished', () => { note('finished'); send(true); });
    if (g.playlog) g.playlog.note = (w, m) => { if (w === 'H' || w === 'thought') note(w, m); };
  }; hook();
  document.addEventListener('visibilitychange', () => { if (document.hidden) send(true); });
  addEventListener('error', x => note('error', String(x.message).slice(0, 200))); addEventListener('pagehide', () => { note('closed'); send(true); });

  // the question on the title screen, the way back on the pause screen
  const css = document.createElement('style'); css.textContent = `.notes{margin:0;font:17px/1.6 Shippori,serif;color:#e4d3b8;text-align:center;text-shadow:0 0 8px #000,0 0 3px #000;cursor:default}.notes button{background:none;border:0;border-bottom:1px solid #e4d3b888;color:#fff;font:inherit;padding:4px 3px;margin:0 9px;cursor:pointer;text-shadow:inherit}.notes button:focus-visible{outline:2px solid #e4d3b8;outline-offset:3px}#title:not(.off) .notes{pointer-events:auto}#title.card .notes,#title.off .notes{display:none}`; document.head.append(css);
  const set = v => { const was = answer; answer = v; try { localStorage.setItem(MEM, v); } catch { } if (v !== 'yes') buf = []; else if (was !== 'yes') off = 0; box(); };
  const boxes = []; const box = () => boxes.forEach(b => {
    b.replaceChildren(); const say = t => b.append(t), key = (t, v) => { const k = document.createElement('button'); k.type = 'button'; k.textContent = t; k.dataset.v = v; b.append(k); };
    if (answer === null && b.dataset.on === 'title') { say('May this game note where you get stuck? No names. '); key('Yes', 'yes'); key('No', 'no'); }
    else if (answer === 'yes') { say(b.dataset.on === 'title' ? 'The game notes where you get stuck. No names. ' : 'Notes on where you get stuck: on.'); key('Turn off', 'no'); }
    else { say('Notes on where you get stuck: off.'); key('Turn on', 'yes'); }
  });
  for (const s of ['title', 'pause']) { const b = document.createElement('p'); b.className = 'notes'; b.dataset.on = s; $('#' + s).append(b); boxes.push(b); } box();
  // the game takes any click for "go in" or "go on", so clicks on this line are kept from it
  for (const k of ['mousedown', 'mouseup', 'click', 'pointerdown', 'pointerup', 'keydown']) addEventListener(k, x => { const b = x.target.closest?.('.notes'); if (!b) return; if (k === 'keydown' && !['Enter', 'Space'].includes(x.code)) return; x.stopImmediatePropagation(); if (k === 'click' && x.target.dataset.v) set(x.target.dataset.v); }, true);
})();
