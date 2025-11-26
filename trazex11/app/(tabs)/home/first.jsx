import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function HomeDetails() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>📄 Home Details</Text>
      <Button title="Go Back" onPress={() => router.back()} />



      <ScrollView>

{/* Date Wise Content Cards */}
<View className="bg-black rounded-lg border border-[#222222] shadow-md m-3 ">

  <View className="flex-row bg-black rounded-tl-lg rounded-tr-lg border-b border-[#222222] justify-between items-center ">
    <Text className="text-gray-300 font-semibold p-2 text-lg">
      NIFTY 50 (05 Stocks)
    </Text>

    <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
  transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
  <Text className="text-red-600 font-bold text-md pl-10">10m 05s</Text>
</View>
</View>

  </View>

  {/* Prize Pool + Entry Fee */}
  <View className="flex-row justify-between items-center pl-2 pr-2 pt-2 ">

    {/* Prize Pool */}
    <View className="flex-row items-center gap-3">
      <Text className="text-3xl font-bold text-white">₹99,391.6</Text>
      <Text className="text-gray-500 text-[13px] font-semibold">PRIZE POOL</Text>
    </View>

    {/* Entry Fee */}
    <View className="bg-[#3FD68C26] px-3 py-1 rounded-md items-center">
      <Text className="text-white font-semibold">ENTRY FEES</Text>
      <Text className="text-green-600 text-md font-extrabold">₹49</Text>
    </View>
  </View>

  {/* Progress Bar + Spots + Join Button */}
  <View className="mt-3 flex-row justify-between items-center pl-2 pr-2 pt-2">
    <View className="w-2/3">
      <View className="flex-row justify-between items-center">
        <Text className="text-gray-400 text-sm">0%</Text>
        <Text className="text-gray-400 text-sm">2196 / 2200 SPOTS</Text>
      </View>
      <View className="w-full h-1 bg-gray-200 rounded-full mt-1">
        <View className="w-[98%] h-1 bg-[#3FD68C] rounded-full" />
      </View>
    </View>
    <TouchableOpacity
  className="bg-[#3FD68C] px-4 py-2 rounded-md"
  
  onPress={() => router.push("/(tabs)/home/createteam")}
>
  <Text className="text-white text-center font-bold">JOIN NOW</Text>
</TouchableOpacity>
  </View>

  {/* Bottom Info Row */}
  <View className="flex-row justify-between items-center mt-3 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="medal-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Rank ₹11927.0</Text>
    </View>
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="trophy-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Winner 54.55%</Text>
    </View>
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="people-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Upto 1 Squad</Text>
    </View>
  </View>

</View>

{/* Date Wise Content Cards */}
<View className="bg-black rounded-lg border border-[#222222] shadow-md m-3 ">

<View className="flex-row bg-black rounded-tl-lg rounded-tr-lg border-b border-[#222222] justify-between items-center ">
<Text className="text-gray-300 font-semibold p-2 text-lg">
NIFTY 50 (05 Stocks)
</Text>

<View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
<Text className="text-red-600 font-bold text-md pl-10">10m 05s</Text>
</View>
</View>

</View>

{/* Prize Pool + Entry Fee */}
<View className="flex-row justify-between items-center pl-2 pr-2 pt-2 ">

{/* Prize Pool */}
<View className="flex-row items-center gap-3">
<Text className="text-3xl font-bold text-white">₹99,391.6</Text>
<Text className="text-gray-500 text-[13px] font-semibold">PRIZE POOL</Text>
</View>

{/* Entry Fee */}
<View className="bg-[#3FD68C26] px-3 py-1 rounded-md items-center">
<Text className="text-white font-semibold">ENTRY FEES</Text>
<Text className="text-green-600 text-md font-extrabold">₹49</Text>
</View>
</View>

{/* Progress Bar + Spots + Join Button */}
<View className="mt-3 flex-row justify-between items-center pl-2 pr-2 pt-2">
<View className="w-2/3">
<View className="flex-row justify-between items-center">
<Text className="text-gray-400 text-sm">0%</Text>
<Text className="text-gray-400 text-sm">2196 / 2200 SPOTS</Text>
</View>
<View className="w-full h-1 bg-gray-200 rounded-full mt-1">
<View className="w-[98%] h-1 bg-[#3FD68C] rounded-full" />
</View>
</View>
<TouchableOpacity
className="bg-[#3FD68C] px-4 py-2 rounded-md"

