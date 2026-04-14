import '../../styles/DetailCard.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, type WheelEvent } from 'react';
import useSWR from 'swr';
import PokeBallBgLarge from '../../assets/PokeBallBgLarge';
import PokeBallCardBg from '../../assets/PokeBallCardBg';
import TcgCards from '../../components/TcgCards';
import EvolutionFrameCard from '../../components/EvolutionFrameCard';
import AboutTab from './components/AboutTab';
import MovesTab from './components/MovesTab';
import GamesTab from './components/GamesTab';
import { getTypeColor } from '../../utils/typeColors';
import { fetcher, pokeApiUrls } from '../../services/pokeApi';
import type { PokemonAbility, PokemonType, PokemonStat, FlavorTextEntry, Genus, TypeApiResponse, PokemonMove, GameIndex } from '../../interfaces/pokemonInterfaces';
import { EVOLUTIONS_SCROLL_MULTIPLIER } from './constants';
import type { EvolutionNode, EvolutionItem } from './types';

// toutes les const pourront êtres transformées en hooks plus tard pour pratiquer

const DetailCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.fromPage || 1;
  const [activeTab, setActiveTab] = useState<'about' | 'moves' | 'games'| 'cards'>('about'); 
  const [isShiny, setIsShiny] = useState(false);

  // Gestion du scroll horizontal sur la section des évolutions (scroll vertical par défaut ne convenait pas pour la taille des cards)
  const handleEvolutionsWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.scrollTop += event.deltaY * EVOLUTIONS_SCROLL_MULTIPLIER;
  };

  // appels API en relation avec pokeApi
  const { data: details, error: detailsError, isLoading: detailsLoading } = useSWR(pokeApiUrls.pokemon(id!), fetcher);
  const { data: speciesData } = useSWR(details ? pokeApiUrls.species(details.id) : null, fetcher);
  const { data: evolutionData, error: evolutionError, isLoading: evolutionLoading } = useSWR(
    speciesData?.evolution_chain?.url ?? null,
    fetcher
  );
  const primaryType = details?.types?.[0]?.type.name;
  const { data: weaknessData } = useSWR<TypeApiResponse>(
    primaryType ? pokeApiUrls.type(primaryType) : null,
    fetcher
  );

  if (detailsError) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
  if (detailsLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>;
  if (evolutionError) return <div className='flex items-center justify-center p-5'>Erreur de chargement des évolutions</div>;
  if (evolutionLoading) return <div className='flex items-center justify-center p-5'>Chargement des évolutions...</div>;

  // Données Pokemon
  const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
  const pokemonId = details?.id ?? 'N/A';
  const pokemonTypes: string[] = details?.types?.map((t: PokemonType) => t.type.name) ?? [];
  const pokemonImage = details ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}${details.id}.png` : '';
  const primaryTypeColor = getTypeColor(primaryType ?? 'normal');

  // Données supplémentaires
  const pokemonStory = speciesData?.flavor_text_entries?.find((e: FlavorTextEntry) => e.language.name === 'en')?.flavor_text || 'No story available.';
  const pokemonCategory = speciesData?.genera?.find((g: Genus) => g.language.name === 'en')?.genus || 'Unknown';
  const gameIndices: GameIndex[] = details?.game_indices ?? [];
  const genderRate = speciesData?.gender_rate;
  const genderType =
    genderRate === -1 ? 'genderless' :
    genderRate === 0 ? 'male' :
    genderRate === 8 ? 'female' : 'mixed';

  // Poids et taille sont en hectomètres et hectogrammes dans l'API, on convertit en mètres et kilogrammes (/10)
  const pokemonHeight = details?.height ? (details.height / 10).toFixed(1) : '0';
  const pokemonWeight = details?.weight ? (details.weight / 10).toFixed(1) : '0';
  const pokemonAbilities = details?.abilities?.map((a: PokemonAbility) => a.ability.name).join(', ') || 'Unknown';

  // Fonction utilitaire pour récupérer la valeur d'une stat par son nom
  const getStat = (name: string) => details?.stats?.find((s: PokemonStat) => s.stat.name === name)?.base_stat || 0;
  const hp = getStat('hp');
  const attack = getStat('attack');
  const defense = getStat('defense');
  const spAttack = getStat('special-attack');
  const spDefense = getStat('special-defense');
  const speed = getStat('speed');

  // Types weakness
  const pokemonWeaknesses = weaknessData?.damage_relations?.double_damage_from?.map((t) => t.name) || [];

  // Tous les moves bruts (chacun contient le nom + comment/quand ils s'apprennent selon le jeu)
  const rawMoves: PokemonMove[] = details?.moves ?? [];

  // Moves appris en montant de niveau : on garde le dernier jeu (= le plus récent), triés par niveau croissant
  const levelUpMoves = rawMoves
    .map((m) => {
      const levelUpDetails = m.version_group_details.filter((d) => d.move_learn_method.name === 'level-up');
      if (levelUpDetails.length === 0) return null;
      return { name: m.move.name, level: levelUpDetails[levelUpDetails.length - 1].level_learned_at };
    })
    .filter((m): m is { name: string; level: number } => m !== null)
    .sort((a, b) => a.level - b.level);

  // Moves appris via CT/CS (Technical/Hidden Machine)
  const tmMoves = rawMoves
    .filter((m) => m.version_group_details.some((d) => d.move_learn_method.name === 'machine'))
    .map((m) => ({ name: m.move.name }));

  // Moves transmis par les parents lors de l'éclosion d'un œuf
  const eggMoves = rawMoves
    .filter((m) => m.version_group_details.some((d) => d.move_learn_method.name === 'egg'))
    .map((m) => ({ name: m.move.name }));

  // Parcourt la chaîne d'évolution pour récupérer toutes les espèces (nom + url)
  const collectEvolutionSpecies = (node?: EvolutionNode): Array<{ name: string; url: string }> => {
    if (!node) return [];
    return [node.species, ...node.evolves_to.flatMap(collectEvolutionSpecies)];
  };

  // Extrait l'ID numérique depuis l'URL d'une espèce (ex: ".../pokemon-species/1/" → 1)
  const getIdFromSpeciesUrl = (url: string): number | null => {
    const parts = url.split('/').filter(Boolean);
    const value = Number(parts[parts.length - 1]);
    return Number.isFinite(value) ? value : null;
  };

  // Liste finale des évolutions avec id, nom formaté et URL de l'image
  const evolutionItems: EvolutionItem[] = collectEvolutionSpecies(evolutionData?.chain as EvolutionNode | undefined).map((species) => {
    const evoId = getIdFromSpeciesUrl(species.url);
    return {
      id: evoId,
      name: species.name.charAt(0).toUpperCase() + species.name.slice(1),
      image: evoId ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}${evoId}.png` : '',
    };
  });

  

  return (
    <div
      className='flex items-center justify-center min-h-screen p-5 relative overflow-hidden'
      style={{ background: `linear-gradient(135deg, ${primaryTypeColor}, ${primaryTypeColor}99)` }}
    >
      <PokeBallBgLarge color={primaryTypeColor} />
      <div className='max-w-4xl w-full bg-white rounded-3xl p-5 md:p-10 shadow-lg relative z-10 overflow-hidden'>

        {/* Bouton retour */}
        <button
          onClick={() => navigate(`/?page=${fromPage}`)}
          className='absolute left-1/2 top-3 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-md transition-all hover:scale-105 hover:brightness-110 md:top-4 md:h-10 md:w-10 max-[1023px]:left-4 max-[1023px]:translate-x-0 hover:cursor-pointer'
          style={{ backgroundColor: primaryTypeColor }}
          aria-label="Retour à l'accueil"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className='h-4 w-4 md:h-5 md:w-5' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round' strokeLinejoin='round'>
            <path d='M15 18l-6-6 6-6' />
          </svg>
        </button>

        <PokeBallCardBg />
        <div className='flex flex-col lg:flex-row relative z-10 items-baseline justify-baseline gap-8 lg:gap-40'>

          {/* Colonne gauche */}
          <div className='flex flex-col w-full lg:flex-1 min-w-0 items-center lg:items-baseline lg:mr-15'>

            {/* Nom + types */}
            <div className='flex flex-col items-center lg:items-baseline gap-1.5 mb-8 ml-5'>
              <div className='flex flex-row gap-1 items-center'>
                <h1
                  className='text-xl font-extrabold text-center rounded-[50px] px-3 py-1'
                  style={{ background: primaryTypeColor, color: 'white' }}
                >
                  {pokemonName}
                </h1>
                <span
                  className='text-white text-xs font-bold rounded-full p-5 w-6 h-6 flex items-center justify-center z-10'
                  style={{ backgroundColor: primaryTypeColor }}
                >
                  #{pokemonId}
                </span>
              </div>
              <div className='flex flex-row gap-2 flex-wrap items-center justify-center lg:justify-start'>
                {pokemonTypes.map((type) => (
                  <span key={type} className='text-xs font-bold text-white rounded-4xl py-1 px-3' style={{ backgroundColor: getTypeColor(type) }}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            {/* Image */}
            <div style={{ background: `radial-gradient(circle, ${primaryTypeColor} 0%, #ffffff 65%)` }}>
              <img src={pokemonImage} alt={pokemonName} className='max-h-75 mt-5' />
            </div>

            {/* Évolutions */}
            <div className='flex flex-col mt-5 items-center lg:items-baseline lg:mt-12'>
              <h1 className='text-sm font-bold pl-2.5'>Evolutions</h1>
              <div
                className='max-h-42 md:max-h-45 overflow-y-auto mt-4 flex flex-wrap justify-center gap-x-7 gap-y-6 w-full max-w-full p-2 md:grid md:grid-cols-[repeat(3,max-content)] md:justify-center lg:justify-start'
                onWheel={handleEvolutionsWheel}
              >
                {evolutionItems.map((evo) => (
                  <EvolutionFrameCard
                    key={evo.id ?? evo.name}
                    evoId={evo.id}
                    evoName={evo.name}
                    evoImage={evo.image}
                    fromPage={fromPage}
                    fallbackPrimaryTypeColor={primaryTypeColor}
                    onNavigate={(targetId) => navigate(`/detail/${targetId}`, { state: { fromPage } })}
                    className='hover:cursor-pointer'
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite */}
          <div className='flex w-full max-w-md lg:max-w-none mx-auto lg:mx-0 lg:flex-1 flex-col min-w-0'>

            {/* Tabs */}
            <div className='flex flex-row gap-5 justify-center md:justify-baseline'>
              <button
                type='button'
                onClick={() => setActiveTab('about')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'about' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}
              >
                About
              </button>
              <button
                type='button'
                onClick={() => setActiveTab('moves')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'moves' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}
              >
                Moves
              </button>
              <button
                type='button'
                onClick={() => setActiveTab('games')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'games' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}
              >
                Games
              </button>
              <button
                type='button'
                onClick={() => setActiveTab('cards')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'cards' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}
              >
                Cards
              </button>
            </div>

            {activeTab === 'cards' ? (
              <div className='mt-5'>
                <TcgCards pokemonId={details?.id} pokemonName={pokemonName} primaryTypeColor={primaryTypeColor} />
              </div>
            ) : activeTab === 'moves' ? (
              <MovesTab
                levelUpMoves={levelUpMoves}
                tmMoves={tmMoves}
                eggMoves={eggMoves}
                primaryTypeColor={primaryTypeColor}
              />
            ) : activeTab === 'games' ? (
              <GamesTab
                gameIndices={gameIndices}
                primaryTypeColor={primaryTypeColor}
              />
            ) : (
              <AboutTab
                primaryTypeColor={primaryTypeColor}
                weaknesses={pokemonWeaknesses}
                story={pokemonStory}
                height={pokemonHeight}
                weight={pokemonWeight}
                category={pokemonCategory}
                abilities={pokemonAbilities}
                genderType={genderType as 'male' | 'female' | 'mixed' | 'genderless'}
                hp={hp}
                attack={attack}
                defense={defense}
                spAttack={spAttack}
                spDefense={spDefense}
                speed={speed}
                isShiny={isShiny}
                onShinyToggle={() => setIsShiny((prev) => !prev)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailCard;
