import { create } from "zustand";

export const usePokemonStore = create((set) => ({
    caughtPokemons: [],

    catchPokemon: (pokemon) =>
        set((state) => {
            if (state.caughtPokemons.find((p) => p.id === pokemon.id)) return state;
            return { caughtPokemons: [...state.caughtPokemons, pokemon] };
        }),

    releasePokemon: (id) =>
        set((state) => ({
            caughtPokemons: state.caughtPokemons.filter((p) => p.id !== id),
        })),
}));