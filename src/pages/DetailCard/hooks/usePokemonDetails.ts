import { useEffect } from 'react';
import useSWR from 'swr';
import { fetcher, pokeApiUrls } from '../../../services/pokeApi';
import { getTypeColor } from '../../../utils/typeColors';
import { usePokemonStore } from '../../../store/pokemonStore';
import type {PokemonAbility, PokemonType, PokemonStat, FlavorTextEntry, Genus, TypeApiResponse, PokemonMove, GameIndex} from '../../../interfaces/pokemonInterfaces';

export const usePokemonDetails = (id: string) => {
  const { getCache, setCache } = usePokemonStore();
  const numericId = Number(id);
  const cached = getCache(numericId);

  const { data: details, error, isLoading } = useSWR(
    cached ? null : pokeApiUrls.pokemon(id),
    fetcher
  );
  const { data: speciesData } = useSWR(
    cached ? null : (details ? pokeApiUrls.species(details.id) : null),
    fetcher
  );
  const { data: evolutionData, error: evolutionError, isLoading: evolutionLoading } = useSWR(
    cached ? null : (speciesData?.evolution_chain?.url ?? null),
    fetcher
  );
  const primaryType = details?.types?.[0]?.type.name;
  const { data: weaknessData } = useSWR<TypeApiResponse>(
    cached ? null : (primaryType ? pokeApiUrls.type(primaryType) : null),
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

  useEffect(() => {
    if (!cached && details && speciesData && evolutionData && weaknessData) {
      setCache(numericId, {
        error,
        isLoading: false,
        evolutionError,
        evolutionLoading: false,
        details,
        evolutionData,
        rawMoves,
        gameIndices,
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
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [details, speciesData, evolutionData, weaknessData]);

  if (cached) return cached;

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
