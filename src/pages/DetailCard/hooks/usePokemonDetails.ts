import useSWR from 'swr';
import { fetcher, pokeApiUrls } from '../../../services/pokeApi';
import { getTypeColor } from '../../../utils/typeColors';
import type {PokemonAbility, PokemonType, PokemonStat, FlavorTextEntry, Genus, TypeApiResponse, PokemonMove, GameIndex} from '../../../interfaces/pokemonInterfaces';

export const usePokemonDetails = (id: string) => {
  const { data: details, error, isLoading } = useSWR(pokeApiUrls.pokemon(id), fetcher);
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

  // Données Pokemon
  const pokemonName = details?.name
    ? details.name.charAt(0).toUpperCase() + details.name.slice(1)
    : 'Pokémon';
  const pokemonId: number | 'N/A' = details?.id ?? 'N/A';
  const pokemonTypes: string[] = details?.types?.map((t: PokemonType) => t.type.name) ?? [];
  const primaryTypeColor = getTypeColor(primaryType ?? 'normal');

  // Données espèce
  const pokemonStory =
    speciesData?.flavor_text_entries?.find((e: FlavorTextEntry) => e.language.name === 'en')?.flavor_text ||
    'No story available.';
  const pokemonCategory =
    speciesData?.genera?.find((g: Genus) => g.language.name === 'en')?.genus || 'Unknown';
  const genderRate = speciesData?.gender_rate;
  const genderType =
    genderRate === -1 ? 'genderless' :
    genderRate === 0 ? 'male' :
    genderRate === 8 ? 'female' : 'mixed';

  // Poids et taille (hectomètres/hectogrammes → mètres/kg)
  const pokemonHeight = details?.height ? (details.height / 10).toFixed(1) : '0';
  const pokemonWeight = details?.weight ? (details.weight / 10).toFixed(1) : '0';
  const pokemonAbilities =
    details?.abilities?.map((a: PokemonAbility) => a.ability.name).join(', ') || 'Unknown';

  // Stats
  const getStat = (name: string) =>
    details?.stats?.find((s: PokemonStat) => s.stat.name === name)?.base_stat || 0;

  // Faiblesses
  const pokemonWeaknesses =
    weaknessData?.damage_relations?.double_damage_from?.map((t) => t.name) || [];

  // Moves bruts + jeux
  const rawMoves: PokemonMove[] = details?.moves ?? [];
  const gameIndices: GameIndex[] = details?.game_indices ?? [];

  return {
    // États SWR
    error,
    isLoading,
    evolutionError,
    evolutionLoading,

    // Données brutes
    details,
    evolutionData,
    rawMoves,
    gameIndices,

    // Données dérivées
    pokemonName,
    pokemonId,
    pokemonTypes,
    primaryType,
    primaryTypeColor,
    pokemonStory,
    pokemonCategory,
    genderType: genderType as 'male' | 'female' | 'mixed' | 'genderless',
    pokemonHeight,
    pokemonWeight,
    pokemonAbilities,
    pokemonWeaknesses,
    hp: getStat('hp'),
    attack: getStat('attack'),
    defense: getStat('defense'),
    spAttack: getStat('special-attack'),
    spDefense: getStat('special-defense'),
    speed: getStat('speed'),
  };
};
