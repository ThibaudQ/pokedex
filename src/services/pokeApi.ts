const BASE = 'https://pokeapi.co/api/v2';

export { fetcher } from './fetcher';

export const pokeApiUrls = {
  pokemonList: (limit: number) => `${BASE}/pokemon?limit=${limit}`,
  pokemon: (id: number | string) => `${BASE}/pokemon/${id}`,
  species: (id: number | string) => `${BASE}/pokemon-species/${id}`,
  type: (name: string) => `${BASE}/type/${name}`,
};
