import {create} from 'zustand';
import type { PokemonDetailsCache } from '../interfaces/pokemonInterfaces';


type PokemonStore = {
    cache: Record<number, PokemonDetailsCache>;
    setCache: (id: number, data: PokemonDetailsCache) => void;
    getCache: (id: number) => PokemonDetailsCache | undefined;
};

export const usePokemonStore = create<PokemonStore>((set, get) => ({
    setCache: (id, data) => set((state) => ({ cache: { ...state.cache, [id]: data } })),
    cache: {},

    getCache: (id) => get().cache[id]
}));
