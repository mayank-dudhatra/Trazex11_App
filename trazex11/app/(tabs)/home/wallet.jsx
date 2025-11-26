import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function ScreenerDetail() {
  const router = useRouter();

  return (
<View>
    <Text classname =" text-white text-3xl font-bold">Wallet</Text>
</View>
  );
}
