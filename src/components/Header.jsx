import { useProgress } from '../lib/progress.js';
import { goBoard, goHome, goLogin, goProfile } from '../lib/nav.js';

export default function Header() {
  const { user, initial, displayName } = useProgress();
  return (
    <header className="header">
      <div className="header-inner">
        <button className="brand" onClick={goHome} aria-label="DP Arcade home">
          <span className="brand-mark">DP</span>
          <span className="brand-name">DP Arcade</span>
        </button>
        <nav className="nav">
          <button className="nav-link" onClick={goHome}>Levels</button>
          <button className="nav-link" onClick={goBoard}>Leaderboard</button>
          <button className="nav-link" onClick={goProfile}>My profile</button>
          {user
            ? <button className="nav-user" onClick={goProfile}><span className="nav-user-ini">{initial}</span>{displayName}</button>
            : <button className="nav-login" onClick={goLogin}>Log in</button>}
        </nav>
      </div>
    </header>
  );
}
