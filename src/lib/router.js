import { useEffect, useState } from 'react';

// Tiny router: #/, #/login, #/profile, #/level/1, #/level/1/file
// The route is kept in memory so it also works where the URL can't change
// (e.g. an embedded preview); the hash is updated when the browser allows it.
const parse = () => {
  try { return (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean); } catch (e) { return []; }
};

let current = parse();
const listeners = new Set();
const emit = () => listeners.forEach(fn => fn(current));

try { addEventListener('hashchange', () => { current = parse(); emit(); }); } catch (e) {}

export function useRoute() {
  const [parts, setParts] = useState(current);
  useEffect(() => { listeners.add(setParts); return () => listeners.delete(setParts); }, []);
  return parts;
}

export function navigate(path, { replace = false, keepScroll = false } = {}) {
  const clean = path.replace(/^\//, '');
  current = clean.split('/').filter(Boolean);
  try {
    const hash = '#/' + clean;
    if (location.hash !== hash) (replace ? history.replaceState : history.pushState).call(history, null, '', hash);
  } catch (e) {}
  emit();
  if (!keepScroll) scrollTo(0, 0);
}
