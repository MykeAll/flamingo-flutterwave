import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { capitalizeFirstLetter } from "../../utils/textFormat";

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

const GUEST_OPTIONS = [
  "Under 20",
  "20–50",
  "51–100",
  "101–200",
  "201–500",
  "500+",
];

export default function EventDetailsScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    eventType?: string;
    eventName?: string;
    guestCount?: string;
    guestRange?: string;
  }>();

  const [eventName, setEventName] = useState(params.eventName ?? "");

  const [guestCount, setGuestCount] = useState(params.guestCount ?? "");

  const [selectedGuestOption, setSelectedGuestOption] = useState(
    params.guestRange ?? "",
  );

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(25)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const canContinue =
    eventName.trim().length > 0 &&
    (guestCount.trim().length > 0 || selectedGuestOption.length > 0);

  const continueNext = () => {
    if (!canContinue) return;

    router.push({
      pathname: "/events/location",

      params: {
        eventType: params.eventType ?? "",
        eventName: eventName.trim(),

        // Exact number if entered.
        guestCount: guestCount.trim(),

        // Range if selected.
        guestRange: selectedGuestOption,
      },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Event Details</Text>

            <Text style={styles.headerSubtitle}>Tell us a little more</Text>
          </View>

          <View style={styles.headerSpacer} />
        </View>

        {/* PROGRESS */}
        <View style={styles.progressSection}>
          <View style={styles.progressLabels}>
            <Text style={styles.progressStep}>Step 2 of 4</Text>

            <Text style={styles.progressPercent}>50%</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>

        {/* CONTENT */}
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            <Text style={styles.title}>Tell us about your event</Text>

            <Text style={styles.description}>
              These details help Flamingo understand your event and recommend
              relevant services.
            </Text>

            {/* EVENT NAME */}
            <Text style={styles.label}>Event name</Text>

            <TextInput
              value={eventName}
              autoCapitalize="sentences"
              onChangeText={(text) => setEventName(capitalizeFirstLetter(text))}
              placeholder="e.g. Sam & Simi's Wedding"
              placeholderTextColor={COLORS.textMuted}
              style={styles.input}
            />

            {/* GUEST COUNT */}
            <Text style={styles.label}>How many guests are you expecting?</Text>

            <View style={styles.guestGrid}>
              {GUEST_OPTIONS.map((option) => {
                const selected = selectedGuestOption === option;

                return (
                  <Pressable
                    key={option}
                    onPress={() => {
                      setSelectedGuestOption(option);

                      // Clear exact number because
                      // the user selected a range instead.
                      setGuestCount("");
                    }}
                    style={[
                      styles.guestOption,
                      selected && styles.guestOptionSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.guestText,
                        selected && styles.guestTextSelected,
                      ]}
                    >
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* EXACT NUMBER */}
            <Text style={styles.orText}>OR enter an exact number</Text>

            <TextInput
              value={guestCount}
              onChangeText={(value) => {
                const cleaned = value.replace(/[^0-9]/g, "");

                setGuestCount(cleaned);

                // Clear selected range when exact
                // number is entered.
                if (cleaned.length > 0) {
                  setSelectedGuestOption("");
                }
              }}
              keyboardType="number-pad"
              placeholder="Number of guests"
              placeholderTextColor={COLORS.textMuted}
              style={styles.input}
            />

            {/* CURRENT SELECTION PREVIEW */}
            {(guestCount.trim().length > 0 ||
              selectedGuestOption.length > 0) && (
              <View style={styles.selectionPreview}>
                <View style={styles.previewDot} />

                <View style={styles.previewContent}>
                  <Text style={styles.previewLabel}>Guest count</Text>

                  <Text style={styles.previewValue}>
                    {guestCount.trim().length > 0
                      ? `${guestCount} guests`
                      : `${selectedGuestOption} guests`}
                  </Text>
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>

        {/* CONTINUE */}
        <View style={styles.bottomBar}>
          <Pressable
            disabled={!canContinue}
            onPress={continueNext}
            style={[
              styles.continueButton,
              !canContinue && styles.disabledButton,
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
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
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
    backgroundColor: COLORS.border,
    overflow: "hidden",
  },

  progressFill: {
    width: "50%",
    height: "100%",
    backgroundColor: COLORS.primary,
  },

  content: {
    padding: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },

  title: {
    fontSize: 30,
    lineHeight: 38,
    fontWeight: "900",
    color: COLORS.text,
  },

  description: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },

  label: {
    marginTop: 28,
    marginBottom: 9,
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  input: {
    height: 54,
    paddingHorizontal: 16,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    fontSize: 14,
  },

  guestGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  guestOption: {
    width: "31%",
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 5,
  },

  guestOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
  },

  guestText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textAlign: "center",
  },

  guestTextSelected: {
    color: COLORS.primaryDark,
  },

  orText: {
    marginTop: 22,
    marginBottom: 9,
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: "center",
  },

  selectionPreview: {
    marginTop: 16,
    padding: 14,
    borderRadius: 15,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: "#F0E3E9",
    flexDirection: "row",
    alignItems: "center",
  },

  previewDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    marginRight: 11,
  },

  previewContent: {
    flex: 1,
  },

  previewLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textSecondary,
    marginBottom: 2,
  },

  previewValue: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.primaryDark,
  },

  bottomBar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  continueButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  disabledButton: {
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
