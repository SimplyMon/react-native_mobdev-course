import { View, Text, Image, Button } from "react-native";
import React from "react";

const DynamicContent = () => {
  const price = 1999999;
  const ImageWidht = 300;
  const ImageHeight = 300;
  const CarName = "Lambo";
  const CarRate = 2.5;
  const CarDescript = "Wow Nice Car";
  return (
    <View>
      <Image
        source={require("../assets/mond.png")}
        style={{ width: ImageWidht, height: ImageHeight }}
      />

      <Text>{CarName}</Text>
      <Text>{CarRate}</Text>
      <Text>{price}</Text>
      <Text>{CarDescript}</Text>
      <Button
        title="Add to Cart"
        color="red"
        onPress={() => console.warn("HELLO")}
      />
    </View>
  );
};

export default DynamicContent;
