import { Select, Card } from "antd";
import { usePokemonStore } from "../store/usePokemonStore.js";
import { useState } from "react";

export default function BattleArena() {
    const { caughtPokemons } = usePokemonStore();
    const [first, setFirst] = useState(null);
    const [second, setSecond] = useState(null);

    const firstPokemon = caughtPokemons.find((p) => p.id === first);
    const secondPokemon = caughtPokemons.find((p) => p.id === second);

    const getWinner = () => {
        if (!firstPokemon || !secondPokemon) return null;
        const powerA = firstPokemon.height + firstPokemon.weight;
        const powerB = secondPokemon.height + secondPokemon.weight;
        if (powerA > powerB) return firstPokemon;
        if (powerB > powerA) return secondPokemon;
        return null;
    };

    const winner = getWinner();

    return (
        <div>
            <h2>Боевая арена</h2>
            <Select
                style={{ width: 200, marginRight: 20 }}
                placeholder="Выбери покемона"
                onChange={(val) => setFirst(val)}
                options={caughtPokemons.map((p) => ({ value: p.id, label: p.name }))}
            />
            <Select
                style={{ width: 200 }}
                placeholder="Выбери покемона"
                onChange={(val) => setSecond(val)}
                options={caughtPokemons.map((p) => ({ value: p.id, label: p.name }))}
            />

            {winner && (
                <Card style={{ marginTop: 20 }}>
                    Победитель: {winner.name}
                </Card>
            )}
        </div>
    );
}