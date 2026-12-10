import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  StyleSheet,
  Text,
  View,
} from "react-native";

type FlamingoLoaderProps = {
  message?: string;
  fullscreen?: boolean;
};

export default function FlamingoLoader({
  message = "Preparing your experience...",
  fullscreen = false,
}: FlamingoLoaderProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 650,
        useNativeDriver: false,
      }),

      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 45,
        useNativeDriver: false,
      }),
    ]).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: false,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 900,
          useNativeDriver: false,
        }),
      ]),
    );

    pulse.start();

    return () => {
      pulse.stop();
    };
  }, [fadeAnim, scaleAnim, pulseAnim]);

  return (
    <View
      style={[styles.container, fullscreen ? styles.fullscreen : styles.inline]}
    >
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }, { scale: pulseAnim }],
          },
        ]}
      >
        <View style={styles.logoCircle}>
          <Text style={styles.logoLetter}>F</Text>
        </View>

        <View style={styles.logoAccent} />
      </Animated.View>

      <Animated.View style={{ opacity: fadeAnim }}>
        <Text style={styles.brand}>FLAMINGO</Text>

        <Text style={styles.tagline}>Plan. Connect. Celebrate.</Text>

        <View style={styles.loaderArea}>
          <ActivityIndicator size="small" color="#B60152" />

          <Text style={styles.message}>{message}</Text>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF9FB",
  },

  fullscreen: {
    ...StyleSheet.absoluteFill,
    zIndex: 9999,
  },

  inline: {
    minHeight: 180,
    width: "100%",
  },

  logoContainer: {
    width: 92,
    height: 92,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },

  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#B60152",
    alignItems: "center",
    justifyContent: "center",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 7,
  },

  logoLetter: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800",
    letterSpacing: -2,
  },

  logoAccent: {
    position: "absolute",
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#F8DCE8",
    right: 3,
    top: 7,
  },

  brand: {
    fontSize: 25,
    fontWeight: "900",
    letterSpacing: 4,
    color: "#29232A",
    textAlign: "center",
  },

  tagline: {
    marginTop: 7,
    fontSize: 13,
    color: "#737373",
    textAlign: "center",
    letterSpacing: 0.4,
  },

  loaderArea: {
    marginTop: 26,
    alignItems: "center",
    justifyContent: "center",
  },

  message: {
    marginTop: 9,
    fontSize: 12,
    color: "#737373",
    textAlign: "center",
  },
});

