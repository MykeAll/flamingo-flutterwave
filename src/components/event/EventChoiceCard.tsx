import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { COLORS } from "../../constants/colors";

interface EventChoiceCardProps {
  icon: string;
  title: string;
  selected: boolean;
  onPress: () => void;
}

export default function EventChoiceCard({
  icon,
  title,
  selected,
  onPress,
}: EventChoiceCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        selected && styles.cardSelected,
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconBox, selected && styles.iconBoxSelected]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <Text style={[styles.title, selected && styles.titleSelected]}>
        {title}
      </Text>

      {selected && (
        <View style={styles.check}>
          <Text style={styles.checkText}>✓</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    minHeight: 135,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    padding: 15,
    marginBottom: 14,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  cardSelected: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primary,
    borderWidth: 2,
  },

  pressed: {
    transform: [{ scale: 0.97 }],
  },

  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#FFF6F9",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  iconBoxSelected: {
    backgroundColor: COLORS.white,
  },

  icon: {
    fontSize: 30,
  },

  title: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
  },

  titleSelected: {
    color: COLORS.primary,
  },

  check: {
    position: "absolute",
    right: 10,
    top: 10,
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  checkText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "900",
  },
});
