import { View, StyleSheet } from "react-native";
import TaskCard from "../components/TaskCard";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <TaskCard
        title="Learn React Native"
        description="Understand Components and Props."
        status="In Progress"
        priority="High"
      />
      <TaskCard
        title="Learn Spring Boot"
        description="Practice Dependency Injection."
        status="Pending"
        priority="Medium"
      />
      <TaskCard
        title="Phần bài tập"
        description="Phần này phải tự làm."
        status="Pending"
        priority="Medium"
        dueDate="30/12/2026"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 16,
    gap: 8,
  },
});

export default HomeScreen;
