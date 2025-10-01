import { Text, View, StyleSheet } from "react-native";

const TextComponent = () => {
  return (
    <View>
      <Text style={wew.textStyle}>Simon Pasag</Text>
      <Text>You can Call me mon and i love coding</Text>
    </View>
  );
};

const wew = StyleSheet.create({
  textStyle: {
    fontSize: 20,
    backgroundColor: "blue",
    padding: 20,
    borderRadius: 20,
    color: "yellow",
    margin: 20,
    textAlign: "center",
  },
});

export default TextComponent;
