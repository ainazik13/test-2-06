import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPokemons } from "../api/pokeApi.js";
import { List, Button, Spin } from "antd";
import PokemonCard from "./PokemonCard.jsx";

export default function PokemonList() {
    const {
        data,
        isLoading,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useInfiniteQuery({
        queryKey: ["pokemons"],
        queryFn: fetchPokemons,
        getNextPageParam: (lastPage) => (lastPage.hasNextPage ? lastPage.nextPage : undefined),
    });

    if (isLoading) return <Spin />;
    if (error) return <p>Ошибка загрузки</p>;

    return (
        <div>
            <List
                grid={{ gutter: 16, column: 4 }}
                dataSource={data.pages.flatMap((page) => page.results)}
                renderItem={(pokemon) => (
                    <List.Item>
                        <PokemonCard name={pokemon.name} />
                    </List.Item>
                )}
            />
            <div style={{ textAlign: "center", marginTop: 20 }}>
                <Button onClick={() => fetchNextPage()} disabled={!hasNextPage} loading={isFetchingNextPage}>
                    Загрузить ещё
                </Button>
            </div>
        </div>
    );
}