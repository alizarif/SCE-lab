// Pages of SCE Lab Live (1 of 2): calculations, Overview, AI vs real SCE, Daily trends, Web & memory, Distributions.
const S = window.SCE;
const C = S.charts;

// ---------------- calculations readers can inspect ----------------
dash.calc('effects', {
  inputs: ['stats_monthly', 'questions'],
  title: 'Web and memory effects',
  description: 'Per month and question: web minus no web, memory minus no memory, own searches minus the common news search (E − B), the same for Claude Haiku (B·H − A·H, E·H − B·H), and Haiku minus GPT in versions A, B and E, in the question’s headline statistic (median for point forecasts, mean for probabilities).',
  fn: (stats_monthly, questions) => {
    const pct = new Map(questions.filter((q) => q.key && q.unit === '%').map((q) => [q.item, q.stat]));
    const by = new Map(stats_monthly.map((r) => [r.wave + '|' + r.arm + '|' + r.item, r]));
    const out = [];
    for (const w of new Set(stats_monthly.map((r) => r.wave))) {
      for (const [item, stat] of pct) {
        const v = (arm) => (by.get(w + '|' + arm + '|' + item) || {})[stat];
        const [a, b, c, d, e] = ['A_noweb_nomemory', 'B_web_nomemory', 'C_noweb_memory', 'D_web_memory', 'E_customweb_nomemory'].map(v);
        const [ah, bh, eh] = ['A_noweb_nomemory_haiku', 'B_web_nomemory_haiku', 'E_customweb_nomemory_haiku'].map(v);
        if (a == null && b == null) continue;
        const diff = (x, y) => (x == null || y == null ? null : Math.round((x - y) * 100) / 100);
        out.push({ wave: w, item, stat, web_without_memory: diff(b, a), web_with_memory: diff(d, c), memory_without_web: diff(c, a), memory_with_web: diff(d, b), own_search: diff(e, b),
          haiku_web: diff(bh, ah), haiku_own_search: diff(eh, bh), haiku_minus_gpt_A: diff(ah, a), haiku_minus_gpt_B: diff(bh, b), haiku_minus_gpt_E: diff(eh, e) });
      }
    }
    return out;
  },
});

dash.calc('ai_vs_human', {
  inputs: ['stats_monthly', 'sce_human', 'sce_human_series', 'questions'],
  title: 'Personas vs the real SCE',
  description: 'Per AI survey month, question and version: the personas’ figure, the real SCE’s figure for the same month (or the latest month published before it), and the gap (persona minus real), in the real SCE’s statistic for that question.',
  fn: (stats_monthly, sce_human, sce_human_series, questions) => {
    const headline = new Map(questions.map((q) => [q.item, q.stat]));
    const series = new Map();
    for (const s of sce_human_series) {
      if (!s.item || s.dimension !== 'All' || !['median', 'mean'].includes(s.stat)) continue;
      series.set(s.item + '|' + s.stat, s);
    }
    const months = sce_human.map((r) => r.month).sort();
    const byMonth = new Map(sce_human.map((r) => [r.month, r]));
    const out = [];
    for (const r of stats_monthly) {
      const want = headline.get(r.item) || 'median';
      const s = series.get(r.item + '|' + want) || series.get(r.item + '|median') || series.get(r.item + '|mean');
      if (!s) continue;
      const before = months.filter((m) => m <= r.wave);
      const month = byMonth.has(r.wave) ? r.wave : before[before.length - 1];
      if (!month) continue;
      const human = byMonth.get(month)[s.id];
      const ai = r[s.stat];
      if (human == null || ai == null) continue;
      out.push({ wave: r.wave, item: r.item, arm: r.arm, stat: s.stat, ai, human, human_month: month, same_month: month === r.wave,
        gap: Math.round((ai - human) * 100) / 100, n: r.n });
    }
    return out;
  },
});

dash.calc('month_totals', {
  inputs: ['runs_daily', 'panel'],
  title: 'Totals per AI survey month',
  description: 'Interviews, failed answers, re-asks, spend and survey days per month (by run date), and people interviewed in the month (from the panel counts).',
  fn: (runs_daily, panel) => {
    const m = new Map();
    for (const r of runs_daily) {
      const w = String(r.date).slice(0, 7);
      const t = m.get(w) || { wave: w, interviews: 0, errors: 0, reasks: 0, cost: 0, days: new Set() };
      t.interviews += r.interviews || 0; t.errors += r.errors || 0; t.reasks += r.reasks || 0; t.cost += r.cost || 0; t.days.add(r.date);
      m.set(w, t);
    }
    // people interviewed: the largest total over the panel's breakdowns (a few people have no age or income group)
    const sums = new Map();
    for (const p of panel) if (p.wave) { const k = p.wave + '|' + p.dimension; sums.set(k, (sums.get(k) || 0) + (p.interviewed_month || 0)); }
    const people = new Map();
    for (const [k, v] of sums) { const w = k.split('|')[0]; people.set(w, Math.max(people.get(w) || 0, v)); }
    return Array.from(m.values()).map((t) => ({ wave: t.wave, interviews: t.interviews, errors: t.errors, reasks: t.reasks,
      cost: Math.round(t.cost * 100) / 100, days: t.days.size, people: people.get(t.wave) ?? null })).sort((a, b) => a.wave.localeCompare(b.wave));
  },
});

dash.calc('news_domains', {
  inputs: ['news'],
  title: 'Search results per news site',
  description: 'How many times each site appeared in the web search results the personas read, per month and version (all days).',
  fn: (news) => {
    const m = new Map();
    for (const r of news) {
      const k = String(r.date).slice(0, 7) + '|' + r.arm + '|' + r.domain;
      m.set(k, (m.get(k) || 0) + r.interviews);
    }
    return Array.from(m, ([k, results]) => { const [wave, arm, domain] = k.split('|'); return { wave, arm, domain, results }; })
      .sort((a, b) => b.results - a.results);
  },
});

