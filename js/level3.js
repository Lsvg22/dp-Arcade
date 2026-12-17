/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.STATS = [
      { q: 'of AI-assisted searches end without a single click?', v: 83, why: 'Zero-click search: people get the answer from AI and never visit your site.' },
      { q: 'of B2B buying groups use ChatGPT, Gemini or other LLMs before talking to sales?', v: 94, why: 'And B2B buyers adopt AI search 3x faster than consumers.' },
      { q: 'of B2B buyers are Millennials or Gen Z?', v: 72, why: 'Digital natives expect ungated content, video and a frictionless buying experience.' },
      { q: 'of deals get stuck because the buyer group cannot agree?', v: 40, why: 'Indecision is the enemy: fear of messing up beats fear of missing out.' },
      { q: 'of LinkedIn citations in AI search come from individual creators (not company pages)?', v: 75, why: 'Only 25% came from company pages. Activate your people, not just your logo.' },
      { q: 'of top-cited articles use clear headings?', v: 92, why: 'And 100% used bullet lists or numbered items. Structure makes content citable.' }
    ];
    this.MYTHS = [
      { t: 'You need to go viral to be cited by AI.', fact: false, why: '35% of citations came from members with fewer than 10K followers. Relevance and expertise beat reach.' },
      { t: 'Long-form LinkedIn articles earn about 6.5x more AI citations than standard posts.', fact: true, why: 'Target articles of 800–1,200 words and posts of 200–300 words.' },
      { t: 'Paid ads let you buy AI citations directly.', fact: false, why: 'Paid amplification doesn’t buy citations. It powers the loop: engagement signals → indexing → recommendation.' },
      { t: 'Most B2B buyers already have a “Day One” list of brands in mind.', fact: true, why: '86% have one, and 92% end up buying from it.' },
      { t: 'Once shortlisted, being cheaper is the top reason a vendor gets bought.', fact: false, why: 'Being heavily recommended matters about 4x. Let your customers sell for you.' },
      { t: 'Fear of missing out drives B2B decisions more than fear of messing up.', fact: false, why: 'It’s the other way around: FOMU (fear of messing up) beats FOMO.' },
      { t: 'LinkedIn is the #2 most cited domain across major AI search platforms.', fact: true, why: 'And #1 for professional queries like marketing, AI and data science.' },
      { t: 'Being known by a few experts in the buyer group is enough to win.', fact: false, why: 'Vendors known by the whole buyer group are 20x more likely to be bought.' }
    ];
    this.ROWS = [
      { label: 'Length', opts: ['50 words', '200–300 word post', '3,000-word essay'], a: 1, tip: 'Best practice: posts of 200–300 words, articles of 800–1,200.' },
      { label: 'Format', opts: ['One wall of text', 'Clear headings + bullet list', 'Emojis only'], a: 1, tip: '92% of top-cited articles use headings; 100% use lists.' },
      { label: 'Content', opts: ['Personal holiday update', 'Educational explainer with hard data', 'Hot take, no sources'], a: 1, tip: 'Educational content is the crown jewel; 67% of cited pieces include hard data.' },
      { label: 'Posting rhythm', opts: ['Once a month', '2–3 times a week', '10 times a day'], a: 1, tip: 'Post 2–3x a week so LLMs have enough chances to pick you up.' },
      { label: 'Who posts it', opts: ['Logo page only', 'Expert employee with 3K+ followers', 'Anonymous bot account'], a: 1, tip: 'Activate trusted voices with 3K+ followers and aim for 10+ quality comments.' },
      { label: 'Video', opts: ['Paste a YouTube link', 'Native video + text + real voice', 'Silent clip, no caption'], a: 1, tip: 'Native video + text context + a credible human voice is the strongest signal.' },
      { label: 'Paid budget', opts: ['Pay to buy a citation', 'Boost a post that already performs', 'Spend nothing, ever'], a: 1, tip: 'Boosted organic and Thought Leader Ads amplify content that already earns engagement.' }
    ];
    this.state = { tab: 'stat', si: 0, sPick: null, sPts: 0, sDone: false, mi: 0, mPick: null, lives: 3, mRight: 0, mDone: false, picks: {}, pub: false };
  }
  renderVals() {
    var s = this.state, self = this;
    var set = function (o) { self.setState(o); };

    // Stat Thermometer
    var sTotal = this.STATS.length;
    var stat = this.STATS[Math.min(s.si, sTotal - 1)];
    var ansBar = Math.min(9, Math.floor(stat.v / 10));
    var sAnswered = s.sPick !== null;
    var bars = [];
    for (var i = 0; i < 10; i++) {
      (function (i) {
        var bg = '#E1ECF7', fg = '#0B1B33';
        if (sAnswered) {
          if (i === ansBar) { bg = '#2BB3A3'; fg = '#FFFFFF'; }
          else if (i === s.sPick) { bg = '#FF7A7A'; }
        }
        bars.push({ label: (i * 10) + '–' + (i * 10 + 10), aria: (i * 10) + ' to ' + (i * 10 + 10) + ' percent', h: (60 + i * 18) + 'px', bg: bg, fg: fg,
          pick: function () {
            if (self.state.sPick !== null) return;
            var d = Math.abs(i - ansBar);
            set({ sPick: i, sPts: self.state.sPts + (d === 0 ? 3 : (d === 1 ? 1 : 0)) });
          } });
      })(i);
    }
    var dist = sAnswered ? Math.abs(s.sPick - ansBar) : 9;
    var st = { playing: !s.sDone, finished: s.sDone, answered: sAnswered, num: Math.min(s.si + 1, sTotal), total: sTotal, pts: s.sPts, max: sTotal * 3,
      q: stat.q, bars: bars, answer: stat.v + '%', why: stat.why,
      fbTitle: dist === 0 ? 'Bullseye! +3.' : (dist === 1 ? 'So close! +1.' : 'Way off!'),
      fbBg: dist === 0 ? '#D4F5EF' : (dist === 1 ? '#FFF1C2' : '#FFE0E0'),
      nextLabel: s.si + 1 >= sTotal ? 'See result' : 'Next stat',
      next: function () { if (self.state.si + 1 >= sTotal) set({ sDone: true }); else set({ si: self.state.si + 1, sPick: null }); },
      restart: function () { set({ si: 0, sPick: null, sPts: 0, sDone: false }); } };

    // Myth Buster
    var mTotal = this.MYTHS.length;
    var card = this.MYTHS[Math.min(s.mi, mTotal - 1)];
    var mAnswered = s.mPick !== null;
    var mRight = mAnswered && s.mPick === card.fact;
    var answer = function (val) {
      return function () {
        var st2 = self.state; if (st2.mPick !== null) return;
        var ok = val === self.MYTHS[st2.mi].fact;
        set({ mPick: val, mRight: st2.mRight + (ok ? 1 : 0), lives: st2.lives - (ok ? 0 : 1) });
      };
    };
    var hearts = [0, 1, 2].map(function (k) { return { fill: k < s.lives ? '#FF7A7A' : 'none' }; });
    var lastCard = s.mi + 1 >= mTotal || s.lives <= 0;
    var my = { playing: !s.mDone, finished: s.mDone, choosing: !mAnswered, answered: mAnswered, num: Math.min(s.mi + 1, mTotal), total: mTotal, hearts: hearts,
      text: card.t, verdict: (card.fact ? 'Fact.' : 'Myth.') + (mRight ? ' You got it!' : ' Ouch, -1 life.'), why: card.why,
      cardBg: !mAnswered ? '#FFFFFF' : (mRight ? '#D4F5EF' : '#FFE0E0'),
      tilt: !mAnswered ? 'rotate(0deg)' : (s.mPick ? 'rotate(1.5deg)' : 'rotate(-1.5deg)'),
      myth: answer(false), fact: answer(true), right: s.mRight,
      nextLabel: lastCard ? 'See result' : 'Next card',
      next: function () { var st2 = self.state; if (st2.mi + 1 >= mTotal || st2.lives <= 0) set({ mDone: true }); else set({ mi: st2.mi + 1, mPick: null }); },
      endBg: s.lives > 0 ? '#0B2A4A' : '#7A1F2B', endTag: s.lives > 0 ? 'Survived all ' + mTotal + ' cards' : 'Game over, out of lives',
      restart: function () { set({ mi: 0, mPick: null, lives: 3, mRight: 0, mDone: false }); } };

    // Get Cited
    var chosen = 0, good = 0;
    var rows = this.ROWS.map(function (r, ri) {
      var pick = s.picks[ri];
      if (pick !== undefined) { chosen++; if (pick === r.a) good++; }
      var ok = pick === r.a;
      var opts = r.opts.map(function (t, oi) {
        var on = pick === oi, bg = '#FFFFFF', fg = '#0B1B33';
        if (on) { bg = '#0B2A4A'; fg = '#FFFFFF'; }
        if (s.pub && on) { bg = ok ? '#2BB3A3' : '#FF7A7A'; fg = '#0B1B33'; }
        if (s.pub && !on && oi === r.a) bg = '#D4F5EF';
        return { text: t, on: on, bg: bg, fg: fg, pick: function () { if (self.state.pub) return; var p = Object.assign({}, self.state.picks); p[ri] = oi; set({ picks: p }); } };
      });
      return { label: r.label, opts: opts, tip: r.tip, showTip: s.pub,
        result: s.pub ? (ok ? 'Boosts citations' : 'Hurts citations') : '',
        rowBg: s.pub ? (ok ? '#F0FBF8' : '#FFF4F4') : '#FFFFFF' };
    });
    var pct = Math.round((good / 7) * 100);
    var shown = s.pub ? pct : Math.round((chosen / 7) * 100);
    var ci = { rows: rows, chosen: chosen, published: s.pub, pct: s.pub ? pct + '%' : '?',
      ring: 'conic-gradient(#7FE3D8 0 ' + shown + '%, #123C66 ' + shown + '% 100%)',
      resBg: good === 7 ? '#7FE3D8' : (good >= 5 ? '#FFF1C2' : '#FFE0E0'),
      resTitle: good === 7 ? 'Cited! Your post is now an AI answer.' : (good >= 5 ? 'Almost: AI noticed you, but chose a rival.' : 'Invisible: AI skipped your post.'),
      resText: good + ' of 7 settings match the best practices. LLMs shape what buyers see first, and LinkedIn shapes what LLMs trust.',
      publish: function () { if (Object.keys(self.state.picks).length < 7) return; set({ pub: true }); },
      reset: function () { set({ picks: {}, pub: false }); } };

    var dS = s.sDone, dM = s.mDone, dC = s.pub && good === 7;
    var cleared = (dS ? 1 : 0) + (dM ? 1 : 0) + (dC ? 1 : 0);
    var xp = s.sPts * 5 + s.mRight * 10 + (s.pub ? good * 5 : 0);
    var defs = [
      { id: 'stat', num: 'Game 1', label: 'Stat Thermometer', done: dS },
      { id: 'myth', num: 'Game 2', label: 'Myth Buster', done: dM },
      { id: 'cite', num: 'Game 3', label: 'Get Cited by AI', done: dC }
    ];
    var tabs = defs.map(function (t) {
      var on = s.tab === t.id;
      return { num: t.num, label: t.label, on: on, status: t.done ? 'Cleared' : (on ? 'Playing' : 'Play'),
        bg: on ? '#0B2A4A' : '#FFFFFF', fg: on ? '#7FE3D8' : '#0B1B33', shadow: on ? '4px 4px 0 #0B1B33' : 'none',
        go: function () { set({ tab: t.id }); } };
    });
    return { tabs: tabs, isStat: s.tab === 'stat', isMyth: s.tab === 'myth', isCite: s.tab === 'cite',
      st: st, my: my, ci: ci, xp: xp, cleared: cleared, allDone: cleared === 3 };
  }
}

mountPage(Component);
