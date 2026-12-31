import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { View, Text, StyleSheet } from "react-native";
import { RootStackParamList } from "../navigation/types";
import { tasks } from "../data/tasks";
import { COLORS, FONT_SIZE, SPACING } from "../styles/theme";

type Props = NativeStackScreenProps<RootStackParamList, "TaskDetail">;

const TaskDetailScreen = ({ route }: Props) => {
  const { taskId } = route.params;

  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Task not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.description}>{task.description}</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>{task.status}</Text>
        <Text style={styles.label}>Priority</Text>
        <Text style={styles.value}>{task.priority}</Text>
        {task.dueDate && (
          <>
            <Text style={styles.label}>Due Date</Text>
            <Text style={styles.value}>{task.dueDate}</Text>
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: FONT_SIZE.body,
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.surface,
    padding: SPACING.xl,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.sm,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },

  label: {
    fontSize: FONT_SIZE.caption,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  value: {
    fontSize: FONT_SIZE.subtitle,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
});

export default TaskDetailScreen;
