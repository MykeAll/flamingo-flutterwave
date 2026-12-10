import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { COLORS } from "../../constants/colors";

interface EventProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function EventProgress({
  currentStep,
  totalSteps,
}: EventProgressProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.stepText}>
          Step {currentStep} of {totalSteps}
        </Text>

        <Text style={styles.percent}>
          {Math.round((currentStep / totalSteps) * 100)}%
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.progress,
            {
              width: `${(currentStep / totalSteps) * 100}%`,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  stepText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textSecondary,
  },

  percent: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
  },

  track: {
    height: 6,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: COLORS.primary,
  },
});
