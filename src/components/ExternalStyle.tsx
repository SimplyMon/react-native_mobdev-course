import { View, Text } from "react-native";
import MyStyle from "../utils/style";

const ExternalStyle = () => {
  return (
    <View>
      <Text style={MyStyle.textSyle}>ExternalStyle</Text>
    </View>
  );
};

export default ExternalStyle;
