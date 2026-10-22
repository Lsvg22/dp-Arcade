import { navigate } from './router.js';

export const goHome = () => navigate('');
export const goLogin = () => navigate('login');
export const goProfile = () => navigate('profile');
export const openLevel = (id, gameId) => navigate('level/' + id + (gameId ? '/' + gameId : ''));
export const goBoard = () => {
  navigate('', { keepScroll: true });
  setTimeout(() => {
    const el = document.getElementById('board');
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
  }, 60);
};
