// import React from "react";
// import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
// import Icon from "react-native-vector-icons/Ionicons";
// import Home from "./home";
// import Contest from "./Contest";
// import MyContest from "./MyContest";
// import Screener from "./Screener";
// // import CreateTeam from "../(tabs)/Createteam/createteam";

// const Tab = createBottomTabNavigator();

// export default function TabLayout() {
//   return (
//     <Tab.Navigator
//       screenOptions={({ route }) => ({
//         headerShown: false,
//         tabBarShowLabel: true,
//         tabBarIcon: ({ color, size }) => {
//           let iconName = "";

//           if (route.name === "Home") iconName = "home";
//           else if (route.name === "Contest") iconName = "trophy";
//           else if (route.name === "My Contest") iconName = "list";
//           else if (route.name === "Screener") iconName = "search";

//           return <Icon name={iconName} size={size} color={color} />;
//         },
//         tabBarActiveTintColor: "#3fd68c",
//         tabBarInactiveTintColor: "gray",
//         tabBarStyle: {
//           backgroundColor: "#2e2e2e",
//           borderTopWidth: 1,
//           borderTopColor: "#e5e7eb",
//           height: 50,
//           paddingBottom: 5,
//         },
//       })}
//     >
//       <Tab.Screen name="Home" component={Home} />
//       <Tab.Screen name="Contest" component={Contest} />
//       <Tab.Screen name="My Contest" component={MyContest} />
//       <Tab.Screen name="Screener" component={Screener} />
      
//       {/* <Tab.Screen name="Createteam/createteam" component={CreateTeam} /> */}
//     </Tab.Navigator>
//   );
// }


import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarIcon: ({ color, size }) => {
          let iconName = "";

          if (route.name === "home") iconName = "home";
          else if (route.name === "contest") iconName = "trophy";
          else if (route.name === "mycontest") iconName = "list";
          else if (route.name === "screener") iconName = "search";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#3fd68c",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#2e2e2e",
          borderTopWidth: 1,
          borderTopColor: "#e5e7eb",
          height: 50,
          paddingBottom: 5,
        },
      })}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }} />
      <Tabs.Screen name="contest" options={{ title: "Contest" }} />
      <Tabs.Screen name="mycontest" options={{ title: "My Contest" }} />
      <Tabs.Screen name="screener" options={{ title: "Screener" }} />

    </Tabs>
  );
}
