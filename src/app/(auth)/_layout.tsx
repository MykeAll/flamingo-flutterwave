import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect, Stack } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import { COLORS } from "@/constants/colors";

export default function AuthLayout() {
  const { isLoading, isAuthenticated } = useAuth();

  // Wait for the saved session check before deciding where to send the user.
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // An authenticated user does not need to visit Login or Register.
  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "slide_from_right",
        contentStyle: {
          backgroundColor: "#FFFAFC",
        },
      }}
    />
  );
}

const styles = {
  loadingContainer: {
    flex: 1,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    backgroundColor: COLORS.background,
  },
};
