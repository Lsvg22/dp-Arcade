/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'hire', hi: 0, hPick: null, hScore: 0, hStreak: 0, hDone: false, flags: {}, rSub: false, sr: 0, sPick: null, sPts: 0, sDone: false };
  }
  renderVals() {
var L2_ROLES = ['Brief Writer', 'Brief Validator', 'Strategist', 'Designer / Art Director', 'Copywriter', 'Reviewer', 'You (the human)'];
var L2_TASKS = [
  { t: 'Draft the first brief from the Project context: goal, audience, budget, timing.', a: 0, why: 'The Brief Writer drafts the brief from Project context. Output: a draft brief.' },
  { t: 'Critique the brief in a new chat: check objective, audience, message and metric.', a: 1, why: 'The Brief Validator works in a new chat with fresh eyes. Output: a verdict and the top fixes.' },
  { t: 'Digest the validated brief and shape the Big Idea.', a: 2, why: 'The Strategist turns the validated brief into a Big Idea one-pager.' },
  { t: 'Approve the brief and save it to the knowledge base.', a: 6, why: 'Step 4 of the handoff chain is you. A human approves before production starts.' },
  { t: 'Create the key visuals, using connectors such as Higgsfield.', a: 3, why: 'The Designer / Art Director creates the KV concepts and assets.' },
  { t: 'Build the messaging hierarchy and adapt it for each channel.', a: 4, why: 'The Copywriter writes channel-by-channel copy from the messaging hierarchy.' },
  { t: 'Check the work against brand voice and confirm it delivers the brief and Big Idea.', a: 5, why: 'The Reviewer checks brand voice and returns edits and sign-off.' },
  { t: 'Output wanted: a Big Idea one-pager.', a: 2, why: 'That is the Strategist’s deliverable.' }
];
var L2_LINES = [
  { label: 'Product', text: 'Terra, a new luxury handbag (fictional class scenario)', flaw: false },
  { label: 'Objective', text: 'Make Terra famous.', flaw: true, why: 'Objective is vague. Say what should change and by how much, for example qualified boutique visits.' },
  { label: 'Audience', text: 'Everyone who likes bags.', flaw: true, why: 'Audience is too broad. Name the segment, its age band and what it cares about.' },
  { label: 'Key message', text: 'Designed and made with the craft the Maison has refined since 1854.', flaw: false },
  { label: 'Claim', text: '“Terra is 100% sustainable.”', flaw: true, why: 'An unverified material claim. Every claim must be confirmed before it goes into copy.' },
  { label: 'Channels', text: 'Instagram and TikTok first, then LinkedIn and YouTube.', flaw: false },
  { label: 'Success metric', text: 'People feel good about the launch.', flaw: true, why: 'No measurable metric. Pick a number you can track, such as saves, appointment bookings or reach.' },
  { label: 'Big Idea', text: 'Nothing to explain.', flaw: false }
];
var L2_STORY = { kind: 'Instagram Story · 3 frames', name: 'Nothing to explain', desc: 'Wide desert-dune shot, then a close-up of the bag (“Louis Vuitton craft, since 1854”), then “Discover Terra.”', score: '5.7', bbh: '5', ogilvy: '6', mccann: '6' };
var L2_FEED = { kind: 'Instagram feed post · 1 image', name: 'Single full-length shot', desc: 'One full-length image with the headline “Nothing to explain.”, a caption, hashtags and alt text.', score: '4.3', bbh: '4', ogilvy: '4', mccann: '5' };
var L2_CLASP = { kind: 'Revised concept · close crop', name: 'Hand on the clasp', desc: 'Mid-close crop: fingertips on the leaf lock, the moment just before she opens the bag.', score: '6.7', bbh: '6', ogilvy: '7', mccann: '7' };
var L2_ROUNDS = [
  { cards: [L2_FEED, L2_STORY], win: 1, lesson: 'The Story beats the post because it sequences the idea and has a real craft frame. The post is one pretty but generic image.' },
  { cards: [L2_CLASP, L2_STORY], win: 0, lesson: 'The clasp moment carries desire and anticipation, and invites you to see Terra. The craft is tactile and on-model.' },
  { opts: ['Add more hashtags and tag the ambassador', 'Move away from the desert-safari scene and show the real bag tight on the seam and clasp', 'Write a longer caption about the brand’s history', 'Make the logo bigger in every frame'], win: 1, lesson: 'The desert-safari setting was the main weakness. Show the idea in the picture, with the actual bag up close, not only in the headline.' }
];

    var s = this.state;
    var self = this;
    var set = function (o) { self.setState(o); };

    var hTotal = L2_TASKS.length;
    var hFinished = s.hDone;
    var task = L2_TASKS[Math.min(s.hi, hTotal - 1)];
    var hAnswered = s.hPick !== null;
    var hRight = hAnswered && s.hPick === task.a;
    var roles = L2_ROLES.map(function (name, i) {
      var bg = '#FFFFFF', op = '1';
      if (hAnswered) {
        if (i === task.a) bg = '#B9EFC6';
        else if (i === s.hPick) bg = '#FFC9C2';
        else op = '0.5';
      }
      return { name: name, bg: bg, op: op, pick: function () {
        if (self.state.hPick !== null) return;
        var ok = i === task.a;
        set({ hPick: i, hScore: self.state.hScore + (ok ? 1 : 0), hStreak: ok ? self.state.hStreak + 1 : 0 });
      } };
    });
    var hire = {
      playing: !hFinished, finished: hFinished, answered: hAnswered,
      num: s.hi + 1, total: hTotal, task: task.t, roles: roles,
      score: s.hScore, streak: s.hStreak,
      pct: Math.round((s.hi / hTotal) * 100) + '%',
      fbBg: hRight ? '#D9F7E6' : '#FFE2D6',
      fbTitle: hRight ? 'Correct: ' + L2_ROLES[task.a] : 'Not quite. It’s the ' + L2_ROLES[task.a],
      why: task.why,
      nextLabel: s.hi + 1 >= hTotal ? 'See result' : 'Next ticket',
      next: function () { if (self.state.hi + 1 >= hTotal) set({ hDone: true }); else set({ hi: self.state.hi + 1, hPick: null }); },
      restart: function () { set({ hi: 0, hPick: null, hScore: 0, hStreak: 0, hDone: false }); }
    };

    var rTotal = 0, caught = 0, falseA = 0, flagged = 0;
    var lines = L2_LINES.map(function (l, i) {
      var f = !!s.flags[i];
      if (l.flaw) rTotal++;
      if (f) flagged++;
      var bg = '#FFFFFF', tag = '', tagBg = 'transparent', tagFg = '#14123A', deco = 'none', showWhy = false;
      if (!s.rSub) {
        if (f) { bg = '#FFF1B8'; tag = 'Flagged'; tagBg = '#C8102E'; tagFg = '#FFFFFF'; deco = 'line-through'; }
      } else {
        if (l.flaw && f) { caught++; bg = '#D9F7E6'; tag = 'Caught'; tagBg = '#0B5B33'; tagFg = '#FFFFFF'; deco = 'line-through'; showWhy = true; }
        else if (l.flaw) { bg = '#FFE2D6'; tag = 'Missed'; tagBg = '#9A3412'; tagFg = '#FFFFFF'; showWhy = true; }
        else if (f) { falseA++; bg = '#F1F1F6'; tag = 'False alarm'; tagBg = '#4A4870'; tagFg = '#FFFFFF'; }
      }
      return { label: l.label, text: l.text, why: l.why || '', flagged: f, bg: bg, tag: tag, tagBg: tagBg, tagFg: tagFg, deco: deco, showWhy: showWhy,
        toggle: function () {
          if (self.state.rSub) return;
          var nf = Object.assign({}, self.state.flags); nf[i] = !nf[i]; set({ flags: nf });
        } };
    });
    var red = { lines: lines, total: rTotal, flagged: flagged, caught: caught, falseA: falseA, open: !s.rSub, done: s.rSub,
      submit: function () { set({ rSub: true }); },
      restart: function () { set({ flags: {}, rSub: false }); } };

    var round = L2_ROUNDS[Math.min(s.sr, 2)];
    var sAnswered = s.sPick !== null && !s.sDone;
    var sRight = s.sPick === round.win;
    var cards = (round.cards || []).map(function (c, i) {
      var bg = '#F3F7EE';
      if (s.sPick !== null) bg = i === round.win ? '#D9F7E6' : '#F1F1F6';
      return Object.assign({}, c, { bg: bg, hidden: s.sPick === null, shown: s.sPick !== null,
        pick: function () { if (self.state.sPick !== null) return; set({ sPick: i, sPts: self.state.sPts + (i === round.win ? 1 : 0) }); } });
    });
    var opts = (round.opts || []).map(function (t, i) {
      var bg = '#FFFFFF', op = '1';
      if (s.sPick !== null) { if (i === round.win) bg = '#B9EFC6'; else if (i === s.sPick) bg = '#FFC9C2'; else op = '0.5'; }
      return { text: t, bg: bg, op: op, pick: function () { if (self.state.sPick !== null) return; set({ sPick: i, sPts: self.state.sPts + (i === round.win ? 1 : 0) }); } };
    });
    var sc = {
      roundNum: Math.min(s.sr, 2) + 1, pts: s.sPts,
      isHL: !s.sDone && !!round.cards, isMC: !s.sDone && !!round.opts,
      cards: cards, opts: opts, answered: sAnswered, finished: s.sDone,
      fbBg: sRight ? '#D9F7E6' : '#FFE2D6',
      fbTitle: sRight ? 'Good call!' : 'Not this time.',
      lesson: round.lesson,
      nextLabel: s.sr >= 2 ? 'See result' : 'Next round',
      next: function () { if (self.state.sr >= 2) set({ sDone: true }); else set({ sr: self.state.sr + 1, sPick: null }); },
      restart: function () { set({ sr: 0, sPick: null, sPts: 0, sDone: false }); }
    };

    var doneH = s.hDone, doneR = s.rSub, doneS = s.sDone;
    var cleared = (doneH ? 1 : 0) + (doneR ? 1 : 0) + (doneS ? 1 : 0);
    var xp = s.hScore * 10 + caught * 15 - falseA * 5 + s.sPts * 20;
    var tabDefs = [
      { id: 'hire', num: 'Game 1', label: 'Hire the Agent', done: doneH },
      { id: 'red', num: 'Game 2', label: 'Red Pen Validator', done: doneR },
      { id: 'score', num: 'Game 3', label: 'Higher or Lower', done: doneS }
    ];
    var tabs = tabDefs.map(function (t) {
      var on = s.tab === t.id;
      return { num: t.num, label: t.label, on: on, status: t.done ? 'Cleared' : (on ? 'Playing' : 'Play'),
        bg: on ? '#0E3B17' : '#FFFFFF', fg: on ? '#FFD23F' : '#14123A', shadow: on ? '4px 4px 0 #14123A' : 'none',
        go: function () { set({ tab: t.id }); } };
    });

    return {
      tabs: tabs, isHire: s.tab === 'hire', isRed: s.tab === 'red', isScore: s.tab === 'score',
      hire: hire, red: red, sc: sc, xp: Math.max(0, xp), cleared: cleared, allDone: cleared === 3
    };
  }
}

mountPage(Component);
