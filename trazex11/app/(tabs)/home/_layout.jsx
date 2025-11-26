import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="first" options={{ title: "First" }} />
      <Stack.Screen name="createteam" options={{ title: "CreateTeam" }} />
      <Stack.Screen name="datecontest" options={{ title: "DateContest" }} />
      <Stack.Screen name="captain" options={{ title: "Captain" }} />

      {/* <Stack.Screen name="details" options={{ title: "Details" }} />
      <Stack.Screen name="profile" options={{ title: "Profile" }} /> */}
    </Stack>
  );
}
