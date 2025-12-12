import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Keyboard 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ onLogin }) {
  // Toggle between Login and Signup mode
  const [isSignup, setIsSignup] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState(''); // Extra field for Signup

  const handleSubmit = () => {
    Keyboard.dismiss(); // Hide keyboard on submit

    if (!email || !password) {
      Alert.alert("Missing Fields", "Please fill in all fields.");
      return;
    }

    if (isSignup && !name) {
      Alert.alert("Missing Fields", "Please enter your name.");
      return;
    }

    // Simulate Auth Logic
    if (isSignup) {
      Alert.alert("Account Created", "Please log in with your new account.", [
        { text: "OK", onPress: () => setIsSignup(false) }
      ]);
    } else {
      onLogin(); // Log the user in
    }
  };

  return (
    // 1. KeyboardAvoidingView pushes content up when keyboard opens
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1, backgroundColor: 'black' }}
    >
      {/* 2. ScrollView allows scrolling to inputs */}
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingBottom: 20 }}
        keyboardShouldPersistTaps="handled"
        className="px-6"
      >
        
        {/* Logo Area */}
        <View className="items-center mb-10">
          <Image 
            source={require('../assets/images/Trazex11-Logo.png')} 
            className="w-48 h-12" 
            resizeMode="contain" 
          />
          <Text className="text-gray-400 mt-2 font-semibold">
            {isSignup ? "Create an Account" : "Welcome Back!"}
          </Text>
        </View>

        {/* Form Area */}
        <View className="space-y-4 gap-4">
          
          {/* Name Input (Only for Signup) */}
          {isSignup && (
            <View className="flex-row items-center bg-[#111] border border-[#333] rounded-xl px-4 h-14">
              <Ionicons name="person-outline" size={20} color="gray" />
              <TextInput 
                className="flex-1 text-white ml-3 font-medium h-full"
                placeholder="Full Name"
                placeholderTextColor="#666"
                value={name}
                onChangeText={setName}
              />
            </View>
          )}

          {/* Email Input */}
          <View className="flex-row items-center bg-[#111] border border-[#333] rounded-xl px-4 h-14">
            <Ionicons name="mail-outline" size={20} color="gray" />
            <TextInput 
              className="flex-1 text-white ml-3 font-medium h-full"
              placeholder="Email Address"
              placeholderTextColor="#666"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Password Input */}
          <View className="flex-row items-center bg-[#111] border border-[#333] rounded-xl px-4 h-14">
            <Ionicons name="lock-closed-outline" size={20} color="gray" />
            <TextInput 
              className="flex-1 text-white ml-3 font-medium h-full"
              placeholder="Password"
              placeholderTextColor="#666"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity 
            className="bg-[#3FD68C] h-14 rounded-xl items-center justify-center mt-4 shadow-lg"
            activeOpacity={0.8}
            onPress={handleSubmit}
          >
            <Text className="text-black font-bold text-lg">
              {isSignup ? "SIGN UP" : "LOG IN"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Toggle Login/Signup */}
        <View className="flex-row justify-center mt-8">
          <Text className="text-gray-500">
            {isSignup ? "Already have an account? " : "Don't have an account? "}
          </Text>
          <TouchableOpacity onPress={() => setIsSignup(!isSignup)}>
            <Text className="text-[#3FD68C] font-bold">
              {isSignup ? "Log In" : "Sign Up"}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}