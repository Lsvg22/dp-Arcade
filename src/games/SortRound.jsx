import { useEffect, useRef, useState } from 'react';
import { config } from '../config.js';
import { useProgress } from '../lib/progress.js';
import Score from '../components/Score.jsx';

// Timed round: sort each prompt into the right bin. +10 (+2 per streak), −5 per miss.
const IDLE = { phase: 'ready', time: 0, score: 0, streak: 0, hits: 0, misses: 0, prompt: null, fb: null, newBest: false };

export default function SortRound({ game, active }) {
  const { finish, best } = useProgress();
  const secs = config.whichFileSeconds;
  const [g, setG] = useState({ ...IDLE, time: secs });
  const live = useRef({ g, finish });
  live.current = { g, finish };
  const timer = useRef();
  useEffect(() => () => clearInterval(timer.current), []);

  const nextPrompt = (prev) => {
    let p;
    do { p = game.prompts[Math.floor(Math.random() * game.prompts.length)]; } while (prev && p[0] === prev[0]);
    return p;
  };

  const start = () => {
    clearInterval(timer.current);
    const endAt = Date.now() + secs * 1000;
    setG({ ...IDLE, phase: 'playing', time: secs, prompt: nextPrompt() });
    timer.current = setInterval(() => {
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      const cur = live.current.g;
      if (left <= 0) {
        clearInterval(timer.current);
        const newBest = live.current.finish(game.id, cur.score, cur.score >= game.badgeAt ? game.badge.id : null);
        setG(s => ({ ...s, phase: 'over', time: 0, newBest }));
      } else if (left !== cur.time) setG(s => ({ ...s, time: left }));
    }, 150);
  };

  const answer = (k) => {
    if (g.phase !== 'playing') return;
    const bin = game.bins[k].name;
    if (g.prompt[1] === k) {
      const pts = 10 + g.streak * 2;
      setG({ ...g, score: g.score + pts, streak: g.streak + 1, hits: g.hits + 1, prompt: nextPrompt(g.prompt), fb: { ok: true, text: '✓ ' + bin + '  +' + pts } });
    } else {
      setG({ ...g, score: Math.max(0, g.score - 5), streak: 0, misses: g.misses + 1, prompt: nextPrompt(g.prompt), fb: { ok: false, text: '✗ That one lives in ' + game.bins[g.prompt[1]].name + '  −5' } });
    }
  };

  const answerRef = useRef(answer);
  answerRef.current = answer;
  useEffect(() => {
    if (!active) return;
    const onKey = (e) => {
      const k = parseInt(e.key, 10) - 1;
      if (k >= 0 && k < game.bins.length) answerRef.current(k);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [active, game.bins.length]);

  const timePct = g.phase === 'playing' ? Math.round(g.time / secs * 100) : 100;

  return (
    <section className="game" aria-label={game.label}>
      <div className="game-head">
        <div><h2>{game.label}</h2><p>{game.intro}</p></div>
        <div className="scores">
          <Score value={g.score} label="Score" variant="main" wide />
          <Score value={g.time + 's'} label="Time" wide />
          <Score value={'x' + g.streak} label="Streak" variant="cream" wide />
        </div>
      </div>

      {g.phase === 'ready' && (
        <div className="wf-intro">
          <div className="wf-legend">
            {game.bins.map(b => <span key={b.name} style={{ background: b.tint }}>{b.name} <em>= {b.meaning}</em></span>)}
          </div>
          <div className="wf-rules">{secs} seconds · +10 per hit, streak bonus · −5 per miss</div>
          <button className="btn-primary" onClick={start}>Play ▶</button>
        </div>
      )}

      {g.phase === 'playing' && (
        <div className="wf-play">
          <div className="timebar"><div style={{ width: timePct + '%', background: g.time <= 5 ? '#e5484d' : '#ff8a3d' }} /></div>
          <div className="wf-prompt">
            <div className="q">{game.question}</div>
            <div className="t">{g.prompt[0]}?</div>
          </div>
          <div className="wf-choices">
            {game.bins.map((b, k) => (
              <button key={b.name} className="wf-choice" style={{ background: b.tint }} onClick={() => answer(k)}>
                {b.name}<small>KEY {k + 1}</small>
              </button>
            ))}
          </div>
          <div className={'wf-fb' + (g.fb && !g.fb.ok ? ' bad' : '')} aria-live="polite">{g.fb ? g.fb.text : ''}</div>
        </div>
      )}

      {g.phase === 'over' && (
        <div className="wf-over">
          <div className="pixel" style={{ fontSize: 12, letterSpacing: '.14em' }}>TIME'S UP</div>
          <div className="big">{g.score} pts</div>
          <div style={{ fontSize: 15, color: 'var(--ink-2)' }}>{g.hits} right · {g.misses} wrong · best {best[game.id] || 0}</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>
            {g.newBest ? 'New personal best!' : g.score >= game.badgeAt ? game.badgeHint + ' level.' : `Reach ${game.badgeAt} to earn ${game.badgeHint}.`}
          </div>
          <button className="btn-primary" onClick={start}>Play again ▶</button>
        </div>
      )}
    </section>
  );
}
