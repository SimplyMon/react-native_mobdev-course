import { StyleSheet } from "react-native";

const CardStyle1 = StyleSheet.create({
  FullCard: {
    backgroundColor: "white",
    margin: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: "black",
    shadowOpacity: 0.2,
    shadowOffset: { width: 1, height: 2 },
    shadowRadius: 5,
    elevation: 7,
    overflow: "hidden",
  },
  CardImage: {
    height: 200,
    width: "100%",
    borderRadius: 200,
    alignContent: "center",
    alignItems: "center",
    justifyContent: "center",
  },
  Image: {
    padding: 20,
  },
  We: {
    marginTop: 40,
    textAlign: "center",
    margin: 10,
  },
  Descript: {
    marginTop: 10,
    fontSize: 16,
    textAlign: "center",
  },
  Title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default CardStyle1;
