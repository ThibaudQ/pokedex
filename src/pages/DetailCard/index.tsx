import '../../styles/DetailCard.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState} from 'react';
import PokeBallBgLarge from '../../assets/PokeBallBgLarge';
import PokeBallCardBg from '../../assets/PokeBallCardBg';
import MessagePage from '../../components/MessagePage';
import TcgCards from '../../components/TcgCards';
import EvolutionFrameCard from '../../components/EvolutionFrameCard';
import AboutTab from './components/AboutTab';
import MovesTab from './components/MovesTab';
import GamesTab from './components/GamesTab';
import { getTypeColor } from '../../utils/typeColors';
import type { EvolutionNode, EvolutionItem } from './types';
import { usePokemonDetails } from './hooks/usePokemonDetails';
import { useEvolutionsScroll } from './hooks/useEvolutionScroll';
import { collectEvolutionSpecies, getIdFromSpeciesUrl, processMoves } from './utils';

// toutes les const pourront êtres transformées en hooks plus tard pour pratiquer

const DetailCard = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.fromPage || 1;
  const [activeTab, setActiveTab] = useState<'about' | 'moves' | 'games'| 'cards'>('about'); 
  const [isShiny, setIsShiny] = useState(false);

  // Gestion du scroll sur la section des évolutions avec listener non-passif (requis pour que preventDefault() fonctionne)
  const evolutionsRef = useEvolutionsScroll();

  
  // Hook personnalisé avec tous les détails du pokémon et les calculs pour les données dérivées 

  const { error, isLoading, evolutionError, evolutionLoading, details, evolutionData, pokemonId, pokemonName, pokemonTypes, primaryTypeColor, pokemonStory, pokemonCategory, genderType, pokemonHeight, pokemonWeight, pokemonAbilities, pokemonWeaknesses, hp, attack, defense, spAttack, spDefense, speed, rawMoves, gameIndices } = usePokemonDetails(id ?? '');

  if (error) {
    const notFound = error instanceof Error && error.message === 'HTTP 404';
    return (
      <MessagePage
        title={notFound ? 'Pokémon not found' : 'Loading error'}
        message={notFound ? 'This Pokémon does not exist.' : 'Please try again in a moment.'}
        backTo={`/?page=${fromPage}`}
      />
    );
  }
  if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>;
  if (evolutionError) return <div className='flex items-center justify-center p-5'>Erreur de chargement des évolutions</div>;
  if (evolutionLoading) return <div className='flex items-center justify-center p-5'>Chargement des évolutions...</div>;


  // dépend de isShiny donc pas dans le usePokemonDetails
  const pokemonImage = details ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${isShiny ? 'shiny/' : ''}${details.id}.png` : '';

  // Numéro de l'espèce : une forme spéciale (ex: méga, id 10034) partage les cartes de son espèce (6)
  const pokedexNumber = details?.species?.url ? getIdFromSpeciesUrl(details.species.url) : null;

  const { levelUpMoves, tmMoves, eggMoves } = processMoves(rawMoves);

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
                ref={evolutionsRef}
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
                <TcgCards pokedexNumber={pokedexNumber} pokemonName={pokemonName} primaryTypeColor={primaryTypeColor} />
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
