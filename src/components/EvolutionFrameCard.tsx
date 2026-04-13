import useSWR from 'swr';
import Frame from './Frame';
import { getTypeColor } from '../utils/typeColors';
import { fetcher, pokeApiUrls } from '../services/pokeApi';
import type { PokemonDetails } from '../interfaces/pokemonInterfaces';

type EvolutionFrameCardProps = {
  evoId: number | null;
  evoName: string;
  evoImage: string;
  fromPage: number;
  fallbackPrimaryTypeColor: string;
  onNavigate: (targetId: number) => void;
  className?: string;
};

const EvolutionFrameCard = ({
  evoId,
  evoName,
  evoImage,
  fallbackPrimaryTypeColor,
  onNavigate,
  className = '',
}: EvolutionFrameCardProps) => {
  const { data: evoDetails } = useSWR<PokemonDetails>(
    evoId ? pokeApiUrls.pokemon(evoId) : null,
    fetcher
  );

  const evoTypes = evoDetails?.types?.map((type) => type.type.name) ?? [];
  const evoPrimaryType = evoTypes[0];
  const evoPrimaryTypeColor = evoPrimaryType ? getTypeColor(evoPrimaryType) : fallbackPrimaryTypeColor;

  return (
    <button
      type='button'
      onClick={() => evoId && onNavigate(evoId)}
      disabled={!evoId}
      className={`w-28 md:w-32 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed ${className}`}
    >
      <Frame
        grade={evoId ?? 'N/A'}
        types={evoTypes}
        pokemonName={evoName}
        primaryTypeColor={evoPrimaryTypeColor}
        size='compact'
      >
        <img
          src={evoImage}
          alt={evoName}
          className='h-16 w-16 object-contain md:h-20 md:w-20'
        />
      </Frame>
    </button>
  );
};

export default EvolutionFrameCard;
