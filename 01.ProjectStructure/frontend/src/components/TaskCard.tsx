import { View, Text, StyleSheet } from "react-native";
import { TaskCardProps } from "../types/TaskCardProps";

const TaskCard = ({
  title,
  description,
  status,
  priority,
  dueDate,
}: TaskCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.priority}>{priority}</Text>
      </View>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.status}>{status}</Text>
      <Text style={styles.dueDate}>{dueDate}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
  },
  priority: {
    fontSize: 12,
    fontWeight: "600",
    color: "#DC2626",
  },
  description: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 20,
  },
  status: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2563EB",
  },
  dueDate: {
    fontSize: 10,
    color: "#6B7280",
  },
});

export default TaskCard;
