import { type ReactNode } from "react";

interface FrameProps { //Props react = transporter des données d'un composant à un autre
  children: ReactNode; //Permet de passer n'importe quel contenu (texte, images, autres composants) à l'intérieur du composant Frame
  grade?: number | string;
  types?: string[];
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

export default function Frame({ children, grade, types = [] }: FrameProps) {
  const getTypeColor = (type: string): string => typeColors[type.toLowerCase()] || '#E63946';
  return (
    <div className="p-1 rounded-2xl bg-[#ffd4d8] shadow-lg">
      <div className="rounded-xl bg-[#181818] hover:bg-[#252525] flex flex-col hover:transition-transform duration-300">

        {/* Top bar */}
        <div className="flex items-center justify-end px-2 py-2 border-b border-white/20">
          {grade !== undefined && (
            <span className="text-xs font-black text-[#F1FAEE] bg-[#E63946] tracking-widest rounded-2xl px-2 py-0.5">
              #{grade}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="m-1.5 rounded-lg overflow-hidden">
          {children}
        </div>

        {/* Bottom bar */}
        <div className="px-2 py-2.5 border-t border-white/20 flex justify-center gap-1 flex-wrap">
          {types.map((type) => (
            <span key={type} className="text-xs font-bold  text-[#F1FAEE] tracking-widest rounded-2xl px-2 py-0.5" style={{ backgroundColor: getTypeColor(type) }}>
              {type}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}