import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withTiming, 
  runOnJS,
  withSequence,
  withDelay
} from 'react-native-reanimated';
import * as SplashScreen from 'expo-splash-screen';
import { Image } from 'expo-image'; // Using expo-image for better performance, or use react-native Image

export default function AnimatedSplashScreen({ onFinish }) {
  // Shared values for animations
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);
  const containerOpacity = useSharedValue(1);

  // Logo Animation Style
  const logoStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
      opacity: opacity.value,
    };
  });

  // Container Exit Animation Style
  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: containerOpacity.value,
    };
  });

  useEffect(() => {
    // 1. Hide the native static splash screen immediately so ours takes over
    async function hideNativeSplash() {
      try {
        await SplashScreen.hideAsync();
      } catch (e) {
        console.warn(e);
      }
    }
    hideNativeSplash();

    // 2. Start the Logo Animation
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    opacity.value = withTiming(1, { duration: 800 });

    // 3. Exit Animation after delay
    // Wait 2000ms, then fade out the whole screen, then call onFinish
    containerOpacity.value = withDelay(2000, withTiming(0, { duration: 500 }, (finished) => {
      if (finished) {
        runOnJS(onFinish)();
      }
    }));

  }, []);

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.View style={[styles.logoContainer, logoStyle]}>
        <Image
          source={{ uri: "https://res.cloudinary.com/dbrb9ptmn/image/upload/v1738654508/oj7qqwdo1uimyam74bvh.png" }}
          style={styles.logo}
          contentFit="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3fd68c', // Your requested background color
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999, // Ensure it sits on top
    ...StyleSheet.absoluteFillObject, // Cover the whole screen
  },
  logoContainer: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
});