export interface GameColor {
  bg: string;
  text: string;
  label: string;
}

export const GAME_COLORS: Record<string, GameColor> = {
  // Gen I
  'red':              { bg: '#CC0000', text: '#ffffff', label: 'Red' },
  'blue':             { bg: '#0033CC', text: '#ffffff', label: 'Blue' },
  'yellow':           { bg: '#FFD700', text: '#222222', label: 'Yellow' },

  // Gen II
  'gold':             { bg: '#B8860B', text: '#ffffff', label: 'Gold' },
  'silver':           { bg: '#808080', text: '#ffffff', label: 'Silver' },
  'crystal':          { bg: '#4FC3F7', text: '#ffffff', label: 'Crystal' },

  // Gen III
  'ruby':             { bg: '#9B0000', text: '#ffffff', label: 'Ruby' },
  'sapphire':         { bg: '#003399', text: '#ffffff', label: 'Sapphire' },
  'emerald':          { bg: '#00882B', text: '#ffffff', label: 'Emerald' },
  'firered':          { bg: '#FF4500', text: '#ffffff', label: 'FireRed' },
  'leafgreen':        { bg: '#3DAA4C', text: '#ffffff', label: 'LeafGreen' },

  // Gen IV
  'diamond':          { bg: '#7BA4D9', text: '#ffffff', label: 'Diamond' },
  'pearl':            { bg: '#D16B8E', text: '#ffffff', label: 'Pearl' },
  'platinum':         { bg: '#4A4A6A', text: '#ffffff', label: 'Platinum' },
  'heartgold':        { bg: '#C8922A', text: '#ffffff', label: 'HeartGold' },
  'soulsilver':       { bg: '#9EB0C0', text: '#ffffff', label: 'SoulSilver' },

  // Gen V
  'black':            { bg: '#222222', text: '#ffffff', label: 'Black' },
  'white':            { bg: '#DDDDDD', text: '#222222', label: 'White' },
  'black-2':          { bg: '#1A1A3A', text: '#ffffff', label: 'Black 2' },
  'white-2':          { bg: '#C8C8E8', text: '#222222', label: 'White 2' },

  // Gen VI
  'x':                { bg: '#025DA6', text: '#ffffff', label: 'X' },
  'y':                { bg: '#C80000', text: '#ffffff', label: 'Y' },
  'omega-ruby':       { bg: '#A00000', text: '#ffffff', label: 'Omega Ruby' },
  'alpha-sapphire':   { bg: '#0033AA', text: '#ffffff', label: 'Alpha Sapphire' },

  // Gen VII
  'sun':              { bg: '#E8830A', text: '#ffffff', label: 'Sun' },
  'moon':             { bg: '#1A1464', text: '#ffffff', label: 'Moon' },
  'ultra-sun':        { bg: '#CC4400', text: '#ffffff', label: 'Ultra Sun' },
  'ultra-moon':       { bg: '#4B0082', text: '#ffffff', label: 'Ultra Moon' },
  'lets-go-pikachu':  { bg: '#E8C000', text: '#222222', label: "Let's Go Pikachu" },
  'lets-go-eevee':    { bg: '#C68642', text: '#ffffff', label: "Let's Go Eevee" },

  // Gen VIII
  'sword':            { bg: '#005BAA', text: '#ffffff', label: 'Sword' },
  'shield':           { bg: '#AA0000', text: '#ffffff', label: 'Shield' },
  'brilliant-diamond':{ bg: '#5B8DD9', text: '#ffffff', label: 'Brilliant Diamond' },
  'shining-pearl':    { bg: '#CC7899', text: '#ffffff', label: 'Shining Pearl' },
  'legends-arceus':   { bg: '#5C4A2A', text: '#ffffff', label: 'Legends: Arceus' },

  // Gen IX
  'scarlet':          { bg: '#CC001A', text: '#ffffff', label: 'Scarlet' },
  'violet':           { bg: '#5C1A8C', text: '#ffffff', label: 'Violet' },
};

// Versions à exclure (DLC, versions japonaises, spin-offs)
export const EXCLUDED_VERSIONS = new Set([
  'colosseum', 'xd',
  'the-isle-of-armor', 'the-crown-tundra',
  'the-teal-mask', 'the-indigo-disk',
  'red-japan', 'green-japan', 'blue-japan',
  'legends-za', 'mega-dimension', 'champions',
]);
