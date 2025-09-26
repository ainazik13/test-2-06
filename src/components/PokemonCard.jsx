import { Card, Button, Spin } from "antd";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonByName } from "../api/pokeApi.js";
import { usePokemonStore } from "../store/usePokemonStore.js";

export default function PokemonCard({ name }) {
    const { data, isLoading } = useQuery({
        queryKey: ["pokemon", name],
        queryFn: () => fetchPokemonByName(name),
    });

    const { catchPokemon, releasePokemon, caughtPokemons } = usePokemonStore();
    const isCaught = caughtPokemons.some((p) => p.id === data?.id);

    if (isLoading) return <Spin />;

    return (
        <Card
            title={data.name}
            cover={<img alt={data.name} src={data.sprites.front_default} />}
        >
            <p>Вес: {data.weight}</p>
            <p>Рост: {data.height}</p>
            {isCaught ? (
                <Button danger onClick={() => releasePokemon(data.id)}>
                    Отпустить
                </Button>
            ) : (
                <Button type="primary" onClick={() => catchPokemon(data)}>
                    Поймать
                </Button>
            )}
        </Card>
    );
}