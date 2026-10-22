import { goHome } from '../lib/nav.js';
import { navigate } from '../lib/router.js';
import { useProgress } from '../lib/progress.js';
import MatchPuzzle from '../games/MatchPuzzle.jsx';
import SortRound from '../games/SortRound.jsx';
import OrderSteps from '../games/OrderSteps.jsx';

const GAME_TYPES = { match: MatchPuzzle, sort: SortRound, order: OrderSteps };

export default function Session({ session: s, gameId }) {
  const { best, done } = useProgress();
  const active = s.games.some(g => g.id === gameId) ? gameId : s.games[0].id;
  const cleared = s.games.filter(g => done[g.id]).length;
  const select = (id) => navigate('level/' + s.id + '/' + id, { replace: true, keepScroll: true });

  return (
    <div className="session">
      <button className="btn-link" onClick={goHome}>← All levels</button>
      <section className="session-hero">
        <div className="session-copy">
          <div className="row wrap" style={{ gap: 10 }}>
            <span className="pill-dark">LEVEL {s.num} · {s.date}</span>
            <span className="pill-outline">{cleared} / {s.games.length} cleared</span>
          </div>
          <h1 className="session-title">{s.title}: <span>{s.highlight}</span></h1>
          <p className="session-lede">{s.lede}</p>
        </div>
        <div className="card speakers">
          <div className="eyebrow">Guest speakers</div>
          {s.speakers.map(sp => (
            <div key={sp.ini} className="speaker">
              <div className="speaker-ini" style={{ background: sp.tint }}>{sp.ini}</div>
              <div><div className="speaker-name">{sp.first} <span>{sp.last}</span></div><div className="speaker-org">{s.org}</div></div>
            </div>
          ))}
        </div>
      </section>

      <div className="game-tabs" role="tablist">
        {s.games.map(g => {
          const on = g.id === active;
          return (
            <button key={g.id} role="tab" aria-selected={on} className={'game-tab' + (on ? ' on' : '')} style={on ? { background: g.tint } : undefined} onClick={() => select(g.id)}>
              <span className="game-tab-icon">{g.icon}</span>
              <span className="game-tab-text"><b>{g.label}</b><small>Best: {best[g.id] || 0} {done[g.id] ? '✓ cleared' : ''}</small></span>
            </button>
          );
        })}
      </div>

      {/* Games stay mounted so switching tabs keeps each game's progress. */}
      {s.games.map(g => {
        const Game = GAME_TYPES[g.type];
        return <div key={g.id} hidden={g.id !== active}><Game game={g} active={g.id === active} /></div>;
      })}
    </div>
  );
}
