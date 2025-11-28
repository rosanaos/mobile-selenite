import { Link, router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

export default function profile() {
  return (
    <View>
      <Text>profile 2</Text>
      <Button
        title="Go to definitions"
        onPress={() => router.navigate("/definitions")}
      />

      <Link href="/login">Login 2</Link>
    </View>
  );
}
