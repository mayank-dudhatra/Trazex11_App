import { Stack } from "expo-router";

export default function ContestLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Contest" }} />
      <Stack.Screen name="screenerdetail" options={{ title: "Screener Detail" }} />

    </Stack>
  );
}
