import { useState } from "react";
import {
  TextInput,
  ScrollView,
  StyleSheet,
  Text,
  Pressable,
} from "react-native";
import { TaskFormState } from "../types/TaskFormState";
import { COLORS, FONT_SIZE, SPACING } from "../styles/theme";

const CreateTaskScreen = () => {
  const [form, setForm] = useState<TaskFormState>({
    title: "",
    description: "",
  });
  const [submittedTask, setSubmittedTask] = useState<TaskFormState | null>(
    null,
  );

  const handleSubmit = () => {
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    const submittedData: TaskFormState = {
      title: form.title.trim(),
      description: form.description.trim(),
    };

    setSubmittedTask(submittedData);
    setError("");

    setForm({
      title: "",
      description: "",
    });
  };

  const [error, setError] = useState<string>("");
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Create Task</Text>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={form.title}
        onChangeText={(title) => setForm((prev) => ({ ...prev, title }))}
        maxLength={100}
      />
      {error !== "" && <Text style={styles.errorText}>{error}</Text>}
      <TextInput
        style={[styles.input, styles.descriptionInput]}
        multiline
        maxLength={500}
        placeholder="Description"
        value={form.description}
        onChangeText={(description) =>
          setForm((prev) => ({ ...prev, description }))
        }
      />
      {submittedTask && (
        <>
          <Text style={styles.heading}>Submitted Task</Text>

          <Text>Title: {submittedTask.title}</Text>

          <Text>
            Description: {submittedTask.description || "No description"}
          </Text>
        </>
      )}

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Create Task</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: SPACING.lg,
    flex: 1,
    gap: SPACING.sm,
  },
  heading: {
    fontSize: FONT_SIZE.heading,
    fontWeight: "700",
    color: COLORS.textPrimary,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  descriptionInput: {
    maxHeight: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: SPACING.md,
    borderRadius: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    color: "red",
    fontSize: FONT_SIZE.caption,
  },
  buttonText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZE.body,
    fontWeight: "600",
  },
});

export default CreateTaskScreen;
