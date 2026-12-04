/* Where to eat: every food place can have the story of the place, told by someone connected to it, and the visitor chooses.
   A sheet of two or three story cards opens when a food place is close on the way, or when the visitor says they are hungry.
   Which places appear is decided in data/walk.js (foodChoices) and sorted here, by distance, time left, group and interests only.
   Uses the page's own functions (t, walk, applyAction, render, speak, recording...), defined in index.html. */

const Food = (() => {
  const W = window.BTG_WALK, TEASER = 20;   // seconds of the place's recorded story played on a choice card
  const FED = {};                            // per visitor: the minute of the last food suggestion or food stop
  let teasing = null;
  const info = id => t('food.places.' + id);

  // The time on the walk, in minutes: the real clock on a live walk, the planned clock in demo mode.
  function now(w) {
    if (live()) return Date.now() / 60000;
    const s = w.stops[w.at], base = W.toMin(s.t);
    if (w.atEnd || !w.f) return base;
    const leave = base + (s.dur || 0);
    return leave + w.f * Math.max(0, W.toMin(w.stops[w.at + 1].t) - leave);
  }
  const reset = pid => { delete FED[pid]; };
  const mark = w => { FED[w.p.id] = now(w); };
  function ate(stop) { if (stop && stop.food) mark(walk()); }   // a food stop counts as a suggestion

  // Up to three places, nearest first. A place that matches one of the visitor's interests counts as 50 m closer.
  function choices(w) {
    const index = id => w.stops.findIndex(s => s.id === id);
    return W.foodChoices(w.p.id, w.mods, { at: w.at, f: w.f }).map(c => {
      const L = index(c.on[0]);
      const metres = L === w.at ? (c.f - w.f) * w.leg.len
        : (1 - w.f) * w.leg.len + w.legs.slice(w.at + 1, L).reduce((n, l) => n + l.len, 0) + c.f * w.legs[L].len;
      return { ...c, metres: Math.max(0, metres), onLeg: L === w.at };
    }).sort((a, b) => (a.metres - 50 * a.interests) - (b.metres - 50 * b.interests)).slice(0, 3);
  }

  // The storyteller's photo is photos/storytellers/<place id>.jpg when there is one; otherwise a simple icon.
  const avatar = (id, icon) => `<div class="avatar teller"><span>${icon || info(id).icon || '🍽'}</span><img src="photos/storytellers/${id}.jpg" alt="" onerror="this.remove()"></div>`;
  function coinLine() {
    const need = BTG_PASSPORT.rewards[0].at - Passport.coins;
    return need <= 0 ? t('food.coinsOn') : t('food.coinsOff', { n: need });
  }

  // Opens the choices. Returns how many places are shown (0 = nothing ahead fits).
  function open(why) {
    const w = walk(), n = choices(w).length;
    if (!n) return 0;
    stopSpeech(); mark(w); st.food = { why }; draw();
    return n;
  }
  function close() { stopTeaser(); st.food = null; overlay.innerHTML = ''; }
  function pick(id) {
    stopTeaser(); st.food = null;
    Guide.note(applyAction('add_food_stop', { food_id: id }));   // the route and the map follow
    render();
  }

  // Called after the walk screen is drawn: redraw an open sheet, or suggest food when a place is close.
  // Never more than one suggestion every 20 minutes, and never over a story card, the chat or the passport.
  function sync(w) {
    if (st.food) return draw();
    if (moving || st.card != null || w.atEnd || Guide.state.open || !document.getElementById('passLayer').hidden || overlay.innerHTML.trim()) return;
    if (FED[w.p.id] != null && now(w) - FED[w.p.id] < W.OFFER_GAP) return;
    if (choices(w).some(c => c.onLeg && c.metres <= W.OFFER_NEAR)) open('near');
  }

  function draw() {
    const list = choices(walk());
    teasing = null;
    if (!list.length) { st.food = null; overlay.innerHTML = ''; return; }
    overlay.innerHTML = `
      <div class="sheet-wrap"><div class="sheet food">
        <div class="eyebrow">${t('food.' + st.food.why)}</div>
        <h2>${t('food.title')}</h2>
        <p class="sub">${t('food.sub')}</p>
        ${list.map(c => { const x = info(c.id); return `
          <div class="fcard" data-id="${c.id}">
            <div class="who">${avatar(c.id)}<div><b>${x.teller}</b><span>${x.tellerRole} · ${t('places.' + c.id)}</span></div>
              <button class="play" data-teaser aria-label="${t('food.teaser')}"><span class="flip">▶</span></button></div>
            <div class="tease"><div class="tbar"><i></i></div><p>${x.teaser}</p></div>
            <div class="facts"><span>🍽 ${x.order}</span><span><bdi dir="ltr">${x.price}</bdi></span>
              <span>🚶 ${t('food.away', { min: Math.max(1, Math.ceil(c.metres / 60)) })}</span>
              <span>⏱ ${t('food.stay', { min: c.minutes })} · ${t('food.arrive', { t: c.arrival })}</span></div>
            <div class="chips">${c.dietary.map(d => `<div class="chip sm on">${t('kaak.diet.' + d)}</div>`).join('')}</div>
            <div class="coinline">🪙 ${coinLine()}</div>
            <button class="btn sm" data-eat>${t('food.eat')}</button>
          </div>`; }).join('')}
        <p class="fair">${t('food.fair')}</p>
        <button class="btn ghost" id="foodNo">${t('food.notNow')}</button>
      </div></div>`;
    overlay.querySelectorAll('.fcard').forEach(el => {
      el.querySelector('[data-teaser]').onclick = () => teaser(el);
      el.querySelector('[data-eat]').onclick = () => pick(el.dataset.id);
    });
    document.getElementById('foodNo').onclick = close;
  }

  // The teaser: the first 20 seconds of the place's recorded story, or the computer voice reading the short text.
  function stopTeaser() {
    if (teasing && recNow) { recNow.pause(); recNow.currentTime = 0; recNow.heard = 0; }
    teasing = null; stopSpeech();
    overlay.querySelectorAll('.fcard.on').forEach(el => {
      el.classList.remove('on'); el.querySelector('.tbar i').style.cssText = '';
      const b = el.querySelector('[data-teaser]'); b.innerHTML = '<span class="flip">▶</span>'; b.setAttribute('aria-label', t('food.teaser'));
    });
  }
  async function teaser(el) {
    const id = el.dataset.id, was = teasing === id;
    stopTeaser(); if (was) return;
    teasing = id; el.classList.add('on');
    const b = el.querySelector('[data-teaser]'), bar = el.querySelector('.tbar i');
    b.textContent = '■'; b.setAttribute('aria-label', t('food.stop'));
    const end = () => { if (teasing === id) stopTeaser(); };
    const a = await recording(id);
    if (teasing !== id) return;
    if (a) {
      a.currentTime = 0;
      const p = playRecording(a, at => { bar.style.width = Math.min(100, at / TEASER * 100) + '%'; if (at >= TEASER) end(); }, end);
      if (p) p.catch(end);
    } else {
      const text = info(id).teaser, voiced = speak(text, { rate: 0.95, pitch: 1 }, end);
      bar.style.transition = `width ${voiced ? text.length * 75 : text.length * 60 + 1000}ms linear`;
      setTimeout(() => { if (teasing === id) bar.style.width = '100%'; }, 30);
    }
  }

  return { open, close, sync, reset, ate, avatar, coinLine, choices };
})();
