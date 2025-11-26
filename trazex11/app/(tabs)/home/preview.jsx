import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function HomeDetails() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>📄 Preview Details</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}
