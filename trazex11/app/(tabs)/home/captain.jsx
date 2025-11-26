import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import Modal from "react-native-modal";



export default function Nested() {
  const router = useRouter();

  const [selectedCaptain, setSelectedCaptain] = useState(null);
  const [selectedViceCaptain, setSelectedViceCaptain] = useState(null);
  const [isModalVisible, setModalVisible] = useState(false);



  const stocks = [
    { name: 'Adani Ports', logo: 'https://images.dhan.co/symbol/ADANIPORTS.png', price: '$20.75', action: 'BUY' },
    { name: 'Asian Paints Ltd', logo: 'https://images.dhan.co/symbol/ASIANPAINT.png', price: '$124.50', action: 'BUY' },
    { name: 'Axis Bank Ltd', logo: 'https://images.dhan.co/symbol/AXISBANK.png', price: '$251.20', action: 'SELL' },
    { name: 'Apollo Hospitals', logo: 'https://images.dhan.co/symbol/APOLLOHOSP.png', price: '$2.36', action: 'BUY' },
    { name: 'Reliance Industries', logo: 'https://images.dhan.co/symbol/RELIANCE.png', price: '$223.50', action: 'SELL' },
    { name: 'Tata Consultancy Services', logo: 'https://images.dhan.co/symbol/TCS.png', price: '$34.80', action: 'BUY' },
    { name: 'Infosys Ltd', logo: 'https://images.dhan.co/symbol/INFY.png', price: '$18.45', action: 'BUY' },
    { name: 'HDFC Bank Ltd', logo: 'https://images.dhan.co/symbol/HDFCBANK.png', price: '$147.60', action: 'SELL' },
    { name: 'ICICI Bank Ltd', logo: 'https://images.dhan.co/symbol/ICICIBANK.png', price: '$67.25', action: 'BUY' },
    { name: 'Wipro Ltd', logo: 'https://images.dhan.co/symbol/WIPRO.png', price: '$5.15', action: 'BUY' },
    { name: 'Bharti Airtel Ltd', logo: 'https://images.dhan.co/symbol/BRITEL.png', price: '$12.50', action: 'SELL' },
    { name: 'Larsen & Toubro', logo: 'https://images.dhan.co/symbol/LT.png', price: '$85.75', action: 'BUY' },
    { name: 'Maruti Suzuki', logo: 'https://images.dhan.co/symbol/MARUTI.png', price: '$7.80', action: 'SELL' },
    { name: 'State Bank of India', logo: 'https://images.dhan.co/symbol/SBIN.png', price: '$50.25', action: 'BUY' },
    { name: 'HCL Technologies', logo: 'https://images.dhan.co/symbol/HCLTECH.png', price: '$10.60', action: 'SELL' },
  ];
  

  return (
    <View className="flex-1 bg-black">
              
                    <View className="h-14 mb-8 bg-[#3FD68C] flex-row items-center  ">
                <TouchableOpacity className="pr-4" onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={35} color="white" />
                </TouchableOpacity>
                <View className="flex-row items-center gap-56 ">
                    <View className="flex">
                        <Text className="text-white text-lg font-bold">5 JAN</Text>
                        <Text className="text-white text-s font-medium">NSE</Text>
                    </View>
                    <Text className="text-red-500 text-lg font-bold">10m 15s</Text>
                </View>
            </View>

      <View className="flex justify-center items-center gap-2 mb-8">
        <Text className="text-2xl font-bold text-white">Choose your Captain & Vice Captain</Text>
        <Text className="text-lg font-semibold text-gray-500">C gets 2x points & VC gets 1.5x points</Text>
      </View>

      {/* Status Bar */}
      <View className="flex-row items-center justify-between  bg-black   rounded-lg ">
           <Text className="text-lg font-bold text-white pl-5">STOCKS/PRICE</Text>
           <View className="flex-row items-center justify-center pr-5 gap-16">
           <Text className="text-lg font-bold text-white ">C</Text>
           <Text className="text-lg font-bold text-white ">VC</Text>
           </View>
           </View>



      {/* Stocks List */}
      <ScrollView className="">
        {stocks.map((stock, index) => (
          <View key={index} className="flex-row items-center justify-between p-4  border-b border-gray-200">
            <View className="flex-row items-center">
              <Image source={{ uri: stock.logo }} className="w-12 h-12 mr-2" />
              <View className="flex-col">
              <Text className="text-white text-lg font-bold">
               {stock.name.length > 15 ? `${stock.name.slice(0, 14)}...` : stock.name} </Text>            
              <Text className="text-white text-base font-semibold">{stock.price} • {stock.action} </Text>
              </View>
            </View>


            <View className="flex-row items-center gap-4">
  <TouchableOpacity
    className={`w-12 h-12 border-2 rounded-full flex items-center justify-center ${
      selectedCaptain === index ? 'bg-[#3FD68C] border-[#3FD68C]' : 'border-[#222222]'
    }`}
    onPress={() => {
      setSelectedCaptain(selectedCaptain === index ? null : index);
      if (selectedViceCaptain === index) setSelectedViceCaptain(null); // Clear VC if selected as C
    }}
  >
    <Text className="text-white font-extrabold text-2xl">C</Text>
  </TouchableOpacity>

  <TouchableOpacity
    className={`w-12 h-12 border-2 rounded-full flex items-center justify-center ${
      selectedViceCaptain === index ? 'bg-[#cd2827] border-[#cd2827]' : 'border-[#222222]'
    }`}
    onPress={() => {
      setSelectedViceCaptain(selectedViceCaptain === index ? null : index);
      if (selectedCaptain === index) setSelectedCaptain(null); // Clear C if selected as VC
    }}
  >
    <Text className="text-white font-extrabold text-2xl">VC</Text>
  </TouchableOpacity>
</View>



          </View>
        ))}
      </ScrollView>

      {/* Next Button */}
      <View className="absolute bottom-2 left-0 right-0 flex-row justify-center gap-4">
    <TouchableOpacity className="bg-[#3FD68C] rounded-full w-48 h-12 flex-row gap-4 justify-center items-center" onPress={() => setModalVisible(true)}>
      <Text className="text-white text-xl font-bold">Next</Text>
      <Ionicons name="chevron-forward-outline" size={22} color="white" />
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
        <View className="bg-white rounded-t-3xl p-4">
          <Text className="text-black text-lg font-bold mb-2">Confirmation Entry</Text>
          <Text className="text-gray-700 mb-4">Price Pool: $5,000,000</Text>
          <Text className="text-gray-700 mb-4">Entry Fee: $50</Text>

          <TouchableOpacity
            className="bg-[#3FD68C] rounded-full h-12 justify-center items-center"
            onPress={() => {
                setModalVisible(false); // close modal first

                // Use a small delay to ensure modal has closed
                setTimeout(() => {
                  router.push("/(tabs)/mycontest"); 
                }, 100);
              }}
            >
            <Text className="text-white font-bold text-lg" >JOIN CONTEST</Text>
          </TouchableOpacity>
        </View>
      </Modal>

    </View>
  );
}