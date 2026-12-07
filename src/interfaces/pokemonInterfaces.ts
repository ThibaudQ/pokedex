export interface PokemonType {
  type: {
    name: string;
  };
}

export interface PokemonDetails {
    name: string;
    types: PokemonType[];
}

export interface PokemonCardProps {
    id: number;
}

export interface PokemonStat {
  stat: {
    name: string;
  };
  base_stat: number;
}

export interface PokemonAbility {
  ability: {
    name: string;
  };
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
  };
}

export interface Genus {
  genus: string;
  language: {
    name: string;
  };
}

export interface NamedApiResource {
  name: string;
  url: string;
}

export interface TypeApiResponse {
  damage_relations: {
    double_damage_from: NamedApiResource[];
    half_damage_from: NamedApiResource[];
    no_damage_from: NamedApiResource[];
  };
}

export interface MoveVersionGroupDetail {
  level_learned_at: number;
  move_learn_method: { name: string };
}

export interface PokemonMove {
  move: { name: string };
  version_group_details: MoveVersionGroupDetail[];
}

export interface GameIndex {
  game_index: number;
  version: {
    name: string;
  };
}

export interface PokemonDetailsCache {
  error: unknown;
  isLoading: boolean;
  evolutionError: unknown;
  evolutionLoading: boolean;
  details: unknown;
  evolutionData: unknown;
  rawMoves: PokemonMove[];
  gameIndices: GameIndex[];
  pokemonName: string;
  pokemonId: number | 'N/A';
  pokemonTypes: string[];
  primaryType: string | undefined;
  primaryTypeColor: string;
  pokemonStory: string;
  pokemonCategory: string;
  genderType: 'male' | 'female' | 'mixed' | 'genderless';
  pokemonHeight: string;
  pokemonWeight: string;
  pokemonAbilities: string;
  pokemonWeaknesses: string[];
  hp: number;
  attack: number;
  defense: number;
  spAttack: number;
  spDefense: number;
  speed: number;
}