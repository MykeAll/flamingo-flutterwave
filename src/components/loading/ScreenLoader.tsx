import React from "react";
import { StyleSheet, View } from "react-native";

import FlamingoLoader from "./FlamingoLoader";

type ScreenLoaderProps = {
  message?: string;
};

export default function ScreenLoader({
  message = "Loading...",
}: ScreenLoaderProps) {
  return (
    <View style={styles.container}>
      <FlamingoLoader message={message} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9FB",
    alignItems: "center",
    justifyContent: "center",
  },
});
