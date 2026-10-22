// One box in a game's score counter. variant: main | light | cream
export default function Score({ value, label, variant = 'light', wide }) {
  return (
    <div className={'score ' + variant + (wide ? ' wide' : '')}>
      <div className="v">{value}</div>
      <div className="l">{label}</div>
    </div>
  );
}
