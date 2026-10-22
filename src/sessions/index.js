import { launchlab } from './launchlab.js';

// Playable levels, in order.
export const sessions = [launchlab];

// Levels shown as locked cards until their session happens.
export const lockedLevels = [2, 3, 4, 5, 6].map(n => ({ num: '0' + n, title: '[Guest speaker TBA]' }));

export const TOTAL_LEVELS = sessions.length + lockedLevels.length;

export const findSession = id => sessions.find(s => s.id === id);

export const allBadges = sessions.flatMap(s => [...s.games.map(g => g.badge), s.badge]);
