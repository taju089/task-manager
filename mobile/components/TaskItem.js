import { View, Text, TouchableOpacity } from "react-native";
import { globalStyles } from "../utils/styles";
import { COLORS, SIZES } from "../utils/theme";

export default function TaskItem({ item, isAdmin, onUpdateStatus, onDelete, onEdit }) {
  const isCompleted = item.status === "completed";

  return (
    <View style={globalStyles.card}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: SIZES.large, fontWeight: "bold", color: COLORS.text, marginBottom: 4 }}>
            {item.title}
          </Text>
          <Text style={{ color: COLORS.subText, fontSize: SIZES.medium, marginBottom: 12 }}>
            {item.description}
          </Text>
          {isAdmin && item.assignedTo && (
            <Text style={{ color: COLORS.primaryDark, fontSize: SIZES.small, marginBottom: 8, fontWeight: "500" }}>
              Assigned to: {typeof item.assignedTo === 'object' ? item.assignedTo.name : item.assignedTo}
            </Text>
          )}
        </View>
        <View style={{
          backgroundColor: isCompleted ? COLORS.success + "20" : COLORS.primary + "20",
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: 20,
          marginLeft: 10,
        }}>
          <Text style={{
            color: isCompleted ? COLORS.success : COLORS.primary,
            fontWeight: "600",
            fontSize: SIZES.small,
            textTransform: "capitalize"
          }}>
            {item.status}
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "flex-end", marginTop: 10, gap: 10 }}>
        {isAdmin ? (
          <>
            <TouchableOpacity
              onPress={onEdit}
              style={{ paddingVertical: 8, paddingHorizontal: 16, backgroundColor: COLORS.primaryLight, borderRadius: 8 }}
            >
              <Text style={{ color: COLORS.primaryDark, fontWeight: "600" }}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onDelete}
              style={{ paddingVertical: 8, paddingHorizontal: 16, backgroundColor: COLORS.danger + "20", borderRadius: 8 }}
            >
              <Text style={{ color: COLORS.danger, fontWeight: "600" }}>Delete</Text>
            </TouchableOpacity>
          </>
        ) : (
          !isCompleted && (
            <TouchableOpacity
              onPress={() => onUpdateStatus("completed")}
              style={{
                ...globalStyles.button,
                paddingVertical: 10,
                flex: 1,
                backgroundColor: COLORS.primaryLight,
              }}
            >
              <Text style={{ ...globalStyles.buttonText, color: COLORS.primaryDark }}>
                Mark as Complete
              </Text>
            </TouchableOpacity>
          )
        )}
      </View>
    </View>
  );
}