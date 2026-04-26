import { useState, useEffect } from "react";
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform, ActivityIndicator } from "react-native";
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import API from "../services/api";
import { globalStyles } from "../utils/styles";
import { COLORS, SIZES } from "../utils/theme";

export default function CreateTaskScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const res = await API.get("/auth", {
          headers: { Authorization: token }
        });
        setUsers(res.data.data);
        if (res.data.data.length > 0) {
          setAssignedTo(res.data.data[0]._id);
        }
      } catch (err) {
        console.log("Error fetching users:", err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleCreate = async () => {
    try {
      await API.post("/tasks", {
        title,
        description,
        assignedTo
      });

      navigation.goBack();
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={globalStyles.screen} 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={{ ...globalStyles.container, flex: 1, paddingTop: 60 }}>
        
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: SIZES.xxlarge }}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 15 }}>
            <Text style={{ fontSize: 24, color: COLORS.text }}>←</Text>
          </TouchableOpacity>
          <Text style={{ ...globalStyles.headerTitle, marginBottom: 0 }}>New Task</Text>
        </View>

        <TextInput 
          style={globalStyles.input}
          placeholder="Task Title" 
          placeholderTextColor="#9CA3AF"
          value={title}
          onChangeText={setTitle} 
        />
        
        <TextInput 
          style={{ ...globalStyles.input, height: 100, textAlignVertical: 'top' }}
          placeholder="Task Description" 
          placeholderTextColor="#9CA3AF"
          multiline
          value={description}
          onChangeText={setDescription} 
        />
        
        <Text style={{ color: COLORS.subText, marginBottom: 5, marginLeft: 5 }}>Assign to User:</Text>
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginBottom: SIZES.medium }}/>
        ) : (
          <View style={{ ...globalStyles.input, padding: 0, justifyContent: 'center', height: 56, overflow: 'hidden' }}>
            <Picker
              selectedValue={assignedTo}
              onValueChange={(itemValue) => setAssignedTo(itemValue)}
              style={{ color: COLORS.text, height: 56, backgroundColor: 'transparent' }}
              dropdownIconColor={COLORS.primary}
            >
              {users.map(u => (
                <Picker.Item key={u._id} label={u.name} value={u._id} />
              ))}
            </Picker>
          </View>
        )}

        <TouchableOpacity onPress={handleCreate} style={{ marginTop: 20 }}>
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ paddingVertical: 16, borderRadius: 12, alignItems: 'center' }}
          >
            <Text style={globalStyles.buttonText}>Create Task</Text>
          </LinearGradient>
        </TouchableOpacity>
        
      </View>
    </KeyboardAvoidingView>
  );
}