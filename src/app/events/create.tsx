import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

const COLORS = {
  primary: "#B60152",
  primaryDark: "#C40032",
  primarySoft: "#FCEBF2",
  background: "#FFF9FB",
  surface: "#FFFFFF",
  text: "#29232A",
  textSecondary: "#737373",
  textMuted: "#737373",
  border: "#F0E3E9",
  white: "#FFFFFF",
};

type EventType = {
  id: string;
  icon: string;
  title: string;
  description: string;
};

const EVENT_TYPES: EventType[] = [
  {
    id: "wedding",
    icon: "💍",
    title: "Wedding",
    description: "Plan your perfect wedding celebration",
  },
  {
    id: "birthday",
    icon: "🎂",
    title: "Birthday",
    description: "Create a memorable birthday event",
  },
  {
    id: "corporate",
    icon: "🏢",
    title: "Corporate Event",
    description: "Meetings, conferences and business events",
  },
  {
    id: "graduation",
    icon: "🎓",
    title: "Graduation",
    description: "Celebrate an important achievement",
  },
  {
    id: "naming",
    icon: "👶",
    title: "Naming Ceremony",
    description: "Celebrate your new family member",
  },
  {
    id: "party",
    icon: "🎉",
    title: "Party",
    description: "Bring people together and celebrate",
  },
  {
    id: "funeral",
    icon: "🕊️",
    title: "Funeral",
    description: "Plan and coordinate a respectful ceremony",
  },
  {
    id: "religious",
    icon: "✨",
    title: "Religious Event",
    description: "Organize a religious or community event",
  },
  {
    id: "other",
    icon: "📅",
    title: "Other",
    description: "Create a custom event",
  },
];

export default function CreateEventScreen() {
  const router = useRouter();

  const [selectedType, setSelectedType] = useState<string | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const continueToNextStep = () => {
    if (!selectedType) return;

    router.push({
      pathname: "/events/details",
      params: {
        eventType: selectedType,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={styles.backButton}
            accessibilityLabel="Go back"
          >
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Plan Your Event</Text>
            <Text style={styles.headerSubtitle}>
              Let's create something memorable
            </Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        {/* Progress */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressStep}>Step 1 of 4</Text>

            <Text style={styles.progressPercent}>25%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* Content */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.eyebrow}>LET'S GET STARTED</Text>

            <Text style={styles.title}>What are you planning?</Text>

            <Text style={styles.description}>
              Choose the type of event you're organizing. We'll use this to help
              you discover the services and vendors you'll need.
            </Text>

            <View style={styles.cards}>
              {EVENT_TYPES.map((event) => {
                const selected = selectedType === event.id;

                return (
                  <Pressable
                    key={event.id}
                    onPress={() => setSelectedType(event.id)}
                    style={[styles.card, selected && styles.cardSelected]}
                  >
                    <View
                      style={[
                        styles.iconContainer,
                        selected && styles.iconContainerSelected,
                      ]}
                    >
                      <Text style={styles.icon}>{event.icon}</Text>
                    </View>

                    <View style={styles.cardContent}>
                      <Text
                        style={[
                          styles.cardTitle,
                          selected && styles.cardTitleSelected,
                        ]}
                      >
                        {event.title}
                      </Text>

                      <Text style={styles.cardDescription}>
                        {event.description}
                      </Text>
                    </View>

                    <View
                      style={[styles.radio, selected && styles.radioSelected]}
                    >
                      {selected && <View style={styles.radioInner} />}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>
        </ScrollView>

        {/* Bottom Action */}
        <View style={styles.bottomBar}>
          <Pressable
            disabled={!selectedType}
            onPress={continueToNextStep}
            style={[
              styles.continueButton,
              !selectedType && styles.continueButtonDisabled,
            ]}
          >
            <Text style={styles.continueText}>Continue</Text>

            <Text style={styles.continueArrow}>→</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    minHeight: 74,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 34,
    lineHeight: 36,
    color: COLORS.primaryDark,
    marginTop: -3,
  },

  headerText: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  headerSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  headerSpacer: {
    width: 42,
  },

  progressSection: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 6,
  },

  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },

  progressStep: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },

  progressPercent: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textMuted,
  },

  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
    backgroundColor: COLORS.border,
  },

  progressFill: {
    width: "25%",
    height: "100%",
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 30,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.5,
    color: COLORS.primary,
    marginBottom: 8,
  },

  title: {
    fontSize: width < 380 ? 28 : 32,
    lineHeight: 38,
    fontWeight: "900",
    color: COLORS.text,
  },

  description: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    maxWidth: 600,
  },

  cards: {
    marginTop: 24,
    gap: 12,
  },

  card: {
    minHeight: 88,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    flexDirection: "row",
    alignItems: "center",
  },

  cardSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },

  iconContainer: {
    width: 54,
    height: 54,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF6F9",
  },

  iconContainerSelected: {
    backgroundColor: COLORS.white,
  },

  icon: {
    fontSize: 27,
  },

  cardContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 10,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.text,
  },

  cardTitleSelected: {
    color: COLORS.primaryDark,
  },

  cardDescription: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  radio: {
    width: 23,
    height: 23,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#F0E3E9",
    alignItems: "center",
    justifyContent: "center",
  },

  radioSelected: {
    borderColor: COLORS.primary,
  },

  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },

  continueButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  continueButtonDisabled: {
    opacity: 0.45,
  },

  continueText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },

  continueArrow: {
    marginLeft: 10,
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "700",
  },
});
