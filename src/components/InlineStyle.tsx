import { View } from "react-native";

const InlineStyle = () => {
  return (
    <View>
      <View
        style={{
          backgroundColor: "red",
          width: 200,
          height: 200,
          borderRadius: 100,
          margin: 20,
        }}
      />

      <View
        style={{
          backgroundColor: "blue",
          width: 200,
          height: 200,
          borderRadius: 100,
          margin: 20,
        }}
      />

      <View
        style={{
          backgroundColor: "yellow",
          width: 200,
          height: 200,
          borderRadius: 100,
          margin: 20,
        }}
      />
    </View>
  );
};

export default InlineStyle;
