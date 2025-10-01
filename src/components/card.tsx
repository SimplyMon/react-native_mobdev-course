import React from "react";
import { View, Text, Image } from "react-native";
import CardStyle from "../utils/cardStyle";

const Card = () => {
  return (
    <View style={CardStyle.card}>
      <View style={CardStyle.imageCard}>
        <Image
          style={CardStyle.cardImage}
          source={require("../assets/cover.png")}
        />
      </View>
      <View style={CardStyle.cardContent}>
        <Text style={CardStyle.cardTitle}>ADETCH</Text>
        <Text style={CardStyle.cardDescription}>
          Apps Development and Emerging Technologies Apps Development and
        </Text>
      </View>
    </View>
  );
};

const Card2 = () => {
  return (
    <View>
      <Text>HELLOS</Text>
    </View>
  );
};

export default Card;
