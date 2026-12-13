// import { CartProvider } from "@/context/CartContext";
import { CartProvider } from "@/context/CartContext";
import { CheckoutProvider } from "@/context/CheckoutContext";
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { useColorScheme, View } from "react-native";

import FlamingoLoader from "@/components/loading/FlamingoLoader";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  // return (
  //   <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
  //     <View style={{ flex: 1 }}>
  //       <Stack
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <CartProvider>
        <CheckoutProvider>
          <View style={{ flex: 1 }}>
            <Stack screenOptions={{
                headerShown: false,
              }}
          >
            <Stack.Screen name="(tabs)" />
            {/* <Stack.Screen name="events" /> */}
          </Stack>

            {showLoader && (
              <FlamingoLoader fullscreen message="Preparing your experience..." />
            )}
          </View>
        </CheckoutProvider>
      </CartProvider>
    </ThemeProvider>
  );
}
