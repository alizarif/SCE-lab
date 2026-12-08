// Pages of SCE Lab Live (2 of 2): Groups, Same people, Persona news, News, Panel, Runs & quality, Method.
(function () {
  const S = window.SCE;
  const C = S.charts;
  const ORDER = ['Under 40', '40 to 60', 'Over 60', 'High School', 'Some College', 'College', 'Under 50k', '50k to 100k', 'Over 100k', 'Low', 'High', 'Northeast', 'Midwest', 'South', 'West'];
  const byGroup = (a, b) => { const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b); return ia >= 0 && ib >= 0 ? ia - ib : ia >= 0 ? -1 : ib >= 0 ? 1 : a.localeCompare(b); };

  // =============================== Groups ===============================
  S.pages.groups = {
    init(root) {
      root.querySelector('#gr-item').addEventListener('change', (e) => { S.state.grItem = e.target.value; S.state.grStatTouched = false; S.redraw(); });
      root.querySelector('#gr-dim').addEventListener('change', (e) => { S.state.grDim = e.target.value; S.redraw(); });
    },
    draw(root) {
      const g = S.get('groups');
      const w = S.wave();
      const arms = S.armsIn(w);
      S.legend(root.querySelector('#gr-legend'), arms, [S.HUMAN_KEY]);
      const isel = root.querySelector('#gr-item'), dsel = root.querySelector('#gr-dim');
      if (g.ok) {
        S.state.grItem = S.setOptions(isel, S.itemOptions(Array.from(new Set(g.rows.map((r) => r.item)))), S.state.grItem || 'Q9_binmean');
        S.state.grDim = S.setOptions(dsel, Array.from(new Set(g.rows.map((r) => r.dimension))).map((d) => ({ value: d, label: d + (['Age', 'Education', 'Household income', 'Numeracy', 'Region'].includes(d) ? '  ◆' : '') })), S.state.grDim || 'Age');
      }
      const item = isel.value, dim = dsel.value;
      if (!S.state.grStatTouched) S.state.grStat = S.statOf(item);
      S.seg(root.querySelector('#gr-stat'), S.state.grStat, (v) => { S.state.grStat = v; S.state.grStatTouched = true; S.redraw(); });
      const stat = S.state.grStat;
      const unit = S.unit(item);
      root.querySelector('#gr-title').textContent = `${S.label(item)} · ${S.statName(stat)} by ${dim.toLowerCase()} · ${S.fmtWave(w)}`;
      const box = root.querySelector('#gr-chart');
      const rows = g.ok ? g.rows.filter((r) => r.item === item && r.dimension === dim && r.wave === w) : [];
      const groups = Array.from(new Set(rows.map((r) => r.group))).sort(byGroup);
      const sm = S.get('stats_monthly').rows.filter((r) => r.wave === w && r.item === item);
      if (!S.notReady(box, ['groups', 'arms', 'stats_monthly'])) {
        const hAll = S.hVal(item, stat, w);
        const out = [{ label: 'Everyone', right: hAll ? `real SCE ${S.fmtNum(hAll.v, unit)}` : null,
          marks: hAll ? [{ v: hAll.v, name: `Real SCE ${S.fmtWaveShort(hAll.month)}`, color: S.HUMAN_COLOR }] : [],
          values: arms.map((a) => { const r = sm.find((x) => x.arm === a); return { name: S.armName(a), color: S.armColor(a), v: r ? r[stat] : null, n: r ? r.n : null }; }) }];
        for (const gr of groups) {
          const nTot = d3.max(rows.filter((r) => r.group === gr), (r) => r.n);
          const h = S.hVal(item, stat, w, { dim, group: gr });
          out.push({ label: gr, right: (h ? `real SCE ${S.fmtNum(h.v, unit)} · ` : '') + `n ≈ ${S.fmtInt(nTot)} per version`,
            marks: h ? [{ v: h.v, name: `Real SCE ${S.fmtWaveShort(h.month)}`, color: S.HUMAN_COLOR }] : [],
            values: arms.map((a) => { const r = rows.find((x) => x.group === gr && x.arm === a); return { name: S.armName(a), color: S.armColor(a), v: r ? r[stat] : null, n: r ? r.n : null }; }) });
        }
        C.dotRows(box, { unit, rows: out, emptyText: 'No answers for this month yet.', aria: `${S.label(item)} by ${dim}` });
      }
      // gap table
      const t = root.querySelector('#gr-gap');
      const card = root.querySelector('#gr-gap-card');
      const hasH = groups.some((gr) => S.hVal(item, stat, w, { dim, group: gr }));
      card.hidden = !hasH;
      if (hasH) {
        root.querySelector('#gr-gap-title').textContent = `Gap to the real SCE by ${dim.toLowerCase()} · ${S.statName(stat)}`;
        const hr = S.el('tr');
        hr.append(S.el('th', null, 'Group'), S.el('th', { class: 'sce-num' }, 'Real SCE'), ...arms.map((a) => S.el('th', { class: 'sce-num', title: S.armName(a) }, S.armShort(a) + ' − real')));
        t.tHead.replaceChildren(hr);
        t.tBodies[0].replaceChildren(...groups.map((gr) => {
          const h = S.hVal(item, stat, w, { dim, group: gr });
          const tr = S.el('tr');
          tr.append(S.el('td', null, gr), S.markH(S.el('td', { class: 'sce-num sce-hcell' }, h ? S.fmtNum(h.v, unit) : '—'), h),
            ...arms.map((a) => {
              const r = rows.find((x) => x.group === gr && x.arm === a);
              const gap = h && r && r[stat] != null ? r[stat] - h.v : null;
              return S.el('td', { class: 'sce-num sce-gap', 'data-size': S.gapSize(gap) }, S.fmtGap(gap, unit));
            }));
          return tr;
        }));
      }
    },
  };

  // =============================== Same people ===============================
  S.pages.real = {
    init(root) {
      root.querySelector('#re-item').addEventListener('change', (e) => { S.state.reItem = e.target.value; S.redraw(); });
    },
    draw(root) {
      const rh = S.get('real_history');
      const w = S.wave();
      const arms = S.armsIn(w);
      S.legend(root.querySelector('#re-legend'), arms, [{ name: 'Same 1,200 people (real)', color: S.PAST_COLOR, shape: 'tick' }, { name: 'Whole real SCE, yearly average', color: S.HUMAN_COLOR, shape: 'tick' }]);
      const isel = root.querySelector('#re-item');
      if (rh.ok) S.state.reItem = S.setOptions(isel, S.itemOptions(Array.from(new Set(rh.rows.map((r) => r.item)))), S.state.reItem || 'Q8v2part2');
      const item = isel.value;
      const stat = S.statOf(item);
      const unit = S.unit(item);
      root.querySelector('#re-title').textContent = `${S.label(item)} · ${S.statName(stat)}`;
      const box = root.querySelector('#re-hist');
      if (!S.notReady(box, ['real_history', 'stats_monthly', 'arms'])) {
        const rows = rh.rows.filter((r) => r.item === item).sort((a, b) => a.year - b.year);
        const sm = S.get('stats_monthly').rows.filter((r) => r.wave === w && r.item === item);
        const series = [{ name: 'Same 1,200 people (real)', color: S.PAST_COLOR, bandOpacity: 0.12,
          points: rows.map((r) => ({ x: new Date(Date.UTC(r.year, 6, 1)), y: r[stat], lo: r.p25, hi: r.p75, n: r.n })) }];
        const hl = S.hLine(item, stat);
        if (hl.length && rows.length) {
          const y0 = rows[0].year, y1 = rows[rows.length - 1].year;
          const yr = d3.rollups(hl.filter((p) => +p.month.slice(0, 4) >= y0 && +p.month.slice(0, 4) <= y1), (v) => d3.mean(v, (p) => p.v), (p) => +p.month.slice(0, 4));
          series.push({ name: 'Whole real SCE (yearly average)', color: S.HUMAN_COLOR, dashed: true, noBand: true, points: yr.map(([y, v]) => ({ x: new Date(Date.UTC(y, 6, 1)), y: v })) });
        }
        C.line(box, {
          unit, band: true, aria: 'Real answers by year and personas this month',
          xFmt: d3.utcFormat('%Y'), tickValues: rows.map((r) => new Date(Date.UTC(r.year, 6, 1))),
          series, tipHead: (d) => 'Real SCE, ' + d.getUTCFullYear(),
          tipFmt: (p) => `${S.fmtNum(p.y, unit)}` + (p.n != null ? `  (n=${S.fmtInt(p.n)})` : ''),
          extra: arms.map((a) => { const r = sm.find((x) => x.arm === a); return r ? { y: r[stat], color: S.armColor(a) } : null; }).filter(Boolean),
          extraLabel: 'Personas ' + S.fmtWaveShort(w), extraW: 96,
        });
      }
      S.legend(root.querySelector('#re-legend2'), arms, [{ name: "Group's real median", color: S.PAST_COLOR, shape: 'tick' }]);
      const bbox = root.querySelector('#re-bins');
      if (!S.notReady(bbox, ['pair_bins', 'arms'])) {
        const rows = S.get('pair_bins').rows.filter((r) => r.item === item && r.wave === w);
        const bins = Array.from(new Set(rows.map((r) => r.bin))).sort((a, b) => a - b);
        if (!rows.length) S.empty(bbox, 'Person-by-person comparisons are kept for ten headline questions, such as expected inflation or the chance of higher unemployment. Pick one of them, or another month.');
        else C.dotRows(bbox, { unit, refName: 'Real median of the group', rows: bins.map((b) => {
          const g = rows.filter((r) => r.bin === b);
          return { label: 'Last real answer ' + g[0].range, right: 'n ≈ ' + S.fmtInt(d3.max(g, (r) => r.people)), ref: g[0].real_median,
            values: arms.map((a) => { const r = g.find((x) => x.arm === a); return { name: S.armName(a), color: S.armColor(a), v: r ? r.persona_median : null, n: r ? r.people : null }; }) };
        }) });
      }
      const tb = root.querySelector('#re-fit');
      const hr = S.el('tr'); hr.append(S.el('th', null, 'Version'), S.el('th', { class: 'sce-num' }, 'People'), S.el('th', { class: 'sce-num' }, 'Correlation'), S.el('th', { class: 'sce-num' }, 'Gap'));
      tb.tHead.replaceChildren(hr);
      const fit = S.get('pair_fit');
      const fr = fit.ok ? fit.rows.filter((r) => r.item === item && r.wave === w) : [];
      tb.tBodies[0].replaceChildren(...fr.map((r) => {
        const tr = S.el('tr');
        const where = { wave: w, item, arm: r.arm };
        tr.append(S.armCell(r.arm),
          S.mark(S.el('td', { class: 'sce-num' }, S.fmtInt(r.people)), 'pair_fit', 'people', where),
          S.mark(S.el('td', { class: 'sce-num' }, r.corr == null ? '—' : d3.format('.2f')(r.corr)), 'pair_fit', 'corr', where),
          S.mark(S.el('td', { class: 'sce-num' }, r.gap == null ? '—' : S.fmtGap(r.gap, unit)), 'pair_fit', 'gap', where));
        return tr;
      }));
      if (!fr.length) { const tr = S.el('tr'); tr.append(S.el('td', { colspan: '4', class: 'sce-note' }, fit.ok ? 'Not compared for this question in this month.' : 'Loading…')); tb.tBodies[0].replaceChildren(tr); }
    },
  };

  // =============================== Persona news (E) ===============================
  const PN_ITEMS = [['Q8v2part2', 'Inflation, next 12 months (point)'], ['Q9_binmean', 'Inflation, next 12 months (density)'], ['Q4new', 'Chance unemployment is higher'],
    ['Q6new', 'Chance stock prices are higher'], ['Q31v2part2', 'Home price change'], ['Q25v2part2', 'Household income change'], ['Q26v2part2', 'Household spending change']];
  let PNidx = null, PNsrc = null;
  const pnIndex = () => {
    const rd = S.get('persona_reads'), pg = S.get('persona_pages');
    if (!rd.ok || !pg.ok) return null;
    if (PNsrc && PNsrc[0] === rd.rows && PNsrc[1] === pg.rows) return PNidx;
    const pages = new Map(pg.rows.map((p) => [p.page, p]));
    const reads = new Map();
    for (const r of rd.rows) {
      const k = r.persona + '|' + r.wave + '|' + (r.arm || 'E_customweb_nomemory');
      if (!reads.has(k)) reads.set(k, []);
      reads.get(k).push(r);
    }
    const text = new Map();
    for (const [k, list] of reads) text.set(k, list.map((r) => { const p = pages.get(r.page); return p ? (p.title + ' ' + p.domain + ' ' + p.snippet) : ''; }).join(' ').toLowerCase());
    PNsrc = [rd.rows, pg.rows];
    PNidx = { pages, reads, text };
    return PNidx;
  };
  S.pages.personas = {
    init(root) {
      ['#pn-arm', '#pn-day', '#pn-age', '#pn-inc', '#pn-reg', '#pn-emp', '#pn-sort'].forEach((s) => root.querySelector(s).addEventListener('change', () => S.redraw()));
      let tm = null;
      root.querySelector('#pn-find').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(S.redraw, 200); });
      root.querySelector('#pn-prev').addEventListener('click', () => S.pages.personas.step(-1));
      root.querySelector('#pn-next').addEventListener('click', () => S.pages.personas.step(1));
    },
    step(d) {
      const list = S.pages.personas.list || [];
      const i = list.findIndex((r) => r.persona === S.state.pn);
      const j = Math.max(0, Math.min(list.length - 1, (i < 0 ? 0 : i + d)));
      if (list[j]) { S.state.pn = list[j].persona; S.redraw(); }
    },
    draw(root) {
      const w = S.wave();
      const pn = S.get('persona_news');
      const list = root.querySelector('#pn-list');
      const sumEl = root.querySelector('#pn-summary');
      if (!pn.ok) {
        sumEl.textContent = S.failed('persona_news') ? 'The persona list failed to load (it is built by the daily refresh; if it is new, it appears after the next one).' : 'Loading personas…';
        return;
      }
      const armOf = (r) => r.arm || 'E_customweb_nomemory';
      const armsHere = Array.from(new Set(pn.rows.filter((r) => r.wave === w).map(armOf))).sort((a, b) => S.ARM_ORDER.indexOf(a) - S.ARM_ORDER.indexOf(b));
      S.state.pnArm = S.setOptions(root.querySelector('#pn-arm'), (armsHere.length ? armsHere : ['E_customweb_nomemory']).map((a) => ({ value: a, label: S.isHaiku(a) ? 'Claude Haiku (E·H)' : 'GPT (E)' })), S.state.pnArm);
      const pArm = S.state.pnArm;
      const all = pn.rows.filter((r) => r.wave === w && armOf(r) === pArm);
      const waves = S.waves(pn.rows);
      const ikey = (r) => r.persona + '|' + r.wave + '|' + armOf(r);
      // filters
      const opts = (k, label) => [{ value: '', label: 'All' }].concat(Array.from(new Set(all.map((r) => r[k]).filter(Boolean))).sort(byGroup).map((v) => ({ value: v, label: v })));
      const days = Array.from(new Set(all.map((r) => r.date))).sort().reverse();
      const day = S.setOptions(root.querySelector('#pn-day'), [{ value: '', label: 'All days' }].concat(days.map((d) => ({ value: d, label: S.fmtDay(d) }))));
      const age = S.setOptions(root.querySelector('#pn-age'), opts('age_group'));
      const inc = S.setOptions(root.querySelector('#pn-inc'), opts('income'));
      const reg = S.setOptions(root.querySelector('#pn-reg'), opts('region'));
      const emp = S.setOptions(root.querySelector('#pn-emp'), opts('employment'));
      const find = (root.querySelector('#pn-find').value || '').trim().toLowerCase();
      const idx = pnIndex();
      let rows = all.filter((r) => (!day || r.date === day) && (!age || r.age_group === age) && (!inc || r.income === inc) && (!reg || r.region === reg) && (!emp || r.employment === emp));
      if (find) rows = rows.filter((r) => [r.query1, r.query2, r.query3].join(' ').toLowerCase().includes(find) || (idx && (idx.text.get(ikey(r)) || '').includes(find)));
      const shift = (r) => (r.e_Q8v2part2 != null && r.a_Q8v2part2 != null ? r.e_Q8v2part2 - r.a_Q8v2part2 : null);
      const sort = root.querySelector('#pn-sort').value;
      rows.sort(sort === 'shift' ? (a, b) => Math.abs(shift(b) ?? -1) - Math.abs(shift(a) ?? -1)
        : sort === 'infl' ? (a, b) => (b.e_Q8v2part2 ?? -99) - (a.e_Q8v2part2 ?? -99)
          : sort === 'code' ? (a, b) => a.persona.localeCompare(b.persona)
            : (a, b) => b.date.localeCompare(a.date) || a.persona.localeCompare(b.persona));
      S.pages.personas.list = rows;
      if (!all.length) {
        sumEl.textContent = waves.length ? `No version E interviews in ${S.fmtWave(w)}. Persona-level news is kept for ${waves.map(S.fmtWave).join(' and ')}; pick one of them at the top.` : 'No version E interviews yet.';
      } else {
        const sh = rows.map(shift).filter((v) => v != null);
        sumEl.textContent = `${S.fmtInt(rows.length)} of ${S.fmtInt(all.length)} version E personas in ${S.fmtWave(w)} shown.` +
          (sh.length ? ` One-year inflation forecast, E minus A: median ${S.fmtGap(d3.median(sh), '%')}, ${S.fmtInt(sh.filter((v) => v > 0).length)} higher, ${S.fmtInt(sh.filter((v) => v < 0).length)} lower, ${S.fmtInt(sh.filter((v) => v === 0).length)} unchanged.` : '');
      }
      if (!rows.some((r) => r.persona === S.state.pn)) S.state.pn = rows[0] ? rows[0].persona : null;
      const cur = rows.find((r) => r.persona === S.state.pn);
      // list
      list.tBodies[0].replaceChildren(...rows.slice(0, 1500).map((r) => {
        const tr = S.el('tr', { class: 'sce-click', 'data-key': [r.persona, r.wave, armOf(r)].map(encodeURIComponent).join(','), 'aria-selected': r === cur ? 'true' : 'false', tabindex: '0' });
        const s = shift(r);
        tr.append(S.el('td', null, r.persona), S.el('td', null, S.fmtDayShort(r.date)), S.el('td', null, r.query1 || (r.fallback ? '(used the common news search)' : '—')),
          S.el('td', { class: 'sce-num' }, S.fmtNum(r.e_Q8v2part2, '%')), S.el('td', { class: 'sce-num sce-gap', 'data-size': s == null ? null : S.gapSize(s) }, S.fmtGap(s, '%')));
        const pick = () => { S.state.pn = r.persona; S.redraw(); };
        tr.addEventListener('click', pick);
        tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
        return tr;
      }));
      if (!rows.length) { const tr = S.el('tr'); tr.append(S.el('td', { colspan: '5', class: 'sce-note' }, all.length ? 'No persona matches these filters.' : 'No personas for this month.')); list.tBodies[0].replaceChildren(tr); }
      list.setAttribute('data-row-key', 'persona,wave,arm');
      // detail
      const i = rows.indexOf(cur);
      root.querySelector('#pn-prev').disabled = i <= 0;
      root.querySelector('#pn-next').disabled = i < 0 || i >= rows.length - 1;
      const title = root.querySelector('#pn-title');
      const prof = root.querySelector('#pn-profile');
      const reads = root.querySelector('#pn-reads');
      const ans = root.querySelector('#pn-ans');
      if (!cur) { title.textContent = 'Pick a persona'; prof.replaceChildren(); reads.replaceChildren(); ans.tBodies[0].replaceChildren(); return; }
      const where = { persona: cur.persona, wave: cur.wave, arm: armOf(cur) };
      title.replaceChildren(S.mark(S.el('span', null, cur.persona), 'persona_news', 'persona', where), document.createTextNode(` · interviewed ${S.fmtDay(cur.date)}`));
      prof.replaceChildren(...[['age_group', 'Age '], ['gender', ''], ['education', ''], ['income', 'Income '], ['region', ''], ['employment', ''], ['homeowner', '']]
        .filter(([k]) => cur[k]).map(([k, pre]) => S.mark(S.el('span', null, pre + cur[k]), 'persona_news', k, where)));
      if (!idx) { reads.replaceChildren(S.el('p', { class: 'sce-note' }, S.failed('persona_reads') || S.failed('persona_pages') ? 'The pages failed to load.' : 'Loading the pages…')); }
      else {
        const list2 = (idx.reads.get(ikey(cur)) || []).slice().sort((a, b) => a.rank - b.rank);
        const qs = [cur.query1, cur.query2, cur.query3].filter(Boolean);
        const blocks = [];
        const groups = qs.length ? qs.map((q, k) => ({ q, rows: list2.filter((r) => r.query === k + 1) })) : [{ q: null, rows: list2 }];
        const other = list2.filter((r) => !r.query || r.query > qs.length);
        if (qs.length && other.length) groups.push({ q: null, rows: other });
        for (const gq of groups) {
          const b = S.el('div', { class: 'sce-qblock' });
          if (gq.q) b.append(S.mark(S.el('div', { class: 'sce-qtext' }, gq.q), 'persona_news', 'query' + (qs.indexOf(gq.q) + 1), where));
          else b.append(S.el('div', { class: 'sce-note' }, cur.fallback ? 'No usable searches; the persona read the common news search instead:' : 'Other pages read:'));
          if (!gq.rows.length) b.append(S.el('div', { class: 'sce-note' }, 'No pages came back for this search.'));
          for (const r of gq.rows) {
            const p = idx.pages.get(r.page);
            if (!p) continue;
            const d = S.el('div', { class: 'sce-read' });
            d.append(S.el('span', { class: 'sce-rank' }, String(r.rank)));
            const t = S.mark(S.el('div', { class: 'sce-news-title' }), 'persona_pages', 'title', { page: p.page });
            if (/^https?:\/\//.test(p.url)) t.append(S.el('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer' }, p.title)); else t.textContent = p.title;
            t.append(S.el('span', { class: 'sce-note' }, ' · ' + p.domain));
            d.append(t);
            if (p.snippet) d.append(S.el('div', { class: 'sce-news-snip sce-note' }, p.snippet + (p.snippet.length >= 220 ? '…' : '')));
            b.append(d);
          }
          blocks.push(b);
        }
        reads.replaceChildren(S.el('h3', null, `What it searched for and read (${S.fmtInt(list2.length)} pages)`), ...blocks);
      }
      ans.tBodies[0].replaceChildren(...PN_ITEMS.map(([it, name]) => {
        const tr = S.el('tr');
        const unit = '%';
        const e = cur['e_' + it], a = cur['a_' + it], b = cur['b_' + it];
        tr.append(S.el('td', null, name),
          S.mark(S.el('td', { class: 'sce-num' }, S.fmtNum(e, unit)), 'persona_news', 'e_' + it, where),
          S.mark(S.el('td', { class: 'sce-num' }, S.fmtNum(a, unit)), 'persona_news', 'a_' + it, where),
          S.mark(S.el('td', { class: 'sce-num' }, S.fmtNum(b, unit)), 'persona_news', 'b_' + it, where),
          S.el('td', { class: 'sce-num sce-gap', 'data-size': e != null && a != null ? S.gapSize(e - a) : null }, e != null && a != null ? S.fmtGap(e - a, unit) : '—'));
        return tr;
      }));
      // shift histogram
      const hb = root.querySelector('#pn-shift');
      const sh = rows.map(shift).filter((v) => v != null);
      if (!sh.length) S.empty(hb, 'No answers to compare.');
      else {
        hb.classList.remove('dash-skeleton');
        const edges = [-Infinity, -2, -1, -0.25, 0.25, 1, 2, Infinity];
        const names = ['−2 or less', '−2 to −1', '−1 to 0', 'No change', '0 to +1', '+1 to +2', '+2 or more'];
        const counts = names.map((_, k) => sh.filter((v) => v >= edges[k] && v < edges[k + 1]).length);
        C.groupedBars(hb, { cats: names, unit: '', height: 200, aria: 'Change in one-year inflation forecast, E minus A',
          series: [{ key: 'E', name: 'Personas', color: S.armColor('E_customweb_nomemory'), values: counts }] });
      }
    },
  };

  // =============================== News ===============================
  S.pages.news = {
    init(root) {
      root.querySelector('#nw-date').addEventListener('change', (e) => { S.state.nwDate = e.target.value; S.redraw(); });
      root.querySelector('#nw-arm').addEventListener('change', (e) => { S.state.nwArm = e.target.value; S.redraw(); });
    },
    draw(root) {
      const w = S.wave();
      const n = S.get('news');
      const qd = S.get('queries');
      const dsel = root.querySelector('#nw-date'), asel = root.querySelector('#nw-arm');
      if (n.ok) {
        const days = Array.from(new Set(n.rows.concat(qd.rows).map((r) => r.date).filter((d) => String(d).slice(0, 7) === w))).sort().reverse();
        S.state.nwDate = S.setOptions(dsel, days.map((d) => ({ value: d, label: S.fmtDay(d) })), S.state.nwDate);
        S.state.nwArm = S.setOptions(asel, Array.from(new Set(n.rows.filter((r) => String(r.date).slice(0, 7) === w).map((r) => r.arm))).sort().map((a) => ({ value: a, label: S.armName(a) })), S.state.nwArm || 'B_web_nomemory');
      }
      const tb = root.querySelector('#nw-table');
      const rows = n.ok ? n.rows.filter((r) => r.date === dsel.value && r.arm === asel.value).sort((a, b) => b.interviews - a.interviews) : [];
      root.querySelector('#nw-title').textContent = dsel.value ? `Most-read pages, ${S.fmtDay(dsel.value)}` : 'Most-read pages';
      tb.tBodies[0].replaceChildren(...rows.map((r) => {
        const tr = S.el('tr');
        const td = S.el('td');
        const where = { date: r.date, arm: r.arm, url: r.url };
        const t = S.mark(S.el('div', { class: 'sce-news-title' }), 'news', 'title', where);
        if (/^https?:\/\//.test(r.url)) t.append(S.el('a', { href: r.url, target: '_blank', rel: 'noopener noreferrer' }, r.title)); else t.textContent = r.title;
        td.append(t, S.mark(S.el('div', { class: 'sce-note' }, r.domain), 'news', 'domain', where));
        if (r.snippet) td.append(S.el('div', { class: 'sce-news-snip sce-note' }, r.snippet));
        tr.append(td, S.mark(S.el('td', { class: 'sce-num' }, S.fmtInt(r.interviews)), 'news', 'interviews', where));
        return tr;
      }));
      if (n.ok && !rows.length) { const tr = S.el('tr'); tr.append(S.el('td', { colspan: '2', class: 'sce-note' }, `No web searches on this day in ${S.fmtWave(w)}.`)); tb.tBodies[0].replaceChildren(tr); }
      // searches written in version E
      const qt = root.querySelector('#nw-q-table');
      const qn = root.querySelector('#nw-q-note');
      const qArm = S.get('arms').rows.find((x) => x.web_mode === 'custom');
      const qRows = qd.ok ? qd.rows.filter((r) => r.date === dsel.value).sort((a, b) => b.interviews - a.interviews) : [];
      qt.tBodies[0].replaceChildren(...qRows.map((r) => {
        const where = { date: r.date, arm: r.arm, query: r.query };
        const tr = S.el('tr');
        tr.append(S.mark(S.el('td', null, r.query), 'queries', 'query', where), S.mark(S.el('td', { class: 'sce-num' }, S.fmtInt(r.interviews)), 'queries', 'interviews', where));
        return tr;
      }));
      qn.replaceChildren();
      if (qRows.length) {
        const r0 = qRows[0], where = { date: r0.date, arm: r0.arm, query: r0.query };
        qn.append(S.mark(S.el('span', null, S.fmtInt(r0.interviews_day)), 'queries', 'interviews_day', where), document.createTextNode(' interviews wrote '),
          S.mark(S.el('span', null, S.fmtInt(r0.searches_day)), 'queries', 'searches_day', where), document.createTextNode(' searches, '),
          S.mark(S.el('span', null, S.fmtInt(r0.distinct_day)), 'queries', 'distinct_day', where), document.createTextNode(' of them different. Shown: the most common ones. The Persona news page shows each persona’s searches and pages.'));
      } else if (qd.ok || S.failed('queries')) {
        const tr = S.el('tr');
        const wait = qArm && qArm.start_wave && (!dsel.value || dsel.value.slice(0, 7) < qArm.start_wave);
        tr.append(S.el('td', { colspan: '2', class: 'sce-note' }, S.failed('queries') ? 'This table failed to load.' : wait ? `Version E starts in ${S.fmtWave(qArm.start_wave)}.` : 'No searches written this day.'));
        qt.tBodies[0].replaceChildren(tr);
      }
      root.querySelector('#nw-dom-title').textContent = `Sources in ${S.fmtWave(w)} · ${S.armShort(asel.value)}`;
      const box = root.querySelector('#nw-dom');
      const nd = dash.data('news_domains');
      if (nd.status !== 'ok') { if (nd.status === 'error') S.empty(box, 'This part failed to load.', true); else box.classList.add('dash-skeleton'); }
      else {
        box.classList.remove('dash-skeleton');
        C.hbars(box, { rows: nd.data.filter((r) => r.wave === w && r.arm === asel.value).slice(0, 15).map((r) => ({ label: r.domain, v: r.results })), color: S.armColor(asel.value), emptyText: 'No search results this month.' });
      }
    },
  };

  // =============================== Panel ===============================
  S.pages.people = {
    draw(root) {
      S.fillRow(root, 'status', {});
      const w = S.wave();
      root.querySelector('#pa-month').textContent = S.fmtWave(w);
      const grid = root.querySelector('#pa-grid');
      if (S.notReady(grid, ['panel'])) return;
      const all = S.get('panel').rows;
      const hasWave = all.some((r) => r.wave);
      const rows = hasWave ? all.filter((r) => r.wave === w) : all;
      const dims = Array.from(new Set(rows.map((r) => r.dimension)));
      const maxShare = d3.max(rows, (r) => r.share) || 1;
      if (!rows.length) { S.empty(grid, 'No panel counts for this month.'); return; }
      grid.replaceChildren(...dims.map((dim) => {
        let g = rows.filter((r) => r.dimension === dim);
        g = dim === 'State' ? g.sort((a, b) => b.people - a.people).slice(0, 12) : g.sort((a, b) => byGroup(a.group, b.group) || b.people - a.people);
        const card = S.el('div', { class: 'sce-card', id: 'pa-' + dim.toLowerCase().replace(/[^a-z]+/g, '-') });
        card.append(S.el('h3', null, dim === 'State' ? 'State (12 largest)' : dim));
        const t = S.el('table', { class: 'sce-table' });
        const hr = S.el('tr'); hr.append(S.el('th', null, 'Group'), S.el('th', { class: 'sce-num' }, 'People'), S.el('th', null, 'Share'), S.el('th', { class: 'sce-num' }, 'Interviewed in ' + S.fmtWaveShort(w)));
        t.append(S.el('thead')); t.tHead.append(hr);
        const tb = S.el('tbody');
        for (const r of g) {
          const where = hasWave ? { wave: w, dimension: r.dimension, group: r.group } : { dimension: r.dimension, group: r.group };
          const tr = S.el('tr');
          const sh = S.mark(S.el('td'), 'panel', 'share', where);
          const bar = S.el('i', { class: 'sce-inbar' }); bar.style.width = Math.round(70 * r.share / maxShare) + 'px';
          sh.append(bar, document.createTextNode(d3.format('.0%')(r.share)));
          tr.append(S.el('td', null, r.group), S.mark(S.el('td', { class: 'sce-num' }, S.fmtInt(r.people)), 'panel', 'people', where), sh,
            S.mark(S.el('td', { class: 'sce-num' }, S.fmtInt(r.interviewed_month)), 'panel', 'interviewed_month', where));
          tb.append(tr);
        }
        t.append(tb);
        const box = S.el('div', { class: 'sce-tablebox sce-free' }); box.append(t);
        card.append(box);
        return card;
      }));
    },
  };

  // =============================== Runs & quality ===============================
  S.pages.ops = {
    init(root) { root.querySelector('#op-arm').addEventListener('change', () => S.redraw()); },
    draw(root) {
      const w = S.wave();
      const rd = S.get('runs_daily');
      const arms = S.armList();
      S.legend(root.querySelector('#op-legend'), arms);
      const inW = (r) => String(r.date).slice(0, 7) === w;
      const days = rd.ok ? Array.from(new Set(rd.rows.filter(inW).map((r) => r.date))).sort() : [];
      const val = (d, a, k) => { const r = rd.rows.find((x) => x.date === d && x.arm === a); return r ? r[k] : 0; };
      root.querySelector('#op-n-title').textContent = `Interviews per day · ${S.fmtWave(w)}`;
      const b1 = root.querySelector('#op-n'), b2 = root.querySelector('#op-cost');
      if (!S.notReady(b1, ['runs_daily', 'arms'])) C.stackDays(b1, { days, aria: 'Interviews per day by version', series: arms.map((a) => ({ name: S.armName(a), color: S.armColor(a), values: days.map((d) => val(d, a, 'interviews')) })) });
      if (!S.notReady(b2, ['runs_daily', 'arms'])) C.stackDays(b2, { days, aria: 'Spend per day by version', yFmt: S.fmtMoney, series: arms.map((a) => ({ name: S.armName(a), color: S.armColor(a), values: days.map((d) => val(d, a, 'cost')) })) });
      const t = root.querySelector('#op-runs');
      root.querySelector('#op-runs-title').textContent = `Run log · ${S.fmtWave(w)}`;
      const cols = [['interviews', 'Interviews', S.fmtInt], ['late', 'From earlier days', S.fmtInt], ['errors', 'Failed answers', S.fmtInt], ['reasks', 'Re-asked', S.fmtInt],
        ['calls', 'API calls', S.fmtInt], ['prompt_tokens', 'Input tokens', S.fmtInt], ['completion_tokens', 'Output tokens', S.fmtInt], ['cost', 'Cost', S.fmtMoney], ['seconds_per_interview', 'Seconds / interview', (v) => S.fmtNum(v)]];
      const hr = S.el('tr'); hr.append(S.el('th', null, 'Day'), S.el('th', null, 'Version'), ...cols.map(([, l]) => S.el('th', { class: 'sce-num' }, l)));
      t.tHead.replaceChildren(hr);
      const rr = rd.ok ? rd.rows.filter(inW).sort((a, b) => b.date.localeCompare(a.date) || S.ARM_ORDER.indexOf(a.arm) - S.ARM_ORDER.indexOf(b.arm)) : [];
      t.tBodies[0].replaceChildren(...rr.map((r) => {
        const tr = S.el('tr');
        tr.append(S.el('td', null, S.fmtDay(r.date)), S.armCell(r.arm), ...cols.map(([k, , f]) => S.mark(S.el('td', { class: 'sce-num' }, f(r[k])), 'runs_daily', k, { date: r.date, arm: r.arm })));
        return tr;
      }));
      const qd = S.get('quality');
      const asel = root.querySelector('#op-arm');
      S.setOptions(asel, S.armsIn(w).map((a) => ({ value: a, label: S.armName(a) })));
      root.querySelector('#op-q-title').textContent = `Answer quality by question · ${S.fmtWave(w)}`;
      const qt = root.querySelector('#op-q');
      const qc = [['asked', 'Asked', S.fmtInt], ['answered', 'Answered', S.fmtInt], ['reasked', 'Re-asked', S.fmtInt], ['errors', 'Failed', S.fmtInt], ['latency', 'Seconds', (v) => S.fmtNum(v)], ['cost', 'Cost', S.fmtMoney]];
      const qh = S.el('tr'); qh.append(S.el('th', null, 'Question'), ...qc.map(([, l]) => S.el('th', { class: 'sce-num' }, l)), S.el('th', null, 'Why re-asked'));
      qt.tHead.replaceChildren(qh);
      const qr = qd.ok ? qd.rows.filter((r) => r.wave === w && r.arm === asel.value).sort((a, b) => S.byOrder(a.item, b.item)) : [];
      qt.tBodies[0].replaceChildren(...qr.map((r) => {
        const tr = S.el('tr');
        const where = { wave: r.wave, arm: r.arm, item: r.item };
        tr.append(S.mark(S.el('td', null, r.label), 'quality', 'label', where), ...qc.map(([k, , f]) => S.mark(S.el('td', { class: 'sce-num' }, f(r[k])), 'quality', k, where)),
          S.mark(S.el('td', null, r.reask_reasons || ''), 'quality', 'reask_reasons', where));
        return tr;
      }));
    },
  };

  // =============================== Method ===============================
  S.pages.method = {
    draw(root) {
      S.fillRow(root, 'status', { start_date: S.fmtDay, wave: S.fmtWave, reasoning: (v) => { try { return JSON.parse(v).effort || v; } catch (e) { return v || 'default'; } } });
      const H = S.H();
      const e = root.querySelector('#me-hlast');
      e.textContent = H ? `${S.fmtWave(H.last)} (from ${S.fmtWave(H.months[0])})` : '—';
    },
  };

  // =============================== start ===============================
  dash.onData(() => S.draw());
  (function start() {
    const id = (location.hash || '').slice(1);
    S.show(S.pages[id] ? id : 'overview', true);
    if (S.pages[id]) { const el = document.getElementById('tab-' + id); if (el) el.scrollIntoView({ block: 'nearest' }); }
  })();
})();
