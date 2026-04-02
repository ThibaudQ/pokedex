import '../styles/DetailCard.css'
import { Link, useParams } from 'react-router-dom';
import charmander from '../assets/004.png'
import chameleon from '../assets/005.png'
import charizard from '../assets/006.png'
import PokeBallBgLarge from '../assets/PokeBallBgLarge'
import PokeBallCardBg from '../assets/PokeBallCardBg'
import useSWR from 'swr';
import type { PokemonAbility, PokemonType, PokemonStat, FlavorTextEntry, Genus, TypeApiResponse } from '../interfaces/pokemonInterfaces';




const fetcher = (url: string) => fetch(url).then(res => res.json());

const DetailCard = () => {

  const { id } = useParams(); 

  const { data: details, error, isLoading } = useSWR(`https://pokeapi.co/api/v2/pokemon/${id}`, fetcher);

  {/* Fetch pokemon-species */}

  const { data: speciesData } = useSWR(details ? `https://pokeapi.co/api/v2/pokemon-species/${details.id}` : null, fetcher);

  const primaryType = details?.types?.[0]?.type.name;
  const { data: weaknessData } = useSWR<TypeApiResponse>(
    primaryType ? `https://pokeapi.co/api/v2/type/${primaryType}` : null,
    fetcher
  );

  if(error) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
  if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>; 

  const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
  const pokemonId = details?.id ? details.id : 'N/A';
  const pokemonTypes = details?.types?.map((t: PokemonType) => t.type.name) || [];
  const pokemonImage = details ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${details.id}.png` : '';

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

    return (
        <div className='flex items-center justify-center min-h-screen bg-orange-100 p-5 relative overflow-hidden'
      style={{ background: "linear-gradient(135deg, #FF9741, #FFCB75)" }}>
        <PokeBallBgLarge /> {/*svg de fond*/}
        <div className='max-w-4xl w-full bg-white rounded-3xl p-5 md:p-10 shadow-lg relative z-10 overflow-hidden'>
          <Link
            to='/'
            className='absolute left-1/2 top-3 z-20 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[#ffcb75] text-lg font-bold text-white shadow-md transition-transform hover:scale-105 hover:bg-[#ff9842] md:top-4 md:h-10 md:w-10 md:text-2xl'
            aria-label="Retour à l'accueil"
          >
            ←
          </Link>
          <PokeBallCardBg />
          <div className='flex flex-col lg:flex-row relative z-10 items-baseline justify-baseline gap-8 lg:gap-40'>

          {/* left-section */}
          <div className='flex flex-col w-full lg:flex-1 min-w-0 items-center lg:items-baseline lg:mr-15'>

            {/* Name-section */}
            <div className='flex flex-col items-center lg:items-baseline gap-1.5 mb-8 ml-5'>
              <div className='flex flex-row gap-1 items-center'>
                <h1 className='text-xl font-bold'>{pokemonName}</h1>
                <span className='bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#{pokemonId}</span>
              </div>
              <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-0.5 w-15'>{pokemonTypes}</div>
            </div>

            {/* img-section */}
            <div style={{ background: 'radial-gradient(circle, #ff9842 0%, #ffffff 65%)' }}>
              <img src={pokemonImage} alt="" className='max-h-75 mt-5'/>
            </div>

            {/* evolutions-section */}
            <div className='flex flex-col mt-5 items-center lg:items-baseline lg:mt-12'>
              <h1 className='text-sm font-bold'>Evolutions</h1>
              <div className='flex flex-row flex-wrap lg:flex-nowrap mt-2 gap-2 lg:gap-3 justify-center lg:justify-start'>

                <div className='flex flex-row flex-wrap lg:flex-nowrap mt-2 gap-2 lg:gap-7 justify-center lg:justify-start'>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#4</span>
                    <img src={charmander} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Charmander</p>
                    </div>
                    <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                  </div>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#5</span>
                    <img src={chameleon} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Chameleon</p>
                    </div>
                    <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                  </div>

                  <div className='relative flex flex-col items-center gap-1 hover:cursor-pointer p-1.5 w-26 md:w-30 group'>
                    <span className='absolute top-0 right-0 bg-[#ff9842] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#6</span>
                    <img src={charizard} alt="" className='max-h-20 md:max-h-30 group-hover:scale-110' style={{ background: 'radial-gradient(circle, #ff9842 0%, transparent 65%)' }}/>
                    <div className='flex flex-row gap-2'>
                      <p className='font-bold   rounded-2xl py-1 px-3 text-sm lg:text-base' style={{ background: 'radial-gradient(ellipse, #ffcb75 0%, transparent 80%)' }}>Charizard</p>
                    </div>
                    <div className='flex flex-row gap-2'>
                      <div className='bg-[#ff9842] flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Fire</div>
                      <div className='bg-[#4694c5] text-white flex rounded-4xl items-center justify-center py-1 px-3 mt-2'>Flying</div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>

          {/* right-section */}
          <div className="flex w-full max-w-md lg:max-w-none mx-auto lg:mx-0 lg:flex-1 flex-col min-w-0">

            {/* categories-section */}
            <div className='flex flex-row gap-5 justify-center md:justify-baseline'>
              <div className='flex items-center px-2 font-bold border-b-2 border-b-orange-500 text-sm'>About</div>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Moves</p>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Episodes</p>
              <p className='text-gray-500 text-sm hover:font-semibold hover:cursor-pointer'>Cards</p>
            </div>

            {/* weaknesses-section */}
            <div className='flex flex-col gap-5 items-center lg:items-start'>
              <h1 className='text-sm font-bold mt-5'>Weaknesses</h1>
              <div className='flex flex-row flex-wrap mt-1 gap-2'>
                {pokemonWeaknesses.map((weakness) => (
                  <div
                    key={weakness}
                    className='bg-[#4694c5] text-white flex rounded-4xl items-center justify-center py-1 px-5 text-sm'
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
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Height</h1>
                  <p className='text-xs'>{pokemonHeight} m</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Category</h1>
                  <p className='text-xs'>{pokemonCategory}</p>
                </div>
                <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2'>
                  <h1 className='text-sm font-bold'>Gender</h1>
                  <div className='flex flex-row gap-1 items-center'>
                    {genderType === 'genderless' && <span className='text-xs font-bold'>◌</span>}
                    {genderType === 'male' && <span className=''>♂️</span>}
                    {genderType === 'female' && <span className=''>♀️</span>}
                    {genderType === 'mixed' && (<>
                                                  <span className='text-xs font-bold text-blue-600'>♂️</span>
                                                  <span className='text-xs font-bold text-pink-500'>♀️</span>
                                                </>
                    )}
                  </div>
                </div>

                {/* Weight et Abilities : col-span-3 + flex centré */}
                <div className='col-span-3 flex flex-row gap-2 justify-center'>
                  <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2 w-1/3'>
                    <h1 className='text-sm font-bold'>Weight</h1>
                    <p className='text-xs'>{pokemonWeight} kg</p>
                  </div>
                  <div className='flex flex-col items-center justify-center gap-1.5 bg-[#ffcb75]/70 rounded-2xl px-3 py-2 w-1/3'>
                    <h1 className='text-sm font-bold'>Abilities</h1>
                    <p className='text-xs'>{pokemonAbilities}</p>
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
          </div>
        </div>
        </div>
      </div>
    )
}

export default DetailCard