S.HEADLINE = ['Q9_binmean', 'Q8v2part2', 'Q9c_binmean', 'Q9bv2part2', 'Q9new2_binmean', 'Q1apart2', 'Q4new', 'Q5new', 'Q6new', 'Q13new', 'Q14new', 'Q22new',
  'Q3', 'Q24_binmean', 'Q23v2part2', 'Q25v2part2', 'Q26v2part2', 'Q27v2part2', 'Q30new', 'C1_binmean', 'Q31v2part2', 'C2part2', 'C3part2',
  'C4_1', 'C4_2', 'C4_3', 'C4_4', 'C4_5', 'C4_6'];
S.DENS_NAMES = { Q9: 'Inflation, next 12 months', Q9c: 'Inflation, 12 months starting 2 years ahead',
  Q9new2: 'Inflation, 12 months starting 4 years ahead', Q24: 'Earnings growth in the same job, next 12 months', C1: 'National home prices, next 12 months' };
S.gapSize = (g) => (g == null ? null : Math.abs(g) <= 1 ? 's' : Math.abs(g) <= 3 ? 'm' : 'l');
S.avh = () => { const d = dash.data('ai_vs_human'); return { ok: d.status === 'ok', rows: Array.isArray(d.data) ? d.data : [], status: d.status }; };

// =============================== Overview ===============================
S.pages.overview = {
  draw(root) {
    S.fillRow(root, 'status', { cost_total: S.fmtMoney, participants: S.fmtInt });
    const w = S.wave();
    const arms = S.armsIn(w);
    const st = S.get('status');
    const s0 = st.ok ? st.rows[0] : null;
    // tiles from month totals
    const mt = dash.data('month_totals');
    const t = mt.status === 'ok' ? mt.data.find((r) => r.wave === w) : null;
    const setBig = (id, text, field) => {
      const e = root.querySelector('#' + id);
      e.classList.remove('dash-skeleton');
      e.textContent = text;
      if (field) S.mark(e, 'month_totals', field, { wave: w });
    };
    if (mt.status === 'ok') {
      const target = s0 ? s0.participants * arms.length : null;
      root.querySelector('#ov-l-int').textContent = `Interviews in ${S.fmtWave(w)}`;
      setBig('ov-int', S.fmtInt(t ? t.interviews : 0), 'interviews');
      root.querySelector('#ov-prog').style.width = target ? Math.min(100, (100 * (t ? t.interviews : 0)) / target) + '%' : '0';
      root.querySelector('#ov-int-sub').textContent = target ? `of ${S.fmtInt(target)} planned (${S.fmtInt(s0.participants)} people × ${arms.length} versions)` : '';
      setBig('ov-people', t && t.people != null ? S.fmtInt(t.people) : '—', 'people');
      setBig('ov-cost', t ? S.fmtMoney(t.cost) : '—', 'cost');
      const d = root.querySelector('#ov-days'); d.textContent = t ? S.fmtInt(t.days) : '—'; S.mark(d, 'month_totals', 'days', { wave: w });
    } else if (mt.status !== 'loading') ['ov-int', 'ov-people', 'ov-cost'].forEach((id) => setBig(id, '—'));
    // closest version
    const av = S.avh();
    if (av.ok) {
      const rows = av.rows.filter((r) => r.wave === w);
      const by = d3.rollups(rows, (v) => d3.median(v, (r) => Math.abs(r.gap)), (r) => r.arm).filter(([, v]) => v != null).sort((a, b) => a[1] - b[1]);
      const e = root.querySelector('#ov-best');
      e.classList.remove('dash-skeleton');
      if (by.length) {
        e.textContent = S.armShort(by[0][0]);
        e.style.color = S.armColor(by[0][0]);
        const n = new Set(rows.map((r) => r.item)).size;
        root.querySelector('#ov-best-sub').textContent = `${S.armName(by[0][0])}: median distance ${S.fmtNum(by[0][1])} points over ${n} questions · ` +
          by.slice(1).map(([a, v]) => `${S.armShort(a)} ${S.fmtNum(v)}`).join(' · ');
      } else { e.textContent = '—'; root.querySelector('#ov-best-sub').textContent = 'No real SCE month to compare yet.'; }
    }
    S.legend(root.querySelector('#ov-legend'), arms, [{ name: 'Real SCE', color: S.HUMAN_COLOR, shape: 'tick' }]);
    S.legend(root.querySelector('#ov-legend2'), arms, [S.HUMAN_KEY, S.PAST_KEY]);

    // month-to-date inflation
    const box = root.querySelector('#ov-infl');
    if (!S.notReady(box, ['stats_mtd', 'arms', 'status'])) {
      const item = 'Q9_binmean';
      const rows = S.get('stats_mtd').rows.filter((r) => r.item === item && r.wave === w);
      const h = S.hVal(item, 'median', w);
      C.line(box, {
        unit: '%', aria: 'Median one-year inflation expectation, month to date, by version',
        series: arms.map((a) => ({ name: S.armName(a), color: S.armColor(a),
          points: rows.filter((r) => r.arm === a).map((r) => ({ x: S.parseDay(r.date), y: r.median, n: r.n })) })),
        refs: h ? [{ y: h.v, label: `Real SCE ${S.fmtWaveShort(h.month)}: ${S.fmtNum(h.v, '%')}` }] : [],
        tipFmt: (p) => S.fmtNum(p.y, '%') + `  (n=${S.fmtInt(p.n)})`,
        emptyText: 'No answers this month yet.',
      });
    }

    // calendar
    const cal = root.querySelector('#ov-cal');
    const calCard = root.querySelector('#ov-cal-card');
    if (!S.notReady(cal, ['schedule', 'status'])) {
      const rows = S.get('schedule').rows.filter((r) => r.wave === w);
      const today = s0 ? s0.today : null;
      if (!rows.length) { S.empty(cal, 'The calendar is kept for the month in progress and the next one. Pick the latest month at the top to see it.'); }
      else {
        const grid = S.el('div', { class: 'sce-cal' });
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach((d) => grid.append(S.el('div', { class: 'sce-cal-h' }, d)));
        const first = S.parseDay(rows[0].date);
        const monthStart = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), 1));
        for (let i = 0; i < monthStart.getUTCDay(); i++) grid.append(S.el('div'));
        const byDate = new Map(rows.map((r) => [r.date, r]));
        const nDays = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
        for (let d = 1; d <= nDays; d++) {
          const iso = d3.utcFormat('%Y-%m-%d')(new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), d)));
          const r = byDate.get(iso);
          const cell = S.el('div', { class: 'sce-day', 'data-status': r ? r.status : 'off', 'data-today': iso === today ? '1' : null });
          cell.append(S.el('b', null, String(d)));
          if (r) {
            const line = S.el('span');
            line.append(S.mark(S.el('span', null, S.fmtInt(r.people)), 'schedule', 'people', { date: r.date }), document.createTextNode(' people'));
            cell.append(line);
            cell.title = `${S.fmtDay(r.date)}: ${r.people} people, ${r.interviews_done} of ${r.interviews_planned} interviews done`;
          } else { cell.append(S.el('span', null, '')); cell.style.opacity = '.45'; }
          grid.append(cell);
        }
        cal.replaceChildren(grid);
      }
    }
    calCard.hidden = false;

    // headline strip
    const strip = root.querySelector('#ov-strip'), strip2 = root.querySelector('#ov-strip2');
    if (!S.notReady(strip, ['stats_monthly', 'real_history', 'questions', 'arms', 'status']) && !S.notReady(strip2, ['stats_monthly'])) {
      const sm = S.get('stats_monthly').rows.filter((r) => r.wave === w);
      const rh = S.get('real_history').rows;
      const rowsOut = [];
      for (const item of S.HEADLINE) {
        const stat = S.statOf(item);
        const vals = arms.map((a) => {
          const r = sm.find((x) => x.arm === a && x.item === item);
          return { key: a, name: S.armName(a), color: S.armColor(a), v: r ? r[stat] : null, n: r ? r.n : null };
        });
        if (vals.every((v) => v.v == null)) continue;
        const real = rh.filter((x) => x.item === item).sort((a, b) => b.year - a.year)[0];
        const h = S.hVal(item, stat, w) || S.hVal(item, S.hStat(item), w);
        const marks = [];
        if (h) marks.push({ v: h.v, name: `Real SCE ${S.fmtWaveShort(h.month)}${h.series.stat !== stat ? ' (' + S.statName(h.series.stat) + ')' : ''}`, color: S.HUMAN_COLOR });
        if (real) marks.push({ v: real[stat], name: `Same people, ${real.year}`, color: S.PAST_COLOR, shape: 'tick' });
        rowsOut.push({ item, label: `${S.label(item)} · ${S.statName(stat)}`, values: vals, marks,
          right: h ? `real SCE ${S.fmtNum(h.v, '%')}` : (real ? `same people ${real.year}: ${S.fmtNum(real[stat], '%')}` : null) });
      }
      const pick = (r) => S.go(S.H() && S.H().items.has(r.item) ? 'human' : 'trends', { hvItem: r.item, item: r.item, hvStat: null });
      C.dotRows(strip, { rows: rowsOut.filter((r) => S.statOf(r.item) === 'median'), unit: '%', aria: 'Forecasts in the chosen month by version, with the real SCE', onPick: pick });
      C.dotRows(strip2, { rows: rowsOut.filter((r) => S.statOf(r.item) !== 'median'), unit: '%', aria: 'Probabilities in the chosen month by version, with the real SCE', onPick: pick });
    }
  },
};

