/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.FIELDS = [
      { key: 'market', label: 'Market + language', opts: ['Singapore · English', 'Jakarta · Bahasa', 'Bangkok · Thai'] },
      { key: 'price', label: 'Live price', opts: ['SGD 199', 'IDR 2.1 jt', 'THB 4,990'] },
      { key: 'theme', label: 'Brand theme', opts: ['Lunar New Year', 'Monsoon Sale', 'Summer Escape'] },
      { key: 'urgency', label: 'Urgency line', opts: ['Ends Sunday', 'Only 12 seats left', 'No urgency'] }
    ];
    this.MISSIONS = [
      { brief: 'Singapore wants a Lunar New Year ad in English, priced in SGD, ending this Sunday.', need: { market: 0, price: 0, theme: 0, urgency: 0 } },
      { brief: 'Indonesia launch! Bahasa copy, rupiah pricing, Monsoon Sale theme, and show that seats are running out.', need: { market: 1, price: 1, theme: 1, urgency: 1 } },
      { brief: 'Thailand summer push: Thai copy, baht pricing, Summer Escape theme. Legal says no pressure tactics this time.', need: { market: 2, price: 2, theme: 2, urgency: 2 } }
    ];
    this.HEAD = ['Fly home for the new year', 'Terbang lebih jauh', 'เที่ยวฤดูร้อน'];
    this.ROUTE = ['Singapore → Kuala Lumpur', 'Jakarta → Bali', 'Bangkok → Phuket'];
    this.FROM = ['From', 'Mulai', 'เริ่มต้น'];
    this.THEMES = [
      { bg: '#B3122B', fg: '#FFFFFF', chipBg: '#FFC23D', chipFg: '#2A0F1E' },
      { bg: '#1F4E6B', fg: '#FFFFFF', chipBg: '#9FE0F0', chipFg: '#0B1B33' },
      { bg: '#FFC23D', fg: '#2A0F1E', chipBg: '#2A0F1E', chipFg: '#FFFFFF' }
    ];
    this.LINES = [
      { b: '5 years = 5 jobs =', a: 'times salary.', w: '5x', opts: ['2x', '5x', '10x'], why: 'Moving smartly between jobs can multiply your pay. His example: from Microsoft to Xerox and beyond.' },
      { b: 'Go where competition is', a: ', not where the crowd already is.', w: 'thin', opts: ['fierce', 'thin', 'cheapest'], why: 'Pick markets and roles where few people are fighting for the same thing.' },
      { b: 'Your', a: 'is the only asset that follows you from job to job.', w: 'network', opts: ['CV', 'laptop', 'network'], why: 'How many coffee meetings, dinners and flights? Relationships compound.' },
      { b: 'When you are young, you need to be in', a: '.', w: 'Asia', opts: ['Asia', 'Europe', 'the office'], why: 'Asia is where growth and opportunity are moving fastest.' },
      { b: 'New market rules every', a: 'years.', w: '10', opts: ['2', '10', '50'], why: 'The playbook resets roughly once a decade, so keep learning.' },
      { b: 'Great ideas need', a: 'to succeed.', w: 'scale', opts: ['luck', 'scale', 'a logo'], why: 'Cape’s pitch: a great creative idea only wins when it runs across every channel and market.' }
    ];
    this.BETS = [
      { q: 'First contact with a client in June 2027. When does the $100,000 actually reach your bank?', opts: ['July 2027', 'June 2028'], a: 1, why: 'PO in Jan 2028, invoice in Mar 2028, cash in Jun 2028: about 12 months.' },
      { q: 'By how much can automation cut manual work in ad production?', opts: ['-70%', '-20%'], a: 0, why: 'Fewer manual steps means faster work and more variations.' },
      { q: 'Spending more time on strategy, design and messaging improves ad performance by about…', opts: ['+300%', '+30%'], a: 1, why: 'Stronger creative focus gave about +30% ad performance.' },
      { q: 'On the “chances to stay in Singapore” slide, what monthly salary range was shown?', opts: ['3,000–4,500 SGD', '7,010–11,014 SGD'], a: 1, why: 'That’s the range he flagged for staying in Singapore.' },
      { q: 'Vitaliy’s own projection was $1.0M. What was the real number?', opts: ['$11.5M', '$0.5M'], a: 0, why: 'Reality beat his projection more than 11 times over.' },
      { q: 'Where can Cape publish campaigns from one platform?', opts: ['Only on its own website', 'Meta, TikTok, Google and X'], a: 1, why: 'Plan, create, personalize, publish and monitor, all in one place.' }
    ];
    this.state = { tab: 'ad', ai: 0, sel: {}, aDone: false, aRes: null, aPts: 0, li: 0, lPick: null, lScore: 0, combo: 1, lRight: 0, lDone: false, bi: 0, coins: 100, bet: null, bPick: null, bDone: false, bRight: 0 };
  }
  renderVals() {
    var s = this.state, self = this;
    var set = function (o) { self.setState(o); };

    // Ad Factory
    var aTotal = this.MISSIONS.length;
    var mis = this.MISSIONS[Math.min(s.ai, aTotal - 1)];
    var sel = s.sel;
    var fields = this.FIELDS.map(function (f) {
      return { label: f.label, opts: f.opts.map(function (t, oi) {
        var on = sel[f.key] === oi;
        return { text: t, on: on, bg: on ? '#2A0F1E' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2A0F1E',
          pick: function () { if (self.state.aRes !== null) return; var n = Object.assign({}, self.state.sel); n[f.key] = oi; set({ sel: n }); } };
      }) };
    });
    var m = sel.market === undefined ? 0 : sel.market;
    var th = this.THEMES[sel.theme === undefined ? 0 : sel.theme];
    var pv = { bg: sel.theme === undefined ? '#EDE4DA' : th.bg, fg: sel.theme === undefined ? '#2A0F1E' : th.fg,
      chipBg: th.chipBg, chipFg: th.chipFg,
      theme: sel.theme === undefined ? '[Theme]' : this.FIELDS[2].opts[sel.theme],
      headline: sel.market === undefined ? '[Headline]' : this.HEAD[m],
      route: sel.market === undefined ? '[Route]' : this.ROUTE[m],
      from: sel.market === undefined ? 'From' : this.FROM[m],
      price: sel.price === undefined ? '[Price]' : this.FIELDS[1].opts[sel.price],
      urgency: sel.urgency === undefined || sel.urgency === 2 ? '' : this.FIELDS[3].opts[sel.urgency],
      urgBg: sel.urgency === undefined || sel.urgency === 2 ? 'transparent' : '#FFFFFF' };
    var misses = [];
    var ad = { playing: !s.aDone, finished: s.aDone, num: Math.min(s.ai + 1, aTotal), total: aTotal, pts: s.aPts, brief: mis.brief, fields: fields, pv: pv,
      answered: s.aRes !== null,
      ship: function () {
        var st = self.state; if (st.aRes !== null) return;
        var need = self.MISSIONS[st.ai].need, wrong = [];
        self.FIELDS.forEach(function (f) { if (st.sel[f.key] !== need[f.key]) wrong.push(f.label.toLowerCase()); });
        set({ aRes: wrong, aPts: st.aPts + (wrong.length === 0 ? 1 : 0) });
      },
      fbBg: s.aRes && s.aRes.length === 0 ? '#DDF5E4' : '#FFE0D4',
      fbTitle: s.aRes && s.aRes.length === 0 ? 'Shipped! The client loves it.' : 'Sent back by the client.',
      fbText: s.aRes && s.aRes.length === 0 ? 'Same template, new feed values: no designer needed.' : 'Check the ' + (s.aRes || []).join(', ') + '. One wrong feed value and the ad shows the wrong offer.',
      nextLabel: s.ai + 1 >= aTotal ? 'See result' : 'Next mission',
      next: function () { if (self.state.ai + 1 >= aTotal) set({ aDone: true }); else set({ ai: self.state.ai + 1, sel: {}, aRes: null }); },
      restart: function () { set({ ai: 0, sel: {}, aRes: null, aPts: 0, aDone: false }); } };

    // Finish the Line
    var lTotal = this.LINES.length;
    var line = this.LINES[Math.min(s.li, lTotal - 1)];
    var lAns = s.lPick !== null;
    var lOk = lAns && line.opts[s.lPick] === line.w;
    var tiles = line.opts.map(function (t, i) {
      var bg = '#F6EFE6', op = '1';
      if (lAns) { if (t === line.w) bg = '#8FE3A8'; else if (i === s.lPick) bg = '#FF9C8A'; else op = '0.4'; }
      return { text: t, bg: bg, op: op, pick: function () {
        var st = self.state; if (st.lPick !== null) return;
        var ok = self.LINES[st.li].opts[i] === self.LINES[st.li].w;
        set({ lPick: i, lScore: st.lScore + (ok ? 10 * st.combo : 0), combo: ok ? Math.min(st.combo + 1, 5) : 1, lRight: st.lRight + (ok ? 1 : 0) });
      } };
    });
    var ln = { playing: !s.lDone, finished: s.lDone, answered: lAns, num: Math.min(s.li + 1, lTotal), total: lTotal, score: s.lScore, combo: s.combo, right: s.lRight,
      before: line.b, after: line.a, blank: lAns ? line.w : '?', blankBg: lAns ? '#FFD9C7' : 'transparent', blankFg: '#B23A10', tiles: tiles,
      fbBg: lOk ? '#8FE3A8' : '#FF9C8A', fbTitle: lOk ? 'Yes! Combo up.' : 'Not quite. Combo reset.', why: line.why,
      nextLabel: s.li + 1 >= lTotal ? 'See result' : 'Next rule',
      next: function () { if (self.state.li + 1 >= lTotal) set({ lDone: true }); else set({ li: self.state.li + 1, lPick: null }); },
      restart: function () { set({ li: 0, lPick: null, lScore: 0, combo: 1, lRight: 0, lDone: false }); } };

    // Founder's Bet
    var bTotal = this.BETS.length;
    var bq = this.BETS[Math.min(s.bi, bTotal - 1)];
    var bAns = s.bPick !== null;
    var bOk = bAns && s.bPick === bq.a;
    var bets = [10, 25, 50, 'ALL'].map(function (v) {
      var amt = v === 'ALL' ? s.coins : Math.min(v, s.coins);
      var on = s.bet === v;
      return { label: v === 'ALL' ? 'All in' : String(v), on: on, bg: on ? '#E8501C' : '#FFFFFF', fg: on ? '#FFFFFF' : '#2A0F1E', op: bAns && !on ? '0.4' : '1',
        pick: function () { if (self.state.bPick !== null) return; set({ bet: v }); } };
    });
    var betAmt = function (st) { return st.bet === 'ALL' ? st.coins : Math.min(st.bet, st.coins); };
    var opts = bq.opts.map(function (t, i) {
      var bg = '#FFF7E8', op = '1';
      if (bAns) { if (i === bq.a) bg = '#8FE3A8'; else if (i === s.bPick) bg = '#FF9C8A'; else op = '0.5'; }
      return { text: t, bg: bg, op: op, pick: function () {
        var st = self.state; if (st.bPick !== null || st.bet === null) return;
        var amt = betAmt(st), ok = i === self.BETS[st.bi].a;
        set({ bPick: i, coins: st.coins + (ok ? amt : -amt), bRight: st.bRight + (ok ? 1 : 0) });
      } };
    });
    var broke = s.coins <= 0;
    var lastQ = s.bi + 1 >= bTotal || broke;
    var bt = { playing: !s.bDone, finished: s.bDone, answered: bAns, num: Math.min(s.bi + 1, bTotal), total: bTotal, coins: s.coins, q: bq.q, bets: bets, opts: opts,
      hint: s.bet === null ? 'Place a bet first.' : '',
      fbBg: bOk ? '#DDF5E4' : '#FFE0D4', fbTitle: bOk ? 'Cha-ching! Bet doubled.' : 'Bet lost.', why: bq.why,
      nextLabel: lastQ ? 'Close the books' : 'Next question',
      next: function () { var st = self.state; if (st.bi + 1 >= bTotal || st.coins <= 0) set({ bDone: true }); else set({ bi: st.bi + 1, bPick: null, bet: null }); },
      endBg: broke ? '#7A1F2B' : '#2A0F1E', endTag: broke ? 'Bankrupt! Every founder needs a runway.' : 'Business still alive',
      restart: function () { set({ bi: 0, coins: 100, bet: null, bPick: null, bDone: false, bRight: 0 }); } };

    var dA = s.aDone, dL = s.lDone, dB = s.bDone;
    var cleared = (dA ? 1 : 0) + (dL ? 1 : 0) + (dB ? 1 : 0);
    var xp = s.aPts * 20 + s.lRight * 10 + s.bRight * 10;
    var defs = [
      { id: 'ad', num: 'Game 1', label: 'Ad Factory', done: dA },
      { id: 'line', num: 'Game 2', label: 'Finish the Line', done: dL },
      { id: 'bet', num: 'Game 3', label: 'Founder’s Bet', done: dB }
    ];
    var tabs = defs.map(function (t) {
      var on = s.tab === t.id;
      return { num: t.num, label: t.label, on: on, status: t.done ? 'Cleared' : (on ? 'Playing' : 'Play'),
        bg: on ? '#2A0F1E' : '#FFFFFF', fg: on ? '#FFB08F' : '#2A0F1E', shadow: on ? '4px 4px 0 #E8501C' : 'none',
        go: function () { set({ tab: t.id }); } };
    });
    return { tabs: tabs, isAd: s.tab === 'ad', isLine: s.tab === 'line', isBet: s.tab === 'bet',
      ad: ad, ln: ln, bt: bt, xp: xp, cleared: cleared, allDone: cleared === 3 };
  }
}

mountPage(Component);
