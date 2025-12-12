import { View, Text, TouchableOpacity, ScrollView, Image, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Modal from "react-native-modal";

export default function CaptainSelection() {
  const router = useRouter();
  // 1. Receive the team data
  const { teamData } = useLocalSearchParams();
  
  // 2. Parse the data (safely handle if undefined)
  const team = teamData ? JSON.parse(teamData) : [];

  const [selectedCaptain, setSelectedCaptain] = useState(null);
  const [selectedViceCaptain, setSelectedViceCaptain] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);

  // Validation before joining
  const handleJoinContest = () => {
    if (selectedCaptain === null || selectedViceCaptain === null) {
        Alert.alert("Selection Required", "Please select both a Captain and a Vice Captain.");
        return;
    }
    setModalVisible(true);
  };

  return (
    <View className="flex-1 bg-black">
      
      {/* Header */}
      <View className="h-14 mb-4 bg-[#3FD68C] flex-row items-center">
        <TouchableOpacity className="pr-4" onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={35} color="white" />
        </TouchableOpacity>
        <View className="flex-row items-center gap-24">
            <View>
                <Text className="text-white text-lg font-bold">5 JAN</Text>
                <Text className="text-white text-s font-medium">NSE</Text>
            </View>
            <Text className="text-red-500 text-lg font-bold">10m 15s</Text>
        </View>
      </View>

      {/* Instructions */}
      <View className="flex justify-center items-center gap-2 mb-4 px-4">
        <Text className="text-2xl font-bold text-white text-center">Choose Captain & VC</Text>
        <Text className="text-md font-semibold text-gray-400 text-center">
            C gets <Text className="text-white font-bold">2x</Text> points & VC gets <Text className="text-white font-bold">1.5x</Text> points
        </Text>
      </View>

      {/* List Header */}
      <View className="flex-row items-center justify-between bg-[#222] py-2 px-4 border-b border-gray-700">
           <Text className="text-sm font-bold text-gray-400">SELECTED STOCKS ({team.length})</Text>
           <View className="flex-row items-center gap-10 pr-2">
             <Text className="text-sm font-bold text-gray-400 text-center w-10">C</Text>
             <Text className="text-sm font-bold text-gray-400 text-center w-10">VC</Text>
           </View>
      </View>

      {/* Stocks List - Using PASSED DATA */}
      <ScrollView className="flex-1 mb-20">
        {team.map((stock, index) => (
          <View key={index} className="flex-row items-center justify-between p-3 border-b border-[#222]">
            {/* Stock Info */}
            <View className="flex-row items-center flex-1">
              <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain" />
              <View>
                <Text className="text-white text-md font-bold w-32" numberOfLines={1}>{stock.name}</Text>            
                <Text className="text-gray-400 text-xs font-semibold">
                    {stock.price} • <Text className={stock.actionType === 'BUY' ? "text-green-500" : "text-red-500"}>{stock.actionType}</Text>
                </Text>
              </View>
            </View>

            {/* Selection Buttons */}
            <View className="flex-row items-center gap-6">
                {/* Captain Button */}
                <TouchableOpacity
                    className={`w-10 h-10 border-2 rounded-full flex items-center justify-center ${
                    selectedCaptain === index ? 'bg-[#3FD68C] border-[#3FD68C]' : 'border-gray-600'
                    }`}
                    onPress={() => {
                        setSelectedCaptain(selectedCaptain === index ? null : index);
                        if (selectedViceCaptain === index) setSelectedViceCaptain(null);
                    }}
                >
                    <Text className={`font-extrabold text-lg ${selectedCaptain === index ? 'text-black' : 'text-gray-500'}`}>C</Text>
                </TouchableOpacity>

                {/* Vice Captain Button */}
                <TouchableOpacity
                    className={`w-10 h-10 border-2 rounded-full flex items-center justify-center ${
                    selectedViceCaptain === index ? 'bg-[#3FD68C] border-[#3FD68C]' : 'border-gray-600'
                    }`}
                    onPress={() => {
                        setSelectedViceCaptain(selectedViceCaptain === index ? null : index);
                        if (selectedCaptain === index) setSelectedCaptain(null);
                    }}
                >
                    <Text className={`font-extrabold text-lg ${selectedViceCaptain === index ? 'text-black' : 'text-gray-500'}`}>VC</Text>
                </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Next Button */}
      <View className="absolute bottom-0 left-0 right-0 p-4 bg-black border-t border-[#222] items-center">
        <TouchableOpacity 
            className={`rounded-full w-full h-12 flex-row gap-4 justify-center items-center ${selectedCaptain !== null && selectedViceCaptain !== null ? 'bg-[#3FD68C]' : 'bg-gray-700'}`} 
            onPress={handleJoinContest}
            disabled={selectedCaptain === null || selectedViceCaptain === null}
        >
            <Text className="text-white text-xl font-bold">JOIN CONTEST</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet Modal */}
      <Modal
        isVisible={isModalVisible}
        onBackdropPress={() => setModalVisible(false)}
        swipeDirection="down"
        onSwipeComplete={() => setModalVisible(false)}
        style={{ justifyContent: "flex-end", margin: 0 }}
      >
        <View className="bg-white rounded-t-3xl p-6">
          <Text className="text-black text-xl font-bold mb-2 text-center">Confirm Entry</Text>
          
          <View className="bg-gray-100 p-4 rounded-lg mb-4">
             <View className="flex-row justify-between mb-2">
                <Text className="text-gray-600">Total Winnings</Text>
                <Text className="text-black font-bold">₹5,00,000</Text>
             </View>
             <View className="flex-row justify-between">
                <Text className="text-gray-600">Entry Fee</Text>
                <Text className="text-green-600 font-bold">₹50</Text>
             </View>
          </View>

          <TouchableOpacity
            className="bg-[#3FD68C] rounded-full h-12 justify-center items-center shadow-lg"
            onPress={() => {
                setModalVisible(false); 
                setTimeout(() => {
                  router.push("/(tabs)/mycontest"); 
                }, 300);
              }}
            >
            <Text className="text-white font-bold text-lg">CONFIRM & JOIN</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </View>
  );
}