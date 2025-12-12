import React from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TeamPreview() {
  const router = useRouter();
  const { teamData } = useLocalSearchParams();
  
  // Parse data safely
  const team = teamData ? JSON.parse(teamData) : [];

  const buyStocks = team.filter(s => s.actionType === 'BUY');
  const sellStocks = team.filter(s => s.actionType === 'SELL');

  return (
    <View className="flex-1 bg-black">
      
      {/* Header */}
      <View className="h-14 bg-[#222] flex-row items-center px-4 border-b border-gray-800">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={30} color="white" />
        </TouchableOpacity>
        <Text className="text-white font-bold text-xl ml-4">Team Preview ({team.length}/11)</Text>
      </View>

      <ScrollView className="p-4">
        
        {/* BUY Section */}
        {buyStocks.length > 0 && (
            <View className="mb-6">
                <Text className="text-green-500 font-bold text-lg mb-2 border-l-4 border-green-500 pl-2">Stocks to BUY</Text>
                {buyStocks.map((stock, index) => (
                    <View key={index} className="flex-row items-center bg-[#111] p-3 mb-2 rounded-lg border border-[#333]">
                        <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain"/>
                        <View className="flex-1">
                            <Text className="text-white font-bold">{stock.name}</Text>
                            <Text className="text-gray-400 text-xs">{stock.price}</Text>
                        </View>
                        <View className="bg-green-900 px-3 py-1 rounded">
                            <Text className="text-green-400 font-bold text-xs">BUY</Text>
                        </View>
                    </View>
                ))}
            </View>
        )}

        {/* SELL Section */}
        {sellStocks.length > 0 && (
            <View className="mb-20">
                <Text className="text-red-500 font-bold text-lg mb-2 border-l-4 border-red-500 pl-2">Stocks to SELL</Text>
                {sellStocks.map((stock, index) => (
                    <View key={index} className="flex-row items-center bg-[#111] p-3 mb-2 rounded-lg border border-[#333]">
                        <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain"/>
                        <View className="flex-1">
                            <Text className="text-white font-bold">{stock.name}</Text>
                            <Text className="text-gray-400 text-xs">{stock.price}</Text>
                        </View>
                        <View className="bg-red-900 px-3 py-1 rounded">
                            <Text className="text-red-400 font-bold text-xs">SELL</Text>
                        </View>
                    </View>
                ))}
            </View>
        )}

        {team.length === 0 && (
            <View className="items-center justify-center mt-20">
                <Text className="text-gray-500 text-lg">No stocks selected yet.</Text>
            </View>
        )}

      </ScrollView>
    </View>
  );
}