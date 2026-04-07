interface PokeBallBgLargeProps {
  color?: string;
}

const PokeBallBgLarge = ({ color = '#E8400C' }: PokeBallBgLargeProps) => {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
      {/* Grande pokeball en haut à droite */}
      <g opacity={0.12} stroke={color} strokeWidth="6">
        <circle cx={500} cy={50} r={130} fill="white" fillOpacity={0.15} />
        <path d="M 370 50 a 130 130 0 0 1 260 0" fill={color} fillOpacity={0.4} />
        <line x1={370} y1={50} x2={630} y2={50} strokeWidth="7" />
        <circle cx={500} cy={50} r={28} fill="white" strokeWidth="7" />
        <circle cx={500} cy={50} r={13} fill={color} />
      </g>
      {/* Petite pokeball en bas à gauche */}
      <g opacity={0.10} stroke={color} strokeWidth="5">
        <circle cx={80} cy={350} r={100} fill="white" fillOpacity={0.15} />
        <path d="M -20 350 a 100 100 0 0 1 200 0" fill={color} fillOpacity={0.4} />
        <line x1={-20} y1={350} x2={180} y2={350} strokeWidth="6" />
        <circle cx={80} cy={350} r={22} fill="white" strokeWidth="6" />
        <circle cx={80} cy={350} r={10} fill={color} />
      </g>
    </svg>
  );
};

export default PokeBallBgLarge;
