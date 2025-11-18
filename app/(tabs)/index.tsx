import axios from "axios";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, TouchableOpacity, View } from "react-native";

export default function Page() {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const resposta = await axios.get("https://jsonplaceholder.typicode.com/posts");
        setDados(resposta.data);
        setErro(null);
      } catch (e) {
        setErro("falha ao carregar dado");
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, []);

  if (carregando) return <ActivityIndicator size="large" style={{ marginTop: 50 }} />;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {erro && <Text style={{ color: "red", marginBottom: 15 }}>{erro}</Text>}

      <FlatList
        data={dados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: "/detalhes",
              params: item, 
            }}
            asChild
          >
            <TouchableOpacity
              style={{
                padding: 15,
                backgroundColor: "#eee",
                marginBottom: 10,
                borderRadius: 8,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />
    </View>
  );
}
