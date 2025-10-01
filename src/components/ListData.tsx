import { View, FlatList, Text, StyleSheet } from "react-native";
import React from "react";

const ListData = () => {
  const fruits = ["apple", "banana", "orange"];
  return (
    <View>
      <FlatList
        data={fruits}
        renderItem={({ item }) => {
          return <Text>{item}</Text>;
        }}
      />
    </View>
  );
};

export default ListData;