onPress={() => router.push("/(tabs)/home/createteam")}
>
<Text className="text-white text-center font-bold">JOIN NOW</Text>
</TouchableOpacity>
</View>

{/* Bottom Info Row */}
<View className="flex-row justify-between items-center mt-3 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
<View className="flex-row items-center space-x-1 gap-2">
<Ionicons name="medal-outline" size={16} color="gray" />
<Text className="text-gray-400 text-[12px]">Rank ₹11927.0</Text>
</View>
<View className="flex-row items-center space-x-1 gap-2">
<Ionicons name="trophy-outline" size={16} color="gray" />
<Text className="text-gray-400 text-[12px]">Winner 54.55%</Text>
</View>
<View className="flex-row items-center space-x-1 gap-2">
<Ionicons name="people-outline" size={16} color="gray" />
<Text className="text-gray-400 text-[12px]">Upto 1 Squad</Text>
</View>
</View>

</View>

{/* Date Wise Content Cards */}
<View className="bg-black rounded-lg border border-[#222222] shadow-md m-3 ">

  <View className="flex-row bg-black rounded-tl-lg rounded-tr-lg border-b border-[#222222] justify-between items-center ">
    <Text className="text-gray-300 font-semibold p-2 text-lg">
      NIFTY 50 (05 Stocks)
    </Text>

    <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
{/* Diagonal slash */}
<View       style={{
  transform: [{ rotate: '30deg' }],
}} className="absolute top-0 left-2 w-44 h-52 bg-gray-200  origin-top-left" />

{/* Content */}
<View className="flex-1 justify-center items-center">
  <Text className="text-red-600 font-bold text-md pl-10">10m 05s</Text>
</View>
</View>

  </View>

  {/* Prize Pool + Entry Fee */}
  <View className="flex-row justify-between items-center pl-2 pr-2 pt-2 ">

    {/* Prize Pool */}
    <View className="flex-row items-center gap-3">
      <Text className="text-3xl font-bold text-white">₹99,391.6</Text>
      <Text className="text-gray-500 text-[13px] font-semibold">PRIZE POOL</Text>
    </View>

    {/* Entry Fee */}
    <View className="bg-[#3FD68C26] px-3 py-1 rounded-md items-center">
      <Text className="text-white font-semibold">ENTRY FEES</Text>
      <Text className="text-green-600 text-md font-extrabold">₹49</Text>
    </View>
  </View>

  {/* Progress Bar + Spots + Join Button */}
  <View className="mt-3 flex-row justify-between items-center pl-2 pr-2 pt-2">
    <View className="w-2/3">
      <View className="flex-row justify-between items-center">
        <Text className="text-gray-400 text-sm">0%</Text>
        <Text className="text-gray-400 text-sm">2196 / 2200 SPOTS</Text>
      </View>
      <View className="w-full h-1 bg-gray-200 rounded-full mt-1">
        <View className="w-[98%] h-1 bg-[#3FD68C] rounded-full" />
      </View>
    </View>
    <TouchableOpacity
  className="bg-[#3FD68C] px-4 py-2 rounded-md"
  
  onPress={() => router.push("/(tabs)/home/createteam")}
>
  <Text className="text-white text-center font-bold">JOIN NOW</Text>
</TouchableOpacity>
  </View>

  {/* Bottom Info Row */}
  <View className="flex-row justify-between items-center mt-3 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="medal-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Rank ₹11927.0</Text>
    </View>
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="trophy-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Winner 54.55%</Text>
    </View>
    <View className="flex-row items-center space-x-1 gap-2">
      <Ionicons name="people-outline" size={16} color="gray" />
      <Text className="text-gray-400 text-[12px]">Upto 1 Squad</Text>
    </View>
  </View>

</View>


</ScrollView>
    </View>



  );
}
