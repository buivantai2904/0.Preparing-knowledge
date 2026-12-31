import { View, Text, StyleSheet, Pressable } from "react-native";
import { TaskCardProps } from "../types/TaskCardProps";
import { COLORS, FONT_SIZE, SPACING } from "../styles/theme";

const TaskCard = ({
  title,
  description,
  status,
  priority,
  dueDate,
  onPress,
}: TaskCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.priorityBadge}>
          <Text style={styles.priority}>{priority}</Text>
        </View>
      </View>
      <Text style={styles.description}>{description}</Text>
      <Text style={styles.status}>{status}</Text>
      {dueDate && <Text style={styles.dueDate}>{dueDate}</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZE.subtitle,
    fontWeight: "600",
    color: COLORS.textPrimary,
    flex: 1,
  },
  priorityBadge: {
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  priority: {
    fontSize: FONT_SIZE.caption,
    fontWeight: "600",
    color: COLORS.danger,
  },
  description: {
    fontSize: FONT_SIZE.body,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  status: {
    fontSize: FONT_SIZE.caption,
    fontWeight: "600",
    color: COLORS.primary,
  },
  dueDate: {
    fontSize: FONT_SIZE.caption,
    color: COLORS.textSecondary,
  },
});

export default TaskCard;