// =============================== AI vs real SCE ===============================
S.pages.human = {
  init(root) {
    root.querySelector('#hv-item').addEventListener('change', (e) => { S.state.hvItem = e.target.value; S.state.hvStat = null; S.redraw(); });
    root.querySelector('#hv-stat').addEventListener('change', (e) => { S.state.hvStat = e.target.value; S.redraw(); });
  },
  draw(root) {
    const w = S.wave();
    const H = S.H();
    const arms = S.armList();
    if (!S.state.hvArms) S.state.hvArms = new Set(arms);
    // ---- scorecard ----
    const av = S.avh();
    const t = root.querySelector('#hv-score');
    const armsW = S.armsIn(w);
    root.querySelector('#hv-score-title').textContent = `Scorecard for ${S.fmtWave(w)}`;
    const hm = S.hMonth(w);
    root.querySelector('#hv-score-note').textContent = (hm ? (hm.exact ? `Compared with the real SCE in ${S.fmtWave(hm.month)}. ` : `${S.fmtWave(w)} of the real SCE is not published yet, so the latest month, ${S.fmtWave(hm.month)}, stands in. `) : '') +
      "Each version's figure, and below it the gap to the real SCE (version minus real), in the real SCE's statistic: median for forecasts, mean for probabilities. Green: within 1 point; amber: within 3; red: further. Click a row to chart it.";
    const hr = S.el('tr');
    hr.append(S.el('th', null, 'Question'), S.el('th', { class: 'sce-num' }, 'Real SCE'), ...armsW.map((a) => {
      const th = S.el('th', { class: 'sce-num' });
      const an = S.el('span', { class: 'sce-armname' }); const sw = S.swatch(a);
      an.append(sw, document.createTextNode(S.armShort(a))); th.append(an); th.title = S.armName(a);
      return th;
    }));
    t.tHead.replaceChildren(hr);
    if (av.ok) {
      const rows = av.rows.filter((r) => r.wave === w);
      const rank = (i) => { const k = S.HEADLINE.indexOf(i); return k < 0 ? 999 : k; };
      const items = Array.from(new Set(rows.map((r) => r.item))).sort((a, b) => rank(a) - rank(b) || S.byOrder(a, b));
      t.tBodies[0].replaceChildren(...items.map((item) => {
        const tr = S.el('tr', { class: 'sce-click', 'aria-selected': item === S.state.hvItem ? 'true' : 'false', tabindex: '0' });
        const any = rows.find((r) => r.item === item);
        const lab = S.el('td'); lab.append(document.createTextNode(S.label(item)), S.el('span', { class: 'sce-sub2' }, S.statName(any.stat)));
        const hc = S.mark(S.el('td', { class: 'sce-num sce-hcell' }, S.fmtNum(any.human, S.unit(item))), 'ai_vs_human', 'human', { wave: w, item, arm: any.arm });
        tr.append(lab, hc, ...armsW.map((a) => {
          const r = rows.find((x) => x.item === item && x.arm === a);
          const td = S.el('td', { class: 'sce-num' });
          if (!r) { td.textContent = '—'; return td; }
          const v = S.mark(S.el('div', null, S.fmtNum(r.ai, S.unit(item))), 'ai_vs_human', 'ai', { wave: w, item, arm: a });
          const g = S.mark(S.el('div', { class: 'sce-gap', 'data-size': S.gapSize(r.gap) }, S.fmtGap(r.gap, S.unit(item))), 'ai_vs_human', 'gap', { wave: w, item, arm: a });
          td.append(v, g);
          return td;
        }));
        const pick = () => { S.state.hvItem = item; S.state.hvStat = null; S.redraw(); const c = root.querySelector('#hv-chart-card'); if (c) c.scrollIntoView({ block: 'nearest' }); };
        tr.addEventListener('click', pick);
        tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
        return tr;
      }));
      if (!items.length) { const tr = S.el('tr'); tr.append(S.el('td', { colspan: String(armsW.length + 2), class: 'sce-note' }, 'No persona answers to compare for this month yet.')); t.tBodies[0].replaceChildren(tr); }
    } else if (av.status === 'error') { const tr = S.el('tr'); tr.append(S.el('td', { colspan: '7', class: 'sce-note' }, 'This table failed to load.')); t.tBodies[0].replaceChildren(tr); }

    // ---- chart ----
    const isel = root.querySelector('#hv-item'), ssel = root.querySelector('#hv-stat');
    const sm = S.get('stats_monthly');
    if (H && sm.ok) {
      const have = new Set(sm.rows.map((r) => r.item));
      const items = Array.from(H.items).filter((i) => have.has(i) && S.q(i).order !== 999);
      S.state.hvItem = S.setOptions(isel, items.sort(S.byOrder).map((i) => ({ value: i, label: S.label(i) })), S.state.hvItem);
    }
    const item = S.state.hvItem;
    const stats = H ? ['median', 'mean', 'p25', 'p75'].filter((s) => S.hHas(item, s)) : [];
    S.state.hvStat = S.setOptions(ssel, stats.map((s) => ({ value: s, label: S.statName(s)[0].toUpperCase() + S.statName(s).slice(1) })), S.state.hvStat || S.hStat(item) || 'median');
    const stat = S.state.hvStat;
    S.seg(root.querySelector('#hv-range'), S.state.hvRange, (v) => { S.state.hvRange = v; S.redraw(); });
    S.armChips(root.querySelector('#hv-arms'), arms, S.state.hvArms, S.redraw);
    const q = S.q(item);
    const unit = S.unit(item);
    root.querySelector('#hv-title').textContent = `${S.label(item)} · ${S.statName(stat)}`;
    root.querySelector('#hv-text').textContent = q.text ? `Survey question: “${S.qtext(item)}”` : '';
    S.legend(root.querySelector('#hv-legend'), arms.filter((a) => S.state.hvArms.has(a)), [{ name: 'Real SCE', color: S.HUMAN_COLOR, shape: 'tick' }]);
    const box = root.querySelector('#hv-chart');
    if (!S.notReady(box, ['sce_human', 'sce_human_series', 'stats_monthly', 'arms'])) {
      const line = S.hLine(item, stat);
      const lo = S.hLine(item, 'p25'), hi = S.hLine(item, 'p75');
      const band = stat === 'median' && lo.length && hi.length;
      const loM = new Map(lo.map((p) => [p.month, p.v])), hiM = new Map(hi.map((p) => [p.month, p.v]));
      const aiRows = sm.rows.filter((r) => r.item === item);
      const lastAi = d3.max(aiRows, (r) => r.wave) || w;
      const end = d3.max([lastAi, H.last]);
      const start = S.state.hvRange === 'all' ? '0000' : d3.utcFormat('%Y-%m')(d3.utcMonth.offset(S.monthDate(end), -(+S.state.hvRange) + 1));
      const hp = line.filter((p) => p.month >= start).map((p) => ({ x: S.monthDate(p.month), y: p.v, lo: band ? loM.get(p.month) : null, hi: band ? hiM.get(p.month) : null }));
      const series = [{ name: 'Real SCE', color: S.HUMAN_COLOR, bandOpacity: 0.1, points: hp, width: 2 }];
      for (const a of arms.filter((x) => S.state.hvArms.has(x))) {
        const pts = aiRows.filter((r) => r.arm === a && r.wave >= start).map((r) => ({ x: S.monthDate(r.wave), y: r[stat], lo: r.p25, hi: r.p75, n: r.n }));
        if (pts.length) series.push({ name: S.armName(a), color: S.armColor(a), points: pts, r: 5, noBand: true, whisker: stat === 'median', noLine: pts.length < 2 });
      }
      C.line(box, {
        unit, band: true, aria: `${q.label}: real SCE by month and personas by AI survey month`,
        xFmt: S.state.hvRange === '12' ? d3.utcFormat('%b %Y') : d3.utcFormat('%Y'), xTicks: 8,
        tickValues: S.state.hvRange === '12' ? null : d3.utcYear.range(S.monthDate(start === '0000' ? H.months[0] : start), d3.utcMonth.offset(S.monthDate(end), 1)).filter((d, i, a) => a.length <= 14 || i % 2 === 0),
        series, emptyText: 'No real SCE series for this question.',
        tipHead: (d) => d3.utcFormat('%B %Y')(d),
        tipFmt: (p) => S.fmtNum(p.y, unit) + (p.n != null ? `  (n=${S.fmtInt(p.n)})` : ''),
      });
    }
    // ---- gap over months ----
    const gbox = root.querySelector('#hv-gap');
    if (av.status === 'ok') {
      const rows = av.rows.filter((r) => r.item === item && r.stat === stat);
      gbox.classList.remove('dash-skeleton');
      const waves = Array.from(new Set(rows.map((r) => r.wave))).sort();
      if (!rows.length) S.empty(gbox, stats.length && !['median', 'mean'].includes(stat) ? 'Gaps are shown for the median or mean.' : 'Nothing to compare yet.');
      else C.dotRows(gbox, { zero: true, unit: '', fmt: (v) => S.fmtGap(v, unit), tickFmt: (v) => S.fmtGap(v, unit).replace(' pp', ''),
        rows: waves.map((wv) => {
          const g = rows.filter((r) => r.wave === wv);
          return { label: `${S.fmtWave(wv)} (real SCE ${S.fmtWaveShort(g[0].human_month)}${g[0].same_month ? '' : ', latest'})`,
            values: arms.filter((a) => S.state.hvArms.has(a)).map((a) => { const r = g.find((x) => x.arm === a); return { name: S.armName(a), color: S.armColor(a), v: r ? r.gap : null, n: r ? r.n : null }; }) };
        }), aria: 'Gap to the real SCE by month and version' });
    } else if (av.status === 'error') S.empty(gbox, 'This part failed to load.', true);
    else gbox.classList.add('dash-skeleton');
  },
};

