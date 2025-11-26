import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Modal from "react-native-modal"; 

export default function ContestDetail() {
  const router = useRouter();
  const { id, name, prizePool, status } = useLocalSearchParams();
  const [activeTab, setActiveTab] = useState("Prize Pool");

  // Modal State
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedUserTeam, setSelectedUserTeam] = useState(null);

  // Dummy Data for Leaderboard
  const leaderboardData = [
    { id: 1, user: "AlphaTrader", team: "T1", points: 1250.5 },
    { id: 2, user: "BullishBoy", team: "T1", points: 1190.0 },
    { id: 3, user: "CryptoKing", team: "T1", points: 1150.2 },
    { id: 4, user: "BearMarket", team: "T1", points: 980.5 },
    { id: 5, user: "CryptoKing", team: "T2", points: 850.0 },
    { id: 6, user: "Newbie", team: "T1", points: 400.0 },
    { id: 7, user: "TraderJoe", team: "T1", points: 350.0 },
    { id: 8, user: "HodlGang", team: "T1", points: 320.0 },
    { id: 9, user: "MoonShot", team: "T1", points: 310.0 },
    { id: 10, user: "RiskTaker", team: "T1", points: 290.0 },
  ];

  // --- 11 Stocks Data (7 BUY, 4 SELL) ---
  const dummyTeamStocks = [
    // BUY SIDE
    { name: 'Adani Ports', logo: 'https://images.dhan.co/symbol/ADANIPORTS.png', type: 'BUY', points: 52.5 },
    { name: 'Asian Paints', logo: 'https://images.dhan.co/symbol/ASIANPAINT.png', type: 'BUY', points: 30.0 },
    { name: 'Apollo Hosp', logo: 'https://images.dhan.co/symbol/APOLLOHOSP.png', type: 'BUY', points: 12.5 },
    { name: 'TCS', logo: 'https://images.dhan.co/symbol/TCS.png', type: 'BUY', points: 60.0 },
    { name: 'Infosys', logo: 'https://images.dhan.co/symbol/INFY.png', type: 'BUY', points: 25.0 },
    { name: 'ICICI Bank', logo: 'https://images.dhan.co/symbol/ICICIBANK.png', type: 'BUY', points: 40.0 },
    { name: 'Wipro', logo: 'https://images.dhan.co/symbol/WIPRO.png', type: 'BUY', points: 18.0 },
    
    // SELL SIDE
    { name: 'Axis Bank', logo: 'https://images.dhan.co/symbol/AXISBANK.png', type: 'SELL', points: 45.0 },
    { name: 'Reliance', logo: 'https://images.dhan.co/symbol/RELIANCE.png', type: 'SELL', points: 80.0 },
    { name: 'HDFC Bank', logo: 'https://images.dhan.co/symbol/HDFCBANK.png', type: 'SELL', points: 35.0 },
    { name: 'Bharti Airtel', logo: 'https://images.dhan.co/symbol/BRITEL.png', type: 'SELL', points: 90.0 },
  ];

  // Filter stocks
  const buyStocks = dummyTeamStocks.filter(s => s.type === 'BUY');
  const sellStocks = dummyTeamStocks.filter(s => s.type === 'SELL');

  // Calculate Total Points
  const totalPoints = dummyTeamStocks.reduce((sum, stock) => sum + stock.points, 0);

  const openTeamModal = (userData) => {
    setSelectedUserTeam(userData);
    setModalVisible(true);
  };

  // Helper for Ranks
  const renderRank = (index) => {
    if (index === 0) return <Ionicons name="trophy" size={24} color="#FFD700" />;
    if (index === 1) return <Ionicons name="trophy" size={24} color="#C0C0C0" />;
    if (index === 2) return <Ionicons name="trophy" size={24} color="#CD7F32" />;
    return <Text className="text-white font-bold text-lg">#{index + 1}</Text>;
  };

  return (
    <View className="flex-1 bg-black">
      
      {/* Top Bar */}
      <View className="flex-row items-center p-3 border-b-2 border-[#222]">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        <Text className="text-white font-bold text-xl ml-4">Contest Details</Text>
      </View>

      {/* Main Page ScrollView */}
      <ScrollView 
        stickyHeaderIndices={[1]} 
        contentContainerStyle={{ paddingBottom: 100 }} // Bottom padding for main list
      >
        
        {/* 1. About Contest Section */}
        <View className="p-4">
          <View className="bg-[#111] border border-[#333] rounded-lg p-4">
            <Text className="text-gray-400 text-sm mb-1">Contest</Text>
            <Text className="text-white text-2xl font-bold mb-2">{name}</Text>
            
            <View className="flex-row justify-between items-center mt-2">
              <View>
                <Text className="text-gray-500 text-xs font-bold">PRIZE POOL</Text>
                <Text className="text-[#3FD68C] text-xl font-bold">{prizePool}</Text>
              </View>
              <View>
                 <Text className={`text-xs font-bold px-3 py-1 rounded border ${status === 'Live' ? 'border-red-900 text-red-500' : 'border-green-900 text-green-500'} self-start`}>
                    {status === 'Live' ? '● LIVE' : '● UPCOMING'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* 2. Tabs Section */}
        <View className="bg-black pb-2 pt-2">
          <View className="flex-row mx-4 bg-[#222] rounded-full p-1">
            <TouchableOpacity
              className={`flex-1 py-2 rounded-full items-center ${activeTab === "Prize Pool" ? "bg-[#3FD68C]" : "bg-transparent"}`}
              onPress={() => setActiveTab("Prize Pool")}
            >
              <Text className={`font-bold ${activeTab === "Prize Pool" ? "text-white" : "text-gray-400"}`}>Prize Pool</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 py-2 rounded-full items-center ${activeTab === "Leaderboard" ? "bg-[#3FD68C]" : "bg-transparent"}`}
              onPress={() => setActiveTab("Leaderboard")}
            >
              <Text className={`font-bold ${activeTab === "Leaderboard" ? "text-white" : "text-gray-400"}`}>Leaderboard</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Tab Content */}
        <View className="p-4">
          {activeTab === "Prize Pool" ? (
            <View className="bg-[#111] rounded-xl p-4 border border-[#222]">
              <View className="flex-row justify-between border-b border-[#333] pb-2 mb-2">
                <Text className="text-gray-400 font-bold">Rank</Text>
                <Text className="text-gray-400 font-bold">Prize</Text>
              </View>
              {[1, 2, 3, "4-10", "11-100", "101-500"].map((rank, index) => (
                <View key={index} className="flex-row justify-between py-3 border-b border-[#222]">
                  <Text className="text-white font-medium">#{rank}</Text>
                  <Text className="text-white font-medium">{index === 0 ? "₹10,000" : index === 1 ? "₹5,000" : "₹1,000"}</Text>
                </View>
              ))}
            </View>
          ) : (
            <View className="bg-[#111] rounded-xl p-4 border border-[#222]">
              {/* Header Row */}
              <View className="flex-row justify-between border-b border-[#333] pb-2 mb-2 items-center">
                {status === "Live" && <Text className="text-gray-400 font-bold w-10 text-center">#</Text>}
                <Text className="text-gray-400 font-bold flex-1 pl-2">User (Team)</Text>
                {status === "Live" && <Text className="text-gray-400 font-bold w-16 text-right">Pts</Text>}
                {status === "Live" && <Text className="text-gray-400 font-bold w-10 text-right">View</Text>}
                {status !== "Live" && <Text className="text-gray-400 font-bold text-right">Status</Text>}
              </View>

              {leaderboardData.map((item, index) => (
                <View key={item.id} className="flex-row justify-between items-center py-3 border-b border-[#222]">
                  {status === "Live" ? (
                    <>
                      <View className="w-10 items-center justify-center">{renderRank(index)}</View>
                      <View className="flex-1 flex-row items-center gap-2 pl-2">
                        <Ionicons name="person-circle" size={30} color="#ddd" />
                        <View>
                          <Text className="text-white font-bold text-sm">{item.user}</Text>
                          <View className="bg-[#222] self-start px-1.5 rounded mt-0.5 border border-[#333]">
                            <Text className="text-gray-400 text-[10px] font-bold">{item.team}</Text>
                          </View>
                        </View>
                      </View>
                      <Text className="text-white w-16 text-right font-semibold text-sm">{item.points || totalPoints}</Text>
                      <TouchableOpacity className="w-10 items-end" onPress={() => openTeamModal(item)}>
                        <Ionicons name="eye-outline" size={20} color="#3FD68C" />
                      </TouchableOpacity>
                    </>
                  ) : (
                    <>
                      <View className="flex-1 flex-row items-center gap-3">
                        <Ionicons name="person-circle" size={34} color="#555" />
                        <View>
                          <Text className="text-white font-bold text-md">{item.user}</Text>
                          <View className="bg-[#333] self-start px-2 py-0.5 rounded mt-1">
                            <Text className="text-gray-300 text-xs font-bold">{item.team}</Text>
                          </View>
                        </View>
                      </View>
                      <Text className="text-gray-500 italic text-sm">Joined</Text>
                    </>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* --- TEAM VIEW MODAL --- */}
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}
        onSwipeComplete={() => setModalVisible(false)}
        swipeDirection="down"
        propagateSwipe={true} // ✅ Allows scrolling inside modal
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View className="bg-[#111] h-[85%] w-full rounded-t-3xl flex-1 overflow-hidden">
          
          {/* Modal Header */}
          <View className="flex-row justify-between items-center p-4 border-b border-[#222] bg-[#111]">
            <View>
              <Text className="text-white text-xl font-bold">{selectedUserTeam?.user}'s Team ({selectedUserTeam?.team})</Text>
              <Text className="text-gray-400 text-sm">Total Points: <Text className="text-white font-bold">{selectedUserTeam?.points || totalPoints}</Text></Text>
            </View>
            <TouchableOpacity onPress={() => setModalVisible(false)} className="bg-[#333] p-2 rounded-full">
              <Ionicons name="close" size={24} color="white" />
            </TouchableOpacity>
          </View>

          {/* ✅ SCROLL FIX: Added flex: 1 and paddingBottom */}
          <ScrollView 
            style={{ flex: 1 }} 
            contentContainerStyle={{ padding: 16, paddingBottom: 150 }} 
            showsVerticalScrollIndicator={true}
          >
            
            {/* BUY SIDE */}
            <View className="mb-6">
              <View className="flex-row justify-between items-center mb-3 border-l-4 border-green-500 pl-2">
                <Text className="text-green-500 font-bold text-lg">Stocks to BUY ({buyStocks.length})</Text>
                <Text className="text-gray-400 text-xs font-semibold">POINTS</Text>
              </View>
              
              <View className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#222]">
                {buyStocks.map((stock, idx) => (
                  <View key={idx} className="flex-row items-center justify-between p-3 border-b border-[#222]">
                    <View className="flex-row items-center">
                        <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain" />
                        <Text className="text-white font-bold text-md">{stock.name}</Text>
                    </View>
                    <Text className="text-green-400 font-bold">+{stock.points}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* SELL SIDE */}
            <View>
              <View className="flex-row justify-between items-center mb-3 border-l-4 border-red-500 pl-2">
                <Text className="text-red-500 font-bold text-lg">Stocks to SELL ({sellStocks.length})</Text>
                <Text className="text-gray-400 text-xs font-semibold">POINTS</Text>
              </View>

              <View className="bg-[#1a1a1a] rounded-xl overflow-hidden border border-[#222]">
                {sellStocks.map((stock, idx) => (
                  <View key={idx} className="flex-row items-center justify-between p-3 border-b border-[#222]">
                    <View className="flex-row items-center">
                        <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain" />
                        <Text className="text-white font-bold text-md">{stock.name}</Text>
                    </View>
                    <Text className="text-green-400 font-bold">+{stock.points}</Text>
                  </View>
                ))}
              </View>
            </View>

          </ScrollView>
        </View>
      </Modal>

    </View>
  );
}