import { View, Text, Image } from "react-native";
import CardStyle1 from "../utils/cardStyle2";

const Card2 = () => {
  return (
    <View style={CardStyle1.FullCard}>
      <View>
        <Image
          style={CardStyle1.CardImage}
          source={require("../assets/mond.png")}
        />
      </View>
      <View style={CardStyle1.We}>
        <Text style={CardStyle1.Title}>Simon Pasag</Text>
        <Text style={CardStyle1.Descript}>I Love Coding</Text>
      </View>
    </View>
  );
};

export default Card2;
