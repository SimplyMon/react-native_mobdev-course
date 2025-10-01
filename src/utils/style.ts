import { StyleSheet } from "react-native";

const MyStyle = StyleSheet.create({
  textSyle: {
    color: "black",
    fontSize: 20,
    margin: 20,
    padding: 20,
    // iOS shadow
    shadowColor: "red",
    shadowOpacity: 0.2,
    shadowOffset: { width: 1, height: 1 }, // Corrected to shadowOffset
    shadowRadius: 5,
    // Android shadow (elevation)
    elevation: 5,
  },
});

export default MyStyle;
