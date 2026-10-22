import { useState } from 'react';
import { useProgress } from '../lib/progress.js';
import { goHome, goProfile } from '../lib/nav.js';

export default function Login() {
  const { auth } = useProgress();
  const [mode, setMode] = useState('login');
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  const isLogin = mode === 'login';

  const submit = (e) => {
    e.preventDefault();
    const msg = auth(mode, id, pw);
    if (msg) return setErr(msg);
    goProfile();
  };
  const switchTo = (m) => { setMode(m); setErr(''); };

  return (
    <div className="login-wrap">
      <div className="login">
        <div className="login-head">
          <span className="pill-yellow">Player select</span>
          <h1>{isLogin ? 'Welcome back, player' : 'New player? Join in'}</h1>
          <p>Save your XP, collect badges and get on the class leaderboard.</p>
        </div>
        <div className="tabs" role="tablist">
          <button role="tab" aria-selected={isLogin} className={isLogin ? 'on' : ''} onClick={() => switchTo('login')}>Log in</button>
          <button role="tab" aria-selected={!isLogin} className={!isLogin ? 'on' : ''} onClick={() => switchTo('register')}>Register</button>
        </div>
        <form className="form" onSubmit={submit}>
          <label>Nickname or email
            <input value={id} onChange={e => setId(e.target.value)} placeholder="e.g. merge_master or you@essec.edu" autoComplete="username" />
          </label>
          <label>Password
            <input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="At least 6 characters" autoComplete={isLogin ? 'current-password' : 'new-password'} />
          </label>
          {err && <div className="form-err" role="alert">{err}</div>}
          <button type="submit" className="btn-primary">{isLogin ? 'Log in ▶' : 'Create player ▶'}</button>
        </form>
        <button className="guest-link" onClick={goHome}>Keep playing as guest</button>
      </div>
    </div>
  );
}
