import React, { useState } from "react";
import { Image, Text, View, ScrollView, TextInput,   TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";


export default function Screener() {

  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");

  
  const stocks = [
    {
      name: "Adani Enterprises Ltd.",
      ino: "ADAMENT",
      logo: "https://images.dhan.co/symbol/ADANIPORTS.png",
      ltp: 2358.10,
      netChange: "+18.52%",
      buyPoints: 640,
      sellPoints: -60,
      summary: { pClose: 1598.35, open: 1310.01, high: 1345.50, low: 1301.84 },
      tableData: [
        { event: "Net % change", buyPoints: 300, sellPoints: -60, actual: "18.52%" },
        { event: "Circuit Bonus", buyPoints: 300, sellPoints: -25, actual: "16.77%" },
        { event: "Open/High % Change", buyPoints: 0, sellPoints: -3, actual: "15.21%" },
        { event: "Open/Low % Change", buyPoints: 0, sellPoints: -2, actual: "13.77%" },
      ]
    },
    {
      name: "Reliance Industries Ltd.",
      ino: "RELIANCE",
      logo: "https://images.dhan.co/symbol/RELIANCE.png",
      ltp: 2540.50,
      netChange: "+12.30%",
      buyPoints: 500,
      sellPoints: -30,
      summary: { pClose: 2500, open: 2520, high: 2550, low: 2490 },
      tableData: [
        { event: "Net % change", buyPoints: 200, sellPoints: -20, actual: "12.30%" },
        { event: "Circuit Bonus", buyPoints: 100, sellPoints: -10, actual: "10.50%" },
        { event: "Open/High % Change", buyPoints: 50, sellPoints: -5, actual: "11.20%" },
        { event: "Open/Low % Change", buyPoints: 0, sellPoints: -2, actual: "9.80%" },
      ]
    },
    {
      "name": "Tata Consultancy Services Ltd.",
      "ino": "TCS",
      "logo": "https://images.dhan.co/symbol/TCS.png",
      "ltp": 3450.25,
      "netChange": "+8.12%",
      "buyPoints": 400,
      "sellPoints": -40,
      "summary": { "pClose": 3185.00, "open": 3200.00, "high": 3475.00, "low": 3170.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 200, "sellPoints": -40, "actual": "8.12%" },
        { "event": "Circuit Bonus", "buyPoints": 150, "sellPoints": -10, "actual": "7.50%" },
        { "event": "Open/High % Change", "buyPoints": 20, "sellPoints": -5, "actual": "7.00%" },
        { "event": "Open/Low % Change", "buyPoints": 30, "sellPoints": -5, "actual": "6.50%" }
      ]
    },
    {
      "name": "Infosys Ltd.",
      "ino": "INFY",
      "logo": "https://images.dhan.co/symbol/INFY.png",
      "ltp": 1505.10,
      "netChange": "+6.45%",
      "buyPoints": 350,
      "sellPoints": -30,
      "summary": { "pClose": 1415.50, "open": 1420.00, "high": 1510.00, "low": 1410.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 180, "sellPoints": -30, "actual": "6.45%" },
        { "event": "Circuit Bonus", "buyPoints": 120, "sellPoints": -10, "actual": "5.80%" },
        { "event": "Open/High % Change", "buyPoints": 15, "sellPoints": -5, "actual": "5.50%" },
        { "event": "Open/Low % Change", "buyPoints": 35, "sellPoints": -5, "actual": "5.20%" }
      ]
    },
    {
      "name": "HDFC Bank Ltd.",
      "ino": "HDFCBANK",
      "logo": "https://images.dhan.co/symbol/HDFCBANK.png",
      "ltp": 1602.80,
      "netChange": "+7.90%",
      "buyPoints": 380,
      "sellPoints": -35,
      "summary": { "pClose": 1485.00, "open": 1490.00, "high": 1610.00, "low": 1475.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 200, "sellPoints": -35, "actual": "7.90%" },
        { "event": "Circuit Bonus", "buyPoints": 140, "sellPoints": -10, "actual": "7.20%" },
        { "event": "Open/High % Change", "buyPoints": 15, "sellPoints": -5, "actual": "6.80%" },
        { "event": "Open/Low % Change", "buyPoints": 25, "sellPoints": -5, "actual": "6.40%" }
      ]
    },
    {
      "name": "ICICI Bank Ltd.",
      "ino": "ICICIBANK",
      "logo": "https://images.dhan.co/symbol/ICICIBANK.png",
      "ltp": 900.50,
      "netChange": "+5.60%",
      "buyPoints": 300,
      "sellPoints": -25,
      "summary": { "pClose": 853.00, "open": 855.00, "high": 905.00, "low": 850.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 150, "sellPoints": -25, "actual": "5.60%" },
        { "event": "Circuit Bonus", "buyPoints": 100, "sellPoints": -10, "actual": "5.10%" },
        { "event": "Open/High % Change", "buyPoints": 20, "sellPoints": -5, "actual": "4.80%" },
        { "event": "Open/Low % Change", "buyPoints": 30, "sellPoints": -5, "actual": "4.50%" }
      ]
    },
    {
      "name": "Larsen & Toubro Ltd.",
      "ino": "LT",
      "logo": "https://images.dhan.co/symbol/LT.png",
      "ltp": 2200.75,
      "netChange": "+9.20%",
      "buyPoints": 420,
      "sellPoints": -45,
      "summary": { "pClose": 2015.00, "open": 2020.00, "high": 2215.00, "low": 2005.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 220, "sellPoints": -45, "actual": "9.20%" },
        { "event": "Circuit Bonus", "buyPoints": 150, "sellPoints": -10, "actual": "8.50%" },
        { "event": "Open/High % Change", "buyPoints": 25, "sellPoints": -5, "actual": "8.10%" },
        { "event": "Open/Low % Change", "buyPoints": 25, "sellPoints": -5, "actual": "7.80%" }
      ]
    },
    {
      "name": "State Bank of India",
      "ino": "SBI",
      "logo": "https://images.dhan.co/symbol/SBIN.png",
      "ltp": 575.40,
      "netChange": "+4.80%",
      "buyPoints": 250,
      "sellPoints": -20,
      "summary": { "pClose": 548.00, "open": 550.00, "high": 578.00, "low": 545.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 120, "sellPoints": -20, "actual": "4.80%" },
        { "event": "Circuit Bonus", "buyPoints": 80, "sellPoints": -10, "actual": "4.50%" },
        { "event": "Open/High % Change", "buyPoints": 20, "sellPoints": -5, "actual": "4.20%" },
        { "event": "Open/Low % Change", "buyPoints": 30, "sellPoints": -5, "actual": "4.00%" }
      ]
    },
    {
      "name": "Bharti Airtel Ltd.",
      "ino": "AIRTEL",
      "logo": "https://images.dhan.co/symbol/AIRTEL.png",
      "ltp": 765.80,
      "netChange": "+6.10%",
      "buyPoints": 300,
      "sellPoints": -25,
      "summary": { "pClose": 720.00, "open": 725.00, "high": 770.00, "low": 715.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 150, "sellPoints": -25, "actual": "6.10%" },
        { "event": "Circuit Bonus", "buyPoints": 100, "sellPoints": -10, "actual": "5.70%" },
        { "event": "Open/High % Change", "buyPoints": 25, "sellPoints": -5, "actual": "5.50%" },
        { "event": "Open/Low % Change", "buyPoints": 25, "sellPoints": -5, "actual": "5.20%" }
      ]
    },
    {
      "name": "Hindustan Unilever Ltd.",
      "ino": "HINDUNILVR",
      "logo": "https://images.dhan.co/symbol/HINDUNILVR.png",
      "ltp": 2450.00,
      "netChange": "+3.90%",
      "buyPoints": 200,
      "sellPoints": -20,
      "summary": { "pClose": 2350.00, "open": 2360.00, "high": 2465.00, "low": 2345.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 100, "sellPoints": -20, "actual": "3.90%" },
        { "event": "Circuit Bonus", "buyPoints": 60, "sellPoints": -10, "actual": "3.50%" },
        { "event": "Open/High % Change", "buyPoints": 20, "sellPoints": -5, "actual": "3.30%" },
        { "event": "Open/Low % Change", "buyPoints": 20, "sellPoints": -5, "actual": "3.10%" }
      ]
    },
    {
      "name": "Maruti Suzuki India Ltd.",
      "ino": "MARUTI",
      "logo": "https://images.dhan.co/symbol/MARUTI.png",
      "ltp": 9000.50,
      "netChange": "+4.50%",
      "buyPoints": 300,
      "sellPoints": -30,
      "summary": { "pClose": 8620.00, "open": 8650.00, "high": 9020.00, "low": 8600.00 },
      "tableData": [
        { "event": "Net % change", "buyPoints": 150, "sellPoints": -30, "actual": "4.50%" },
        { "event": "Circuit Bonus", "buyPoints": 100, "sellPoints": -10, "actual": "4.10%" },
        { "event": "Open/High % Change", "buyPoints": 25, "sellPoints": -5, "actual": "3.90%" },
        { "event": "Open/Low % Change", "buyPoints": 25, "sellPoints": -5, "actual": "3.70%" }
      ]
    }
  ];

  // State to keep track of which stock table is expanded
  const [expandedStocks, setExpandedStocks] = useState({});

  const toggleStock = (index) => {
    setExpandedStocks(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <>
<View className="flex-1 bg-black p-2" >

<View className="flex-row items-center mb-2 border-b-2 border-[#222] pb-3 justify-between px-1">
      {/* Left title OR search box */}
      {showSearch ? (
        <View className="flex-1 mr-2">
          <TextInput
            className="bg-white rounded-full px-4 py-2"
            placeholder="Search..."
            value={searchText}
            onChangeText={setSearchText}
            autoFocus
          />
        </View>
      ) : (
        <View className="flex-row justify-between items-center gap-2">
        <Ionicons name="person-circle-outline" size={30} color="white" />
       <View>
        <Text  className="text-white font-extrabold text-2xl">Screener</Text>
       </View>
        </View>
      )}

      {/* Right icon */}
      <TouchableOpacity
        className="p-2 bg-white rounded-full"
        onPress={() => setShowSearch(!showSearch)}
      >
        <Ionicons
          name={showSearch ? "close" : "search"}
          size={20}
          color="black"
        />
      </TouchableOpacity>
    </View>

    <ScrollView >
      {stocks.map((stock, index) => (
        <View
          key={index}
          className="bg-black rounded-lg p-2 border-2 border-[#222] shadow-md mb-4"
        >
          {/* Stock Header */}
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Image source={{ uri: stock.logo }} className="w-10 h-10 mr-2" />
              <View>
                <Text className="text-lg font-bold text-white">{stock.name}</Text>
                <View className="flex-row gap-2">
                <Text className="text-sm text-gray-400">IND: {stock.ino}</Text>
                <Text className="text-sm text-gray-400">LTP: {stock.ltp}</Text>
                </View>
              </View>
            </View>
            <View className="flex justify-center items-start">
            <Text className="text-white text-lg font-bold">{stock.ltp}</Text>
            <Text className="text-green-500 text-sm font-semibold">{stock.netChange}</Text>
            </View>
          </View>

          {/* Summary */}
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-green-400 font-semibold">Buy Points: {stock.buyPoints}</Text>
            <Text className="text-red-400 font-semibold">Sell Points: {stock.sellPoints}</Text>
          </View>

          {/* Horizontal Summary */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
            <View className="flex-row gap-6 px-2">
              <Text className="text-gray-400 font-semibold">P.Close: {stock.summary.pClose}</Text>
              <Text className="text-gray-400 font-semibold">Open: {stock.summary.open}</Text>
              <Text className="text-gray-400 font-semibold">High: {stock.summary.high}</Text>
              <Text className="text-gray-400 font-semibold">Low: {stock.summary.low}</Text>
            </View>
          </ScrollView>

          {/* Table (expand/collapse) */}
          {expandedStocks[index] && (
            <View className="rounded-lg border border-gray-800">
              {/* Table Header */}
              <View className="flex-row bg-[#1c1c1c]">
                <Text className="w-1/4 text-white p-2 font-bold">Events</Text>
                <Text className="w-1/4 text-white p-2 text-center font-bold">Buy Points</Text>
                <Text className="w-1/4 text-white p-2 text-center font-bold">Sell Points</Text>
                <Text className="w-1/4 text-white p-2 text-center font-bold">Actual</Text>
              </View>

              {/* Table Rows */}
              {stock.tableData.map((row, rowIndex) => (
                <View
                  key={rowIndex}
                  className={`flex-row ${rowIndex % 2 === 0 ? "bg-[#2a2a2a]" : "bg-[#1c1c1c]"}`}
                >
                  <Text className="w-1/4 text-white p-2">{row.event}</Text>
                  <View className="w-1/4 items-center justify-center p-2">
                    <Text className="text-green-400 font-bold">{row.buyPoints}</Text>
                  </View>
                  <View className="w-1/4 items-center justify-center p-2">
                    <Text className="text-red-400 font-bold">{row.sellPoints}</Text>
                  </View>
                  <View className="w-1/4 items-center justify-center p-2">
                    <Text className="text-white font-bold">{row.actual}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}

          {/* See More / See Less */}
          <TouchableOpacity
            className="flex-row items-center justify-center mt-2"
            onPress={() => toggleStock(index)}
          >
            <Text className="text-blue-500">
              {expandedStocks[index] ? "See Less" : "See More"}
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
    </View>
    </>
  );
}
