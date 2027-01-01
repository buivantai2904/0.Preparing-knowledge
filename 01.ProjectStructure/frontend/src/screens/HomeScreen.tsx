import { Text, StyleSheet, ScrollView, Pressable } from "react-native";
import TaskCard from "../components/TaskCard";
import { tasks } from "../data/tasks";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { COLORS, FONT_SIZE, SPACING } from "../styles/theme";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen = ({ navigation }: Props) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <Text style={styles.subtitle}>Manage your learning progress</Text>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          title={task.title}
          description={task.description}
          priority={task.priority}
          status={task.status}
          dueDate={task.dueDate}
          onPress={() =>
            navigation.navigate("TaskDetail", {
              taskId: task.id,
            })
          }
        />
      ))}

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("TaskOverview")}
      >
        <Text style={styles.textButton}>Open Task Overview</Text>
      </Pressable>

      <Pressable style={styles.add} onPress={()=> navigation.navigate("CreateTask")}>
        <Text style={styles.textButton}>+</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  button: {
    backgroundColor: COLORS.primary,
    width: "100%",
    padding: SPACING.md,
    borderRadius: SPACING.md,
    justifyContent: "center",
    alignItems: "center",
  },
  textButton: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZE.body,
  },
  heading: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },

  subtitle: {
    fontSize: FONT_SIZE.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  add:{
    position: "absolute",
    borderRadius:50,
    bottom: SPACING.lg,
    left: SPACING.lg,
    backgroundColor: COLORS.primary,
    width:40,
    height:40,
    justifyContent:"center",
    alignItems:"center"
  }
});

export default HomeScreen;
