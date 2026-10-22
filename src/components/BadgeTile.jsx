// Badge as shown on the home page (small) or profile (with description).
export default function BadgeTile({ badge, earned, small }) {
  const cls = (small ? 'badge-sm ' : 'badge ') + (earned ? 'badge-earned' : 'badge-locked');
  return (
    <div className={cls}>
      <span className="icon">{earned ? badge.icon : '?'}</span>
      <span className="name">{badge.name}</span>
      {!small && <span className="desc">{badge.desc}</span>}
    </div>
  );
}

// Placeholder badges for levels that haven't happened yet.
export const upcomingBadges = [
  { id: 'l2', name: 'Level 02', icon: '?', desc: 'Unlocks after session 2' },
  { id: 'l3', name: 'Level 03', icon: '?', desc: 'Unlocks after session 3' }
];
