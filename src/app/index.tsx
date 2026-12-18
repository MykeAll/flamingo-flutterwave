// import { Redirect } from "expo-router";

// export default function Index() {
//   return <Redirect href="/(tabs)" />;
// }



import React from "react";
import { ActivityIndicator, View } from "react-native";
import { Redirect } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import { COLORS } from "@/constants/colors";

export default function Index() {
  const { isLoading, isAuthenticated } = useAuth();

  // Wait until AuthContext has finished restoring/checking the saved session.
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // Send returning users to the app and new/logged-out users to Login.
  return (
    <Redirect href={isAuthenticated ? "/(tabs)" : "/(auth)/login"} />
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
