// Level 01 content. To add a session, copy this file, change the text,
// and register it in sessions/index.js.
export const launchlab = {
  id: '1',
  num: '01',
  date: '9 OCT',
  org: 'LaunchLab',
  title: 'LaunchLab',
  highlight: 'Vibe Coding',
  blurb: 'Claude Design, Claude Code, GitHub, Vercel and Supabase: from idea to a live website.',
  lede: 'Design it, build it, push it, ship it. Three mini-games to lock in the workflow from Claude Design to a live Vercel link.',
  speakers: [
    { first: 'Ybo', last: 'YANG', ini: 'YY', tint: '#fff1c2' },
    { first: 'Nirvan', last: 'ANAND', ini: 'NA', tint: '#e3e6ff' },
    { first: 'Rishabh', last: 'MODI', ini: 'RM', tint: '#ffe0d1' }
  ],
  badge: { id: 'l1', name: 'Level 01 Clear', icon: '●', desc: 'Finish all three LaunchLab games' },
  games: [
    {
      id: 'git',
      type: 'match',
      label: 'Git Flow Puzzle',
      sub: 'Drag fork, clone, commit, push, PR, merge',
      icon: '<>',
      tint: '#fff1c2',
      intro: 'Drag each Git term onto its definition. On mobile: tap a term, then tap a slot.',
      winMsg: 'Repo mastered!',
      badge: { id: 'git', name: 'Git Ninja', icon: '★', desc: 'Clear the Git Flow Puzzle' },
      pairs: [
        { t: 'Fork', g: 'Grab a project', d: "Make your own copy of someone else's repo on your GitHub account." },
        { t: 'Clone', g: 'Grab a project', d: 'Copy a repo from GitHub down onto your computer to edit it locally.' },
        { t: 'Commit', g: 'Save & upload', d: 'Save a snapshot of your changes with a short note. Local only, not on GitHub yet.' },
        { t: 'Push', g: 'Save & upload', d: 'Send the commits saved on your computer up to GitHub.' },
        { t: 'Pull Request', g: 'Team up', d: 'Propose your changes and ask teammates to review them first.' },
        { t: 'Merge', g: 'Team up', d: 'Approve the changes and combine them into the main project.' }
      ]
    },
    {
      id: 'file',
      type: 'sort',
      label: 'Which File?',
      sub: 'HTML, CSS or JS speed round',
      icon: '{}',
      tint: '#e3e6ff',
      intro: 'Structure, look or behaviour? Sort each task into the right file before time runs out. Keys 1 · 2 · 3 work too.',
      question: 'WHICH FILE DO YOU OPEN TO…',
      badgeAt: 80,
      badgeHint: 'File Whisperer',
      badge: { id: 'file', name: 'File Whisperer', icon: '◆', desc: 'Score 80+ in Which File?' },
      bins: [
        { name: 'index.html', meaning: 'words & structure', tint: '#fff1c2' },
        { name: 'styles.css', meaning: 'the look', tint: '#e3e6ff' },
        { name: 'script.js', meaning: 'behaviour', tint: '#ffe0d1' }
      ],
      prompts: [
        ['change the text on the main button', 0], ['add a new heading to the page', 0], ['add a paragraph about the course', 0], ['insert a photo of your team', 0], ['add a link to your GitHub profile', 0], ['add input fields to a sign-up form', 0], ['add a new section with three cards', 0],
        ['make the button orange', 1], ['change the font of the headings', 1], ['add more space between sections', 1], ['make the layout stack on a phone', 1], ['round the corners of the cards', 1], ['change the background colour', 1], ['make links turn blue on hover', 1],
        ['make the button do something when clicked', 2], ['show a message when the form is submitted', 2], ['open the menu when the burger icon is tapped', 2], ['run a countdown timer on the page', 2], ['check the email field before submitting', 2], ['launch confetti when a player wins', 2], ['add to the score when a player answers', 2]
      ]
    },
    {
      id: 'ship',
      type: 'order',
      label: 'Ship It!',
      sub: 'Order the deploy pipeline',
      icon: '>>',
      tint: '#ffe0d1',
      intro: 'Put the pipeline in order: Design → Build → GitHub → Vercel. Drag cards or use the arrows, then hit Ship it. Each wrong check costs 50.',
      tip: 'Tip: nothing is a website until Vercel builds it.',
      winMsg: 'Shipped! Your site is live.',
      checkLabel: 'Ship it 🚀',
      badge: { id: 'ship', name: 'Deploy Master', icon: '▲', desc: 'Ship the full pipeline in order' },
      stages: { Design: '#fff1c2', Build: '#e3e6ff', GitHub: '#ffe0d1', Vercel: '#d6f5e3' },
      steps: [
        { s: 'Design', t: 'Describe how your site should look in Claude Design (no code needed)' },
        { s: 'Design', t: 'Open Share → "Handoff to Claude Code…"' },
        { s: 'Build', t: 'Claude Code turns the design into real, working files' },
        { s: 'GitHub', t: 'Create a new public repository on github.com' },
        { s: 'GitHub', t: 'Ask Claude Code to commit everything and push to your repo URL' },
        { s: 'Vercel', t: 'Sign in to Vercel with GitHub and import the repo' },
        { s: 'Vercel', t: 'Click Deploy and get your live public link' },
        { s: 'Vercel', t: 'Push a change: Vercel rebuilds the live site automatically' }
      ]
    }
  ]
};
