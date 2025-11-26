import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function DateContest() {
  const router = useRouter();
  
  // 1. Receive status from Home
  const { type, startDate, endDate, market, remainingTime, status = "Upcoming" } = useLocalSearchParams();

  const contestData = {
    daily: [
      {
        id: 1,
        name: "NIFTY 50 (05 Stocks)",
        prizePool: "₹99,391.6",
        entryFee: 49,
        spots: { filled: 2196, total: 2200 },
        winnerPercent: "54.55%",
        rankPrize: "₹11927.0",
        timeRemaining: "10m 15s",
      },
      {
        id: 2,
        name: "BANK NIFTY (05 Stocks)",
        prizePool: "₹50,000",
        entryFee: 29,
        spots: { filled: 100, total: 500 },
        winnerPercent: "40%",
        rankPrize: "₹5,000",
        timeRemaining: "15m 00s",
      },
    ],
    weekly: [
      {
        id: 20,
        name: "BANK NIFTY Weekly",
        prizePool: "₹2,00,000",
        entryFee: 99,
        spots: { filled: 600, total: 1000 },
        winnerPercent: "70%",
        rankPrize: "₹25,000",
        timeRemaining: "5h 30m",
      },
    ],
    monthly: [
      {
        id: 30,
        name: "Monthly Mega Contest",
        prizePool: "₹10,00,000",
        entryFee: 199,
        spots: { filled: 1500, total: 2000 },
        winnerPercent: "80%",
        rankPrize: "₹1,00,000",
        timeRemaining: "15d 2h",
      },
    ],
  };

  const contests = contestData[type] || [];

  return (
    <View className="flex-1 bg-black">
      {/* Header */}
      <View className="h-14 bg-[#3FD68C] flex-row items-center">
        <TouchableOpacity className="pr-4" onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={35} color="white" />
        </TouchableOpacity>

        <View className="flex-row items-center justify-between flex-1">
          <View>
            <Text className="text-white text-lg font-bold">{startDate || "Contest"}</Text>
            <Text className="text-white text-s font-medium">{market || "Market"}</Text>
          </View>
          <Text className="text-red-500 pr-2 text-lg font-bold">{remainingTime}</Text>
        </View>
      </View>

      <ScrollView>
        {contests.map((contest) => (
          <TouchableOpacity 
            key={contest.id} 
            activeOpacity={0.9}
            onPress={() => router.push({
              pathname: "/(tabs)/home/contestdetail",
              params: { 
                id: contest.id, 
                name: contest.name, 
                prizePool: contest.prizePool,
                status: status, // 2. Pass status to Detail Page
                entryFee: contest.entryFee,
                rankPrize: contest.rankPrize,
                winnerPercent: contest.winnerPercent
              }
            })}
            className="bg-black rounded-lg border border-[#222222] shadow-md m-3"
          >
            
            {/* Card Header */}
            <View className="flex-row bg-black rounded-tl-lg rounded-tr-lg border-b border-[#222222] justify-between items-center">
              <View>
                <Text className="text-gray-300 font-semibold p-2 text-lg">
                  {contest.name}
                </Text>
                {/* Status Badge */}
                <View className="pl-2 pb-2">
                    <Text className={`text-xs font-bold px-2 py-0.5 rounded ${status === 'Live' ? 'bg-red-900 text-red-500' : 'bg-green-900 text-green-500'} self-start`}>
                        {status === 'Live' ? '● LIVE' : '● UPCOMING'}
                    </Text>
                </View>
              </View>

              <View className="w-32 h-10 rounded overflow-hidden relative bg-black">
                <View style={{ transform: [{ rotate: "30deg" }] }} className="absolute top-0 left-2 w-44 h-52 bg-gray-200 origin-top-left" />
                <View className="flex-1 justify-center items-center">
                  <Text className="text-red-600 font-bold text-md pl-10">
                    {contest.timeRemaining}
                  </Text>
                </View>
              </View>
            </View>

            {/* Prize Pool + Entry Fee */}
            <View className="flex-row justify-between items-center pl-2 pr-2 pt-2">
              <View className="flex-row items-center gap-3">
                <Text className="text-3xl font-bold text-white">{contest.prizePool}</Text>
                <Text className="text-gray-500 text-[13px] font-semibold">PRIZE POOL</Text>
              </View>
              <View className="bg-[#3FD68C26] px-3 py-1 rounded-md items-center">
                <Text className="text-white font-semibold">ENTRY FEES</Text>
                <Text className="text-green-600 text-md font-extrabold">₹{contest.entryFee}</Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View className="mt-3 flex-row justify-between items-center pl-2 pr-2 pt-2">
              <View className="w-2/3">
                <View className="flex-row justify-between">
                  <Text className="text-gray-400 text-sm">
                    {Math.floor((contest.spots.filled / contest.spots.total) * 100)}%
                  </Text>
                  <Text className="text-gray-400 text-sm">
                    {contest.spots.filled} / {contest.spots.total} SPOTS
                  </Text>
                </View>
                <View className="w-full h-1 bg-gray-200 rounded-full mt-1">
                  <View
                    className="h-1 bg-[#3FD68C] rounded-full"
                    style={{ width: `${(contest.spots.filled / contest.spots.total) * 100}%` }}
                  />
                </View>
              </View>

              <TouchableOpacity
                className="bg-[#3FD68C] px-4 py-2 rounded-md"
                onPress={() => router.push("/(tabs)/home/createteam")}
              >
                <Text className="text-white font-bold">JOIN NOW</Text>
              </TouchableOpacity>
            </View>

            {/* Footer Info */}
            <View className="flex-row justify-between items-center mt-3 bg-[#202824] p-2 rounded-bl-lg rounded-br-lg">
              <View className="flex-row items-center gap-2">
                <Ionicons name="medal-outline" size={16} color="gray" />
                <Text className="text-gray-400 text-[12px]">Rank {contest.rankPrize}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Ionicons name="trophy-outline" size={16} color="gray" />
                <Text className="text-gray-400 text-[12px]">Winner {contest.winnerPercent}</Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Ionicons name="people-outline" size={16} color="gray" />
                <Text className="text-gray-400 text-[12px]">Upto 1 Squad</Text>
              </View>
            </View>

          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}