// =============================== Trends ===============================
S.pages.trends = {
  init(root) {
    root.querySelector('#tr-item').addEventListener('change', (e) => { S.state.item = e.target.value; S.state.statTouched = false; S.redraw(); });
  },
  draw(root) {
    const qs = S.get('questions');
    const sd = S.get('stats_daily');
    const sel = root.querySelector('#tr-item');
    if (qs.ok && sd.ok) {
      const have = Array.from(new Set(sd.rows.map((r) => r.item)));
      S.state.item = S.setOptions(sel, S.itemOptions(have), S.state.item);
    }
    const item = S.state.item;
    if (!S.state.statTouched) S.state.stat = S.statOf(item);
    S.seg(root.querySelector('#tr-stat'), S.state.stat, (v) => { S.state.stat = v; S.state.statTouched = true; S.redraw(); });
    S.seg(root.querySelector('#tr-view'), S.state.view, (v) => { S.state.view = v; S.redraw(); });
    S.seg(root.querySelector('#tr-period'), S.state.period, (v) => { S.state.period = v; S.redraw(); });
    const arms = S.armList();
    if (!S.state.arms) S.state.arms = new Set(arms);
    S.armChips(root.querySelector('#tr-arms'), arms, S.state.arms, S.redraw);
    const w = S.wave();
    const q = S.q(item);
    const one = S.state.period === 'month';
    root.querySelector('#tr-title').textContent = `${S.label(item)} · ${S.statName(S.state.stat)}${S.state.view === 'mtd' ? ', month to date' : ', each day'}${one ? ', ' + S.fmtWave(w) : ''}`;
    root.querySelector('#tr-text').textContent = q.text ? `Survey question: “${S.qtext(item)}”` : '';
    const box = root.querySelector('#tr-chart');
    const src = S.state.view === 'mtd' ? 'stats_mtd' : 'stats_daily';
    if (!S.notReady(box, [src, 'arms', 'questions'])) {
      const rows = S.get(src).rows.filter((r) => r.item === item && (!one || String(r.date).slice(0, 7) === w));
      const unit = S.unit(item);
      const sel2 = arms.filter((a) => S.state.arms.has(a));
      // real SCE for each month shown (dashed)
      const refs = [];
      const months = Array.from(new Set(rows.map((r) => String(r.date).slice(0, 7)))).sort();
      for (const m of (one ? [w] : months)) {
        const h = S.hVal(item, S.state.stat, m);
        if (h && !refs.some((x) => x.month === h.month)) refs.push({ month: h.month, y: h.v, label: `Real SCE ${S.fmtWaveShort(h.month)}: ${S.fmtNum(h.v, unit)}` });
      }
      C.line(box, {
        unit, band: true, aria: q.label,
        series: sel2.map((a) => ({ name: S.armName(a), color: S.armColor(a), bandOpacity: sel2.length > 1 ? 0.07 : 0.16,
          points: rows.filter((r) => r.arm === a).map((r) => ({ x: S.parseDay(r.date), y: r[S.state.stat], lo: r.p25, hi: r.p75, n: r.n })) })),
        refs: refs.slice(-3),
        tipFmt: (p) => `${S.fmtNum(p.y, unit)}  (n=${S.fmtInt(p.n)})`,
        emptyText: one ? `No daily answers to this question in ${S.fmtWave(w)}.` : 'No answers yet.',
      });
    }
    // monthly table with the real SCE
    const tb = root.querySelector('#tr-table');
    const sm = S.get('stats_monthly');
    const cols = [['n', 'Answers'], ['mean', 'Mean'], ['median', 'Median'], ['sd', 'SD'], ['p25', '25th pct'], ['p75', '75th pct'], ['min', 'Min'], ['max', 'Max']];
    const head = S.el('tr');
    head.append(S.el('th', null, 'Month'), S.el('th', null, 'Version'), ...cols.map(([, l]) => S.el('th', { class: 'sce-num' }, l)));
    tb.tHead.replaceChildren(head);
    if (sm.ok) {
      const unit = S.unit(item);
      const rows = sm.rows.filter((r) => r.item === item).sort((a, b) => (b.wave.localeCompare(a.wave)) || S.ARM_ORDER.indexOf(a.arm) - S.ARM_ORDER.indexOf(b.arm));
      const out = [];
      let lastWave = null;
      for (const r of rows) {
        if (r.wave !== lastWave) {
          lastWave = r.wave;
          // real SCE row for the month
          const hv = cols.map(([k]) => (['mean', 'median', 'p25', 'p75'].includes(k) ? S.hVal(item, k, r.wave) : null));
          if (hv.some(Boolean)) {
            const tr = S.el('tr');
            const any = hv.find(Boolean);
            tr.append(S.el('td', null, S.fmtWave(r.wave)), S.el('td', { class: 'sce-hcell' }, `Real SCE ${S.fmtWaveShort(any.month)}${any.exact ? '' : ' (latest)'}`),
              ...hv.map((h) => S.markH(S.el('td', { class: 'sce-num sce-hcell' }, h ? S.fmtNum(h.v, unit) : ''), h)));
            out.push(tr);
          }
        }
        const tr = S.el('tr', r.wave === w ? null : { class: 'sce-dimrow' });
        tr.append(S.el('td', null, S.fmtWave(r.wave)), S.armCell(r.arm),
          ...cols.map(([k]) => S.mark(S.el('td', { class: 'sce-num' }, k === 'n' ? S.fmtInt(r[k]) : S.fmtNum(r[k], k === 'sd' ? '' : unit)), 'stats_monthly', k, { wave: r.wave, arm: r.arm, item: r.item })));
        out.push(tr);
      }
      tb.tBodies[0].replaceChildren(...out);
    }
  },
};

