const PokeBallCardBg = () => {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" xmlns="http://www.w3.org/2000/svg">
      <g opacity={0.05} stroke="#888" strokeWidth="6">
        <circle cx={950} cy={50} r={180} fill="none" />
        <path d="M 770 50 a 180 180 0 0 1 360 0" fill="#888" />
        <line x1={770} y1={50} x2={1130} y2={50} strokeWidth="8" />
        <circle cx={950} cy={50} r={40} fill="white" stroke="#888" strokeWidth="8" />
        <circle cx={950} cy={50} r={18} fill="#888" />
      </g>
      <g opacity={0.04} stroke="#888" strokeWidth="5">
        <circle cx={80} cy={550} r={120} fill="none" />
        <path d="M -40 550 a 120 120 0 0 1 240 0" fill="#888" />
        <line x1={-40} y1={550} x2={200} y2={550} strokeWidth="6" />
        <circle cx={80} cy={550} r={26} fill="white" stroke="#888" strokeWidth="6" />
        <circle cx={80} cy={550} r={12} fill="#888" />
      </g>
    </svg>
  );
};

export default PokeBallCardBg;
