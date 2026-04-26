import { useEffect, useState, useCallback } from "react";
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, TextInput, RefreshControl } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import API, { setAuthToken } from "../services/api";
import TaskItem from "../components/TaskItem";
import { globalStyles } from "../utils/styles";
import { COLORS, SIZES, SHADOWS } from "../utils/theme";

export default function TaskListScreen({ route, navigation }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all"); // 'all', 'pending', 'completed'

  const user = route.params?.user || { name: "User", role: "user" };
  const isAdmin = user.role === "admin";

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.data);
    } catch (err) {
      console.log(err.message);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await fetchTasks();
    setLoading(false);
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const updateTaskStatus = async (id, status) => {
    try {
      await API.put(`/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      console.log(err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log(err.message);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    await AsyncStorage.removeItem("user");
    setAuthToken(null);
    navigation.replace("Login");
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || task.status === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <View style={{ ...globalStyles.screen, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={globalStyles.screen}>
      <LinearGradient 
        colors={[COLORS.gradientStart, COLORS.gradientEnd]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ padding: SIZES.large, paddingTop: 60 }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <View>
            <Text style={{ ...globalStyles.headerTitle, color: "#fff", marginBottom: 0 }}>
              My Tasks
            </Text>
            <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: SIZES.medium, marginTop: 4 }}>
              Welcome back, {user.name} ({isAdmin ? "Admin" : "User"})
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={{ color: "#fff", fontWeight: "600" }}>Logout</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: SIZES.large, paddingTop: SIZES.medium }}>
        <TextInput
          style={{ ...globalStyles.input, marginBottom: SIZES.small }}
          placeholder="Search tasks..."
          placeholderTextColor="#9CA3AF"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <View style={{ flexDirection: "row", marginBottom: SIZES.medium, gap: 10 }}>
          {['all', 'pending', 'completed'].map(f => (
            <TouchableOpacity 
              key={f}
              style={{
                paddingVertical: 6,
                paddingHorizontal: 12,
                borderRadius: 20,
                backgroundColor: filter === f ? COLORS.primary : COLORS.border
              }}
              onPress={() => setFilter(f)}
            >
              <Text style={{
                color: filter === f ? "#fff" : COLORS.text,
                textTransform: "capitalize",
                fontWeight: filter === f ? "600" : "400"
              }}>{f}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={{ flex: 1, paddingHorizontal: SIZES.large }}>
        {filteredTasks.length === 0 ? (
          <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: SIZES.large, color: COLORS.subText, fontWeight: "600" }}>No tasks found</Text>
            <Text style={{ color: COLORS.subText, marginTop: 8 }}>{isAdmin ? "Tap the + button to create one" : "You have no tasks assigned."}</Text>
          </View>
        ) : (
          <FlatList
            data={filteredTasks}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item) => item._id}
            contentContainerStyle={{ paddingBottom: 100 }}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[COLORS.primary]} />
            }
            renderItem={({ item }) => (
              <TaskItem 
                item={item} 
                isAdmin={isAdmin}
                onUpdateStatus={(status) => updateTaskStatus(item._id, status)} 
                onDelete={() => deleteTask(item._id)}
                onEdit={() => navigation.navigate("EditTask", { task: item })}
              />
            )}
          />
        )}
      </View>

      {isAdmin && (
        <TouchableOpacity
          style={{
            position: "absolute",
            bottom: 30,
            right: 30,
            ...SHADOWS.medium,
          }}
          onPress={() => navigation.navigate("CreateTask")}
        >
          <LinearGradient
            colors={[COLORS.gradientStart, COLORS.gradientEnd]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 30, lineHeight: 32, fontWeight: "300" }}>+</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </View>
  );
}