import axios from "axios";

const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const fetchPokemons = async ({ pageParam = 0 }) => {
    const limit = 20;
    const offset = pageParam * limit;
    const res = await axios.get(`${API_URL}?limit=${limit}&offset=${offset}`);
    return { results: res.data.results, nextPage: pageParam + 1, hasNextPage: !!res.data.next };
};

export const fetchPokemonByName = async (name) => {
    const res = await axios.get(`${API_URL}/${name}`);
    return res.data;
};