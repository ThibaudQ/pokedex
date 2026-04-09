import { type ReactNode } from "react";

interface FrameProps {
  children: ReactNode;
  grade?: number | string;
  types?: string[];
  pokemonName?: string;
  primaryTypeColor?: string;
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

export default function Frame({ children, grade, types = [], pokemonName, primaryTypeColor }: FrameProps) {
  const getTypeColor = (type: string): string => typeColors[type.toLowerCase()] || '#E63946';
  
  return (
    <div className="relative rounded-[18px] p-2.5 bg-white/10 border border-white/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_16px_rgba(0,0,0,0.25)]">
      {/* Reflet glossy subtil */}
      <div className="absolute inset-0 rounded-[18px] bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-10" />

      {/* Contenu principal avec dégradé du type */}
      <div 
        className="bg-[#1c1c1c] rounded-[10px] flex flex-col items-center relative p-5 gap-2"
        style={{
          background: primaryTypeColor 
            ? `linear-gradient(135deg, #1c1c1c 0%, ${primaryTypeColor}35 100%)`
            : '#1c1c1c'
        }}
      >
        
        {/* Numéro badge */}
        {grade !== undefined && (
          <span className="absolute top-2 right-2 text-white text-[12px] font-semibold rounded-full px-2 py-0.5 z-20"
          style={{background: primaryTypeColor}}>
            #{grade}
          </span>
        )}

        {/* Image du pokémon */}
        <div className="mt-3">
          {children}
        </div>

        {/* Nom du pokémon */}
        {pokemonName && (
          <span 
            className="text-lg font-semibold"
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
          <div className="flex gap-1.5 pb-2">
            {types.map((type) => (
              <span 
                key={type} 
                className="text-white text-[12px] font-semibold rounded-full px-2.5 py-0.5"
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