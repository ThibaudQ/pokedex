import '../styles/DetailCard.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, type WheelEvent } from 'react';
import PokeBallBgLarge from '../assets/PokeBallBgLarge'
import PokeBallCardBg from '../assets/PokeBallCardBg'
import TcgCards from './TcgCards';
import Frame from './Frame';
import useSWR from 'swr';
import type { PokemonAbility, PokemonType, PokemonStat, FlavorTextEntry, Genus, TypeApiResponse, PokemonDetails } from '../interfaces/pokemonInterfaces';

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

const getTypeColor = (type: string): string => typeColors[type.toLowerCase()] || '#E63946';




const fetcher = (url: string) => fetch(url).then(res => res.json());
const EVOLUTIONS_SCROLL_MULTIPLIER = 0.35;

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
    evoId ? `https://pokeapi.co/api/v2/pokemon/${evoId}` : null,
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

const DetailCard = () => {

  const { id } = useParams(); 
  const navigate = useNavigate();
  const location = useLocation();
  const fromPage = location.state?.fromPage || 1; 
  const [activeTab, setActiveTab] = useState<'about' | 'cards'>('about');

  const handleEvolutionsWheel = (event: WheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.scrollTop += event.deltaY * EVOLUTIONS_SCROLL_MULTIPLIER;
  };

  const { data: details, error: detailsError, isLoading: detailsLoading } = useSWR(`https://pokeapi.co/api/v2/pokemon/${id}`, fetcher);

  {/* Fetch pokemon-species */}

  const { data: speciesData } = useSWR(details ? `https://pokeapi.co/api/v2/pokemon-species/${details.id}` : null, fetcher);

  {/* Fetch Evolutions */}

  const evolutionChainUrl = speciesData?.evolution_chain?.url;
  const { data: evolutionData, error: evolutionError, isLoading: evolutionLoading } = useSWR(
    evolutionChainUrl ?? null,
    fetcher
  );

  const chain = evolutionData?.chain;

  type EvolutionNode = {
    species: { name: string; url: string };
    evolves_to: EvolutionNode[];
  };

  const collectEvolutionSpecies = (node?: EvolutionNode): Array<{ name: string; url: string }> => {
    if (!node) return [];

    const current = [node.species];
    const children = node.evolves_to.flatMap((child) => collectEvolutionSpecies(child));
    return [...current, ...children];
  };

  const evolutionSpecies = collectEvolutionSpecies(chain as EvolutionNode | undefined);

  const primaryType = details?.types?.[0]?.type.name;
  const { data: weaknessData } = useSWR<TypeApiResponse>(
    primaryType ? `https://pokeapi.co/api/v2/type/${primaryType}` : null,
    fetcher
  );

  if(detailsError) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
  if (detailsLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>; 
  if (evolutionError) return <div className='flex items-center justify-center p-5'>Erreur de chargement des évolutions</div>;
  if (evolutionLoading) return <div className='flex items-center justify-center p-5'>Chargement des évolutions...</div>; 

  const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
  const pokemonId = details?.id ? details.id : 'N/A';
  const pokemonTypes: string[] = details?.types?.map((t: PokemonType) => t.type.name) ?? [];
  const pokemonImage = details ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${details.id}.png` : '';
  const primaryTypeColor = getTypeColor(primaryType ?? 'normal');

  const pokemonHeight = details?.height ? (details.height / 10).toFixed(1) : '0';  // convertir en mètres
  const pokemonWeight = details?.weight ? (details.weight / 10).toFixed(1) : '0';  // convertir en kg
  const pokemonAbilities = details?.abilities?.map((a: PokemonAbility) => a.ability.name).join(', ') || 'Unknown';

  {/* stats */}
  const hp = details?.stats?.find((s: PokemonStat) => s.stat.name === 'hp')?.base_stat || 0;
  const attack = details?.stats?.find((s: PokemonStat) => s.stat.name === 'attack')?.base_stat || 0;
  const defense = details?.stats?.find((s: PokemonStat) => s.stat.name === 'defense')?.base_stat || 0;
  const spAttack = details?.stats?.find((s: PokemonStat) => s.stat.name === 'special-attack')?.base_stat || 0;
  const spDefense = details?.stats?.find((s: PokemonStat) => s.stat.name === 'special-defense')?.base_stat || 0;
  const speed = details?.stats?.find((s: PokemonStat) => s.stat.name === 'speed')?.base_stat || 0;

  const getStatColor = (stat: number) => {
    if (stat >= 60) return 'bg-green-500';
    if (stat >= 1) return 'bg-orange-500';
    return 'bg-red-500';
  }

  {/* Fetch pokemon-species */}

  const pokemonStory = speciesData?.flavor_text_entries?.find((entry: FlavorTextEntry) => entry.language.name === 'en')?.flavor_text || 'No story available.';
  const pokemonCategory = speciesData?.genera?.find((genus: Genus) => genus.language.name === 'en')?.genus || 'Unknown';
  const genderRate = speciesData?.gender_rate;
  const genderType =
    genderRate === -1 ? 'genderless' :
    genderRate === 0 ? 'male' :
    genderRate === 8 ? 'female' :
    'mixed';
    
  const pokemonWeaknesses = weaknessData?.damage_relations?.double_damage_from?.map((type) => type.name) || [];


  {/* Evolutions */}
  const getIdFromSpeciesUrl = (url: string) => {
    const parts = url.split('/').filter(Boolean);
    const value = Number(parts[parts.length - 1]); // Extraire le dernier segment de l'URL et le convertir en nombre
    return Number.isFinite(value) ? value : null;
  };

  const evolutionItems = evolutionSpecies.map((species) => {
    const evoId = getIdFromSpeciesUrl(species.url);
    return {
      id: evoId,
      name: species.name.charAt(0).toUpperCase() + species.name.slice(1),
      image: evoId ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${evoId}.png` : '',
    };
  });
  



    return (
        <div className='flex items-center justify-center min-h-screen bg-orange-100 p-5 relative overflow-hidden'
      style={{ background: `linear-gradient(135deg, ${primaryTypeColor}, ${primaryTypeColor}99)` }}>
        <PokeBallBgLarge color={primaryTypeColor} /> {/*svg de fond*/}
        <div className='max-w-4xl w-full bg-white rounded-3xl p-5 md:p-10 shadow-lg relative z-10 overflow-hidden'>
          <button
            onClick={() => navigate(`/?page=${fromPage}`)}
            className='absolute left-1/2 top-3 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-md transition-all hover:scale-105 hover:brightness-110 md:top-4 md:h-10 md:w-10 max-[1023px]:left-4 max-[1023px]:translate-x-0 hover:cursor-pointer'
            style={{ backgroundColor: primaryTypeColor }}
            aria-label="Retour à l'accueil"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className='h-4 w-4 md:h-5 md:w-5'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M15 18l-6-6 6-6' />
            </svg>
          </button>
          <PokeBallCardBg />
          <div className='flex flex-col lg:flex-row relative z-10 items-baseline justify-baseline gap-8 lg:gap-40'>

          {/* left-section */}
          <div className='flex flex-col w-full lg:flex-1 min-w-0 items-center lg:items-baseline lg:mr-15'>

            {/* Name-section */}
            <div className='flex flex-col items-center lg:items-baseline gap-1.5 mb-8 ml-5'>
              <div className='flex flex-row gap-1 items-center'>
                <h1 className='text-xl font-extrabold text-center'
                style={{
                  background: primaryTypeColor || "#E63946",
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '50px',
                }}>
                  {pokemonName}</h1>
                <span
                  className='text-white text-xs font-bold rounded-full p-5 w-6 h-6 flex items-center justify-center z-10'
                  style={{ backgroundColor: primaryTypeColor }}
                >
                  #{pokemonId}
                </span>
              </div>
              <div className='flex flex-row gap-2 flex-wrap items-center justify-center lg:justify-start'>
                {pokemonTypes.map((type) => (
                  <span
                    key={type}
                    className='text-xs font-bold text-white rounded-4xl py-1 px-3'
                    style={{ backgroundColor: getTypeColor(type) }}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </span>
                ))}
              </div>
            </div>

            {/* img-section */}
            <div style={{ background: `radial-gradient(circle, ${primaryTypeColor} 0%, #ffffff 65%)` }}>
              <img src={pokemonImage} alt="" className='max-h-75 mt-5'/>
            </div>

            {/* evolutions-section */}
            <div className='flex flex-col mt-5 items-center lg:items-baseline lg:mt-12'>
              <h1 className='text-sm font-bold'>Evolutions</h1>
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

          {/* right-section */}
          <div className="flex w-full max-w-md lg:max-w-none mx-auto lg:mx-0 lg:flex-1 flex-col min-w-0">

            {/* categories-section */}
            <div className='flex flex-row gap-5 justify-center md:justify-baseline'>
              <button
                type='button'
                onClick={() => setActiveTab('about')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'about' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}>
                About
              </button>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Moves</p>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Episodes</p>
              <button
                type='button'
                onClick={() => setActiveTab('cards')}
                className={`px-2 pb-1 text-sm border-b-2 hover:cursor-pointer ${activeTab === 'cards' ? 'border-b-orange-500 font-bold text-[#181818]' : 'border-b-transparent text-gray-500 hover:text-[#181818]'}`}>
                Cards
              </button>
            </div>

            {activeTab === 'cards' ? (
              <div className='mt-5'>
                <TcgCards pokemonId={details?.id} pokemonName={pokemonName} primaryTypeColor={primaryTypeColor} />
              </div>
            ) : (
              <>

            {/* weaknesses-section */}
            <div className='flex flex-col gap-5 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-5'>Weaknesses</h1>
              <div className='flex flex-row flex-wrap mt-1 gap-2'>
                {pokemonWeaknesses.map((weakness) => (
                  <div
                    key={weakness}
                    className='text-white flex rounded-4xl items-center justify-center py-1 px-5 text-sm'
                    style={{ backgroundColor: getTypeColor(weakness) }}
                  >
                    {weakness.charAt(0).toUpperCase() + weakness.slice(1)}
                  </div>
                ))}
              </div>
            </div>

            {/* story-section */}
            <div className='flex flex-col gap-2 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-4'>Story</h1>
              <p className=' text-sm text-center'>{pokemonStory}</p>
            </div>

            {/* version-section */}
            <div className='flex flex-col gap-3 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-3'>Versions</h1>
              <div className='flex flex-row gap-10 mt-1 mb-2'>
                <div className='border-orange-500 border-2 rounded-4xl px-4 text-sm'>Normal</div>
                <div className='text-sm'>Shiny</div>
              </div>
            </div>

            {/* specs-section */}
            <div className='flex flex-col gap-2 items-center lg:items-start w-full'>
              <div className='grid grid-cols-3 mt-3 gap-2 w-full'>
                <div className='flex flex-col items-center justify-center gap-1.5  rounded-2xl px-3 py-2' style={{ backgroundColor: primaryTypeColor + "99" }}>
                  <h1 className='text-sm font-bold text-center'>Height</h1>
                  <p className='text-xs text-center'>{pokemonHeight} m</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5  rounded-2xl px-3 py-2' style={{ backgroundColor: primaryTypeColor + "99" }}>
                  <h1 className='text-sm font-bold text-center'>Category</h1>
                  <p className='text-xs text-center'>{pokemonCategory}</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5  rounded-2xl px-3 py-2' style={{ backgroundColor: primaryTypeColor + "99" }}>
                  <h1 className='text-sm font-bold'>Gender</h1>
                  <div className='flex flex-row gap-1 items-center text-center'>
                    {genderType === 'genderless' && <span className='text-xs font-bold'>◌</span>}
                    {genderType === 'male' && <span className='text-center'>♂️</span>}
                    {genderType === 'female' && <span className='text-center'>♀️</span>}
                    {genderType === 'mixed' && (<><span className='text-xs font-bold text-center text-blue-600'>♂️</span>
                                                  <span className='text-xs font-bold text-center text-pink-500'>♀️</span>
                    </>)}
                  </div>
                </div>

                {/* Weight et Abilities : col-span-3 + flex centré */}
                <div className='col-span-3 flex flex-row gap-2 justify-center'>
                  <div className='flex flex-col items-center justify-center gap-1.5  rounded-2xl px-3 py-2 w-1/3' style={{ backgroundColor: primaryTypeColor + "99" }}>
                    <h1 className='text-sm font-bold'>Weight</h1>
                    <p className='text-xs text-center'>{pokemonWeight} kg</p>
                  </div>
                  <div className='flex flex-col items-center justify-center gap-1.5  rounded-2xl px-3 py-2 w-1/3' style={{ backgroundColor: primaryTypeColor + "99"}}>
                    <h1 className='text-sm text-center font-bold'>Abilities</h1>
                    <p className='text-xs text-center'>{pokemonAbilities}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* stats-section */}
            <div className='flex flex-col mt-5 mr-5 items-center lg:items-start w-full'>
              <h1 className='font-bold '>Stats</h1>
              <div className='flex flex-col gap-3'>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>HP</h2>
                  <p className='text-sm'>{hp}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(hp)} h-2 rounded-full`}
                        style={{ width: `${Math.min(hp, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Attack</h2>
                  <p className='text-sm'>{attack}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(attack)} h-2 rounded-full`}
                        style={{ width: `${Math.min(attack, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Defense</h2>
                  <p className='text-sm'>{defense}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(defense)} h-2 rounded-full`}
                        style={{ width: `${Math.min(defense, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Sp.Attack</h2>
                  <p className='text-sm'>{spAttack}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(spAttack)} h-2 rounded-full`}
                        style={{ width: `${Math.min(spAttack, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Sp.Defense</h2>
                  <p className='text-sm'>{spDefense}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(spDefense)} h-2 rounded-full`}
                        style={{ width: `${Math.min(spDefense, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className='grid grid-cols-4 gap-x-3 justify-center items-center'>
                  <h2 className='text-sm'>Speed</h2>
                  <p className='text-sm'>{speed}</p>
                  <div className='col-span-2'>
                    <div className='w-full bg-gray-200 rounded-full h-2'>
                      <div className={`${getStatColor(speed)} h-2 rounded-full`}
                        style={{ width: `${Math.min(speed, 100)}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
              </>
            )}
          </div>
        </div>
        </div>
      </div>
    )
}

export default DetailCard