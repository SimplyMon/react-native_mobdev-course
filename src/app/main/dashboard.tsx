// app/main/dashboard.tsx
import React from "react";
import { View, Text, Button } from "react-native";
import { signOut } from "firebase/auth";
import { useRouter } from "expo-router";
import { auth } from "@/firebaseConfig";

export default function Welcome() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut(auth);
    router.replace("/");
  };

  return (
    <View>
      <Text>Welcome to the App! this is the dashoard</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
}
