import { View, Text, Pressable } from "react-native";
import React from "react";

const HomeScreen = () => {
  return (
    <View>
      <Text>Task Management</Text>
      <Text>Đây là phần học cơ bản về Spring và React native</Text>
      <Text>Backend: chưa kết nối</Text>
      <Pressable>
        <Text>check backend</Text>
      </Pressable>
    </View>
  );
};

export default HomeScreen;
