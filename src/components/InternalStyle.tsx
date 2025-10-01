import { View, Text, StyleSheet } from "react-native";

const InternalStyle = () => {
  return (
    <View>
      <Text style={des.textStyle}>Simon Pasag</Text>
    </View>
  );
};

const des = StyleSheet.create({
  textStyle: {
    color: "blue",
    fontSize: 16,
    backgroundColor: "red",
    margin: 20,
    padding: 20,
  },
});

export default InternalStyle;
