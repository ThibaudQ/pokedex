import {create} from 'zustand';


type PokemonStore = {
    cache: Record<number, unknown>;
    setCache: (id: number, data: unknown) => void;
    getCache: (id: number) => unknown;
};

export const usePokemonStore = create<PokemonStore>((set, get) => ({
    setCache: (id, data) => set((state) => ({ cache: { ...state.cache, [id]: data } })),
    cache: {},

    getCache: (id) => get().cache[id]
}));