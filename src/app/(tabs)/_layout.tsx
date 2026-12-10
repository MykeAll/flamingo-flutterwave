import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useWindowDimensions } from "react-native";

import { COLORS } from "../../constants/colors";

export default function TabsLayout() {
  const { width } = useWindowDimensions();

  // Responsive breakpoint
  // Mobile / Android-sized screens:
  // icon above label
  //
  // Large screens / tablets / desktop:
  // icon beside label
  const isLargeScreen = width >= 768;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // Flamingo colors
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,

        // Responsive icon/label arrangement
        tabBarLabelPosition: isLargeScreen ? "beside-icon" : "below-icon",

        // Always show labels
        tabBarShowLabel: true,

        // Bottom navigation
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

        // Give every tab equal space
        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        },

        // Navigation text
        tabBarLabelStyle: {
          fontSize: isLargeScreen ? 12 : 11,
          fontWeight: "600",
          marginTop: isLargeScreen ? 0 : 2,
        },

        // Keep the icon at a comfortable size
        tabBarIconStyle: {
          marginTop: 0,
        },

        // Don't allow system font scaling to unexpectedly
        // make labels too large and cause truncation.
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
