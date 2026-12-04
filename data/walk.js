/* The walks, the food places that can be added to them, and the rules for changing a walk.
   Loaded by the page (as window.BTG_WALK) and by server.mjs, so both agree on what a change does.
   No wording here: names and stories live in lang/<code>.js under the same ids. */
(function (root) {
  const personas = {
    family: {
      id: 'family', clock: '1:00', deadline: '2:30',
      answers: { time: 't90', who: 'family', care: ['islamic', 'food'] },
      // dur = minutes spent at the stop; optional = dropped first when the walk is shortened
      walk: [
        { id: 'damascus', t: '1:00', dur: 5 },
        { id: 'kaak',     t: '1:12', dur: 5, food: true },
        { id: 'qattanin', t: '1:25', dur: 8 },
        { id: 'qibli',    t: '1:40', dur: 10, character: true },
        { id: 'dome',     t: '1:55', dur: 10 },
        { id: 'sabil',    t: '2:08', dur: 8, optional: true },
        { id: 'asr',      t: '2:20', goal: true },
      ],
    },
    european: {
      id: 'european', clock: '11:00', deadline: '2:00', slack: 15,   // slack = minutes this visitor can run over; the family's prayer time has none
      answers: { time: 't180', who: 'solo', care: ['christian', 'history'] },
      walk: [
        { id: 'jaffa',     t: '11:00', dur: 5 },
        { id: 'citadel',   t: '11:15', dur: 25, character: true },
        { id: 'cqroad',    t: '11:45', dur: 10, optional: true },
        { id: 'sepulchre', t: '12:00', dur: 45, character: true },
        { id: 'hummus',    t: '12:50', dur: 30, food: true },
        { id: 'muristan',  t: '1:25', dur: 10, optional: true },
        { id: 'via',       t: '1:40', dur: 10 },
        { id: 'back',      t: '2:00', goal: true },
      ],
    },
  };

  // The family's shortened walk is part of the scripted demo: a quicker Dome of the Rock, then prayer.
  const SHORT = { family: { dome: { id: 'domeShort', t: '2:06' }, asr: { id: 'asrLate', t: '2:18' } } };

  // Food places the visitor can choose to eat at. `on` = the two stops it sits between, `f` = how far along that leg,
  // `dur` = minutes there, `tags` = the interests (from the three questions) it speaks to.
  // There is deliberately nothing here about payment or partnership: it must never decide who is suggested.
  const foods = {
    falafel:  { id: 'falafel',  persona: 'family',   on: ['kaak', 'qattanin'], f: 0.30, dur: 6,  diet: ['halal', 'vegetarian', 'kids'], tags: ['food', 'markets'] },
    mutabbaq: { id: 'mutabbaq', persona: 'family',   on: ['kaak', 'qattanin'], f: 0.55, dur: 8,  diet: ['halal', 'vegetarian', 'kids'], tags: ['food', 'history'] },
    juice:    { id: 'juice',    persona: 'family',   on: ['kaak', 'qattanin'], f: 0.78, dur: 3,  diet: ['halal', 'vegetarian', 'kids'], tags: ['food'] },
    coffee:   { id: 'coffee',   persona: 'european', on: ['muristan', 'via'],  f: 0.16, dur: 8,  diet: ['halal', 'vegetarian'], tags: ['history'] },
    knafeh:   { id: 'knafeh',   persona: 'european', on: ['muristan', 'via'],  f: 0.34, dur: 10, diet: ['halal', 'vegetarian'], tags: ['food', 'history'] },
    sesame:   { id: 'sesame',   persona: 'european', on: ['muristan', 'via'],  f: 0.60, dur: 5,  diet: ['halal', 'vegetarian', 'kids'], tags: ['markets', 'history'] },
  };
  const diets = { kaak: ['halal', 'vegetarian', 'kids'], hummus: ['halal', 'vegetarian'] };
  const OFFER_GAP = 20;     // minutes between two food suggestions
  const OFFER_NEAR = 150;   // metres: suggest food when a place is this close on the way

  const questions = [
    { key: 'time', opts: ['t45', 't90', 't180', 'half'] },
    { key: 'who',  opts: ['solo', 'partner', 'family', 'friends', 'elders'] },
    { key: 'care', multi: true, opts: ['islamic', 'christian', 'jewish', 'history', 'markets', 'food'] },
  ];

  // Some stops are the same place under another name (same photos, same spot on the map)
  const PLACE = { domeShort: 'dome', asr: 'qibli', asrLate: 'qibli', back: 'jaffa' };
  const place = id => PLACE[id] || id;

  // Clock arithmetic on "h:mm" strings (the walks run from late morning to mid afternoon)
  const toMin = t => { const [h, m] = t.split(':').map(Number); return (h < 8 ? h + 12 : h) * 60 + m; };
  const toClock = n => { const h = Math.floor(n / 60) % 24, m = n % 60; return `${h > 12 ? h - 12 : h}:${String(m).padStart(2, '0')}`; };
  const addMin = (t, n) => toClock(toMin(t) + n);

  const newMods = () => ({ skipped: [], added: [], short: false });
  function cleanMods(pid, m) {   // tolerate anything a client sends
    const ids = personas[pid].walk.map(s => s.id), m_ = m || {};
    return {
      skipped: [...new Set((Array.isArray(m_.skipped) ? m_.skipped : []).filter(id => ids.includes(id)))],
      added: [...new Set((Array.isArray(m_.added) ? m_.added : []).filter(id => foods[id] && foods[id].persona === pid))],
      short: !!m_.short,
    };
  }

  // The walk as it stands after the visitor's changes.
  function currentStops(pid, mods) {
    const P = personas[pid], scripted = mods.short && SHORT[pid];
    const out = []; let shift = 0;
    P.walk.forEach((s, i) => {
      if (mods.skipped.includes(s.id)) { if (!scripted) shift -= s.dur || 0; return; }
      const x = scripted && scripted[s.id] ? { ...s, ...scripted[s.id] } : { ...s };
      x.t = addMin(x.t, shift); out.push(x);
      mods.added.map(id => foods[id]).filter(fd => fd.on[0] === s.id).forEach(fd => {
        const next = P.walk[i + 1], gap = Math.max(0, toMin(next.t) - toMin(s.t) - (s.dur || 0));
        out.push({ id: fd.id, food: true, added: true, on: fd.on, f: fd.f, dur: fd.dur, t: addMin(x.t, (s.dur || 0) + Math.round(gap * fd.f)) });
        shift += fd.dur;
      });
    });
    return out;
  }
  const skippedStops = (pid, mods) => personas[pid].walk.filter(s => mods.skipped.includes(s.id));
  const arrival = (pid, mods) => { const s = currentStops(pid, mods); return s[s.length - 1].t; };

  // One change to the walk. pos = { at: index of the last stop reached, f: fraction walked of the leg after it }.
  // Returns { ok, mods, result } where result is what the guide is told happened.
  function applyTool(pid, mods, pos, name, input) {
    const P = personas[pid], stops = currentStops(pid, mods), at = Math.max(0, Math.min(pos.at | 0, stops.length - 1));
    const fail = (error, extra) => ({ ok: false, mods, result: { ok: false, error, ...extra } });
    const done = (m, extra) => ({ ok: true, mods: m, result: { ok: true, ...extra, arrival: arrival(pid, m), deadline: P.deadline } });
    const index = id => stops.findIndex(s => s.id === id || place(s.id) === id);

    if (name === 'add_food_stop') {
      const fd = foods[input && input.food_id];
      if (!fd || fd.persona !== pid) return fail('not_on_this_walk');
      if (mods.added.includes(fd.id)) return fail('already_added');
      if (mods.added.some(x => foods[x].on[0] === fd.on[0])) return fail('already_eating_on_this_stretch');
      const a = index(fd.on[0]), b = index(fd.on[1]);
      if (a < 0 || b !== a + 1) return fail('not_on_this_walk');
      if (a < at || (a === at && (pos.f || 0) >= fd.f - 0.01)) return fail('already_passed');
      return done({ ...mods, added: [...mods.added, fd.id] }, { added: fd.id, minutes: fd.dur });
    }

    if (name === 'skip_stop') {
      const id = input && input.stop_id, i = index(id);
      if (i < 0) return fail('not_on_this_walk');
      const s = stops[i];
      if (i <= at) return fail('already_reached');
      if (i === stops.length - 1) return fail('cannot_skip_last_stop');
      if (s.added) return done({ ...mods, added: mods.added.filter(x => x !== s.id) }, { skipped: s.id, minutes_saved: s.dur });
      if (mods.added.some(x => foods[x].on.includes(place(s.id)) || foods[x].on.includes(s.id))) return fail('a_food_stop_you_added_depends_on_it');
      const base = P.walk.find(x => x.id === s.id || place(x.id) === place(s.id) && !mods.skipped.includes(x.id));
      return done({ ...mods, skipped: [...mods.skipped, base.id] }, { skipped: base.id, minutes_saved: base.dur || 0 });
    }

    if (name === 'shorten_route') {
      const anchors = mods.added.flatMap(x => foods[x].on);
      const drop = stops.filter((s, i) => i > at && s.optional && !anchors.includes(s.id)).map(s => s.id);
      const quick = !!SHORT[pid] && !mods.short && Object.keys(SHORT[pid]).some(id => index(id) > at);
      if (!drop.length && !quick) return fail('nothing_left_to_shorten');
      return done({ ...mods, skipped: [...mods.skipped, ...drop], short: mods.short || quick }, { shortened: true, dropped: drop });
    }
    return fail('unknown_tool');
  }

  // The food places this visitor could still choose now. Only four things decide it: whether the place is still ahead
  // (distance; the page sorts by it), the time left, the group, and the visitor's interests.
  function foodChoices(pid, mods, pos) {
    const P = personas[pid], limit = toMin(P.deadline) + (P.slack || 0);
    return Object.values(foods).filter(fd => fd.persona === pid).map(fd => {
      const r = applyTool(pid, mods, pos, 'add_food_stop', { food_id: fd.id });
      if (!r.ok) return null;                                                   // behind the visitor, or not on this walk
      if (toMin(r.result.arrival) > limit) return null;                         // no time for it
      if (P.answers.who === 'family' && !fd.diet.includes('kids')) return null;  // must suit children
      return { id: fd.id, minutes: fd.dur, arrival: r.result.arrival, dietary: fd.diet,
        interests: fd.tags.filter(x => P.answers.care.includes(x)).length, on: fd.on, f: fd.f };
    }).filter(Boolean);
  }

  // What the guide is told about the walk right now.
  function describe(pid, mods, pos) {
    const P = personas[pid], stops = currentStops(pid, mods), at = Math.max(0, Math.min(pos.at | 0, stops.length - 1));
    return {
      visitor: pid, deadline: P.deadline, arrival_at_last_stop: arrival(pid, mods),
      stops: stops.map((s, i) => ({ id: s.id, time: s.t, status: i < at ? 'visited' : i === at ? 'here_or_just_left' : 'ahead',
        ...(s.food ? { food: true } : {}), ...(s.optional ? { optional: true } : {}), ...(s.added ? { added_by_visitor: true } : {}) })),
      skipped: mods.skipped, shortened: mods.short,
      food_places_the_visitor_can_choose_now: foodChoices(pid, mods, pos).map(c => ({ id: c.id, minutes: c.minutes, arrival_if_chosen: c.arrival })),
    };
  }

  root.BTG_WALK = { personas, foods, diets, questions, place, toMin, OFFER_GAP, OFFER_NEAR, newMods, cleanMods, currentStops, skippedStops, arrival, applyTool, foodChoices, describe };
})(typeof window !== 'undefined' ? window : globalThis);
