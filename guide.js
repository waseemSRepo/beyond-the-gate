/* "Ask the guide": the floating button and chat shown during a walk.
   Questions go to the server (/api/guide), which holds the API key and talks to Claude.
   When the server or the AI service cannot be reached, the chat offers pre-written answers instead.
   Uses the page's own functions (t, walk, applyAction, render), defined in index.html. */

const Guide = (() => {
  const S = { open: false, busy: false, live: null, offline: false, msgs: [] };
  const OFFLINE = ['open', 'pray', 'kids', 'hungry', 'late'];   // 'hungry' opens the food choices (food.js)
  const el = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function reset() { S.msgs = []; S.busy = false; S.offline = false; }

  // Called after every render: show the button on walk screens only, just above the bottom buttons.
  function sync() {
    const inWalk = !!SCENES[scene].walk, fab = el('fab');
    if (!inWalk) S.open = false;
    fab.hidden = !inWalk || S.open;
    fab.innerHTML = `<span class="ic">💬</span>${t('guide.fab')}`;
    fab.setAttribute('aria-label', t('guide.fab'));
    const below = el('cardLayer').hidden ? el('foot').offsetHeight + el('navpanel').offsetHeight : el('cardFoot').offsetHeight;
    fab.style.bottom = (below + 12) + 'px';
    draw();
  }

  async function check() {
    if (location.protocol === 'file:') { S.live = false; return; }
    try {
      const r = await fetch('api/guide/status', { signal: AbortSignal.timeout(3000) });
      S.live = r.ok && (await r.json()).live === true;
    } catch (e) { S.live = false; }
  }
  function goOffline() {
    S.live = false;
    if (!S.offline) { S.offline = true; S.msgs.push({ role: 'note', key: 'guide.offlineNote' }); }
  }

  async function open() {
    S.open = true; el('fab').hidden = true; draw();
    if (S.live === null) await check();
    if (!S.live) goOffline();
    draw();
    const input = el('chatInput'); if (input) input.focus();
  }
  function close() { S.open = false; sync(); }

  // A change to the walk becomes a small line in the chat.
  function noteFor(r) {
    if (!r || !r.ok) return;
    const x = r.result;
    if (x.added) S.msgs.push({ role: 'note', key: 'guide.did.added', nameKey: `stops.${x.added}.name`, ok: true });
    else if (x.skipped) S.msgs.push({ role: 'note', key: 'guide.did.skipped', nameKey: `stops.${x.skipped}.name`, ok: true });
    else if (x.shortened) S.msgs.push({ role: 'note', key: 'guide.did.shortened', t: x.arrival, ok: true });
  }

  // One of the pre-written answers. "hungry" and "late" still change the walk, so the demo works offline.
  function answerOffline(k) {
    if (!k) { S.msgs.push({ role: 'note', key: 'guide.offlineNote' }); return false; }
    const pid = walk().p.id, base = `guide.offline.${k}.`;
    const pick = v => (typeof v === 'string' ? v : v[pid]);
    let text, changed = false;
    if (k === 'hungry') text = t(base + (Food.open('asked') ? 'ok' : 'fail'));   // the visitor chooses from the places' stories
    else if (k === 'late') {
      const r = applyAction('shorten_route', {});
      noteFor(r); changed = r.ok;
      text = r.ok ? pick(t(base + 'ok')).replace('{t}', r.result.arrival) : t(base + 'fail');
    } else text = pick(t(base + 'a'));
    S.msgs.push({ role: 'assistant', text });
    return changed;
  }

  async function send(text) {
    text = (text || '').trim();
    if (!text || S.busy) return;
    S.msgs.push({ role: 'user', text });
    const example = OFFLINE.find(k => t(`guide.offline.${k}.q`) === text);

    if (example === 'hungry') { answerOffline(example); return draw(); }   // tapping "I'm hungry" always opens the food choices, with or without the AI
    if (!S.live) { goOffline(); return answerOffline(example) ? render() : draw(); }

    S.busy = true; draw();
    try {
      const w = walk(), def = SCENES[scene].walk;
      const res = await fetch('api/guide', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(45000),
        body: JSON.stringify({
          lang, persona: w.p.id,
          messages: S.msgs.filter(m => m.role !== 'note').slice(-12).map(m => ({ role: m.role, text: m.text })),
          state: {
            at: w.at, f: w.f, mods: w.mods, late: !!def.late && !w.short,
            near: w.atEnd ? '' : stepText(w.leg.texts[Math.min(st.step || 0, w.leg.texts.length - 1)]),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok || data.offline) throw new Error('offline');
      (data.actions || []).forEach(a => noteFor(applyAction(a.name, a.input)));   // the map follows the guide's changes
      S.msgs.push({ role: 'assistant', text: data.reply || t('guide.dontKnow') });
      S.busy = false;
      (data.actions || []).length ? render() : draw();
    } catch (e) {
      S.busy = false; goOffline();
      answerOffline(example) ? render() : draw();
    }
  }

  function draw() {
    const layer = el('chatLayer');
    layer.hidden = !S.open;
    if (!S.open) return;
    const typed = el('chatInput') ? el('chatInput').value : '';
    const bubble = m => {
      if (m.role === 'note') return `<div class="note ${m.ok ? 'ok' : ''}">${m.ok ? '✓ ' : ''}${esc(t(m.key, { name: m.nameKey ? t(m.nameKey) : '', t: m.t || '' }))}</div>`;
      return `<div class="msg ${m.role}" dir="auto">${esc(m.text)}</div>`;
    };
    const chips = S.offline ? OFFLINE.map(k => t(`guide.offline.${k}.q`)) : t('guide.suggest');
    layer.innerHTML = `
      <div class="chat-back" id="chatBack"></div>
      <div class="chat" role="dialog" aria-label="${esc(t('guide.title'))}">
        <div class="chat-head"><b>💬 ${esc(t('guide.title'))}</b><button id="chatClose" aria-label="${esc(t('guide.close'))}">✕</button></div>
        <div class="chat-msgs" id="chatMsgs">
          <div class="msg assistant">${esc(t('guide.intro'))}</div>
          ${S.msgs.map(bubble).join('')}
          ${S.busy ? `<div class="msg assistant wait">${esc(t('guide.thinking'))}</div>` : ''}
        </div>
        <div class="chat-chips">${chips.map(c => `<button class="chip sm" ${S.busy ? 'disabled' : ''}>${esc(c)}</button>`).join('')}</div>
        <form class="chat-form" id="chatForm">
          <input id="chatInput" type="text" maxlength="300" autocomplete="off" placeholder="${esc(t('guide.placeholder'))}" ${S.busy ? 'disabled' : ''}>
          <button type="submit" aria-label="${esc(t('guide.send'))}" ${S.busy ? 'disabled' : ''}><span class="flip">➤</span></button>
        </form>
      </div>`;
    el('chatInput').value = typed;
    el('chatClose').onclick = close;
    el('chatBack').onclick = close;
    el('chatForm').onsubmit = e => { e.preventDefault(); const v = el('chatInput').value; el('chatInput').value = ''; send(v); };
    layer.querySelectorAll('.chat-chips button').forEach(b => b.onclick = () => send(b.textContent));
    el('chatMsgs').scrollTop = el('chatMsgs').scrollHeight;
  }

  return { open, close, sync, reset, send, note: noteFor, state: S };
})();
