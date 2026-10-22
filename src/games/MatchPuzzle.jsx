import { useEffect, useRef, useState } from 'react';
import { useProgress } from '../lib/progress.js';
import { shuffle } from '../lib/shuffle.js';
import Score from '../components/Score.jsx';

// Drag (or tap) each term onto its definition. +100 per match, −25 per miss.
const fresh = (pairs) => ({ tray: shuffle(pairs.map(x => x.t)), placed: Array(pairs.length).fill(null), sel: null, score: 0, miss: 0, wrong: -1, done: false });

export default function MatchPuzzle({ game }) {
  const { finish } = useProgress();
  const [g, setG] = useState(() => fresh(game.pairs));
  const dragTerm = useRef(null);
  const wrongT = useRef();
  useEffect(() => () => clearTimeout(wrongT.current), []);

  const tryPlace = (i, term) => {
    if (!term || g.placed[i] || g.done) return;
    if (game.pairs[i].t === term) {
      const placed = [...g.placed]; placed[i] = term;
      const tray = g.tray.filter(t => t !== term);
      const score = g.score + 100, done = tray.length === 0;
      setG({ ...g, placed, tray, score, sel: null, wrong: -1, done });
      if (done) finish(game.id, score, game.badge.id);
    } else {
      clearTimeout(wrongT.current);
      setG({ ...g, score: Math.max(0, g.score - 25), miss: g.miss + 1, wrong: i, sel: null });
      wrongT.current = setTimeout(() => setG(s => ({ ...s, wrong: -1 })), 700);
    }
  };

  const msg = g.done ? `${game.winMsg} +${g.score} XP · ${game.badge.name} unlocked`
    : g.wrong >= 0 ? 'Not quite — that costs 25.'
    : g.sel ? 'Now tap the matching step.'
    : '+100 per correct match, −25 per miss';
  const msgCls = g.done ? ' good' : g.wrong >= 0 ? ' bad' : '';

  return (
    <section className="game" aria-label={game.label}>
      <div className="game-head">
        <div><h2>{game.label}</h2><p>{game.intro}</p></div>
        <div className="scores">
          <Score value={g.score} label="Score" variant="main" />
          <Score value={g.miss} label="Misses" />
        </div>
      </div>
      <div className="tray">
        {g.tray.map(t => (
          <div key={t} className={'chip' + (g.sel === t ? ' sel' : '')} draggable role="button" tabIndex={0}
            onDragStart={e => { dragTerm.current = t; try { e.dataTransfer.setData('text/plain', t); } catch (x) {} }}
            onClick={() => setG({ ...g, sel: g.sel === t ? null : t })}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setG({ ...g, sel: g.sel === t ? null : t }); } }}>
            {t}
          </div>
        ))}
        {g.tray.length === 0 && <div className="tray-empty">All terms placed.</div>}
      </div>
      <div className="slots">
        {game.pairs.map((x, i) => {
          const filled = !!g.placed[i];
          return (
            <div key={x.t} className={'slot' + (g.wrong === i ? ' wrong' : filled ? ' filled' : '')} role="button" tabIndex={0}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); let t = dragTerm.current; try { t = e.dataTransfer.getData('text/plain') || t; } catch (y) {} tryPlace(i, t); }}
              onClick={() => tryPlace(i, g.sel)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tryPlace(i, g.sel); } }}>
              <div className="slot-top"><span className="slot-step">STEP {i + 1}</span><span className="slot-group">{x.g}</span></div>
              <div className="slot-def">{x.d}</div>
              <div className="slot-drop">{filled ? g.placed[i] : g.sel ? 'Tap to place' : 'Drop here'}</div>
            </div>
          );
        })}
      </div>
      <div className="game-foot">
        <div className={'game-msg' + msgCls} aria-live="polite">{msg}</div>
        <button className="btn-secondary btn-small" onClick={() => setG(fresh(game.pairs))}>↺ Restart</button>
      </div>
    </section>
  );
}
