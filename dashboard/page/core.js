// Shared state, helpers and page switching for SCE Lab Live.
(function () {
  const S = (window.SCE = window.SCE || {});
  S.pages = {};          // id -> {init(root), draw(root)}
  S.ready = {};          // id -> true once the template is in place
  S.current = 'overview';
  S.state = { wave: null, item: 'Q8v2part2', stat: 'median', view: 'mtd', period: 'month', arms: null, hvItem: 'Q9_binmean', hvRange: '36' };

  const ARM_ORDER = ['A_noweb_nomemory', 'B_web_nomemory', 'C_noweb_memory', 'D_web_memory', 'E_customweb_nomemory',
    'A_noweb_nomemory_haiku', 'B_web_nomemory_haiku', 'E_customweb_nomemory_haiku'];
  S.ARM_ORDER = ARM_ORDER;
  S.HUMAN_COLOR = 'var(--color-fg)';
  S.PAST_COLOR = 'var(--color-fg-muted)';
  S.armShort = (a) => ({ A_noweb_nomemory: 'A', B_web_nomemory: 'B', C_noweb_memory: 'C', D_web_memory: 'D', E_customweb_nomemory: 'E',
    A_noweb_nomemory_haiku: 'A·H', B_web_nomemory_haiku: 'B·H', E_customweb_nomemory_haiku: 'E·H' }[a] || a);
  // second model (Claude Haiku): same color as its GPT twin, drawn hollow or dashed
  S.isHaiku = (a) => /_haiku$/.test(a || '');
  S.twin = (a) => String(a).replace(/_haiku$/, '');
  S.armName = (a) => {
    const d = S.get('arms');
    const r = d.ok ? d.rows.find((x) => x.arm === a) : null;
    return r ? r.name : a;
  };
  S.armColor = (a) => {
    const i = ARM_ORDER.indexOf(S.twin(a));
    return dash.colors[(i < 0 ? 4 : i) % dash.colors.length];
  };
  S.armList = () => {
    const d = S.get('arms');
    return d.ok ? d.rows.map((r) => r.arm) : ARM_ORDER.slice();
  };
  // versions that ran in a month (E starts in its start_wave)
  S.armsIn = (w) => {
    const d = S.get('arms');
    if (!d.ok) return ARM_ORDER.slice();
    return d.rows.filter((r) => !r.start_wave || !w || w >= r.start_wave).map((r) => r.arm);
  };

  // dash.data wrapper → {ok, status, rows, message}
  S.get = (id) => {
    const d = dash.data(id);
    const rows = Array.isArray(d.data) ? d.data : [];
    return { ok: d.status === 'ok', status: d.status, rows, message: d.message, refreshing: d.refreshing };
  };
  S.failed = (id) => ['error', 'missing', 'connect', 'declined'].includes(dash.data(id).status);

  // ---------- formatting ----------
  const f1 = d3.format(',.1f');
  const f2 = d3.format(',.2f');
  const fInt = d3.format(',');
  S.fmtInt = (v) => (v == null || isNaN(v) ? '—' : fInt(Math.round(v)));
  S.fmtMoney = (v) => (v == null || isNaN(v) ? '—' : '$' + f2(v));
  S.fmtNum = (v, unit) => {
    if (v == null || isNaN(v)) return '—';
    const s = Math.abs(v) >= 100 ? fInt(Math.round(v)) : f1(v);
    return s.replace(/\.0$/, '').replace(/^-/, '−') + (unit || '');
  };
  S.fmt2 = (v, unit) => (v == null || isNaN(v) ? '—' : f2(v).replace(/^-/, '−') + (unit || ''));
  S.fmtPP = (v) => (v == null || isNaN(v) ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '±') + f1(Math.abs(v)).replace(/\.0$/, '') + ' pp');
  S.fmtGap = (v, unit) => {
    if (v == null || isNaN(v)) return '—';
    const r = Math.round(v * 10) / 10;
    return (r > 0 ? '+' : r < 0 ? '−' : '±') + f1(Math.abs(r)).replace(/\.0$/, '') + (unit === '%' ? ' pp' : '');
  };
  S.parseDay = (s) => new Date(String(s).slice(0, 10) + 'T00:00:00Z');
  S.fmtDay = (s) => (s ? d3.utcFormat('%b %-d, %Y')(S.parseDay(s)) : '—');
  S.fmtDayShort = (s) => d3.utcFormat('%b %-d')(S.parseDay(s));
  S.monthDate = (w) => new Date(String(w).slice(0, 7) + '-01T00:00:00Z');
  S.fmtWave = (w) => (w ? d3.utcFormat('%B %Y')(S.monthDate(w)) : '—');
  S.fmtWaveShort = (w) => (w ? d3.utcFormat('%b %Y')(S.monthDate(w)) : '—');
  S.fmtStamp = (s) => {
    if (!s) return '—';
    const d = new Date(s);
    return isNaN(d) ? s : d3.utcFormat('%b %-d, %Y, %H:%M UTC')(d);
  };
  S.statName = (s) => ({ median: 'median', mean: 'mean', p25: '25th percentile', p75: '75th percentile' }[s] || s);

  // ---------- questions ----------
  S.q = (item) => {
    const d = S.get('questions');
    return (d.ok && d.rows.find((r) => r.item === item)) || { item, label: item, unit: '', stat: 'mean', text: '', order: 999 };
  };
  // plainer names for the questions people compare most
  const LABELS = {
    Q8v2part2: 'Expected inflation, next 12 months (single number)', Q9_binmean: 'Expected inflation, next 12 months (from probability ranges)',
    Q9bv2part2: 'Expected inflation, 3 years ahead (single number)', Q9c_binmean: 'Expected inflation, 3 years ahead (from probability ranges)',
    Q1apart2: 'Expected inflation, 5 years ahead (single number)', Q9new2_binmean: 'Expected inflation, 5 years ahead (from probability ranges)',
    Q23v2part2: 'Expected earnings growth, same job (single number)', Q24_binmean: 'Expected earnings growth, same job (from probability ranges)',
    Q31v2part2: 'Expected U.S. home price change, next 12 months (single number)', C1_binmean: 'Expected U.S. home price change, next 12 months (from probability ranges)',
    C2part2: 'Expected U.S. home price change, 3 years ahead (single number)', Q25v2part2: 'Expected household income change, next 12 months',
    Q26v2part2: 'Expected household spending change, next 12 months', Q27v2part2: 'Expected change in taxes at the same income, next 12 months',
    C3part2: 'Expected change in U.S. government debt, next 12 months',
  };
  S.label = (item) => LABELS[item] || S.q(item).label;
  // question wording without the survey's fill-in codes
  S.qtext = (item) => String(S.q(item).text || '')
    .replace(/\{(Q8v2|Q9bv2|Q1a)_word\}/g, 'inflation [or deflation]')
    .replace(/\{\w+_word\}/g, 'increase [or decrease]')
    .replace(/\{H(\d+)\}/g, (m, n) => `[${n} months from now]`)
    .replace(/\{MAIN\}/g, 'main ')
    .replace(/\{[A-Z_0-9]+\}/g, '[…]');
  S.unit = (item) => S.q(item).unit || (/^C4_/.test(item) ? '%' : '');
  S.statOf = (item) => S.q(item).stat || 'mean';
  S.byOrder = (a, b) => (S.q(a).order || 999) - (S.q(b).order || 999);

  // ---------- AI survey months ----------
  S.waves = (rows) => Array.from(new Set(rows.map((r) => r.wave).filter(Boolean))).sort();
  S.allWaves = () => {
    const sm = S.get('stats_monthly');
    const st = S.get('status');
    const ws = new Set(sm.ok ? S.waves(sm.rows) : []);
    if (st.ok && st.rows[0] && st.rows[0].wave) ws.add(st.rows[0].wave);
    return Array.from(ws).sort();
  };
  S.latestWave = () => {
    const st = S.get('status');
    if (st.ok && st.rows[0]) return st.rows[0].wave;
    const ws = S.allWaves();
    return ws[ws.length - 1] || null;
  };
  S.wave = () => {
    const ws = S.allWaves();
    if (S.state.wave && ws.includes(S.state.wave)) return S.state.wave;
    return S.latestWave();
  };
  S.isCurrent = (w) => w === S.latestWave();

  // ---------- real SCE (New York Fed's published series, all respondents) ----------
  let HX = null, HXrows = null, HXmeta = null;
  S.H = () => {
    const h = S.get('sce_human'), m = S.get('sce_human_series');
    if (!h.ok || !m.ok) return null;
    if (HXrows === h.rows && HXmeta === m.rows && HX) return HX;
    HXrows = h.rows; HXmeta = m.rows;
    const byKey = new Map();
    for (const s of m.rows) {
      if (!s.item) continue;
      const k = [s.item, s.stat, s.dimension || 'All', s.group || 'All', s.code == null ? '' : s.code, s.bucket || ''].join('|');
      if (!byKey.has(k)) byKey.set(k, s);
    }
    const byMonth = new Map(h.rows.map((r) => [r.month, r]));
    const months = h.rows.map((r) => r.month).sort();
    const items = new Set(m.rows.filter((s) => s.item).map((s) => s.item));
    HX = { byKey, byMonth, months, items, last: months[months.length - 1], meta: m.rows };
    return HX;
  };
  S.hSeries = (item, stat, o) => {
    const H = S.H();
    if (!H) return null;
    o = o || {};
    const k = [item, stat, o.dim || 'All', o.group || 'All', o.code == null ? '' : o.code, o.bucket || ''].join('|');
    return H.byKey.get(k) || null;
  };
  S.hHas = (item, stat, o) => !!S.hSeries(item, stat, o);
  // month to compare with an AI month: the same month if published, else the latest one before it
  S.hMonth = (w) => {
    const H = S.H();
    if (!H || !w) return null;
    if (H.byMonth.has(w)) return { month: w, exact: true };
    const before = H.months.filter((m) => m <= w);
    return before.length ? { month: before[before.length - 1], exact: false } : null;
  };
  S.hVal = (item, stat, w, o) => {
    const s = S.hSeries(item, stat, o);
    const hm = S.hMonth(w);
    if (!s || !hm) return null;
    const r = S.H().byMonth.get(hm.month);
    const v = r ? r[s.id] : null;
    return v == null ? null : { v, month: hm.month, exact: hm.exact, id: s.id, series: s };
  };
  S.hLine = (item, stat, o) => {
    const s = S.hSeries(item, stat, o);
    if (!s) return [];
    return S.H().months.map((m) => ({ month: m, v: S.H().byMonth.get(m)[s.id] })).filter((p) => p.v != null);
  };
  // which statistic to compare for an item: its headline statistic if the real SCE has it, else any it has
  S.hStat = (item) => {
    const st = S.statOf(item);
    if (S.hHas(item, st)) return st;
    for (const s of ['median', 'mean']) if (S.hHas(item, s)) return s;
    return null;
  };
  S.hNote = (w) => {
    const hm = S.hMonth(w);
    if (!hm) return 'Real SCE: not loaded.';
    return hm.exact ? `Real SCE: ${S.fmtWave(hm.month)}` : `Real SCE: ${S.fmtWave(hm.month)} (latest published; ${S.fmtWave(w)} not out yet)`;
  };
  S.markH = (e, h) => (h ? S.mark(e, 'sce_human', h.id, { month: h.month }) : e);

  // ---------- small DOM helpers ----------
  S.el = (tag, attrs, text) => {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v == null) continue;
      if (k === 'class') e.className = v; else e.setAttribute(k, v);
    }
    if (text != null) e.textContent = text;
    return e;
  };
  S.mark = (e, source, field, where) => {
    e.setAttribute('data-source', source);
    if (field) e.setAttribute('data-field', field);
    if (where) e.setAttribute('data-where', Object.entries(where).map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v)).join('&'));
    return e;
  };
  S.$ = (sel, root) => (root || document).querySelector(sel);
  S.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  // fill marks of a one-row dataset
  S.fillRow = (root, id, fmt) => {
    const d = S.get(id);
    S.$$(`[data-source="${id}"][data-field][data-row="0"]`, root).forEach((e) => {
      if (!d.ok) { if (S.failed(id)) { e.classList.remove('dash-skeleton'); e.textContent = '—'; } return; }
      e.classList.remove('dash-skeleton');
      const f = e.getAttribute('data-field');
      const v = d.rows[0] ? d.rows[0][f] : null;
      e.textContent = fmt && fmt[f] ? fmt[f](v) : v == null ? '—' : typeof v === 'number' ? S.fmtInt(v) : String(v);
    });
  };

  S.empty = (box, text, failed) => {
    box.classList.remove('dash-skeleton');
    box.replaceChildren(S.el('div', { class: 'sce-empty' + (failed ? ' sce-failed' : '') }, text));
  };
  S.notReady = (box, ids) => {
    for (const id of ids) {
      const d = S.get(id);
      if (S.failed(id)) { S.empty(box, 'This part failed to load.', true); return true; }
      if (!d.ok) { box.replaceChildren(); box.classList.add('dash-skeleton'); return true; }
    }
    box.classList.remove('dash-skeleton');
    return false;
  };

  // select helpers
  S.setOptions = (sel, opts, value) => {
    const cur = value != null ? value : sel.value;
    const same = sel.options.length === opts.length && opts.every((o, i) => sel.options[i].value === String(o.value) && sel.options[i].text === o.label);
    if (!same) {
      sel.replaceChildren(...opts.map((o) => {
        if (o.group) { const g = document.createElement('optgroup'); g.label = o.group; return g; }
        return new Option(o.label, o.value);
      }));
    }
    if (opts.some((o) => String(o.value) === String(cur))) sel.value = cur;
    else if (opts.length) sel.value = opts.find((o) => !o.group).value;
    return sel.value;
  };
  // question picker grouped by topic
  S.itemOptions = (items) => {
    const MOD = { section_a: 'Inflation, prices and the economy', section_b: 'Work and earnings', section_c: 'Household finances and markets' };
    const sorted = items.slice().sort(S.byOrder);
    return sorted.map((i) => ({ value: i, label: S.label(i) + (S.H() && S.H().items.has(i) ? '  · real SCE too' : '') }));
  };
  S.seg = (box, value, onPick) => {
    S.$$('button', box).forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.v === value ? 'true' : 'false');
      if (!b._wired) { b._wired = true; b.addEventListener('click', () => onPick(b.dataset.v)); }
    });
  };
  S.legend = (box, arms, extra) => {
    if (!box) return;
    const kids = arms.map((a) => {
      const s = S.el('span');
      const sw = S.el('i', { class: 'sce-sw' });
      sw.style.background = S.armColor(a);
      if (S.isHaiku(a)) { sw.classList.add('sce-sw-hollow'); sw.style.borderColor = S.armColor(a); }
      s.append(sw, document.createTextNode(S.armName(a)));
      return s;
    });
    for (const x of extra || []) {
      const s = S.el('span');
      const sw = S.el('i', { class: 'sce-sw sce-sw-' + (x.shape || 'dot') });
      sw.style.background = x.color;
      s.append(sw, document.createTextNode(x.name));
      kids.push(s);
    }
    box.replaceChildren(...kids);
  };
  S.HUMAN_KEY = { name: 'Real SCE (New York Fed, all respondents)', color: 'var(--color-fg)', shape: 'diamond' };
  S.PAST_KEY = { name: 'Same 1,200 people, their latest real year', color: 'var(--color-fg-muted)', shape: 'tick' };
  S.armChips = (box, arms, set, onChange) => {
    box.replaceChildren(...arms.map((a) => {
      const b = S.el('button', { type: 'button', class: 'sce-chip', 'aria-pressed': set.has(a) ? 'true' : 'false' });
      const sw = S.swatch(a);
      if (S.isHaiku(a)) { sw.classList.add('sce-sw-hollow'); sw.style.borderColor = S.armColor(a); }
      b.append(sw, document.createTextNode(S.armName(a)));
      b.addEventListener('click', () => { if (set.has(a)) { if (set.size > 1) set.delete(a); } else set.add(a); onChange(); });
      return b;
    }));
  };
  S.swatch = (arm) => {
    const sw = S.el('i', { class: 'sce-sw' + (S.isHaiku(arm) ? ' sce-sw-hollow' : '') });
    sw.style.background = S.armColor(arm);
    sw.style.borderColor = S.armColor(arm);
    return sw;
  };
  S.armCell = (arm) => {
    const td = S.el('td');
    const an = S.el('span', { class: 'sce-armname' });
    const sw = S.swatch(arm);
    an.append(sw, document.createTextNode(S.armName(arm)));
    td.append(an);
    return td;
  };

  // ---------- pages ----------
  S.show = (id, fromLink) => {
    if (!document.getElementById(id) || !S.pages[id]) id = 'overview';
    S.current = id;
    S.$$('.sce-tab').forEach((t) => t.setAttribute('aria-selected', t.dataset.page === id ? 'true' : 'false'));
    S.$$('.sce-page').forEach((p) => { p.hidden = p.id !== id; });
    const root = document.getElementById(id);
    if (!S.ready[id]) {
      const tpl = document.getElementById('tpl-' + id);
      root.replaceChildren(tpl.content.cloneNode(true));
      root.setAttribute('data-fresh', '1');
      S.ready[id] = true;
      if (S.pages[id].init) S.pages[id].init(root);
    }
    if (!fromLink) dash.setLink(id);
    S.draw();
  };
  S.draw = () => {
    S.drawHeader();
    const id = S.current;
    const root = document.getElementById(id);
    if (S.ready[id] && S.pages[id] && !root.hidden) S.pages[id].draw(root);
  };

  S.drawHeader = () => {
    const head = document.getElementById('top');
    S.fillRow(head, 'status', { generated_utc: S.fmtStamp, start_date: S.fmtDay });
    // global month picker
    const sel = document.getElementById('g-wave');
    const ws = S.allWaves();
    if (ws.length) {
      const w = S.setOptions(sel, ws.slice().reverse().map((x) => ({ value: x, label: S.fmtWave(x) + (x === S.latestWave() ? ' (in progress)' : '') })), S.wave());
      S.state.wave = w;
    }
    const w = S.wave();
    const hn = document.getElementById('g-human');
    if (hn) {
      const H = S.H();
      hn.textContent = H ? S.hNote(w) : (S.failed('sce_human') ? 'Real SCE data failed to load.' : 'Loading real SCE data…');
    }
    // takeaway sentence for the chosen month
    const sm = S.get('stats_monthly');
    const take = document.getElementById('takeaway');
    if (!take) return;
    const parts = S.$$('[data-take]', take);
    if (!sm.ok || !w) return;
    const pick = (arm, item) => sm.rows.find((r) => r.wave === w && r.arm === arm && r.item === item);
    const A = pick('A_noweb_nomemory', 'Q9_binmean'), B = pick('B_web_nomemory', 'Q9_binmean');
    const h = S.hVal('Q9_binmean', 'median', w);
    const set = (k, text, src, field, where) => {
      const e = take.querySelector(`[data-take="${k}"]`);
      if (!e) return;
      e.classList.remove('dash-skeleton');
      e.textContent = text;
      if (src === 'sce_human' && h) S.markH(e, h);
      else if (src) S.mark(e, src, field, where);
    };
    set('month', S.fmtWave(w));
    set('a', A ? S.fmtNum(A.median, '%') : '—', 'stats_monthly', 'median', { wave: w, arm: 'A_noweb_nomemory', item: 'Q9_binmean' });
    set('b', B ? S.fmtNum(B.median, '%') : '—', 'stats_monthly', 'median', { wave: w, arm: 'B_web_nomemory', item: 'Q9_binmean' });
    set('h', h ? S.fmtNum(h.v, '%') : '—', 'sce_human');
    set('hm', h ? (h.exact ? 'the same month' : S.fmtWave(h.month) + ', the latest month published') : 'its latest month');
    const n = (S.get('stats_monthly').rows.find((r) => r.wave === w && r.arm === 'A_noweb_nomemory' && r.item === 'Q9_binmean') || {}).n;
    set('n', S.fmtInt(n), 'stats_monthly', 'n', { wave: w, arm: 'A_noweb_nomemory', item: 'Q9_binmean' });
    take.hidden = !(A || B);
  };

  // tab wiring
  S.$$('.sce-tab').forEach((t) => t.addEventListener('click', () => S.show(t.dataset.page)));
  document.querySelector('.sce-tabs').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const tabs = S.$$('.sce-tab');
    const i = tabs.findIndex((t) => t.dataset.page === S.current);
    const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    n.focus();
    S.show(n.dataset.page);
  });
  document.getElementById('g-wave').addEventListener('change', (e) => { S.state.wave = e.target.value; S.redraw(); });

  let redrawTimer = null;
  S.redraw = () => { clearTimeout(redrawTimer); redrawTimer = setTimeout(S.draw, 0); };
  S.go = (page, patch) => { Object.assign(S.state, patch || {}); S.show(page); window.scrollTo({ top: 0 }); };
})();