// =============================== Web & memory ===============================
S.pages.arms = {
  init(root) {
    root.querySelector('#ar-item').addEventListener('change', (e) => { S.state.armItem = e.target.value; S.redraw(); });
  },
  draw(root) {
    const sm = S.get('stats_monthly');
    const w = S.wave();
    const eff = dash.data('effects');
    const effRows = Array.isArray(eff.data) ? eff.data.filter((r) => r.wave === w) : [];
    const pickRow = (r) => { S.state.armItem = r.item; S.redraw(); };
    const draw = (id, kA, kB, nameA, nameB, arm, emptyText, extra) => {
      const box = root.querySelector('#' + id);
      if (eff.status !== 'ok') { if (eff.status === 'error') S.empty(box, 'This part failed to load.', true); else box.classList.add('dash-skeleton'); return; }
      box.classList.remove('dash-skeleton');
      const color = S.armColor(arm);
      const rows = effRows.filter((r) => r[kA] != null || (kB && r[kB] != null) || (extra || []).some((x) => r[x.k] != null)).sort((a, b) => S.byOrder(a.item, b.item));
      C.dotRows(box, {
        zero: true, unit: '', fmt: S.fmtPP, tickFmt: (t) => S.fmtPP(t).replace(' pp', ''),
        rows: rows.map((r) => ({ item: r.item, label: `${S.label(r.item)} · ${S.statName(r.stat)}`,
          values: [{ name: nameA, color, v: r[kA] }].concat(kB ? [{ name: nameB, color, v: r[kB], open: true }] : [], (extra || []).map((x) => ({ name: x.name, color: x.color || color, v: r[x.k] }))) })),
        onPick: pickRow, emptyText: emptyText || 'No answers for this month yet.',
      });
    };
    draw('ar-web', 'web_without_memory', 'web_with_memory', 'Without memory (B − A)', 'With memory (D − C)', 'B_web_nomemory', null,
      [{ k: 'haiku_web', name: 'Haiku, without memory (B·H − A·H)', color: S.armColor('C_noweb_memory') }]);
    draw('ar-mem', 'memory_without_web', 'memory_with_web', 'Without web (C − A)', 'With web (D − B)', 'C_noweb_memory');
    const E = 'E_customweb_nomemory';
    const eArm = S.get('arms').rows.find((x) => x.arm === E);
    const eWait = eArm && eArm.start_wave && w && w < eArm.start_wave;
    draw('ar-own', 'own_search', null, 'Own searches (E − B)', null, E, eWait ? `Version E starts in ${S.fmtWave(eArm.start_wave)}.` : null,
      [{ k: 'haiku_own_search', name: 'Haiku (E·H − B·H)' }]);
    const hArm = S.get('arms').rows.find((x) => x.arm === 'A_noweb_nomemory_haiku');
    const hWait = !hArm || (hArm.start_wave && w && w < hArm.start_wave);
    root.querySelector('#ar-model-card').hidden = !hArm;
    if (hArm) draw('ar-model', 'haiku_minus_gpt_A', null, 'No web (A·H − A)', null, 'A_noweb_nomemory', hWait ? `Claude Haiku starts in ${S.fmtWave(hArm.start_wave)}.` : 'No Haiku answers for this month yet.',
      [{ k: 'haiku_minus_gpt_B', name: 'Common news search (B·H − B)', color: S.armColor('B_web_nomemory') }, { k: 'haiku_minus_gpt_E', name: 'Own searches (E·H − E)', color: S.armColor(E) }]);

    // distance to the real SCE by version
    const arms = S.armsIn(w);
    S.legend(root.querySelector('#ar-real-legend'), arms, [{ name: 'Closest', color: S.HUMAN_COLOR, shape: 'diamond' }]);
    const rbox = root.querySelector('#ar-real');
    const av = S.avh();
    if (av.ok) {
      rbox.classList.remove('dash-skeleton');
      const rows = av.rows.filter((r) => r.wave === w);
      const items = Array.from(new Set(rows.map((r) => r.item))).sort(S.byOrder);
      C.dotRows(rbox, { unit: '', fmt: (v) => S.fmtNum(v) + ' pts', tickFmt: (v) => S.fmtNum(v),
        rows: items.map((item) => {
          const g = rows.filter((r) => r.item === item);
          const best = g.slice().sort((a, b) => Math.abs(a.gap) - Math.abs(b.gap))[0];
          return { item, label: `${S.label(item)} · ${S.statName(g[0].stat)}`,
            values: arms.map((a) => { const r = g.find((x) => x.arm === a); return { name: S.armName(a), color: S.armColor(a), v: r ? Math.abs(r.gap) : null }; }),
            marks: best ? [{ v: Math.abs(best.gap), name: 'Closest: ' + S.armShort(best.arm), color: S.HUMAN_COLOR, hollow: true }] : [] };
        }), onPick: pickRow, emptyText: 'No real SCE month to compare yet.', aria: 'Distance to the real SCE by version' });
    } else if (av.status === 'error') S.empty(rbox, 'This part failed to load.', true); else rbox.classList.add('dash-skeleton');

    // 2×2 matrix with the real SCE
    const isel = root.querySelector('#ar-item');
    const qs = S.get('questions');
    if (qs.ok && sm.ok) {
      const have = new Set(sm.rows.filter((r) => r.wave === w).map((r) => r.item));
      S.state.armItem = S.setOptions(isel, S.itemOptions(qs.rows.filter((q) => q.key && have.has(q.item)).map((q) => q.item)), S.state.armItem || 'Q9_binmean');
    }
    const item = isel.value;
    const stat = S.statOf(item);
    const unit = S.unit(item);
    const mx = root.querySelector('#ar-matrix');
    const h = S.hVal(item, stat, w);
    const cell = (arm) => {
      const r = sm.ok ? sm.rows.find((x) => x.wave === w && x.arm === arm && x.item === item) : null;
      const c = S.el('div', { class: 'sce-mc' });
      const top = S.el('span', { class: 'sce-armname' }); const sw = S.swatch(arm);
      top.append(sw, document.createTextNode(S.armName(arm)));
      const big = S.el('div', { class: 'sce-big' }, r ? S.fmtNum(r[stat], unit) : '—');
      if (r) S.mark(big, 'stats_monthly', stat, { wave: w, arm, item });
      const n = S.el('div', { class: 'sce-note' });
      if (r) {
        n.append(document.createTextNode('n = '), S.mark(S.el('span', null, S.fmtInt(r.n)), 'stats_monthly', 'n', { wave: w, arm, item }));
        if (h) n.append(document.createTextNode(' · vs real '), S.el('span', { class: 'sce-gap', 'data-size': S.gapSize(r[stat] - h.v) }, S.fmtGap(r[stat] - h.v, unit)));
      }
      c.append(top, big, n);
      return c;
    };
    const hc = S.el('div', { class: 'sce-mc' });
    hc.append(S.el('span', { class: 'sce-armname' }, 'Real SCE' + (h ? ` · ${S.fmtWaveShort(h.month)}${h.exact ? '' : ' (latest)'}` : '')), S.markH(S.el('div', { class: 'sce-big' }, h ? S.fmtNum(h.v, unit) : '—'), h),
      S.el('div', { class: 'sce-note' }, h ? 'all respondents, New York Fed' : 'not published for this question'));
    mx.replaceChildren(
      S.el('div', { class: 'sce-mh' }, ''), S.el('div', { class: 'sce-mh' }, 'No memory'), S.el('div', { class: 'sce-mh' }, 'Memory'),
      S.el('div', { class: 'sce-mh' }, 'No web'), cell('A_noweb_nomemory'), cell('C_noweb_memory'),
      S.el('div', { class: 'sce-mh' }, 'Web'), cell('B_web_nomemory'), cell('D_web_memory'),
      S.el('div', { class: 'sce-mh' }, 'Own web search'), cell(E), hc,
      ...(S.armsIn(w).includes('A_noweb_nomemory_haiku') ? [
        S.el('div', { class: 'sce-mh' }, 'Claude Haiku: no web / web'), cell('A_noweb_nomemory_haiku'), cell('B_web_nomemory_haiku'),
        S.el('div', { class: 'sce-mh' }, 'Claude Haiku: own web search'), cell('E_customweb_nomemory_haiku'), S.el('div', { class: 'sce-mc sce-note' }, 'Haiku runs only the versions without memory.')] : []),
    );
    root.querySelector('#ar-matrix-note').textContent = `${S.label(item)}: ${S.statName(stat)} answer in ${S.fmtWave(w)}, by version, next to the real SCE.`;
  },
};

