import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from "react-native";
import API from "../services/api";
import { LinearGradient } from 'expo-linear-gradient';
import { globalStyles } from "../utils/styles";
import { COLORS } from "../utils/theme";

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", {
        name,
        email,
        password,
        role: "user"
      });

      navigation.replace("Login");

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
            Create Account
          </Text>
          <Text style={globalStyles.headerSubtitle}>
            Sign up to get started
          </Text>
        </View>

        <TextInput 
          style={globalStyles.input}
          placeholder="Full Name" 
          placeholderTextColor="#9CA3AF"
          value={name} 
          onChangeText={setName} 
        />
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

        <TouchableOpacity onPress={handleSignup} style={{ marginTop: 20 }}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 16, borderRadius: 12, alignItems: 'center' }}
          >
            <Text style={globalStyles.buttonText}>Create Account</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={globalStyles.linkText}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>

      </View>
    </KeyboardAvoidingView>
  );
}