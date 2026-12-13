import React from "react";
import { ActivityIndicator, View, useWindowDimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Redirect, Tabs } from "expo-router";

import { useAuth } from "@/context/AuthContext";
import { COLORS } from "../../constants/colors";

export default function TabsLayout() {
  const { width } = useWindowDimensions();
  const { isLoading, isAuthenticated } = useAuth();

  // Wait until AuthContext has checked for an existing session.
  // This prevents a returning user from being redirected to Login
  // before their saved session has been restored.
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  // Protect every screen inside the customer tab group.
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  // Responsive breakpoint:
  // Mobile: icon above label.
  // Large screens/tablets/desktop: icon beside label.
  const isLargeScreen = width >= 768;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,

        tabBarLabelPosition: isLargeScreen ? "beside-icon" : "below-icon",
        tabBarShowLabel: true,

        tabBarStyle: {
          height: isLargeScreen ? 64 : 72,
          paddingTop: isLargeScreen ? 0 : 6,
          paddingBottom: isLargeScreen ? 0 : 6,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          backgroundColor: COLORS.white,
          elevation: 8,
          shadowColor: COLORS.black,
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.08,
          shadowRadius: 6,
        },

        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },

        tabBarLabelStyle: {
          fontSize: isLargeScreen ? 12 : 11,
          fontWeight: "600",
          marginTop: isLargeScreen ? 0 : 2,
        },

        tabBarIconStyle: {
          marginTop: 0,
        },

        tabBarAllowFontScaling: false,
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* SEARCH */}
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />

      {/* DISCOVER */}
      <Tabs.Screen
        name="discover"
        options={{
          title: "Discover",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="sparkles-outline" size={size} color={color} />
          ),
        }}
      />

      {/* CART */}
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart-outline" size={size} color={color} />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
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
