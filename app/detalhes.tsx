import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Detalhes() {
  const { title, body } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
        {title}
      </Text>
      <Text style={{ fontSize: 16 }}>{body}</Text>
    </View>
  );
}