// =============================== Distributions ===============================
S.pages.dist = {
  init(root) {
    ['#di-q', '#di-c', '#di-h', '#di-pp'].forEach((s) => root.querySelector(s).addEventListener('change', () => S.redraw()));
  },
  draw(root) {
    const w = S.wave();
    const den = S.get('density');
    const arms = S.armsIn(w);
    const hk = [{ name: 'Real SCE', color: S.HUMAN_COLOR }];
    S.legend(root.querySelector('#di-legend'), arms);
    S.legend(root.querySelector('#di-out-legend'), arms, hk);
    S.legend(root.querySelector('#di-pp-legend'), arms, hk);
    S.legend(root.querySelector('#di-ch-legend'), arms, [S.HUMAN_KEY]);

    // four outcome ranges vs the real SCE
    const hq = root.querySelector('#di-h').value;
    const obox = root.querySelector('#di-out');
    if (!S.notReady(obox, ['density', 'arms'])) {
      const cats = ['<0%', '0-2%', '2-4%', '>4%'];
      const group = (bin) => (bin <= 3 ? '>4%' : bin === 4 ? '2-4%' : bin === 5 ? '0-2%' : '<0%');
      const rows = den.rows.filter((r) => r.question === hq && r.wave === w);
      const series = [];
      const hs = cats.map((c) => S.hVal(hq, 'prob_bucket', w, { bucket: c }));
      if (hs.some(Boolean)) series.push({ key: 'human', name: `Real SCE ${S.fmtWaveShort(hs.find(Boolean).month)}`, color: S.HUMAN_COLOR, values: hs.map((h) => (h ? h.v : null)) });
      for (const a of arms) {
        const ar = rows.filter((r) => r.arm === a);
        if (!ar.length) continue;
        series.push({ key: a, name: S.armName(a), color: S.armColor(a), values: cats.map((c) => d3.sum(ar.filter((r) => group(r.bin) === c), (r) => r.prob)) });
      }
      const labels = { '<0%': 'Below 0%', '0-2%': '0 to 2%', '2-4%': '2 to 4%', '>4%': 'Above 4%' };
      C.groupedBars(obox, { cats: cats.map((c) => labels[c]), unit: '%', series, aria: 'Average probability of inflation outcomes, real SCE and personas', height: 280, emptyText: 'No answers for this month yet.' });
    }
    // spread across people
    const pit = root.querySelector('#di-pp').value;
    const pbox = root.querySelector('#di-ppl');
    if (!S.notReady(pbox, ['answer_dist', 'arms'])) {
      const RANGES = ['(-Inf, 0)', '[0,1)', '[1,2)', '[2,3)', '[3,4)', '[4, Inf)'];
      const NAMES = ['Below 0%', '0 to 1%', '1 to 2%', '2 to 3%', '3 to 4%', '4% or more'];
      const hItem = { Q8v2part2: 'Q9_binmean', Q9bv2part2: 'Q9c_binmean', Q1apart2: 'Q9new2_binmean' }[pit] || pit;
      const rows = S.get('answer_dist').rows.filter((r) => r.item === pit && r.wave === w);
      const series = [];
      const hs = RANGES.map((b) => S.hVal(hItem, 'people_share', w, { bucket: b }));
      if (hs.some(Boolean)) series.push({ key: 'human', name: `Real SCE ${S.fmtWaveShort(hs.find(Boolean).month)}`, color: S.HUMAN_COLOR, values: hs.map((h) => (h ? h.v : null)) });
      for (const a of arms) {
        const ar = rows.filter((r) => r.arm === a);
        if (!ar.length) continue;
        series.push({ key: a, name: S.armName(a), color: S.armColor(a), values: RANGES.map((b) => { const r = ar.find((x) => x.range === b); return r ? r.share : null; }) });
      }
      C.groupedBars(pbox, { cats: NAMES, unit: '%', series, aria: 'Share of people by expected inflation range', height: 280, emptyText: 'No answers for this month yet.' });
    }
    // ten ranges (personas only)
    const qsel = root.querySelector('#di-q');
    if (den.ok) {
      const qsIn = Array.from(new Set(den.rows.map((r) => r.question)));
      S.setOptions(qsel, Object.keys(S.DENS_NAMES).filter((q) => qsIn.includes(q)).map((q) => ({ value: q, label: S.DENS_NAMES[q] })));
    }
    root.querySelector('#di-title').textContent = `${S.DENS_NAMES[qsel.value] || '—'} · ${S.fmtWave(w)}`;
    const box = root.querySelector('#di-den');
    if (!S.notReady(box, ['density', 'arms'])) {
      const rows = den.rows.filter((r) => r.question === qsel.value && r.wave === w);
      const bins = Array.from(new Set(rows.map((r) => r.bin))).sort((a, b) => b - a);
      const cats = bins.map((b) => rows.find((r) => r.bin === b).range);
      C.groupedBars(box, { cats, unit: '', aria: 'Average probability by range', height: 320, emptyText: 'No answers for this month yet.',
        series: arms.map((a) => ({ key: a, name: S.armName(a), color: S.armColor(a), values: bins.map((b) => { const r = rows.find((x) => x.arm === a && x.bin === b); return r ? r.prob : null; }) })) });
    }
    // choices with the real SCE shares
    const ch = S.get('choices');
    const csel = root.querySelector('#di-c');
    if (ch.ok) {
      const items = Array.from(new Set(ch.rows.map((r) => r.item)));
      S.state.choiceItem = S.setOptions(csel, S.itemOptions(items), S.state.choiceItem || 'Q2');
    }
    root.querySelector('#di-ctitle').textContent = `${S.label(csel.value)} · ${S.fmtWave(w)}`;
    const cbox = root.querySelector('#di-ch');
    if (!S.notReady(cbox, ['choices', 'arms'])) {
      const rows = ch.rows.filter((r) => r.item === csel.value && r.wave === w);
      const codes = Array.from(new Set(rows.map((r) => r.code))).sort((a, b) => a - b);
      const hv = new Map(codes.map((c) => [c, S.hVal(csel.value, 'share', w, { code: c })]));
      const maxH = d3.max(Array.from(hv.values()).filter(Boolean), (h) => h.v) || 0;
      C.dotRows(cbox, { unit: '%', domain: [0, Math.max(10, maxH, d3.max(rows, (r) => (r.share || 0) * 100) || 0)],
        rows: codes.map((c) => {
          const h = hv.get(c);
          return { label: rows.find((r) => r.code === c).answer, right: h ? `real SCE ${S.fmtNum(h.v, '%')}` : null,
            marks: h ? [{ v: h.v, name: `Real SCE ${S.fmtWaveShort(h.month)}`, color: S.HUMAN_COLOR }] : [],
            values: arms.map((a) => { const r = rows.find((x) => x.arm === a && x.code === c); return { name: S.armName(a), color: S.armColor(a), v: r && r.share != null ? r.share * 100 : null, n: r ? r.n : null }; }) };
        }),
        emptyText: 'Nobody was asked this question this month yet.' });
    }
  },
};
