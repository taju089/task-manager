import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import API, { setAuthToken } from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { globalStyles } from "../utils/styles";
import { COLORS } from "../utils/theme";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });

      const token = res.data.data.token;
      const user = res.data.data.user;

      setAuthToken(token);
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("user", JSON.stringify(user));
      navigation.replace("Tasks", { user });

    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={globalStyles.screen} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ ...globalStyles.container, flex: 1, justifyContent: "center" }}>
        
        <View style={{ marginBottom: 40 }}>
          <Text style={globalStyles.headerTitle}>
            Welcome Back
          </Text>
          <Text style={globalStyles.headerSubtitle}>
            Login to your account to continue
          </Text>
        </View>

        <TextInput
          style={globalStyles.input}
          placeholder="Email address"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={globalStyles.input}
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity onPress={handleLogin} style={{ marginTop: 20 }}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 16, borderRadius: 12, alignItems: 'center' }}
          >
            <Text style={globalStyles.buttonText}>Sign In</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={globalStyles.linkText}>
            Don't have an account? Sign up
          </Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}