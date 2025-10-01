import { View, Text, Alert, Pressable } from "react-native";
import { StyleSheet } from "react-native";
import React from "react";

const ButtonComponent = () => {
  return (
    <View style={design.container}>
      <Pressable
        style={design.button}
        onPress={() => Alert.alert("YOU CLICKED!!")}
      >
        <Text style={design.textButton}>Click me</Text>
      </Pressable>
      <Pressable style={design.button} onPress={() => alert("YOU CLICKED!!")}>
        <Text style={design.textButton}>Click me</Text>
      </Pressable>
    </View>
  );
};

const design = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 20,
    backgroundColor: "red",
    marginHorizontal: 5,
  },
  textButton: {
    textAlign: "center",
    color: "yellow",
  },
});

export default ButtonComponent;
