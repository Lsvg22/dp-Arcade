import { useRef, useState } from 'react';
import { useProgress } from '../lib/progress.js';
import { shuffle } from '../lib/shuffle.js';
import Score from '../components/Score.jsx';

// Put the steps in order. Starts at 400, each wrong check costs 50 (min 100).
const fresh = (n) => {
  const ids = [...Array(n).keys()];
  let o; do { o = shuffle(ids); } while (o.every((v, i) => v === i));
  return { order: o, score: 400, tries: 0, checked: false, done: false };
};

export default function OrderSteps({ game }) {
  const { finish } = useProgress();
  const n = game.steps.length;
  const [g, setG] = useState(() => fresh(n));
  const dragPos = useRef(null);

  const move = (from, to) => {
    if (g.done || to < 0 || to > n - 1 || from === to) return;
    const order = [...g.order]; const [x] = order.splice(from, 1); order.splice(to, 0, x);
    setG({ ...g, order, checked: false });
  };
  const check = () => {
    if (g.done) return;
    if (g.order.every((v, i) => v === i)) {
      setG({ ...g, done: true, checked: true, tries: g.tries + 1 });
      finish(game.id, g.score, game.badge.id);
    } else setG({ ...g, checked: true, tries: g.tries + 1, score: Math.max(100, g.score - 50) });
  };

  const nRight = g.order.filter((v, i) => v === i).length;
  const msg = g.done ? `${game.winMsg} +${g.score} XP · ${game.badge.name} unlocked`
    : g.checked ? `${nRight} / ${n} in the right spot. Fix the red ones.`
    : game.tip;
  const msgCls = g.done ? ' good' : g.checked ? ' bad' : '';

  return (
    <section className="game" aria-label={game.label}>
      <div className="game-head">
        <div><h2>{game.label}</h2><p>{game.intro}</p></div>
        <div className="scores">
          <Score value={g.score} label="Score" variant="main" />
          <Score value={g.tries} label="Checks" />
        </div>
      </div>
      <div className="stages">
        {Object.entries(game.stages).map(([name, tint]) => <span key={name} className="stage" style={{ background: tint }}>{name}</span>)}
      </div>
      <ol className="steps" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {g.order.map((idx, pos) => {
          const st = game.steps[idx], right = idx === pos;
          return (
            <li key={idx} className={'step' + (g.checked ? (right ? ' right' : ' wrong') : '')} draggable
              onDragStart={() => { dragPos.current = pos; }}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); if (dragPos.current != null) move(dragPos.current, pos); dragPos.current = null; }}>
              <span className="step-pos">{pos + 1}</span>
              <span className="stage" style={{ background: game.stages[st.s] }}>{st.s}</span>
              <span className="step-text">{st.t}</span>
              <span className="step-mark">{g.checked ? (right ? '✓' : '✗') : ''}</span>
              <span className="arrows">
                <button onClick={() => move(pos, pos - 1)} aria-label="Move up">▲</button>
                <button onClick={() => move(pos, pos + 1)} aria-label="Move down">▼</button>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="game-foot">
        <div className={'game-msg' + msgCls} aria-live="polite">{msg}</div>
        <div className="ship-btns">
          <button className="btn-secondary btn-small" onClick={() => setG(fresh(n))}>↺ Shuffle</button>
          <button className="btn-primary" onClick={check}>{game.checkLabel}</button>
        </div>
      </div>
    </section>
  );
}
