/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.SHIP = [
      'Design the front end in Claude Design, with no code',
      'Share → “Handoff to Claude Code…”',
      'Claude Code builds the real site files',
      'Commit and push the project to a GitHub repo',
      'In Vercel: New Project → Import Git Repository → Deploy',
      'Live public link: every push now rebuilds the site'
    ];
    this.POOL = [3, 0, 5, 2, 4, 1];
    this.FILES = [
      { r: 'Change the text on the main button', a: 0 },
      { r: 'Make that button orange', a: 1 },
      { r: 'Make the button do something when clicked', a: 2 },
      { r: 'Add a new heading to the homepage', a: 0 },
      { r: 'Switch to a friendlier font', a: 1 },
      { r: 'Show a message when someone hits submit', a: 2 },
      { r: 'Stack the cards in one column on a phone', a: 1 },
      { r: 'Add a paragraph about the instructor', a: 0 },
      { r: 'React when someone types in the search box', a: 2 },
      { r: 'Add more spacing between the lessons', a: 1 }
    ];
    this.BINS = [
      { name: 'index.html', hint: 'The words and structure', bg: '#FFD23F' },
      { name: 'styles.css', hint: 'The look: colours, fonts, spacing', bg: '#9EB0FF' },
      { name: 'script.js', hint: 'The behaviour: clicks, typing, submit', bg: '#7CE0A3' }
    ];
    this.PAIRS = [
      ['Fork', 'Make your own copy of someone else’s repo on your GitHub'],
      ['Clone', 'Copy a repo from GitHub down onto your computer'],
      ['Commit', 'Save a snapshot of your changes, with a note, locally only'],
      ['Push', 'Send your saved commits up to GitHub'],
      ['Pull Request', 'Propose changes and ask teammates to review them'],
      ['Merge', 'Approve a PR and combine it into the main project']
    ];
    this.BLOCKS = [
      { label: 'Role', good: true, line: 'Role: You are an expert educational web designer and full-stack developer.' },
      { label: 'Make it look nice', good: false, line: 'Make it look nice.' },
      { label: 'Goal', good: true, line: 'Goal: A responsive website for a 15-lesson course.' },
      { label: 'Audience', good: true, line: 'Audience: Students with little to no coding experience.' },
      { label: 'Do whatever you think', good: false, line: 'Do whatever you think is best.' },
      { label: 'Pages', good: true, line: 'Pages: Landing, Curriculum, Lesson template, About, Resources.' },
      { label: 'Style', good: true, line: 'Style: Modern, playful, light background, bold headings, friendly type.' },
      { label: 'Use every colour', good: false, line: 'Use lots of colours and fonts everywhere.' },
      { label: 'Output', good: true, line: 'Output: Folder structure, page code, reusable lesson template, easy to expand.' }
    ];
    this.state = {
      tab: 'ship',
      placed: [],
      fRun: false, fOver: false, fLeft: 30, fi: 0, fScore: 0, fCounts: [0, 0, 0], fFb: '', fOk: null,
      deck: this.shuffle(), open: [], matched: {}, moves: 0, lock: false,
      blocks: {}
    };
  }
  shuffle() {
    var ids = [];
    for (var i = 0; i < 6; i++) { ids.push({ p: i, side: 0 }); ids.push({ p: i, side: 1 }); }
    for (var j = ids.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = ids[j]; ids[j] = ids[k]; ids[k] = t; }
    return ids;
  }
  componentDidMount() {
    var self = this;
    this.timer = setInterval(function () {
      if (!self.state.fRun) return;
      var left = self.state.fLeft - 1;
      if (left <= 0) self.setState({ fLeft: 0, fRun: false, fOver: true });
      else self.setState({ fLeft: left });
    }, 1000);
  }
  componentWillUnmount() { clearInterval(this.timer); clearTimeout(this.flipT); }
  renderVals() {
    var s = this.state, self = this;
    var set = function (o) { self.setState(o); };

    // Ship It
    var full = s.placed.length === 6;
    var shipRight = 0;
    var slots = [0, 1, 2, 3, 4, 5].map(function (i) {
      var id = s.placed[i];
      var has = id !== undefined;
      var ok = has && id === i;
      if (ok) shipRight++;
      var bg = has ? '#FFFFFF' : '#F2F4FF', mark = '';
      if (full) { bg = ok ? '#D9F7E6' : '#FFE2D6'; mark = ok ? 'Correct' : 'Wrong spot'; }
      return { n: i + 1, text: has ? self.SHIP[id] : 'Empty stage', fg: has ? '#14123A' : '#6B6990', bg: bg, border: has ? 'solid' : 'dashed', mark: mark };
    });
    var pool = this.POOL.map(function (id) {
      var used = s.placed.indexOf(id) >= 0;
      return { text: self.SHIP[id], used: used, bg: used ? '#E6E8F5' : '#FFF4D1', op: used ? '0.45' : '1', shadow: used ? 'none' : '3px 3px 0 #14123A',
        place: function () { if (self.state.placed.indexOf(id) >= 0 || self.state.placed.length >= 6) return; set({ placed: self.state.placed.concat([id]) }); } };
    });
    var shipWin = full && shipRight === 6;
    var ship = { slots: slots, pool: pool, checked: full,
      title: shipWin ? 'Lift-off! Your site is live.' : shipRight + ' / 6 stages right. Undo and try again.',
      resBg: shipWin ? '#3346E0' : '#FFE2D6', resFg: shipWin ? '#FFFFFF' : '#14123A', rocket: shipWin ? 'translateY(-6px) rotate(0deg)' : 'rotate(160deg)',
      undo: function () { set({ placed: self.state.placed.slice(0, -1) }); },
      reset: function () { set({ placed: [] }); } };

    // Which File?
    var fTotal = this.FILES.length;
    var cur = this.FILES[Math.min(s.fi, fTotal - 1)];
    var bins = this.BINS.map(function (b, i) {
      return { name: b.name, hint: b.hint, bg: b.bg, count: s.fCounts[i],
        drop: function () {
          var st = self.state; if (!st.fRun) return;
          var q = self.FILES[st.fi]; var ok = q.a === i;
          var counts = st.fCounts.slice(); if (ok) counts[i]++;
          var nx = st.fi + 1;
          var fb = ok ? 'Nice! ' + self.BINS[q.a].name : 'Nope: that was ' + self.BINS[q.a].name;
          var o = { fScore: st.fScore + (ok ? 1 : 0), fCounts: counts, fFb: fb, fOk: ok };
          if (nx >= fTotal) { o.fRun = false; o.fOver = true; } else { o.fi = nx; }
          set(o);
        } };
    });
    var file = { idle: !s.fRun && !s.fOver, running: s.fRun, over: s.fOver,
      left: s.fLeft, score: s.fScore, total: fTotal, num: Math.min(s.fi + 1, fTotal), req: cur.r, bins: bins,
      feedback: s.fFb || 'Pick a file below.', flash: s.fOk === null ? '#FFFFFF' : (s.fOk ? '#2E8B3E' : '#C8102E'),
      flashText: s.fOk === null ? '#3B3961' : (s.fOk ? '#0B5B33' : '#9A1B1B'),
      clockBg: s.fLeft <= 10 ? '#FF8A3D' : '#FFFFFF',
      start: function () { set({ fRun: true, fOver: false, fLeft: 30, fi: 0, fScore: 0, fCounts: [0, 0, 0], fFb: '', fOk: null }); } };

    // Memory
    var pairsDone = Object.keys(s.matched).length;
    var cards = s.deck.map(function (c, idx) {
      var isOpen = s.open.indexOf(idx) >= 0, isMatched = !!s.matched[c.p];
      var showing = isOpen || isMatched;
      var face = showing ? self.PAIRS[c.p][c.side] : '?';
      return { face: face, aria: showing ? face : 'Hidden card',
        bg: isMatched ? '#7CE0A3' : (isOpen ? '#FFFFFF' : '#3346E0'), fg: isOpen || isMatched ? '#14123A' : '#FFFFFF',
        shadow: showing ? 'none' : '4px 4px 0 #14123A',
        font: c.side === 0 || !showing ? "'Bricolage Grotesque', sans-serif" : "'DM Sans', sans-serif",
        size: !showing ? '40px' : (c.side === 0 ? '24px' : '14px'),
        flip: function () {
          var st = self.state;
          if (st.lock || st.matched[c.p] || st.open.indexOf(idx) >= 0) return;
          var op = st.open.concat([idx]);
          if (op.length < 2) { set({ open: op }); return; }
          var a = st.deck[op[0]], b = st.deck[op[1]];
          if (a.p === b.p) { var m = Object.assign({}, st.matched); m[a.p] = true; set({ open: [], matched: m, moves: st.moves + 1 }); }
          else { set({ open: op, lock: true, moves: st.moves + 1 }); self.flipT = setTimeout(function () { self.setState({ open: [], lock: false }); }, 900); }
        } };
    });
    var mem = { cards: cards, pairs: pairsDone, moves: s.moves, won: pairsDone === 6,
      restart: function () { set({ deck: self.shuffle(), open: [], matched: {}, moves: 0, lock: false }); } };

    // Prompt Builder
    var good = 0, bad = 0, lines = [];
    var blocks = this.BLOCKS.map(function (k, i) {
      var on = !!s.blocks[i];
      if (on) { if (k.good) good++; else bad++; lines.push({ text: k.line, fg: k.good ? '#7CE0A3' : '#FF9C8A' }); }
      return { label: k.label, on: on, bg: on ? (k.good ? '#7CE0A3' : '#FFC9C2') : '#FFFFFF', fg: '#14123A',
        toggle: function () { var nb = Object.assign({}, self.state.blocks); nb[i] = !nb[i]; set({ blocks: nb }); } };
    });
    var power = Math.max(0, Math.round((good / 6) * 100 - bad * 20));
    var perfect = good === 6 && bad === 0;
    var pr = { blocks: blocks, lines: lines, pct: power + '%', perfect: perfect,
      meter: bad > 0 ? '#C8102E' : (perfect ? '#2E8B3E' : '#FF8A3D'),
      msg: bad > 0 ? 'A trap block is weakening your prompt. Vague instructions give vague websites.' : (perfect ? 'Maximum power.' : (6 - good) + ' key ingredients still missing.'),
      msgFg: bad > 0 ? '#9A1B1B' : '#14123A' };

    // Totals
    var cShip = shipWin, cFile = s.fOver, cMem = pairsDone === 6, cPr = perfect;
    var cleared = (cShip ? 1 : 0) + (cFile ? 1 : 0) + (cMem ? 1 : 0) + (cPr ? 1 : 0);
    var xp = shipRight * 10 + s.fScore * 10 + pairsDone * 10 + good * 5;
    var defs = [
      { id: 'ship', num: 'Game 1', label: 'Ship It!', done: cShip },
      { id: 'file', num: 'Game 2', label: 'Which File?', done: cFile },
      { id: 'mem', num: 'Game 3', label: 'Memory Match', done: cMem },
      { id: 'prompt', num: 'Game 4', label: 'Prompt Builder', done: cPr }
    ];
    var tabs = defs.map(function (t) {
      var on = s.tab === t.id;
      return { num: t.num, label: t.label, on: on, status: t.done ? 'Cleared' : (on ? 'Playing' : 'Play'),
        bg: on ? '#14123A' : '#FFFFFF', fg: on ? '#FF8A3D' : '#14123A', shadow: on ? '4px 4px 0 #FF8A3D' : 'none',
        go: function () { set({ tab: t.id }); } };
    });

    return { tabs: tabs, isShip: s.tab === 'ship', isFile: s.tab === 'file', isMem: s.tab === 'mem', isPrompt: s.tab === 'prompt',
      ship: ship, file: file, mem: mem, pr: pr, xp: xp, cleared: cleared, allDone: cleared === 4 };
  }
}

mountPage(Component);
