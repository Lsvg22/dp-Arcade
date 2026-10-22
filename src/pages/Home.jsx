import { config } from '../config.js';
import { useProgress } from '../lib/progress.js';
import { goBoard, goLogin, openLevel } from '../lib/nav.js';
import { sessions, lockedLevels, allBadges, TOTAL_LEVELS } from '../sessions/index.js';
import BadgeTile, { upcomingBadges } from '../components/BadgeTile.jsx';

const ROW_BG = ['#fff4cc', '#e3e6ff', '#ffe0d1'];

export default function Home() {
  const p = useProgress();
  const current = sessions.find(s => !p.data.badges.includes(s.badge.id)) || sessions[sessions.length - 1];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <span className="pill-yellow">Insert coin · Semester 2026</span>
          <h1 className="hero-title">Level up your<br /><span className="hero-tag">Digital Platforms</span><br />semester.</h1>
          <p className="hero-lede">Every guest speaker session is a level. Play the mini-games, earn XP and badges, and climb the class leaderboard.</p>
          <div className="btn-row">
            <button className="btn-primary" onClick={() => openLevel(current.id)}>Press start →</button>
            <button className="btn-secondary" onClick={goBoard}>See leaderboard</button>
          </div>
        </div>
        <div className="night-card player-card">
          <div className="player-head">
            <div className="player-p1">P1</div>
            <div><div className="player-name">{p.displayName}</div><div className="player-title">{p.playerTitle}</div></div>
          </div>
          <div className="row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
            <div className="progress-label"><span>Semester progress</span><span className="pixel">{p.levelsCleared} / {TOTAL_LEVELS} levels</span></div>
            <div className="bar"><div style={{ width: p.semesterPct + '%', minWidth: '8%' }} /></div>
          </div>
          <div className="stat-grid">
            <div className="stat"><div className="stat-val">{p.xp}</div><div className="stat-label">XP earned</div></div>
            <div className="stat"><div className="stat-val">{p.data.badges.length}</div><div className="stat-label">Badges</div></div>
            <div className="stat"><div className="stat-val">#{p.myRank}</div><div className="stat-label">Class rank</div></div>
          </div>
          <button className="player-cta" onClick={() => openLevel(current.id)}>Continue: Level {+current.num} ▶</button>
          {!p.user && <div className="guest-note">Playing as guest · <button onClick={goLogin}>log in</button> to put your name on it</div>}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><div className="eyebrow" style={{ marginBottom: 8 }}>Select your level</div><h2 className="section-title">One level per guest speaker</h2></div>
          <p className="section-note">New levels unlock after each session. Finish all games in a level to earn its badge.</p>
        </div>
        <div className="levels">
          {sessions.map(s => <LevelCard key={s.id} session={s} />)}
          {lockedLevels.map(lv => (
            <div key={lv.num} className="locked">
              <div className="spread"><span className="locked-num">LEVEL {lv.num}</span><span className="locked-tag">LOCKED</span></div>
              <div><div className="locked-title">{lv.title}</div><div className="locked-sub">Unlocks after the session</div></div>
            </div>
          ))}
        </div>
      </section>

      {config.showLeaderboard && (
        <section id="board" className="board-wrap">
          <div className="card board">
            <div className="board-head"><h2 className="card-title">Class leaderboard</h2><span className="pill-yellow">Top players</span></div>
            {p.board.map((r, i) => (
              <div key={r.name} className="board-row" style={{ background: r.you ? '#d6f5e3' : (ROW_BG[i] || '#fff') }}>
                <span className="rank">#{r.rank}</span>
                <span className="name" style={{ fontWeight: r.you ? 800 : 600 }}>{r.name}</span>
                <span className="xp">{r.xp} XP</span>
              </div>
            ))}
            <div className="board-note">{p.user ? 'Classmate scores are demo data until the class database is connected.' : 'Log in to save your scores and appear on the board.'}</div>
          </div>
          <div className="card badges-card">
            <h2 className="card-title">Badges to collect</h2>
            <div className="badge-grid-sm">
              {[...allBadges, ...upcomingBadges].map(b => <BadgeTile key={b.id} badge={b} earned={p.data.badges.includes(b.id)} small />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function LevelCard({ session: s }) {
  const { done } = useProgress();
  const cleared = s.games.filter(g => done[g.id]).length;
  return (
    <div className="card level-card">
      <div className="spread">
        <span className="pill-dark">LEVEL {s.num} · {s.date}</span>
        <span className="pill-green">{cleared === s.games.length ? 'Cleared ✓' : 'Unlocked'}</span>
      </div>
      <div><h3>{s.title}: {s.highlight}</h3><p>{s.blurb}</p></div>
      <div className="mini-games">
        {s.games.map(g => (
          <button key={g.id} className="mini-game" style={{ background: g.tint }} onClick={() => openLevel(s.id, g.id)}>
            <span className="mini-game-top"><span className="pixel" style={{ fontSize: 14 }}>{g.icon}</span><span className="mini-game-done">{done[g.id] ? '✓ cleared' : ''}</span></span>
            <span className="mini-game-label">{g.label}</span>
            <span className="mini-game-sub">{g.sub}</span>
          </button>
        ))}
      </div>
      <div className="level-foot">
        <button className="btn-primary" onClick={() => openLevel(s.id)}>Play level {+s.num} ▶</button>
        <span>{cleared} / {s.games.length} games cleared</span>
      </div>
    </div>
  );
}
