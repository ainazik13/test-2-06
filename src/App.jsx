import { Layout, Menu } from "antd";
import { useState } from "react";
import PokemonList from "./components/PokemonList.jsx";
import BattleArena from "./components/Arena.jsx";

const { Header, Content } = Layout;

export default function App() {
    const [current, setCurrent] = useState("list");

    return (
        <Layout style={{ minHeight: "100vh" }}>
            <Header>
                <Menu
                    theme="dark"
                    mode="horizontal"
                    selectedKeys={[current]}
                    onClick={(e) => setCurrent(e.key)}
                    items={[
                        { key: "list", label: "Покемоны" },
                        { key: "arena", label: "Боевая арена" },
                    ]}
                />
            </Header>
            <Content style={{ padding: 20 }}>
                {current === "list" && <PokemonList />}
                {current === "arena" && <BattleArena />}
            </Content>
        </Layout>
    );
}