import { View, Text, StyleSheet, Pressable, ScrollView } from "react-native";
import { tasks } from "../data/tasks";
import { COLORS, FONT_SIZE, SPACING } from "../styles/theme";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";

const totalTasks = tasks.length;
const statusCount = tasks.reduce(
  (acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>,
);

type Props = NativeStackScreenProps<RootStackParamList, "TaskOverview">;

const TaskOverview = ({ navigation }: Props) => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Task Overview</Text>
      <Text style={styles.title}>Total Tasks: {totalTasks}</Text>
      <View>
        <Text style={styles.title}>Task Status</Text>
        {Object.entries(statusCount).map(([status, count]) => (
          <View style={styles.card} key={status}>
            <Text style={styles.rowText}>{status}</Text>
            <Text style={styles.rowText}>{count}</Text>
          </View>
        ))}
      </View>
      <View>
        <Text style={styles.title}>Recent Tasks</Text>
        {tasks.map((task) => (
          <Pressable
            style={styles.card}
            key={task.id}
            onPress={() =>
              navigation.navigate("TaskDetail", { taskId: task.id })
            }
          >
            <Text style={styles.rowText}>{task.title}</Text>
            <Text style={styles.rowText}>{task.status}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.lg,
    gap: SPACING.md,
    backgroundColor: COLORS.background,
  },
  heading: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  rowText: {
    fontSize: FONT_SIZE.body,
    fontWeight: "500",
    color: COLORS.textPrimary,
  },
  title: {
    fontSize: FONT_SIZE.title,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    gap: SPACING.md,
  },
  card: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});

export default TaskOverview;
