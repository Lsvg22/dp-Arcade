import { useProgress } from '../lib/progress.js';
import { goHome, goLogin, openLevel } from '../lib/nav.js';
import { sessions, allBadges, lockedLevels, TOTAL_LEVELS } from '../sessions/index.js';
import BadgeTile, { upcomingBadges } from '../components/BadgeTile.jsx';

export default function Profile() {
  const p = useProgress();
  const first = lockedLevels[0]?.num, last = lockedLevels[lockedLevels.length - 1]?.num;
  return (
    <div className="profile">
      <div className="night-card profile-card">
        <div className="profile-id">
          <div className="profile-ini">{p.initial}</div>
          <div style={{ minWidth: 0 }}><div className="profile-name">{p.displayName}</div><div className="profile-title">{p.playerTitle}</div></div>
        </div>
        <div className="xp-box">
          <div className="top"><span className="xp">{p.xp} XP</span><span className="next">{p.nextTitleLabel}</span></div>
          <div className="bar"><div style={{ width: p.nextPct + '%' }} /></div>
        </div>
        <div className="stat-grid">
          <div className="stat"><div className="stat-val">{p.data.badges.length}</div><div className="stat-label">Badges</div></div>
          <div className="stat"><div className="stat-val">{p.levelsCleared}/{TOTAL_LEVELS}</div><div className="stat-label">Levels</div></div>
          <div className="stat"><div className="stat-val">#{p.myRank}</div><div className="stat-label">Rank</div></div>
        </div>
        {p.user
          ? <button className="btn-logout" onClick={() => { p.logout(); goHome(); }}>Log out</button>
          : <button className="btn-save" onClick={goLogin}>Log in to save progress</button>}
      </div>

      <div className="profile-main">
        <div className="card" style={{ gap: 16 }}>
          <h2 className="card-title">Badges</h2>
          <div className="badge-grid">
            {[...allBadges, ...upcomingBadges].map(b => <BadgeTile key={b.id} badge={b} earned={p.data.badges.includes(b.id)} />)}
          </div>
        </div>
        {sessions.map(s => (
          <div key={s.id} className="card" style={{ gap: 14 }}>
            <div className="spread" style={{ gap: 10, flexWrap: 'nowrap' }}>
              <h2 className="card-title">Level {s.num} · {s.org}</h2>
              <span className="pixel" style={{ fontSize: 12 }}>{s.games.filter(g => p.done[g.id]).length}/{s.games.length}</span>
            </div>
            {s.games.map(g => (
              <div key={g.id} className="progress-row" style={{ background: g.tint }}>
                <span className="icon">{g.icon}</span>
                <span className="label">{g.label}</span>
                <span className="best">{p.best[g.id] || 0} XP</span>
                <button onClick={() => openLevel(s.id, g.id)}>{p.done[g.id] ? 'Replay' : 'Play'}</button>
              </div>
            ))}
            {first && <div className="small-note">Levels {first}–{last} unlock after each guest speaker session.</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
