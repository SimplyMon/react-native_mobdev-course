import { View, Image } from "react-native";
import React from "react";

const ImageComponent = () => {
  return (
    <View>
      <Image
        source={require("../assets/mond.png")}
        style={{ width: 200, height: 200, borderRadius: 100 }}
      />
    </View>
  );
};

export default ImageComponent;
