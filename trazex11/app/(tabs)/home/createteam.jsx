import { View, Text, TouchableOpacity, ScrollView, Pressable, TextInput, Image,  } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


export default function Nested() {
    const router = useRouter();

    const totalSegments = 11;
    const filledSegments = 4;

    const stocks = [
        { name: 'Adani Ports', logo: 'https://images.dhan.co/symbol/ADANIPORTS.png', price: '$20.75', change: '1.20%' },
        { name: 'Asian Paints Ltd', logo: 'https://images.dhan.co/symbol/ASIANPAINT.png', price: '$124.50', change: '1.20%' },
        { name: 'Axis Bank Ltd', logo: 'https://images.dhan.co/symbol/AXISBANK.png', price: '$251.20', change: '1.20%' },
        { name: 'Apollo Hospitals', logo: 'https://images.dhan.co/symbol/APOLLOHOSP.png', price: '$2.36', change: '1.20%' },
        { name: 'Reliance Industries', logo: 'https://images.dhan.co/symbol/RELIANCE.png', price: '$223.50', change: '0.85%' },
        { name: 'Tata Consultancy Services', logo: 'https://images.dhan.co/symbol/TCS.png', price: '$34.80', change: '1.10%' },
        { name: 'Infosys Ltd', logo: 'https://images.dhan.co/symbol/INFY.png', price: '$18.45', change: '0.95%' },
        { name: 'HDFC Bank Ltd', logo: 'https://images.dhan.co/symbol/HDFCBANK.png', price: '$147.60', change: '1.05%' },
        { name: 'ICICI Bank Ltd', logo: 'https://images.dhan.co/symbol/ICICIBANK.png', price: '$67.25', change: '0.90%' },
        { name: 'Wipro Ltd', logo: 'https://images.dhan.co/symbol/WIPRO.png', price: '$5.15', change: '1.15%' },
        { name: 'Bharti Airtel Ltd', logo: 'https://images.dhan.co/symbol/BRITEL.png', price: '$12.50', change: '1.00%' },
        { name: 'Larsen & Toubro', logo: 'https://images.dhan.co/symbol/LT.png', price: '$85.75', change: '1.30%' },
        { name: 'Maruti Suzuki', logo: 'https://images.dhan.co/symbol/MARUTI.png', price: '$7.80', change: '0.90%' },
        { name: 'State Bank of India', logo: 'https://images.dhan.co/symbol/SBIN.png', price: '$50.25', change: '1.05%' },
        { name: 'HCL Technologies', logo: 'https://images.dhan.co/symbol/HCLTECH.png', price: '$10.60', change: '1.20%' },
        { name: 'Kotak Mahindra Bank', logo: 'https://images.dhan.co/symbol/KOTAKBANK.png', price: '$120.45', change: '0.95%' },
        { name: 'Tata Steel Ltd', logo: 'https://images.dhan.co/symbol/TATASTEEL.png', price: '$30.20', change: '1.10%' },
        { name: 'Sun Pharmaceutical', logo: 'https://images.dhan.co/symbol/SUNPHARMA.png', price: '$8.45', change: '0.85%' },
        { name: 'Tech Mahindra', logo: 'https://images.dhan.co/symbol/TECHM.png', price: '$11.20', change: '1.00%' },
        { name: 'Reliance Power', logo: 'https://images.dhan.co/symbol/REPOWER.png', price: '$1.80', change: '1.50%' },
        { name: 'Bajaj Finance', logo: 'https://images.dhan.co/symbol/BAJFINANCE.png', price: '$65.30', change: '0.90%' },
        { name: 'Nestle India', logo: 'https://images.dhan.co/symbol/NESTLEIND.png', price: '$220.50', change: '0.95%' },
        { name: 'Tata Motors', logo: 'https://images.dhan.co/symbol/TATAMOTORS.png', price: '$19.80', change: '1.15%' },
        { name: 'Oil & Natural Gas', logo: 'https://images.dhan.co/symbol/ONGC.png', price: '$13.25', change: '0.85%' },
        { name: 'Hindustan Unilever', logo: 'https://images.dhan.co/symbol/HINDUNILVR.png', price: '$66.75', change: '0.90%' },
        { name: 'ITC Ltd', logo: 'https://images.dhan.co/symbol/ITC.png', price: '$27.40', change: '0.95%' },
        { name: 'JSW Steel', logo: 'https://images.dhan.co/symbol/JSWSTEEL.png', price: '$40.50', change: '1.10%' },
        { name: 'Bajaj Auto', logo: 'https://images.dhan.co/symbol/BAJAJ-AUTO.png', price: '$8.75', change: '1.05%' },
        { name: 'UltraTech Cement', logo: 'https://images.dhan.co/symbol/ULTRACEMCO.png', price: '$90.30', change: '1.20%' },
        { name: 'Grasim Industries', logo: 'https://images.dhan.co/symbol/GRASIM.png', price: '$120.50', change: '1.00%' },
        { name: 'Power Grid Corporation', logo: 'https://images.dhan.co/symbol/POWERGRID.png', price: '$9.50', change: '0.85%' },
        { name: 'Bharat Petroleum', logo: 'https://images.dhan.co/symbol/BPCL.png', price: '$25.40', change: '1.15%' },
    ];
    

    return (
        <View className=" flex-1 bg-black">

            {/* Custom Header */}
            <View className="h-14 bg-[#3FD68C] flex-row items-center  ">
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

            {/* Buy and Sell Bar */}
            <View className="bg-gray-900 flex-col items-center justify-between   p-4">

                <View className="flex-row items-center justify-between   p-2">

                    {/* Team 1 */}
                    <View className="flex-row items-center">
                        <View className="bg-green-600 rounded-full w-12 h-12 flex items-center justify-center mr-2">
                            <Text className="text-white text-3xl font-bold">B</Text>
                        </View>
                        <Text className="text-gray-300 text-2xl font-semibold mr-2">BUY</Text>
                        <Text className="text-gray-300 text-5xl font-bold">0</Text>
                    </View>

                    {/* Score Separator */}
                    <Text className="text-gray-300 text-3xl font-bold mx-2">-</Text>

                    {/* Team 2 */}
                    <View className="flex-row  items-center ">
                        <Text className="text-gray-300 text-5xl font-bold mr-2">0</Text>
                        <Text className="text-gray-300 text-2xl font-semibold mr-2">SELL</Text>
                        <View className="bg-red-600 rounded-full w-12 h-12 flex items-center justify-center">
                            <Text className="text-white text-3xl font-bold">S</Text>
                        </View>
                    </View>

                </View>

                <View className="">


                    <View className="bg-gray-900  flex-row items-center justify-center gap-3 p-1 w-full">
                        {/* Progress Text and Bar */}
                        <View className="flex-row items-center justify-center gap-3">

                            <View className="flex-col items-center justify-center">
                                <Text className="text-gray-400 text-s font-semibold">Stocks</Text>
                                <Text className="text-white text-lg font-bold mr-1">
                                    {filledSegments}/{totalSegments}
                                </Text>
                            </View>

                            <View className="h-3 bg-gray-800 rounded-full overflow-hidden flex-row w-64">
                                {Array.from({ length: totalSegments }).map((_, index) => (
                                    <View
                                        key={index}
                                        className={`h-3  ${index < filledSegments ? 'bg-gray-100' : 'bg-gray-600'}`}
                                        style={{
                                            width: `${100 / totalSegments - 1}%`, // Slight reduction to account for margins
                                            marginHorizontal: 1.5, // Small gap between segments
                                        }}
                                    />
                                ))}
                            </View>

                        </View>

                        {/* Close Button */}
                        <TouchableOpacity className="bg-transparent ml-2">
                            <Ionicons name="close" size={24} color="gray" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            
            {/* Search Bar */}
           <View className="flex-row items-center bg-gray-800 gap-2  px-3 py-2">
      {/* Search Icon (optional) */}
      <Ionicons name="search" size={24} color="#9ca3af" />

      {/* Input Field */}
      <TextInput
        className="flex-1 ml-2 text-white"
        placeholder="Search Stocks..."
        placeholderTextColor="#9ca3af"
  
      />

<View className="flex-row items-center bg-gray-800 gap-4  py-2">


<Ionicons name="filter" size={24} color="#9ca3af" />
<Ionicons name="swap-vertical-outline" size={24} color="#9ca3af" />
</View>
           </View>

{/* Status Bar */}
           <View className="flex-row items-center justify-between bg-black p-6  rounded-lg ">
           <Text className="text-lg font-bold text-white ">STOCKS/PRICE</Text>
           <View className="flex-row items-center justify-center gap-16">
           <Text className="text-lg font-bold text-white ">Buy</Text>
           <Text className="text-lg font-bold text-white ">Sell</Text>
           </View>
           </View>

           {/* Stocks List */}
           <ScrollView>
           <View className="flex-1 ">
        {stocks.map((stock, index) => (
          <View key={index} className="flex-row items-center justify-between border-2 border-[#222222]  bg-black p-3 mb-2 rounded-lg shadow">
            <View className="flex-row items-center">
              <Image source={{ uri: stock.logo }} className="w-12 h-12 mr-2" />
              <View className="flex-col">
              <Text className="text-white text-lg font-bold">
               {stock.name.length > 15 ? `${stock.name.slice(0, 14)}...` : stock.name} </Text>            
              <Text className="text-white text-base font-semibold">{stock.price} <Text className="text-red-600 font-semibold">-{stock.change}</Text> </Text>
              </View>
            </View>
            
            <View className="flex-row">
              <TouchableOpacity className="border-2 border-[#cd2827]  rounded-full w-20 h-10 justify-center items-center mr-2">
                <Text className=" text-md text-[#cd2827] font-semibold">Sell</Text>
              </TouchableOpacity>
              <TouchableOpacity className="bg-black border-2 border-[#3FD68C]  rounded-full w-20 h-10 justify-center items-center">
                <Text className="text-[#3FD68C] text-semibold ">Buy</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
           </ScrollView>

           <View className="absolute bottom-2 left-0 right-0 flex-row justify-center gap-4">
    <TouchableOpacity className=" bg-gray-800 flex-row gap-4 rounded-full w-40 h-12 justify-center items-center" onPress={() => router.push("/(tabs)/home/preview")}>
      <Ionicons name="eye-outline" size={24} color="white" />
      <Text className="text-white text-xl font-bold">Preview</Text>
    </TouchableOpacity>
    <TouchableOpacity className="bg-[#3FD68C] rounded-full w-40 h-12 flex-row gap-4 justify-center items-center" onPress={() => router.push("/(tabs)/home/captain")}>
      <Text className="text-white text-xl font-bold">Next</Text>
      <Ionicons name="chevron-forward-outline" size={22} color="white" />
    </TouchableOpacity>
  </View>


        </View>
    );
}
