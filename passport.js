/* Jerusalem passport: coins, rewards, collections, past walks and the optional profile.
   Everything is kept on the device (localStorage); the visitor is a guest until they choose to save a profile.
   Uses the page's own functions (t, lang, live, place), defined in index.html. */

const Passport = (() => {
  const KEY = 'btg.passport', D = window.BTG_PASSPORT;
  const fresh = () => ({ profile: null, coins: 0, earned: {}, visited: {}, walks: [], codes: {}, asked: false });
  const el = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let P = load();
  const S = { view: null, then: null, run: null, shown: {}, error: false, taps: {}, map: null };

  function load() { try { return { ...fresh(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { return fresh(); } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} }

  /* ------------------------------------------------------------ earning */

  function add(n) {
    const before = P.coins; P.coins += n;
    if (S.run) S.run.coins += n;
    D.rewards.forEach(r => {
      if (before < r.at && P.coins >= r.at) {
        P.codes[r.id] = P.codes[r.id] || newCode(r);
        setTimeout(() => popReward(r), 900);
      }
    });
    save(); pop(n); sync();
  }
  // Each thing earns once per device, so walking the same stop again does not pay twice.
  function earn(key, n) { if (P.earned[key]) return false; P.earned[key] = n; add(n); return true; }

  function newCode(r) {
    const abc = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = '';
    for (let i = 0; i < 5; i++) s += abc[Math.floor(Math.random() * abc.length)];
    return `BTG-${r.at}-${s}`;
  }

  function begin(pid) { S.run = { pid, stops: new Set(), coins: 0 }; }
  function visit(pid, stopId) {
    const id = place(stopId);
    P.visited[id] = true;
    if (S.run && S.run.pid === pid) S.run.stops.add(id);
    if (!earn(`stop:${pid}:${id}`, D.coins.stop)) save();
  }
  function listened(stopId) { earn(`story:${place(stopId)}`, D.coins.story); }

  // Leaving a walk records it. After the first one, a guest is offered a profile; never before.
  function endWalk(pid, then) {
    if (S.run && S.run.pid === pid && S.run.stops.size) {
      P.walks.unshift({ pid, at: Date.now(), stops: S.run.stops.size, coins: S.run.coins });
      S.run = null; save();
    }
    if (!P.profile && !P.asked && P.walks.length) { P.asked = true; save(); S.view = 'save'; S.then = then; S.error = false; draw(); }
    else then();
  }

  /* --------------------------------------------------------- small pops */

  function pop(n) {
    const d = document.createElement('div');
    d.className = 'coin-pop'; d.textContent = t('passport.plus', { n });
    d.style.top = (64 + document.querySelectorAll('.coin-pop').length * 34) + 'px';
    document.querySelector('.phone').appendChild(d);
    setTimeout(() => d.remove(), 1700);
    const pill = el('coinPill'); if (pill) { pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump'); }
  }
  function popReward(r) {
    document.querySelectorAll('.reward-pop').forEach(x => x.remove());
    const b = document.createElement('button');
    b.className = 'reward-pop'; b.dataset.r = r.id;
    b.innerHTML = `<span>🎁</span><span><b>${esc(t('passport.unlockedPop'))}</b>${esc(t(`passport.rewards.${r.id}.title`))}</span>`;
    b.onclick = () => { b.remove(); S.shown[r.id] = true; open(); };
    document.querySelector('.phone').appendChild(b);
    setTimeout(() => b.remove(), 6000);
  }

  /* ------------------------------------------------------------- screen */

  const nextReward = () => D.rewards.find(r => P.coins < r.at);
  function nextText() {
    const r = nextReward();
    return r ? t('passport.toNext', { n: r.at - P.coins, reward: t(`passport.rewards.${r.id}.title`) }) : t('passport.allUnlocked');
  }

  function open() { S.view = 'passport'; draw(); }
  function close() { const then = S.then; S.view = null; S.then = null; draw(); if (then) then(); }

  // Called after every render so the coin counter and any open passport follow the language.
  function sync() {
    const pill = el('coinPill'); if (!pill) return;
    pill.innerHTML = `<span>🪙</span><b>${P.coins}</b>`;
    pill.setAttribute('aria-label', `${t('passport.title')}: ${t('passport.coins', { n: P.coins })}`);
    pill.title = t('passport.title');
    document.querySelectorAll('.reward-pop').forEach(b => {   // an unlock notice that is still showing follows the language
      b.innerHTML = `<span>🎁</span><span><b>${esc(t('passport.unlockedPop'))}</b>${esc(t(`passport.rewards.${b.dataset.r}.title`))}</span>`;
    });
    draw();
  }

  // Three quick taps on a hidden spot (demo mode only)
  function triple(name, fn) {
    const now = Date.now(); S.taps[name] = (S.taps[name] || []).filter(x => now - x < 1200); S.taps[name].push(now);
    if (S.taps[name].length >= 3 && !live()) { S.taps[name] = []; fn(); }
  }

  function draw() {
    const layer = el('passLayer');
    if (S.map) { S.map.remove(); S.map = null; }
    layer.hidden = !S.view;
    if (!S.view) { layer.innerHTML = ''; return; }
    if (S.view === 'save') return drawSave(layer);

    const next = nextReward(), prev = D.rewards.filter(r => P.coins >= r.at).pop();
    const from = prev ? prev.at : 0, pct = next ? Math.round((P.coins - from) / (next.at - from) * 100) : 100;
    const date = ms => new Date(ms).toLocaleDateString(LANGS[lang].locale || lang, { day: 'numeric', month: 'short' });

    layer.innerHTML = `
      <div class="pass">
        <div class="pass-head">
          <div><div class="eyebrow" id="passTitle">${t('passport.title')}</div>
            <h2>${P.profile ? esc(P.profile.name) : t('passport.guest')}</h2>
            <div class="sub" style="margin-top:2px;font-size:12.5px">${P.profile ? `<bdi>${esc(P.profile.contact)}</bdi>` : t('passport.guestNote')}</div></div>
          <button class="x" id="passClose" aria-label="${t('guide.close')}">✕</button>
        </div>

        <div class="wallet">
          <div class="big" id="coinTotal"><span>🪙</span> ${t('passport.coins', { n: P.coins })}</div>
          <div class="pbar"><i style="width:${pct}%"></i></div>
          <div class="small">${nextText()}</div>
        </div>

        <h3>${t('passport.rewardsTitle')}</h3>
        ${D.rewards.map(r => {
          const on = P.coins >= r.at, shown = on && S.shown[r.id];
          return `<div class="reward ${on ? 'on' : ''}">
            <div class="rrow"><span class="ric">${on ? '🎁' : '🔒'}</span>
              <div><b>${t(`passport.rewards.${r.id}.title`)}</b><span>${on ? t(`passport.rewards.${r.id}.where`) : t('passport.locked', { n: r.at })}</span></div>
              ${on ? `<button class="mini" data-r="${r.id}">${t(shown ? 'passport.hide' : 'passport.show')}</button>` : ''}</div>
            ${shown ? `<div class="qr"><div class="qrbox">${qr(`BTG:${r.id}:${P.codes[r.id]}`)}</div>
              <div class="code" dir="ltr">${P.codes[r.id]}</div><div class="small">${t('passport.showAt')}</div></div>` : ''}
          </div>`;
        }).join('')}

        <h3>${t('passport.collectionsTitle')}</h3>
        ${D.collections.map(c => {
          const n = c.places.filter(id => P.visited[id]).length, full = n === c.places.length;
          return `<div class="coll ${full ? 'full' : ''}">
            <div class="crow"><span class="cic">${c.icon}</span><b>${t('passport.collections.' + c.id)}</b>
              ${full ? `<span class="badge">🏅 ${t('passport.complete')}</span>` : ''}<span class="count" dir="ltr">${n}/${c.places.length}</span></div>
            <div class="pbar"><i style="width:${n / c.places.length * 100}%"></i></div>
            <div class="items">${c.places.map(id => `<span class="${P.visited[id] ? 'got' : ''}">${P.visited[id] ? '✓ ' : ''}${t('places.' + id)}</span>`).join('')}</div>
          </div>`;
        }).join('')}

        <h3>${t('passport.mapTitle')}</h3>
        <div class="passmap"><div id="passMap" dir="ltr"></div></div>

        <h3>${t('passport.walksTitle')}</h3>
        ${P.walks.length ? P.walks.map(w => `<div class="pwalk"><span class="cic">🚶</span>
            <div><b>${t('passport.walkFrom', { gate: t(`personas.${w.pid}.gate`) })}</b><span>${t('passport.walkMeta', { stops: w.stops, coins: w.coins })}</span></div>
            <span class="when">${date(w.at)}</span></div>`).join('')
          : `<div class="small" style="padding:4px 0 6px">${t('passport.noWalks')}</div>`}

        ${!P.profile && P.walks.length ? `<button class="btn gold" id="passSave" style="margin-top:16px">${t('passport.save.cta')}</button>` : ''}
        <div style="height:18px;flex:none"></div>
      </div>`;

    el('passClose').onclick = close;
    layer.querySelectorAll('.mini').forEach(b => b.onclick = () => { S.shown[b.dataset.r] = !S.shown[b.dataset.r]; const y = layer.firstElementChild.scrollTop; draw(); el('passLayer').firstElementChild.scrollTop = y; });
    if (el('passSave')) el('passSave').onclick = () => { S.view = 'save'; S.error = false; draw(); };
    // Hidden demo controls: triple-tap the coin total to fast-forward, triple-tap the title to start over.
    el('coinTotal').onclick = () => triple('ff', () => add(D.coins.fastForward));
    el('passTitle').onclick = () => triple('reset', () => { P = fresh(); S.shown = {}; save(); sync(); });
    drawMap();
  }

  function qr(text) {
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  }

  function drawMap() {
    if (!window.L || !el('passMap')) return;
    const m = S.map = L.map('passMap', { zoomControl: false, attributionControl: false, zoomSnap: 0.25, scrollWheelZoom: false });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(m);
    L.control.attribution({ prefix: false, position: isRtl() ? 'bottomleft' : 'bottomright' })
      .addAttribution(`© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> ${t('map.contributors')}`).addTo(m);
    Object.entries(D.places).forEach(([id, ll]) => {
      const got = !!P.visited[id];
      L.marker(ll, { zIndexOffset: got ? 500 : 0, icon: L.divIcon({ className: '', iconSize: [18, 18], iconAnchor: [9, 9], html: `<div class="pm ${got ? 'got' : ''}">${got ? '✓' : ''}</div>` }) })
        .addTo(m).bindTooltip(`<span dir="${LANGS[lang].dir}">${t('places.' + id)}</span>`, { direction: 'top', offset: [0, -8], className: 'lbl' });
    });
    const fit = () => { if (S.map === m) { m.invalidateSize(false); m.fitBounds(Object.values(D.places), { padding: [16, 16], animate: false }); } };
    fit(); setTimeout(fit, 400);   // again once the screen has finished sliding in
  }

  function drawSave(layer) {
    const name = el('pName') ? el('pName').value : '', contact = el('pContact') ? el('pContact').value : '';
    layer.innerHTML = `
      <div class="sheet-wrap"><form class="sheet" id="passForm" novalidate>
        <div class="eyebrow">${t('passport.title')} · ${t('passport.coins', { n: P.coins })}</div>
        <h2>${t('passport.save.title')}</h2>
        <p class="sub">${t('passport.save.text')}</p>
        <input class="field" id="pName" type="text" maxlength="60" autocomplete="name" placeholder="${t('passport.save.name')}">
        <input class="field" id="pContact" type="text" maxlength="80" autocomplete="email" dir="auto" placeholder="${t('passport.save.contact')}">
        ${S.error ? `<div class="novoice" style="margin-top:8px">${t('passport.save.error')}</div>` : ''}
        <button class="btn gold" type="submit" style="margin-top:14px">${t('passport.save.submit')}</button>
        <button class="btn ghost" type="button" id="passLater">${t('passport.save.later')}</button>
      </form></div>`;
    el('pName').value = name; el('pContact').value = contact;
    el('passLater').onclick = close;
    el('passForm').onsubmit = e => {
      e.preventDefault();
      const n = el('pName').value.trim(), c = el('pContact').value.trim();
      const ok = n && (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || /^\+?[\d\s()-]{7,}$/.test(c));
      if (!ok) { S.error = true; return draw(); }
      P.profile = { name: n, contact: c }; save();
      const then = S.then; S.then = null; S.view = then ? null : 'passport'; sync();
      if (then) then();
    };
  }

  return { begin, visit, listened, endWalk, open, close, sync, nextText, get coins() { return P.coins; } };
})();
