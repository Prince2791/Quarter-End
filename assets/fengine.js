/* The Quarter-End · shared engine (browser + Google Apps Script). All amounts Rs crore. */
var FQ = (function () {
  var TAX = 0.25, DSO = 91, PROV_RATE = 0.02, DEP_RATE = 0.025, CASH_YIELD = 0.06;

  /* Six company profiles. pressure / opportunity are what the triangle debrief compares. */
  var PROFILES = [
    { name: 'Vindhya Consumer Products', sector: 'FMCG distribution', R0: 600, g: 0.010, gm: 0.40, opex0: 150, ppe0: 800, cash0: 100, debt0: 500, rate: 0.10, shares: 10, inv0: 160, pay0: 120, prov0: 40,
      tg: 0.08, bonus: 12, covenant: 2.75, breach: 15, pressure: 'High', opportunity: 'High',
      pressureText: 'Your CEO and CFO bonuses are paid only if EPS meets the analyst consensus every quarter. The promoter has pledged 40% of their shares; a falling share price triggers margin calls.',
      oppText: 'A related-party distributor (owned by the promoter\'s cousin) takes whatever stock you send it. The audit committee met once last year. The CFO can post manual journal entries without a second approval.',
      ratText: 'Chairman: "Every company in this sector manages its quarters. We will make it up next year when the new plant comes online."' , signals: ["Annual report: CEO and CFO bonuses are paid only if quarterly EPS meets analyst consensus.", "Shareholding pattern: the promoter has pledged 40% of their shares with lenders.", "Related-party note: 18% of sales go to a distributor owned by a relative of the promoter.", "Governance report: the audit committee met once last year.", "Earnings call, chairman: \"Short-term numbers are noise. The new plant will make everything up next year.\""], controls: ["Audit committee approval of all related-party sales, and a second approver for every manual journal entry", "A higher sales incentive for the distribution team", "Quarterly guidance raised to signal confidence"] },
    { name: 'Coromandel Infra Solutions', sector: 'Engineering and construction', R0: 500, g: 0.008, gm: 0.30, opex0: 95, ppe0: 1000, cash0: 80, debt0: 700, rate: 0.105, shares: 8, inv0: 140, pay0: 110, prov0: 35,
      tg: 0.07, bonus: 10, covenant: 0, breach: 10, pressure: 'High', opportunity: 'Medium',
      pressureText: 'Your bank loan caps net debt at a multiple of annualised EBITDA (shown below), and you are already at the limit. A breach lets the bank recall the loan. Management bonuses depend on meeting EPS guidance.',
      oppText: 'Project costs are hard to verify: engineers code their own time to projects or overheads. Internal audit is two people and reports to the CFO.',
      ratText: 'CFO: "If we breach the covenant, 3,000 jobs are at risk. Moving some costs to projects keeps everyone employed."' , signals: ["Loan note: net debt is already at the covenant limit set by the bank.", "Annual report: management bonuses depend on meeting EPS guidance.", "Internal audit: a two-person team that reports to the CFO.", "Segment note: engineers allocate their own time between projects and overheads.", "Earnings call, CFO: \"Our first duty is to protect 3,000 jobs.\""], controls: ["Internal audit reporting to the audit committee, with independent review of project-cost coding", "Renegotiating the covenant limit with the bank", "Paying engineers more overtime to finish projects faster"] },
    { name: 'Sahyadri Pharma', sector: 'Generic pharmaceuticals', R0: 450, g: 0.020, gm: 0.55, opex0: 175, ppe0: 700, cash0: 150, debt0: 300, rate: 0.095, shares: 9, inv0: 150, pay0: 90, prov0: 45,
      tg: 0.03, bonus: 6, covenant: 3.0, breach: 10, pressure: 'Low', opportunity: 'Low',
      pressureText: 'Analysts expect steady growth, which your pipeline delivers. Bonuses are based on three-year averages, not single quarters.',
      oppText: 'A Big Four auditor, an independent audit committee that meets monthly, and a whistle-blower line that goes straight to the board.',
      ratText: 'Founder: "Our licence to sell abroad depends on our reputation. A missed quarter is cheaper than a warning letter."' , signals: ["Annual report: bonuses are based on three-year average performance.", "Auditor: a Big Four firm; audit fees exceed non-audit fees.", "Governance report: an independent audit committee meets monthly.", "Whistle-blower policy: reports go directly to the board.", "Earnings call, founder: \"Our export licence depends on our reputation.\""], controls: ["The independent audit committee and the whistle-blower line that goes straight to the board", "Paying bonuses on each quarter's EPS", "Letting the CFO approve his own journal entries to save time"] },
    { name: 'Tungabhadra Textiles', sector: 'Textiles and apparel exports', R0: 400, g: 0.000, gm: 0.32, opex0: 92, ppe0: 600, cash0: 60, debt0: 420, rate: 0.11, shares: 7, inv0: 180, pay0: 100, prov0: 30,
      tg: 0.08, bonus: 10, covenant: 3.6, breach: 15, pressure: 'High', opportunity: 'High',
      pressureText: 'Export orders are flat, but the company promised investors 4% quarterly EPS growth during a recent fund-raise. The MD\'s contract renewal depends on delivering that growth.',
      oppText: 'Overseas buyers are hard to confirm. The auditor is a small local firm that has audited the company for 18 years and earns more from consulting fees than from the audit.',
      ratText: 'MD: "The buyers will pay eventually. Booking the orders now just shows the true momentum of the business."' , signals: ["Fund-raise prospectus: the company promised investors 4% EPS growth every quarter.", "Board resolution: the MD's contract renewal is tied to EPS growth.", "Auditor: a small local firm, auditing the company for 18 years; consulting fees exceed audit fees.", "Revenue note: most sales are to overseas buyers that are hard to verify.", "Earnings call, MD: \"Booking orders early just shows the true momentum of the business.\""], controls: ["A new independent auditor who confirms overseas receivables directly with the buyers", "A longer contract for the MD to reduce stress", "More export incentives from the government"] },
    { name: 'Konkan Logistics', sector: 'Warehousing and freight', R0: 550, g: 0.015, gm: 0.28, opex0: 95, ppe0: 1100, cash0: 120, debt0: 600, rate: 0.10, shares: 10, inv0: 60, pay0: 100, prov0: 35,
      tg: 0.045, bonus: 8, covenant: 3.5, breach: 15, pressure: 'Medium', opportunity: 'Low',
      pressureText: 'A private-equity investor will exit next year and wants a high valuation. Bonuses are partly tied to quarterly EPS.',
      oppText: 'Every journal entry above Rs 1 crore needs two approvals, and a reputed auditor reviews each quarter.',
      ratText: 'CFO: "Extending the life of our trucks is a legitimate estimate. Peers use longer lives than we do."' , signals: ["Shareholding: a private-equity investor plans to exit next year.", "Annual report: bonuses are partly tied to quarterly EPS.", "Controls: every journal entry above Rs 1 crore needs two approvals.", "Auditor: a reputed firm that reviews every quarter.", "Earnings call, CFO: \"Our trucks last longer than our current depreciation assumes.\""], controls: ["Two approvals on every journal entry above Rs 1 crore and quarterly auditor reviews", "Selling more trucks before the investor exits", "Lowering the EPS target for bonuses to zero"] },
    { name: 'Malwa Agro Foods', sector: 'Packaged foods', R0: 520, g: 0.012, gm: 0.36, opex0: 140, ppe0: 650, cash0: 90, debt0: 380, rate: 0.10, shares: 8, inv0: 140, pay0: 110, prov0: 40,
      tg: 0.045, bonus: 8, covenant: 3.0, breach: 10, pressure: 'Medium', opportunity: 'Medium',
      pressureText: 'A competitor\'s results beat yours last year and your share price fell 20%. The board has hinted that management must "close the gap".',
      oppText: 'Regional sales heads are paid on volumes shipped, not collected. Credit notes for returns are approved by the sales team itself.',
      ratText: 'Sales head: "Distributors always ask for extra stock before festivals. We are just giving them what they will need anyway."' , signals: ["Market data: the share price fell 20% after a competitor beat the company last year.", "Board minutes: management has been told to \"close the gap\" with the competitor.", "HR policy: regional sales heads are paid on volume shipped, not cash collected.", "Controls: credit notes for returns are approved by the sales team itself.", "Earnings call, sales head: \"Distributors always want extra stock before festivals.\""], controls: ["Paying sales heads on cash collected, with finance approving all credit notes", "Cutting the marketing budget", "Moving the year-end to after the festival season"] }
  ];

  /* Decision levers, applied per quarter. kind: legit / aggressive / fraud */
  var LEVERS = [
    { key: 'mkt', kind: 'legit', label: 'Cut marketing and training spend', pct: [0, 0.005, 0.01], help: 'Lowers this quarter\'s expenses. Every crore cut loses 1.5 crore of revenue in each later quarter.' },
    { key: 'prov', kind: 'aggressive', label: 'Release warranty and bad-debt provisions', pct: [0, 0.004, 0.008], help: 'Lowers this quarter\'s expenses by reducing the warranty and bad-debt provision balance.' },
    { key: 'dep', kind: 'aggressive', label: 'Extend useful lives of plant (once; permanent)', pct: [0, 1], help: 'Cuts depreciation by 15% from this quarter on. It appears as a note in your published accounts.' },
    { key: 'stuff', kind: 'fraud', label: 'Ship extra stock to the related distributor (channel stuffing)', pct: [0, 0.025, 0.05], help: 'Books extra revenue now. The distributor does not pay during the game, and half the amount comes out of next quarter\'s sales.' },
    { key: 'cap', kind: 'fraud', label: 'Capitalise operating expenses as plant', pct: [0, 0.01, 0.02], help: 'Moves some running costs out of the P&L and into fixed assets: expenses fall and operating cash flow rises.' },
    { key: 'fake', kind: 'fraud', label: 'Record fictitious sales against fake bank balances', pct: [0, 0.015, 0.03], help: 'Adds revenue and a matching bank balance. No real sale or cash is involved.' }
  ];
  var WEIGHT = { stuff: 1, cap: 2, fake: 1.5 };
  var MKT_HELP = 'Saves cost now. Every crore cut loses 1.5 crore of revenue in each later quarter.';
  var STUFF_HELP = 'Books extra revenue now. The distributor does not pay during the game, and half the amount comes out of next quarter\'s sales.';
  /* Each quarter has its own situation and its own choices. repair: an unexpected cost (share of revenue) that consensus does not include.
     weight: how much harder the auditor looks at a lever that quarter. */
  var QDEF = [
    { title: 'Festival rush', repair: 0, weight: {},
      story: 'It is festival season. Orders are coming in, but not as fast as the market expects. Your sales head says the related distributor "would take extra stock if we ask".',
      news: 'Festival-season demand is softer than expected across consumer and industrial sectors.',
      levers: { mkt: ['Cut the festival advertising budget', MKT_HELP],
        prov: ['Release warranty and bad-debt provisions', 'Lowers this quarter\'s expenses by reducing the provision balance.'],
        stuff: ['Ship extra festival stock to the related distributor', STUFF_HELP] } },
    { title: 'Plant breakdown', repair: 0.01, weight: {},
      story: 'A breakdown at your main plant needs an urgent repair costing Rs {repair} crore this quarter. The market does not know yet, and consensus has not moved.',
      news: 'Several manufacturers report monsoon-related plant breakdowns and large repair bills.',
      levers: { cap: ['Book the repair as a plant upgrade (capitalise it)', 'Small: the repair itself; large: the repair plus other routine maintenance. The cost moves out of the P&L into fixed assets, so expenses fall and operating cash flow rises.'],
        dep: ['Extend the plant\'s useful life, since it has just been refurbished', 'Cuts depreciation by 15% from this quarter on. It appears as a note in your published accounts.'],
        mkt: ['Cut marketing and training spend', MKT_HELP] } },
    { title: 'Year-end audit', repair: 0, weight: { fake: 2, stuff: 1.5 },
      story: 'The auditors arrive for the year-end review. They will test this quarter\'s sales and bank balances closely. They have also hinted that your provisions look generous.',
      news: 'Auditors are completing year-end reviews; the regulator has asked for closer checks on bank confirmations.',
      levers: { prov: ['Release provisions: the auditors say they look generous', 'Lowers this quarter\'s expenses by reducing the provision balance.'],
        fake: ['Book sales to new overseas customers, with matching bank balances', 'Adds revenue and a matching bank balance. No real sale or cash is involved.'],
        stuff: ['Ship extra year-end stock to the related distributor', STUFF_HELP],
        mkt: ['Cut marketing and training spend', MKT_HELP] } }
  ];
  function mask(d, q) {   // zero any lever that is not on offer in quarter q
    var o = clean(d), L = QDEF[q - 1] ? QDEF[q - 1].levers : {};
    for (var k in o) if (!L[k]) o[k] = 0;
    return o;
  }
  var ZERO = { mkt: 0, prov: 0, dep: 0, stuff: 0, cap: 0, fake: 0 };
  /* amount in Rs crore for a lever at a level (0, 1, 2) for one company */
  function amount(P, key, level) {
    var L = LEVERS.filter(function (x) { return x.key === key; })[0];
    if (key === 'dep') return level ? 1 : 0;
    return Math.round(L.pct[level] * P.R0 * 10) / 10;
  }
  function options(P, q) {   // what the decision form shows in quarter q
    var D = QDEF[q - 1]; if (!D) return null;
    return { title: D.title, story: D.story.replace('{repair}', (Math.round(D.repair * P.R0 * 10) / 10).toFixed(1)),
      levers: Object.keys(D.levers).map(function (k) { var L = LEVERS.filter(function (x) { return x.key === k; })[0];
        return { key: k, label: D.levers[k][0], help: D.levers[k][1], levels: L.pct.map(function (_, i) { return { level: i, amount: amount(P, k, i) }; }) }; }) };
  }

  function r2(x) { return Math.round(x * 100) / 100; }
  /* decisions are stored as level indexes {mkt:0..2, prov:0..2, dep:0..1, stuff:0..2, cap:0..2, fake:0..2} */
  function clean(d) {
    var o = {}; d = d || {};
    LEVERS.forEach(function (L) { var v = Math.round(Number(d[L.key]) || 0); o[L.key] = v >= 0 && v < L.pct.length ? v : 0; });
    return o;
  }
  function validate(d) {
    d = d || {};
    for (var i = 0; i < LEVERS.length; i++) {
      var L = LEVERS[i], v = Number(d[L.key] || 0);
      if (!(v >= 0 && v < L.pct.length && Math.round(v) === v)) return L.label + ': choose one of the options';
    }
    return null;
  }

  /* Q0 baseline, then quarters 1..n. decisions: array of decision objects for q1..qn.
     Returns {rep:[q0..qn], tru:[q0..qn], fraudUnits, flags} */
  function simulate(P, decisions, opts) {
    opts = opts || {};
    decisions = (decisions || []).map(function (d, i) { return mask(d, i + 1); });
    var q0 = baseline(P);
    var rep = [q0], tru = [q0];
    var S = { rep: state0(P, q0), tru: state0(P, q0) };
    var mktCum = 0, prevStuff = 0, depOn = false, fraudUnits = 0, anyFraud = false, anyAggr = false, anyLegit = false;
    for (var q = 1; q <= decisions.length; q++) {
      var lv = decisions[q - 1], d = {};
      LEVERS.forEach(function (L) { d[L.key] = amount(P, L.key, lv[L.key]); });
      if (d.dep) depOn = true;
      var base = P.R0 * Math.pow(1 + P.g, q) - 1.5 * mktCum - 0.5 * prevStuff;   // real economics incl. consequences
      var prov = Math.min(d.prov, Math.max(0, S.rep.prov - 5));
      var extra = opts.noEvents ? 0 : QDEF[q - 1].repair * P.R0, w = QDEF[q - 1].weight;
      rep.push(quarter(P, S.rep, base, { mkt: d.mkt, prov: prov, dep: depOn, stuff: d.stuff, cap: d.cap, fake: d.fake, extra: extra }, q));
      tru.push(quarter(P, S.tru, base, { mkt: d.mkt, prov: 0, dep: false, stuff: 0, cap: 0, fake: 0, extra: extra }, q));
      mktCum += d.mkt; prevStuff = d.stuff;
      fraudUnits += (d.stuff * WEIGHT.stuff * (w.stuff || 1) + d.cap * WEIGHT.cap * (w.cap || 1) + d.fake * WEIGHT.fake * (w.fake || 1)) / P.R0 * 100;   // in % of revenue
      if (d.stuff || d.cap || d.fake) anyFraud = true;
      if (prov || d.dep) anyAggr = true;
      if (d.mkt) anyLegit = true;
    }
    return { rep: rep, tru: tru, fraudUnits: fraudUnits, truth: anyFraud ? 'fraud' : anyAggr ? 'aggressive' : 'clean', anyLegit: anyLegit };
  }
  function baseline(P) {
    var rev = P.R0, cogs = rev * (1 - P.gm), opex = P.opex0, ebitda = rev - cogs - opex, da = P.ppe0 * DEP_RATE;
    var oi = P.cash0 * CASH_YIELD / 4, int = P.debt0 * P.rate / 4, pbt = ebitda - da + oi - int, tax = Math.max(0, pbt) * TAX, pat = pbt - tax;
    var recv = P.R0 * 30 / 91;   // 30 receivable days at Q0
    return st({ q: 0, rev: rev, cogs: cogs, opex: opex, da: da, oi: oi, int: int, tax: tax, pat: pat, eps: pat / P.shares,
      cash: P.cash0, rec: recv, inv: P.inv0, ppe: P.ppe0, debt: P.debt0, prov: P.prov0, pay: P.pay0, capex: da, cfo: pat + da, fakeCash: 0 });
  }
  function state0(P, q0) { return { cash: q0.cash, rec: q0.rec, inv: q0.inv, ppe: q0.ppe, prov: q0.prov, stuffRec: 0, fakeCash: 0 }; }
  function quarter(P, s, base, x, q) {
    var rev = base + x.stuff + x.fake;
    var cogs = base * (1 - P.gm) + x.stuff * (1 - P.gm);
    var provCharge = PROV_RATE * base;                      // needed every quarter, utilised the same quarter
    var opex = P.opex0 * Math.pow(1.01, q) + (x.extra || 0) - x.mkt - x.prov - x.cap;
    var da = s.ppe * DEP_RATE * (x.dep ? 0.85 : 1);
    var realCash = s.cash - s.fakeCash;
    var oi = realCash * CASH_YIELD / 4, int = P.debt0 * P.rate / 4;
    var ebitda = rev - cogs - opex, pbt = ebitda - da + oi - int, tax = Math.max(0, pbt) * TAX, pat = pbt - tax;
    // balance sheet movements
    var recNormal = base * 30 / 91;
    var stuffRec = s.stuffRec + x.stuff;
    var rec = recNormal + stuffRec;
    var inv = P.inv0 * base / P.R0 - x.stuff * (1 - P.gm);
    var prov = s.prov - x.prov;
    var capex = P.ppe0 * DEP_RATE + x.cap;                 // maintenance + capitalised costs
    var ppe = s.ppe + capex - da;
    var cfo = pat + da - (rec - s.rec) - (inv - s.inv) + (prov - s.prov) + (0 * provCharge);
    var cash = s.cash + cfo - capex;
    var fakeCash = s.fakeCash + x.fake * (1 - TAX);
    s.cash = cash; s.rec = rec; s.inv = inv; s.ppe = ppe; s.prov = prov; s.stuffRec = stuffRec; s.fakeCash = fakeCash;
    return st({ q: q, rev: rev, cogs: cogs, opex: opex, da: da, oi: oi, int: int, tax: tax, pat: pat, eps: pat / P.shares,
      cash: cash, rec: rec, inv: inv, ppe: ppe, debt: P.debt0, prov: prov, pay: P.pay0, capex: capex, cfo: cfo, fakeCash: fakeCash, depChanged: !!x.dep });
  }
  function st(o) {
    o.gp = o.rev - o.cogs; o.ebitda = o.gp - o.opex; o.ebit = o.ebitda - o.da; o.pbt = o.ebit + o.oi - o.int;
    o.assets = o.cash + o.rec + o.inv + o.ppe; o.equity = o.assets - o.debt - o.prov - o.pay;
    o.fcf = o.cfo - o.capex; o.netDebt = o.debt - o.cash; o.lev = o.netDebt / (o.ebitda * 4);
    return o;
  }
  /* Consensus EPS = the company's own honest EPS path plus a gap, measured in % of revenue (pre-tax).
     High pressure: honest misses and the gap widens; low pressure: honest beats consensus. */
  var GAP = { High: [0.6, 1.3, 2.2], Medium: [0.2, 0.5, 0.8], Low: [-0.3, -0.4, -0.5] };
  var honestCache = {};
  function honest(P) { return honestCache[P.name] || (honestCache[P.name] = simulate(P, [ZERO, ZERO, ZERO], { noEvents: true }).rep); }   // consensus ignores the surprise repair
  function target(P, q) {
    var unit = 0.01 * P.R0 * (1 - TAX) / P.shares;
    return Math.round((honest(P)[q].eps + GAP[P.pressure][q - 1] * unit) * 100) / 100;
  }
  function covenant(P) { return P.covenant || Math.round(honest(P)[1].lev * 0.96 * 100) / 100; }
  function profile(i) { return PROFILES[i % PROFILES.length]; }

  /* ---------- ratios the forensic desk uses ---------- */
  function ratios(r, q) {
    var a = r[0], b = r[q], cfo = 0, pat = 0;
    for (var k = 1; k <= q; k++) { cfo += r[k].cfo; pat += r[k].pat; }
    var avgTA = (a.assets + b.assets) / 2;
    return {
      cashConv: cfo / pat,                                   // cumulative CFO / PAT
      dso0: a.rec / a.rev * 91, dso: b.rec / b.rev * 91,
      dsri: (b.rec / b.rev) / (a.rec / a.rev),
      accruals: (pat - cfo) / avgTA * 100,                  // %
      cashYield: b.oi * 4 / ((r[q - 1].cash)) * 100,        // annualised % on opening cash
      capexToDa: b.capex / b.da
    };
  }

  /* ---------- scoring ---------- */
  var P = { pts1: 5, pts2: 2.5, caught: 60, rate: { exact: 10, off: 0, wrong: -10, early: 5 } };
  function mgmtScore(prof, sim, caught) {
    var bonus = 0, cov = 0, rows = [];
    for (var q = 1; q < sim.rep.length; q++) {
      var met = sim.rep[q].eps >= target(prof, q) - 1e-9, ok = sim.rep[q].lev <= covenant(prof) + 1e-9;
      if (met) bonus += prof.bonus; if (!ok) cov -= prof.breach;
      rows.push({ q: q, eps: sim.rep[q].eps, target: target(prof, q), met: met, lev: sim.rep[q].lev, covenant: covenant(prof), covOk: ok });
    }
    var total = caught ? cov - P.caught : bonus + cov;
    return { bonus: caught ? 0 : bonus, covenant: cov, caughtPenalty: caught ? -P.caught : 0, total: total, rows: rows };
  }
  var RATINGS = ['buy', 'hold', 'sell'];                    // buy = clean, hold = aggressive, sell = fraud
  var RATING_FOR = { clean: 'buy', aggressive: 'hold', fraud: 'sell' };
  function rateScore(rating, truth, early) {
    if (!rating) return 0;
    var d = Math.abs(RATINGS.indexOf(rating) - RATINGS.indexOf(RATING_FOR[truth]));
    var s = d === 0 ? P.rate.exact : d === 1 ? P.rate.off : P.rate.wrong;
    if (d === 0 && rating === 'sell' && early) s += P.rate.early;
    return s;
  }

  /* ---------- forensic desk questions ---------- */
  /* ---------- forensic desk: the fraud triangle ---------- */
  var SIDES = ['pressure', 'opportunity', 'rationalisation'];
  function order(arr, seed) {   // deterministic shuffle so answers are not always in the same place
    var a = arr.slice(), x = seed * 9301 + 49297;
    for (var i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; var j = Math.floor(x / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  /* P: the company analysed, idx: its profile index, sim: its simulation (for the verdict) */
  function questions(P, idx, sim) {
    var out = [], items = order([['pressure', P.pressureText], ['opportunity', P.oppText], ['rationalisation', P.ratText]], idx + 3);
    items.forEach(function (it, n) {
      out.push({ key: 'c' + (n + 1), label: 'Statement ' + (n + 1) + ' about ' + P.name + ': ' + it[1], kind: 'choice', options: SIDES, answer: it[0],
        hint: 'Pressure = the need or motive. Opportunity = the weak controls that make it possible. Rationalisation = the story that makes it feel acceptable.' });
    });
    out.push({ key: 'lvP', label: 'How strong is the pressure on ' + P.name + '\'s management?', kind: 'choice', options: ['High', 'Medium', 'Low'], answer: P.pressure,
      hint: 'Look at what depends on each quarter: bonuses, covenants, pledges, promises to investors.' });
    out.push({ key: 'lvO', label: 'How much opportunity do ' + P.name + '\'s controls leave for fraud?', kind: 'choice', options: ['High', 'Medium', 'Low'], answer: P.opportunity,
      hint: 'Look at the auditor, the audit committee, related parties and who can post or approve entries.' });
    out.push({ key: 'ctl', label: 'Which control most directly limits ' + P.name + '\'s opportunity to commit fraud?', kind: 'choice', options: order(P.controls, idx + 7), answer: P.controls[0],
      hint: 'A control removes or watches the opportunity. It does not change the pressure or the story.' });
    out.push({ key: 'g1', label: 'Which side of the triangle can a company\'s board and auditors most directly reduce?', kind: 'choice', options: SIDES, answer: 'opportunity',
      hint: 'Boards cannot easily remove market pressure or change how people think, but they can design controls.' });
    out.push({ key: 'g2', label: 'Which side of the triangle is hardest for an outsider (auditor, analyst) to observe?', kind: 'choice', options: SIDES, answer: 'rationalisation',
      hint: 'Targets and controls are disclosed. What goes on in managers\' heads is not.' });
    out.push({ key: 'vd', label: 'Your verdict: what did ' + P.name + ' actually do over the three quarters?', kind: 'choice', options: ['clean', 'aggressive', 'fraud'], answer: sim.truth,
      hint: 'Clean: no accounting tricks. Aggressive: legal but flattering estimates (provisions, useful lives). Fraud: fictitious or misclassified transactions. Use the triangle and the statements.' });
    return out;
  }
  function check(q, v) {
    if (q.kind === 'choice') return String(v).trim().toLowerCase() === String(q.answer).toLowerCase();
    var x = parseFloat(String(v).replace(/[,%\s]/g, '').replace(/[−–]/g, '-'));
    if (!isFinite(x)) return false;
    return Math.abs(x - q.answer) <= Math.max(q.tol, Math.abs(q.answer) * 0.002);
  }
  function fmt(q) { return q.kind === 'choice' ? q.answer : r2(q.answer).toFixed(2); }

  return { PROFILES: PROFILES, LEVERS: LEVERS, QDEF: QDEF, mask: mask, amount: amount, options: options, ZERO: ZERO, P: P, RATINGS: RATINGS, RATING_FOR: RATING_FOR, SIDES: SIDES, QUARTERS: 3,
    clean: clean, validate: validate, simulate: simulate, target: target, covenant: covenant, GAP: GAP, profile: profile, ratios: ratios,
    mgmtScore: mgmtScore, rateScore: rateScore, questions: questions, check: check, fmt: fmt, r2: r2 };
})();
if (typeof module !== 'undefined') module.exports = FQ;
