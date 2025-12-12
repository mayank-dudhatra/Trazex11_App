import React, { useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function CreateTeam() {
    const router = useRouter();

    // State for selected stocks
    const [selectedStocks, setSelectedStocks] = useState([]);
    const maxStocks = 11;

    // Derived Counts
    const buyCount = selectedStocks.filter(s => s.actionType === 'BUY').length;
    const sellCount = selectedStocks.filter(s => s.actionType === 'SELL').length;
    const totalSelected = selectedStocks.length;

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
    ];

    // Function to handle selection/deselection
    const handleSelectStock = (stock, type) => {
        const existingIndex = selectedStocks.findIndex(s => s.name === stock.name);

        if (existingIndex !== -1) {
            const existingStock = selectedStocks[existingIndex];
            if (existingStock.actionType === type) {
                const updatedList = [...selectedStocks];
                updatedList.splice(existingIndex, 1);
                setSelectedStocks(updatedList);
            } else {
                const updatedList = [...selectedStocks];
                updatedList[existingIndex] = { ...existingStock, actionType: type };
                setSelectedStocks(updatedList);
            }
        } else {
            if (totalSelected < maxStocks) {
                setSelectedStocks([...selectedStocks, { ...stock, actionType: type }]);
            } else {
                Alert.alert("Limit Reached", "You can only select 11 stocks.");
            }
        }
    };

    const handlePreview = () => {
        if (totalSelected < maxStocks) {
            Alert.alert("Incomplete Team", `Please select ${maxStocks - totalSelected} more stocks.`);
            return;
        }
        router.push({
            pathname: "/(tabs)/home/preview",
            params: { teamData: JSON.stringify(selectedStocks) }
        });
    };

    // ✅ Function to handle navigation to Captain Page
    const handleNext = () => {
        if (totalSelected === maxStocks) {
            router.push({
                pathname: "/(tabs)/home/captain",
                params: { teamData: JSON.stringify(selectedStocks) } // Passing data here
            });
        } else {
            Alert.alert("Team Incomplete", "Please select 11 stocks to proceed.");
        }
    };

    return (
        <View className="flex-1 bg-black">
            {/* Header */}
            <View className="h-14 bg-[#3FD68C] flex-row items-center">
                <TouchableOpacity className="pr-4" onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={35} color="white" />
                </TouchableOpacity>
                <View className="flex-row items-center gap-24">
                    <View>
                        <Text className="text-white text-lg font-bold">5 JAN</Text>
                        <Text className="text-white text-xs font-medium">NSE</Text>
                    </View>
                    <Text className="text-red-500 text-lg font-bold">10m 15s</Text>
                </View>
            </View>

            {/* Score Bar */}
            <View className="bg-gray-900 flex-col items-center justify-between p-4">
                <View className="flex-row items-center justify-between w-full px-4 pb-2">
                    <View className="flex-row items-center">
                        <View className="bg-green-600 rounded-full w-10 h-10 flex items-center justify-center mr-2">
                            <Text className="text-white text-xl font-bold">B</Text>
                        </View>
                        <View>
                            <Text className="text-gray-400 text-xs font-semibold">BUY</Text>
                            <Text className="text-white text-2xl font-bold">{buyCount}</Text>
                        </View>
                    </View>
                    <Text className="text-gray-500 text-xl font-bold">VS</Text>
                    <View className="flex-row items-center">
                        <View className="items-end mr-2">
                            <Text className="text-gray-400 text-xs font-semibold">SELL</Text>
                            <Text className="text-white text-2xl font-bold">{sellCount}</Text>
                        </View>
                        <View className="bg-red-600 rounded-full w-10 h-10 flex items-center justify-center">
                            <Text className="text-white text-xl font-bold">S</Text>
                        </View>
                    </View>
                </View>

                {/* Progress Bar */}
                <View className="flex-row items-center justify-center gap-3 w-full mt-2">
                    <View className="flex-col items-center justify-center mr-2">
                        <Text className="text-gray-400 text-[10px] font-semibold">Stocks</Text>
                        <Text className="text-white text-sm font-bold">{totalSelected}/{maxStocks}</Text>
                    </View>
                    <View className="h-2 flex-1 bg-gray-800 rounded-full flex-row overflow-hidden">
                        {Array.from({ length: maxStocks }).map((_, index) => (
                            <View
                                key={index}
                                className={`h-full flex-1 border-r border-black ${index < totalSelected ? 'bg-[#3FD68C]' : 'bg-gray-600'}`}
                            />
                        ))}
                    </View>
                    <TouchableOpacity className="bg-gray-700 rounded-full p-1 ml-2">
                        <Ionicons name="close" size={16} color="white" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Stocks List */}
            <ScrollView className="flex-1 mb-16">
                {stocks.map((stock, index) => {
                    const isSelected = selectedStocks.find(s => s.name === stock.name);
                    const isBuy = isSelected?.actionType === 'BUY';
                    const isSell = isSelected?.actionType === 'SELL';

                    return (
                        <View key={index} className={`flex-row items-center justify-between border-b border-[#222] bg-black p-3 ${isSelected ? 'bg-gray-900' : ''}`}>
                            <View className="flex-row items-center flex-1">
                                <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-3 rounded-full bg-white" resizeMode="contain" />
                                <View>
                                    <Text className="text-white text-md font-bold w-32" numberOfLines={1}>{stock.name}</Text>
                                    <Text className="text-gray-400 text-xs font-semibold">{stock.price} <Text className="text-red-500">{stock.change}</Text></Text>
                                </View>
                            </View>
                            <View className="flex-row items-center gap-2">
                                <TouchableOpacity onPress={() => handleSelectStock(stock, 'SELL')} className={`rounded-md w-16 h-9 justify-center items-center border ${isSell ? 'bg-[#cd2827] border-[#cd2827]' : 'border-gray-600 bg-transparent'}`}>
                                    <Text className={`font-bold ${isSell ? 'text-white' : 'text-gray-400'}`}>SELL</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => handleSelectStock(stock, 'BUY')} className={`rounded-md w-16 h-9 justify-center items-center border ${isBuy ? 'bg-[#3FD68C] border-[#3FD68C]' : 'border-gray-600 bg-transparent'}`}>
                                    <Text className={`font-bold ${isBuy ? 'text-black' : 'text-gray-400'}`}>BUY</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    );
                })}
            </ScrollView>

            {/* Bottom Action Bar */}
            <View className="absolute bottom-0 left-0 right-0 bg-black/90 p-4 flex-row justify-center gap-4 border-t border-[#222]">
                <TouchableOpacity 
                    className="bg-gray-800 flex-row gap-2 rounded-full w-40 h-12 justify-center items-center border border-gray-600"
                    onPress={handlePreview}
                >
                    <Ionicons name="eye-outline" size={20} color="white" />
                    <Text className="text-white text-lg font-bold">Preview</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                    className={`rounded-full w-40 h-12 flex-row gap-2 justify-center items-center ${totalSelected === maxStocks ? 'bg-[#3FD68C]' : 'bg-gray-600'}`}
                    onPress={handleNext} // ✅ Calls the new handleNext function
                >
                    <Text className="text-white text-lg font-bold">Next</Text>
                    <Ionicons name="chevron-forward" size={20} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );
}