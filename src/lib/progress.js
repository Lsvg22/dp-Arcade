import { createContext, createElement, useCallback, useContext, useMemo, useState } from 'react';
import { sessions, TOTAL_LEVELS } from '../sessions/index.js';
import { confetti } from './confetti.js';

// Progress and accounts live in this browser only (demo). Swap for Supabase later.
const KEY = 'dpArcade.v1';
const EMPTY = { user: null, best: {}, done: {}, badges: [], users: {} };

export const RIVALS = [{ n: 'pixel_paula', xp: 980 }, { n: 'commit_carl', xp: 760 }, { n: 'merge_maya', xp: 540 }, { n: 'deploy_dan', xp: 310 }];
export const TITLES = [[0, 'Rookie builder'], [300, 'Junior shipper'], [700, 'Pro deployer'], [1100, 'Arcade legend']];

function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return { ...EMPTY, ...d }; } catch (e) {}
  return EMPTY;
}

// Not real security: passwords are only obfuscated in localStorage.
const encode = pw => btoa(unescape(encodeURIComponent(pw)));

const Ctx = createContext(null);

export function ProgressProvider({ children }) {
  const [data, setData] = useState(load);

  const save = useCallback(next => {
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
    setData(next);
  }, []);

  // Records a finished run. Returns true when it's a new personal best.
  const finish = useCallback((gameId, score, badgeId) => {
    const d = { ...data, best: { ...data.best }, done: { ...data.done }, badges: [...data.badges] };
    const newBest = score > (d.best[gameId] || 0);
    if (newBest) d.best[gameId] = score;
    if (badgeId) { d.done[gameId] = true; if (!d.badges.includes(badgeId)) d.badges.push(badgeId); }
    sessions.forEach(s => {
      if (s.games.every(g => d.done[g.id]) && !d.badges.includes(s.badge.id)) d.badges.push(s.badge.id);
    });
    save(d);
    if (badgeId || newBest) confetti();
    return newBest;
  }, [data, save]);

  // Returns an error message, or null on success.
  const auth = useCallback((mode, rawId, pw) => {
    const id = rawId.trim(), key = id.toLowerCase(), users = { ...(data.users || {}) };
    if (!id || !pw) return 'Enter a nickname or email and a password.';
    if (mode === 'register') {
      if (pw.length < 6) return 'Password needs at least 6 characters.';
      if (users[key]) return 'That player already exists. Try logging in.';
      users[key] = { pw: encode(pw) };
    } else {
      const u = users[key];
      if (!u) return 'No player with that name yet. Register first.';
      if (u.pw !== encode(pw)) return 'Wrong password. Try again.';
    }
    save({ ...data, users, user: id });
    return null;
  }, [data, save]);

  const logout = useCallback(() => save({ ...data, user: null }), [data, save]);

  const value = useMemo(() => {
    const best = data.best || {}, done = data.done || {};
    const xp = Object.values(best).reduce((a, b) => a + b, 0);
    const user = data.user;
    const displayName = user ? (user.includes('@') ? user.split('@')[0] : user) : 'Guest player';
    let ti = 0; TITLES.forEach((t, i) => { if (xp >= t[0]) ti = i; });
    const next = TITLES[ti + 1];
    const levelsCleared = sessions.filter(s => data.badges.includes(s.badge.id)).length;
    const rows = [...RIVALS.map(r => ({ name: r.n, xp: r.xp, you: false })), { name: displayName + ' (you)', xp, you: true }].sort((a, b) => b.xp - a.xp);
    return {
      data, best, done, xp, user, displayName,
      initial: displayName[0].toUpperCase(),
      playerTitle: 'Level ' + (ti + 1) + ' · ' + TITLES[ti][1],
      nextPct: next ? Math.round((xp - TITLES[ti][0]) / (next[0] - TITLES[ti][0]) * 100) : 100,
      nextTitleLabel: next ? (next[0] - xp) + ' XP to ' + next[1] : 'Max title',
      levelsCleared,
      semesterPct: Math.round(levelsCleared / TOTAL_LEVELS * 100),
      board: rows.map((r, i) => ({ ...r, rank: i + 1 })),
      myRank: rows.findIndex(r => r.you) + 1,
      finish, auth, logout
    };
  }, [data, finish, auth, logout]);

  return createElement(Ctx.Provider, { value }, children);
}

export const useProgress = () => useContext(Ctx);
