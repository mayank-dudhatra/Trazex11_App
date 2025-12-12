import '../global.css';
import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import AnimatedSplashScreen from '@/components/AnimatedSplashScreen';
import LoginScreen from '@/components/LoginScreen'; // Import the new Login Screen

// Prevent the native splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [isSplashAnimationFinished, setSplashAnimationFinished] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1. Show Splash Screen until animation finishes
  if (!isSplashAnimationFinished) {
    return (
      <AnimatedSplashScreen 
        onFinish={() => setSplashAnimationFinished(true)} 
      />
    );
  }

  // 2. Show Login Screen if Splash is done but user is NOT logged in
  if (!isLoggedIn) {
    return (
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 bg-black">
           <LoginScreen onLogin={() => setIsLoggedIn(true)} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  // 3. Show Main App (Home/Tabs) once logged in
  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-black">
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}