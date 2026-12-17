/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.CATS = [
      { name: 'TikTok Effect', color: '#FE2C55', qs: [
        { q: 'In how many markets is TikTok present?', o: ['50', '150', '300'], a: 1, why: '150 markets and 35 languages, with impact across the full funnel.' },
        { q: 'What share of consumers say emotional connection drives their loyalty?', o: ['34%', '58%', '82%'], a: 2, why: 'And 34% are skeptical about branded content, so feeling beats selling.' }
      ] },
      { name: 'Audience', color: '#25F4EE', qs: [
        { q: 'How many people use TikTok every month in APAC?', o: ['605M', '160M', '1.6B'], a: 0, why: '605M monthly users, and 76% of APAC mobile internet users are on TikTok monthly.' },
        { q: 'Which age group is the biggest slice of the APAC audience (45%)?', o: ['13–17', '25–34', '45–54'], a: 1, why: 'Most users are adults aged 25–34. The audience is 59% women and 41% men.' }
      ] },
      { name: 'Content', color: '#FFC23D', qs: [
        { q: 'What was the name of L’Oréal’s TikTok e-commerce campaign?', o: ['Because you’re worth it', 'TikTok made me buy it', 'Seen on TV'], a: 1, why: 'A content-to-commerce campaign built on how people already talk on the platform.' },
        { q: 'Which three content types did the talk list?', o: ['TV, radio, print', 'UGC, professional and AI-generated', 'Only polished brand ads'], a: 1, why: 'User-generated, professionally generated and AI-generated content all live on TikTok.' }
      ] },
      { name: 'Creators', color: '#A078FF', qs: [
        { q: 'What share of users bought a product after watching a creator ad?', o: ['6%', '24%', '64%'], a: 2, why: 'Creator ads drive favorability and trust, and that drives results.' },
        { q: 'Maybelline Vietnam’s fearless female rap campaign got how many views in 6 days?', o: ['1.7M', '17M', '173M'], a: 2, why: 'A bold, confident idea that broke cultural barriers: 173M views in 6 days.' }
      ] },
      { name: 'Sales & AI', color: '#7CE0A3', qs: [
        { q: 'Which tool helps brands join the cultural conversation?', o: ['TikTok Pulse Suite', 'A press release', 'A billboard'], a: 0, why: 'Pulse places your brand next to the content people are talking about.' },
        { q: 'What is the hack to boost GMV when launching a new product?', o: ['Hide the best seller', 'Bundle the hero SKU with the new item', 'Drop all prices by 70%'], a: 1, why: 'The hero SKU brings the traffic, and the bundle introduces the new item.' }
      ] }
    ];
    this.ROUNDS = [
      { cards: ['605M people use TikTok every month in APAC.', 'Most of TikTok’s APAC users are on iPhone.', 'The APAC audience is 59% women, 41% men.'], lie: 1, why: 'Lie: most users are on Android. Apple users are about 27%.' },
      { cards: ['TikTok only works for top-of-funnel awareness.', 'TikTok is in 150 markets and 35 languages.', '82% say emotional connection drives loyalty.'], lie: 0, why: 'Lie: TikTok works across the full funnel, from brand awareness through consideration to sales.' },
      { cards: ['64% of users bought after watching a creator ad.', 'Creator ads get more ad recall and feel more believable.', 'Brands should script creators word for word in brand voice.'], lie: 2, why: 'Lie: creators complement your brand voice. They are the TikTok experts and know their community.' },
      { cards: ['Brand auction can give you reach at a lower CPM.', 'About 30% of brands are increasing ad budgets for long-term brand building.', 'Maybelline Vietnam hit 173M views in 6 days.'], lie: 1, why: 'Lie: brands chasing quick returns are cutting budgets, with about 30% reducing ad spend.' },
      { cards: ['Branded Missions and Branded Effects help drive engagement and authenticity.', 'TikTok is building agentic commerce and AI labelling.', 'TikTok users have stopped searching on the app.'], lie: 2, why: 'Lie: people search a lot on TikTok, especially for travel, and communities like BookTok drive “seen on TikTok”.' }
    ];
    this.HANDLES = ['trendwatch', 'marketing.nerd', 'apac.daily', 'brand.buzz', 'scroll.queen'];
    this.LIVE = [
      { q: 'Launch day. Which product do you lead with?', o: ['Your hero SKU, the proven best seller', 'A brand-new product nobody knows yet', 'All 40 products at once'], a: 0, gains: [30, 8, 5], why: 'Start with the hero SKU to get first sales and build trust, then grow into super-hero SKUs.' },
      { q: 'Who hosts the stream?', o: ['The CEO reading a script', 'A creator the community already trusts', 'Nobody, just product photos on loop'], a: 1, gains: [6, 25, 2], why: 'Creators are TikTok experts with an engaged community. 64% of users bought after a creator ad.' },
      { q: 'How do you get people talking about the brand?', o: ['Launch a Branded Mission and a Branded Effect', 'Turn comments off', 'Post one static banner'], a: 0, gains: [22, 1, 4], why: 'Branded Missions and Effects drive engagement and authenticity. Users make content with you.' },
      { q: 'Final push: how do you boost GMV?', o: ['Cut all ad spend to save money', 'Discount everything by 70%', 'Bundle the hero SKU with a new item'], a: 2, gains: [0, 12, 28], why: 'Hero SKU + new item: the best seller brings the traffic and the bundle introduces the new product.' }
    ];
    this.CHAT_GOOD = [['mei.lin', 'omg adding to cart'], ['jay_sg', 'need this rn'], ['skin.by.ana', 'the bundle is so smart'], ['kev.daily', 'creator said it works for oily skin!'], ['nora', 'link pls']];
    this.CHAT_BAD = [['bored99', 'is anyone here?'], ['sam_k', 'what is this even'], ['lurker', 'scrolling away']];
    this.state = { tab: 'wheel', spins: 0, phase: 'idle', rot: 0, cat: 0, qi: 0, wPick: null, wPts: 0, order: this.order(), wDone: false,
      ri: 0, rPick: null, rPts: 0, rDone: false,
      vi: 0, vPick: null, gmv: 0, viewers: 120, vRight: 0, vDone: false, chat: [['host', 'welcome to our first LIVE!']] };
  }
  order() {
    var o = [0, 1, 2, 3, 4];
    for (var j = 4; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = o[j]; o[j] = o[k]; o[k] = t; }
    return o;
  }
  componentWillUnmount() { clearTimeout(this.spinT); }
  renderVals() {
    var s = this.state, self = this;
    var set = function (o) { self.setState(o); };

    // Wheel
    var cat = this.CATS[s.cat];
    var q = cat.qs[s.qi];
    var wAns = s.wPick !== null;
    var wOk = wAns && s.wPick === q.a;
    var legend = this.CATS.map(function (c, i) { return { name: c.name, color: c.color, border: s.phase === 'landed' && i === s.cat ? '#FFFFFF' : '#2B2B35' }; });
    var opts = q.o.map(function (t, i) {
      var bg = '#000000', fg = '#FFFFFF', op = '1';
      if (wAns) { if (i === q.a) { bg = '#7CE0A3'; fg = '#000000'; } else if (i === s.wPick) { bg = '#FE2C55'; } else op = '0.4'; }
      return { text: t, bg: bg, fg: fg, op: op, pick: function () {
        var st = self.state; if (st.wPick !== null || st.phase !== 'landed') return;
        var ok = i === self.CATS[st.cat].qs[st.qi].a;
        set({ wPick: i, wPts: st.wPts + (ok ? 1 : 0) });
      } };
    });
    var canSpin = s.phase === 'idle' || (s.phase === 'landed' && wAns);
    var wh = { playing: !s.wDone, finished: s.wDone, num: Math.min(s.spins + (s.phase === 'idle' ? 1 : 0), 5) || 1, pts: s.wPts,
      rot: s.rot + 'deg', anim: s.phase === 'spinning' ? 'l6spin 1.6s cubic-bezier(0.17, 0.67, 0.2, 1) forwards' : 'none',
      idle: s.phase === 'idle', spinning: s.phase === 'spinning', landed: s.phase === 'landed', answered: wAns,
      cantSpin: !canSpin, spinBg: canSpin ? '#FFFFFF' : '#6B6B78',
      spinLabel: s.phase === 'landed' && wAns && s.spins >= 5 ? 'See result' : 'Spin',
      legend: legend, cat: cat.name, catColor: cat.color, q: q.q, opts: opts, why: q.why,
      fbBg: wOk ? '#7CE0A3' : '#FF9AAE', fbTitle: wOk ? 'Correct!' : 'Not quite.',
      spin: function () {
        var st = self.state;
        if (!(st.phase === 'idle' || (st.phase === 'landed' && st.wPick !== null))) return;
        if (st.spins >= 5) { set({ wDone: true }); return; }
        var c = st.order[st.spins];
        var rot = 360 * 5 + (360 - (c * 72 + 36)) + Math.round(Math.random() * 30 - 15);
        set({ phase: 'spinning', rot: rot, cat: c, qi: Math.floor(Math.random() * 2), wPick: null, spins: st.spins + 1 });
        self.spinT = setTimeout(function () { self.setState({ phase: 'landed' }); }, 1650);
      },
      restart: function () { set({ spins: 0, phase: 'idle', rot: 0, wPick: null, wPts: 0, order: self.order(), wDone: false }); } };

    // Two truths and a lie
    var rTotal = this.ROUNDS.length;
    var rd = this.ROUNDS[Math.min(s.ri, rTotal - 1)];
    var rAns = s.rPick !== null;
    var rOk = rAns && s.rPick === rd.lie;
    var bgs = ['linear-gradient(160deg, #2B1B3D, #0E0E12)', 'linear-gradient(160deg, #11313A, #0E0E12)', 'linear-gradient(160deg, #3A1820, #0E0E12)'];
    var cards = rd.cards.map(function (t, i) {
      var isLie = i === rd.lie, border = '#FFFFFF', tag = 'For you', tagBg = '#FFFFFF';
      if (rAns) { if (isLie) { border = '#FE2C55'; tag = 'LIE'; tagBg = '#FE2C55'; } else { border = '#25F4EE'; tag = 'TRUE'; tagBg = '#25F4EE'; } }
      return { text: t, bg: bgs[i], border: border, tag: tag, tagBg: tagBg, handle: self.HANDLES[(s.ri + i) % 5], likes: (12 + ((s.ri * 7 + i * 13) % 80)) + '.' + ((i + s.ri) % 9) + 'K',
        pick: function () { var st = self.state; if (st.rPick !== null) return; set({ rPick: i, rPts: st.rPts + (i === self.ROUNDS[st.ri].lie ? 1 : 0) }); } };
    });
    var li = { playing: !s.rDone, finished: s.rDone, answered: rAns, num: Math.min(s.ri + 1, rTotal), total: rTotal, pts: s.rPts, cards: cards,
      fbBg: rOk ? '#25F4EE' : '#FF9AAE', fbTitle: rOk ? 'Reported! You spotted the lie.' : 'That one was true…', why: rd.why,
      nextLabel: s.ri + 1 >= rTotal ? 'See result' : 'Next round',
      next: function () { if (self.state.ri + 1 >= rTotal) set({ rDone: true }); else set({ ri: self.state.ri + 1, rPick: null }); },
      restart: function () { set({ ri: 0, rPick: null, rPts: 0, rDone: false }); } };

    // LIVE Shop Tycoon
    var round = this.LIVE[Math.min(s.vi, 3)];
    var vAns = s.vPick !== null;
    var vOk = vAns && s.vPick === round.a;
    var vopts = round.o.map(function (t, i) {
      var bg = '#000000', fg = '#FFFFFF', op = '1';
      if (vAns) { if (i === round.a) { bg = '#7CE0A3'; fg = '#000000'; } else if (i === s.vPick) bg = '#FE2C55'; else op = '0.4'; }
      return { text: t, bg: bg, fg: fg, op: op, pick: function () {
        var st = self.state; if (st.vPick !== null) return;
        var r = self.LIVE[st.vi], ok = i === r.a, g = r.gains[i] * 1000;
        var pool = ok ? self.CHAT_GOOD : self.CHAT_BAD;
        var m1 = pool[(st.vi * 2) % pool.length], m2 = pool[(st.vi * 2 + 1) % pool.length];
        var chat = st.chat.concat([m1, m2]).slice(-4);
        set({ vPick: i, gmv: st.gmv + g, viewers: Math.max(40, st.viewers + (ok ? 900 + st.vi * 600 : -60)), vRight: st.vRight + (ok ? 1 : 0), chat: chat });
      } };
    });
    var fmt = function (n) { return n >= 1000 ? (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'K' : String(n); };
    var hearts = vAns && vOk ? [{ color: '#FE2C55', delay: '0s' }, { color: '#25F4EE', delay: '0.25s' }, { color: '#FFC23D', delay: '0.5s' }] : [];
    var hit = s.gmv >= 100000;
    var lv = { playing: !s.vDone, finished: s.vDone, answered: vAns, num: Math.min(s.vi + 1, 4), q: round.q, opts: vopts,
      viewers: fmt(s.viewers), gmv: fmt(s.gmv), pct: Math.min(100, Math.round(s.gmv / 1000)) + '%', hearts: hearts,
      chat: s.chat.map(function (m) { return { user: m[0], text: m[1], color: m[0] === 'host' ? '#FFC23D' : '#25F4EE' }; }),
      fbBg: vOk ? '#7CE0A3' : '#FF9AAE', fbTitle: vOk ? 'Sales are popping!' : 'Viewers are scrolling away…', why: round.why,
      nextLabel: s.vi >= 3 ? 'End the LIVE' : 'Next round',
      next: function () { if (self.state.vi >= 3) set({ vDone: true }); else set({ vi: self.state.vi + 1, vPick: null }); },
      endBorder: hit ? '#25F4EE' : '#FE2C55', endTag: hit ? 'Target smashed. Sold out!' : 'Below target. Try the playbook again',
      restart: function () { set({ vi: 0, vPick: null, gmv: 0, viewers: 120, vRight: 0, vDone: false, chat: [['host', 'welcome to our first LIVE!']] }); } };

    var dW = s.wDone, dR = s.rDone, dV = s.vDone && hit;
    var cleared = (dW ? 1 : 0) + (dR ? 1 : 0) + (dV ? 1 : 0);
    var xp = s.wPts * 10 + s.rPts * 10 + s.vRight * 10;
    var defs = [
      { id: 'wheel', num: 'Game 1', label: 'Spin the Wheel', done: dW },
      { id: 'lie', num: 'Game 2', label: 'Two Truths and a Lie', done: dR },
      { id: 'live', num: 'Game 3', label: 'LIVE Shop Tycoon', done: dV }
    ];
    var tabs = defs.map(function (t) {
      var on = s.tab === t.id;
      return { num: t.num, label: t.label, on: on, status: t.done ? 'Cleared' : (on ? 'Playing' : 'Play'),
        bg: on ? '#FFFFFF' : '#1C1C22', fg: on ? '#000000' : '#FFFFFF', border: on ? '#25F4EE' : '#4A4A58',
        go: function () { set({ tab: t.id }); } };
    });
    return { tabs: tabs, isWheel: s.tab === 'wheel', isLie: s.tab === 'lie', isLive: s.tab === 'live',
      wh: wh, li: li, lv: lv, xp: xp, cleared: cleared, allDone: cleared === 3 };
  }
}

mountPage(Component);
