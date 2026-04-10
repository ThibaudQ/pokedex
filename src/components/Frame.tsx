import { type ReactNode } from "react";

interface FrameProps {
  children: ReactNode;
  grade?: number | string;
  types?: string[];
  pokemonName?: string;
  primaryTypeColor?: string;
  size?: 'default' | 'compact';
}

const typeColors: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export default function Frame({ children, grade, types = [], pokemonName, primaryTypeColor, size = 'default' }: FrameProps) {
  const getTypeColor = (type: string): string => typeColors[type.toLowerCase()] || '#E63946';
  const isCompact = size === 'compact';
  
  return (
    <div className={`relative ${isCompact ? 'rounded-[10px] p-0 bg-transparent shadow-[0_3px_8px_rgba(0,0,0,0.22)] border border-white/40' : 'rounded-[18px] p-2.5 bg-white/10 border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_16px_rgba(0,0,0,0.25)]'}`}>

      {!isCompact && (
        <div className='absolute inset-0 rounded-[18px] bg-linear-to-br from-white/10 to-transparent pointer-events-none z-10' />
      )}

      {/* Contenu principal avec dégradé du type */}
      <div 
        className={`bg-[#1c1c1c] rounded-[10px] flex flex-col items-center relative ${isCompact ? 'p-2.5 gap-1.5' : 'p-5 gap-2'}`}
        style={{
          background: primaryTypeColor 
            ? `linear-gradient(135deg, #1c1c1c 0%, ${primaryTypeColor}35 100%)`
            : '#1c1c1c'
        }}
      >
        
        {/* Numéro badge */}
        {grade !== undefined && (
          <span className={`absolute text-white font-semibold rounded-full z-20 ${isCompact ? 'top-1.5 right-1.5 text-[10px] px-1.5 py-0.5' : 'top-2 right-2 text-[12px] px-2 py-0.5'}`}
          style={{background: primaryTypeColor}}>
            #{grade}
          </span>
        )}

        {/* Image du pokémon */}
        <div className={isCompact ? 'mt-1' : 'mt-3'}>
          {children}
        </div>

        {/* Nom du pokémon */}
        {pokemonName && (
          <span 
            className={isCompact ? 'text-sm font-semibold' : 'text-lg font-semibold'}
            style={{
              color: primaryTypeColor || "#E63946",
              filter: "drop-shadow(0.5px 0.5px 0 rgba(0, 0, 0, 0.3)) drop-shadow(-0.5px -0.5px 0 rgba(0, 0, 0, 0.3)) drop-shadow(0.5px -0.5px 0 rgba(0, 0, 0, 0.3)) drop-shadow(-0.5px 0.5px 0 rgba(0, 0, 0, 0.3))"
            }}
          >
            {pokemonName}
          </span>
        )}

        {/* Types */}
        {types.length > 0 && (
          <div className={`flex gap-1.5 ${isCompact ? 'pb-1 flex-wrap justify-center' : 'pb-2'}`}>
            {types.map((type) => (
              <span 
                key={type} 
                className={`text-white font-semibold rounded-full ${isCompact ? 'text-[10px] px-2 py-0.5' : 'text-[12px] px-2.5 py-0.5'}`}
                style={{ backgroundColor: getTypeColor(type) }}
              >
                {type}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}