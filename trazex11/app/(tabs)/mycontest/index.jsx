import React from "react";
import { Text, View, TouchableOpacity, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function MyContest() {
    const router = useRouter();

    const [activeTab, setActiveTab] = useState('Upcoming');


    const [expandedCard, setExpandedCard] = useState(null);




  const contests = [
    {
      id: 1,
      name: "NIFTY 50 (05 Stocks)",
      status: "Upcoming",
      teams: [
        {
          id: 1,
          captain: { name: "Adani Port", img: "https://images.dhan.co/symbol/ADANIPORTS.png" },
          viceCaptain: { name: "Tata Steel", img: "https://images.dhan.co/symbol/TATASTEEL.png" },
        },
        {
          id: 2,
          captain: { name: "Infosys", img: "https://images.dhan.co/symbol/INFY.png" },
          viceCaptain: { name: "HDFC Bank", img: "https://images.dhan.co/symbol/HDFCBANK.png" },
        },
      ],
    },
    {
      id: 2,
      name: "BANK NIFTY (05 Stocks)",
      status: "Live",
      teams: [
        {
          id: 1,
          captain: { name: "ICICI Bank", img: "https://images.dhan.co/symbol/ICICIBANK.png" },
          viceCaptain: { name: "Axis Bank", img: "https://images.dhan.co/symbol/AXISBANK.png" },
        },
      ],
    },
    {
      id: 3,
      name: "Sensex 30",
      status: "Completed",
      teams: [
        {
          id: 1,
          captain: { name: "Reliance", img: "https://images.dhan.co/symbol/RELIANCE.png" },
          viceCaptain: { name: "ONGC", img: "https://images.dhan.co/symbol/ONGC.png" },
        },
      ],
    },
    {
      id: 4,
      name: "Sensex 30",
      status: "Upcoming",
      teams: [
        {
          id: 1,
          captain: { name: "Reliance", img: "https://images.dhan.co/symbol/RELIANCE.png" },
          viceCaptain: { name: "ONGC", img: "https://images.dhan.co/symbol/ONGC.png" },
        },
      ],
    },
  ];

  const filteredContests = contests.filter((c) => c.status === activeTab);

  

  return (
     <View className="flex-1 bg-black">

          <View className="flex-row justify-between border-b-2 border-[#222] pb-3 align-center m-2">

          <View className="flex-row justify-between items-center gap-2">
           <Ionicons name="person-circle-outline" size={30} color="white" />
          <View>
           <Text  className="text-white font-extrabold text-2xl">My Contest</Text>
          </View>
           </View>

          <View className="flex-row justify-between items-center gap-4">
           <View className="flex-row items-center gap-1">
            <Ionicons name="wallet-outline" size={24} color="white" />
             <Text className="text-white font-semibold">₹1,250</Text>
{/* you can make this dynamic using state/props */}
           </View>
           <Ionicons name="notifications-outline" size={24} color="white" />
           </View>

           </View>

      <View className="flex-row justify-around bg-[#111] py-3">
        {["Upcoming", "Live", "Completed"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full ${
              activeTab === tab ? "bg-[#3FD68C]" : "bg-[#222]"
            }`}
          >
            <Text
              className={`font-bold ${
                activeTab === tab ? "text-black" : "text-white"
              }`}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>






<ScrollView>


{filteredContests .map((contest, index) => (
  <View
    key={contest.id}
    className="bg-black border-2 border-[#222222] rounded-xl mt-5 shadow-md mx-4"
  >
    {/* Header */}
    <View className="flex-row items-center justify-between p-3">
      <Text className="text-lg font-bold text-white">{contest.name}</Text>
      {contest.status === "Upcoming" ? (
    <TouchableOpacity
      className="bg-[#3FD68C] px-4 py-2 rounded-md"
      onPress={() => router.push("/(tabs)/home/createteam")}
    >
      <Text className="text-white text-center font-bold">JOIN NOW</Text>
    </TouchableOpacity>
  ) : contest.status === "Live" ? (
    <View className="px-4 py-2 rounded-md text-red-500">
      <Text className="text-red-500  font-bold">LIVE</Text>
    </View>
  ) : (
    <View className="px-4 py-2 rounded-md bg-gray-500">
      <Text className="text-white font-bold">COMPLETED</Text>
    </View>
  )}
    </View>

    <View className="w-full h-[2px] bg-[#222222]" />

      {/* Price Pool, Spots, Entry */}
  <View className="flex-row items-center justify-between  p-4">
    <View className="items-start flex gap-2 ">
      <Text className="text-s font-semibold text-gray-400">Price Pool</Text>
      <Text className="text-xl font-bold text-white">5,00,000</Text>
    </View>
    <View className="items-start flex gap-2">
      <Text className="text-s font-semibold text-gray-400">Spots</Text>
      <Text className="text-xl font-bold text-white">2000</Text>
    </View>
    <View className="items-start flex gap-2 ">
      <Text className="text-s font-semibold text-gray-400">Entry</Text>
      <Text className="text-xl font-bold text-white">50</Text>
    </View>
  </View>

  {/* Extra Info */}

  <View className="flex-row justify-between items-center bg-[#202824] p-2  ">
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="medal-outline" size={16} color="gray" />
    <Text className="text-gray-400 text-[12px]">Rank ₹11927.0</Text>
  </View>
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="trophy-outline" size={16} color="gray" />
    <Text className="text-gray-400 text-[12px]">54.55%</Text>
  </View>
  <View className="flex-row items-center space-x-1 gap-2">
    <Ionicons name="people-outline" size={16} color="gray" />
    <Text className="text-gray-400 text-[12px]">Upto 1 Squad</Text>
  </View>
</View>

    {/* Toggle */}
    <TouchableOpacity
      className="bg-green-100 rounded-b-xl px-3 py-2 flex-row items-center justify-between"
      onPress={() =>
        setExpandedCard(expandedCard === index ? null : index)
      }
    >
      <Text className="text-md font-bold text-black">
        Joined with {contest.teams.length} Teams
      </Text>
      <Ionicons
        name={expandedCard === index ? "chevron-up" : "chevron-down"}
        size={24}
        color="black"
      />
    </TouchableOpacity>

    {/* Dropdown Teams */}
    {expandedCard === index && (
      <View className="bg-[#111] px-3 py-2 space-y-3 rounded-b-xl">
        {contest.teams.map((team) => (
          <View
            key={team.id}
            className="border border-[#333] mt-2 rounded-lg"
          >
            <View className="flex-row items-center justify-between pr-2 pl-2 pt-2">
              <View className="bg-gray-500 rounded-md px-2 py-1">
                <Text className="text-white text-md font-bold">
                  T{team.id}
                </Text>
              </View>

              <View className="flex-row gap-4 items-center ">
                <Ionicons name="pencil" size={18} color="gray" />
                <Ionicons name="eye-outline" size={20} color="gray" />
              </View>
            </View>

            <View className="p-3 mt-2 flex-row items-center justify-between">
              {/* Captain */}
              <View className="flex-row gap-2 items-center">
                <Image
                  source={{ uri: team.captain.img }}
                  className="w-12 h-12 rounded-full"
                />
                <View>
                  <Text className="text-md text-gray-400">C</Text>
                  <Text className="text-md text-white">
                    {team.captain.name}
                  </Text>
                </View>
              </View>

              {/* Vice Captain */}
              <View className="flex-row gap-2 items-center">
                <Image
                  source={{ uri: team.viceCaptain.img }}
                  className="w-12 h-12 rounded-full"
                />
                <View>
                  <Text className="text-md text-gray-400">VC</Text>
                  <Text className="text-md text-white">
                    {team.viceCaptain.name}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    )}
  </View>
))}





    
    </ScrollView>

     </View>
  );
}

