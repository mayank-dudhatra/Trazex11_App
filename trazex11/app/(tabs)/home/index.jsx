import React from "react";
import { Image, Text, View, TouchableOpacity, Pressable, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import { Link } from "expo-router";



export default function Home() {

  const router = useRouter();
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-black ">

      {/* Top Bar of the App */}
      <View className="flex-row justify-between border-b-2 border-[#222] pb-3 items-center m-2">

        <View className="flex-row justify-between items-center">
          <Ionicons name="person-circle-outline" size={30} color="white" />
          <Image
            source={require("../../../assets/images/Trazex11-Logo.png")}
            className="w-28 h-8"
            resizeMode="contain" />
        </View>

        

        <View className="flex-row justify-between items-center gap-4">

        <TouchableOpacity onPress={() => router.push('/(tabs)/home/wallet')}>
        < View className="flex-row  items-center gap-1">
        <Ionicons name="wallet-outline" size={24} color="white" />
        <Text className="text-white  p-1 font-semibold">₹1,250</Text>
          {/* you can make this dynamic using state/props */}
        </View>  
        </TouchableOpacity>   

        <Ionicons name="notifications-outline" size={24} color="white" />
        </View>
       

      </View>

      <ScrollView>

               {/* Daily Card */}
      <View className="bg-black border-2 border-[#222222] rounded-lg m-3 shadow-md">

{/* Top NSE or BSE */}
<View className="flex-row justify-between items-center pl-2 pr-2 pt-2">
  <View className="flex-row justify-between items-center">
  <Image
    source={require("../../../assets/images/NSE-Logo.png")}
    className="w-6 h-6"
    resizeMode="contain"
  />

  <Text className="text-white text-lg font-bold">NSE</Text>
  </View>

  <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
<Text className="text-red-600 font-bold text-md pl-10">Daily</Text>
</View>
</View>
</View>

{/* Horizontal Line */}
<View className="w-full h-[1px] bg-[#222222] mt-1" />

{/* Top Row: Date and Ends At */}
<View className="flex-row justify-between gap-10 items-center mb-2 mt-3 pl-2 pr-2 pt-2">
  <View className="flex-row items-center space-x-2 gap-2">
    <Text className="text-white font-bold text-3xl">10 SEP</Text>
    <Text className="text-gray-400 font-semibold">Wed</Text>
  </View>


  <TouchableOpacity className="bg-[#3FD68C] px-4 py-2 rounded-md" onPress={() =>     router.push({
      pathname: "/(tabs)/home/datecontest",
      params: {
        type: "daily", // or "daily" or "monthly"
        startDate: "10 SEP",
        endDate: "2025-09-10",
        market: "NSE",
        remainingTime: "10m 15s",
      },
    })} >
    <Text className="text-white font-bold"   >GO &gt;&gt;</Text>
  </TouchableOpacity>

</View>

{/* Button and Status Row */}
<View className="flex-row  justify-between items-center mt-4 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
  {/* Joined Info */}
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="trophy-outline" size={18} color="gold" />
    <Text className="text-gray-400">29 Contest</Text>
  </View>


  {/* Status */}
  <Text className="text-gray-400">Status: Upcoming</Text>
</View>

      </View>


       {/* Weekly Card */}
      <View className="bg-black border-2 border-[#222222] rounded-lg m-3 shadow-md">

{/* Top NSE or BSE */}
<View className="flex-row justify-between items-center pl-2 pr-2 pt-2">
  <View className="flex-row justify-between items-center">
  <Image
    source={require("../../../assets/images/NSE-Logo.png")}
    className="w-6 h-6"
    resizeMode="contain"
  />

  <Text className="text-white text-lg font-bold">NSE</Text>
  </View>

  <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
<Text className="text-red-600 font-bold text-md pl-10">Weekly</Text>
</View>
</View>
</View>

{/* Horizontal Line */}
<View className="w-full h-[1px] bg-[#222222] mt-1" />

{/* Top Row: Date and Ends At */}
<View className="flex-row justify-between gap-10 items-center mb-2 mt-3 pl-2 pr-2 pt-2">
  <View className="flex-row items-center space-x-2 gap-2">
    <Text className="text-white font-bold text-3xl">15-19 SEP</Text>
    <Text className="text-gray-400 font-semibold">Week-2</Text>
  </View>


  <TouchableOpacity className="bg-[#3FD68C] px-4 py-2 rounded-md" onPress={() =>     router.push({
      pathname: "/(tabs)/home/datecontest",
      params: {
        type: "weekly", // or "daily" or "monthly"
        startDate: "15 SEP",
        endDate: "20 SEP",
        market: "NSE",
        remainingTime: "10m 15s",
      },
    })} >
    <Text className="text-white font-bold"   >GO &gt;&gt;</Text>
  </TouchableOpacity>

</View>

{/* Button and Status Row */}
<View className="flex-row  justify-between items-center mt-4 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
  {/* Joined Info */}
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="trophy-outline" size={18} color="gold" />
    <Text className="text-gray-400">29 Contest</Text>
  </View>


  {/* Status */}
  <Text className="text-gray-400">Status: Upcoming</Text>
</View>

      </View>

      {/* Monthly Card */}
      <View className="bg-black border-2 border-[#222222] rounded-lg m-3 shadow-md">

{/* Top NSE or BSE */}
<View className="flex-row justify-between items-center pl-2 pr-2 pt-2">
  <View className="flex-row justify-between items-center">
  <Image
    source={require("../../../assets/images/NSE-Logo.png")}
    className="w-6 h-6"
    resizeMode="contain"
  />

  <Text className="text-white text-lg font-bold">NSE</Text>
  </View>

  <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
<Text className="text-red-600 font-bold text-md pl-10">Monthly</Text>
</View>
</View>
</View>

{/* Horizontal Line */}
<View className="w-full h-[1px] bg-[#222222] mt-1" />

{/* Top Row: Date and Ends At */}
<View className="flex-row justify-between gap-10 items-center mb-2 mt-3 pl-2 pr-2 pt-2">
  <View className="flex-row items-center space-x-2 gap-2">
    <Text className="text-white font-bold text-3xl">01 - 31 OCT</Text>
    <Text className="text-gray-400 font-semibold"></Text>
  </View>


  <TouchableOpacity className="bg-[#3FD68C] px-4 py-2 rounded-md" onPress={() =>     router.push({
      pathname: "/(tabs)/home/datecontest",
      params: {
        type: "monthly", // or "daily" or "monthly"
        startDate: "OCTOBER 2025",
        endDate: "31 OCT",
        market: "NSE",
        remainingTime: "10m 15s",
      },
    })} >
    <Text className="text-white font-bold"   >GO &gt;&gt;</Text>
  </TouchableOpacity>

</View>

{/* Button and Status Row */}
<View className="flex-row  justify-between items-center mt-4 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
  {/* Joined Info */}
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="trophy-outline" size={18} color="gold" />
    <Text className="text-gray-400">29 Contest</Text>
  </View>


  {/* Status */}
  <Text className="text-gray-400">Status: Upcoming</Text>
</View>

      </View>

      
      </ScrollView>

    </View  >


  );
}




// import { View, Text, Button } from "react-native";
// import { useRouter } from "expo-router";

// export default function HomeScreen() {
//   const router = useRouter();

//   return (
//     <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//       <Text style={{ fontSize: 20, marginBottom: 20 }}>🏠 Home Screen</Text>

//       {/* 1️⃣ Go to Home Details (nested in Home stack) */}
//       <Button
//         title="Go to Home Details"
//         onPress={() => router.push("/(tabs)/home/first")}
//       />

//       <View style={{ height: 20 }} />

//       {/* 2️⃣ Go to Screener Tab (index screen) */}
//       <Button
//         title="Go to Screener"
//         onPress={() => router.push("/(tabs)/screener/")}
//       />

// <View style={{ height: 20 }} />

// <Button
//         title="Go to Screener Detail"
//         onPress={() => router.push("/(tabs)/screener/screenerdetail")}
//       />

//     </View>
//   );
// }

