import React, { useEffect, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { saveEvent } from "../../store/eventStorage";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { capitalizeFirstLetter } from "../../utils/textFormat";
// const capitalizeFirstLetter = (value: string): string => {
//   if (!value) return "";

//   return value
//     .trim()
//     .toLowerCase()
//     .split(/\s+/)
//     .filter(Boolean)
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// };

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

type ServiceCategory = {
  title: string;
  subtitle: string;
  items: string[];
};

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Essential Services",
    subtitle: "Core things your event may need",
    items: ["Venue", "Canopies & Tents", "Chairs", "Tables"],
  },
  {
    title: "Food & Entertainment",
    subtitle: "Food, music and event entertainment",
    items: ["Catering", "Sound & DJ", "MC & Entertainment"],
  },
  {
    title: "Decor & Media",
    subtitle: "Make the event look and feel special",
    items: ["Decoration", "Lighting", "Photography", "Videography"],
  },
  {
    title: "Operations & Logistics",
    subtitle: "Support services for smooth execution",
    items: ["Power & Generator", "Security", "Ushers", "Logistics & Delivery"],
  },
];

function parseJsonParam<T>(
  value: string | string[] | undefined,
  fallback: T,
): T {
  if (!value) return fallback;

  const raw = Array.isArray(value) ? value[0] : value;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function EventRequirementsScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    eventId?: string;
    eventType?: string;
    eventName?: string;
    guestCount?: string;
    guestRange?: string;
    eventDates?: string;
    locationName?: string;
    address?: string;
    locationDetails?: string;
    selectedServices?: string;
    customNeed?: string;
  }>();

  const eventType = params.eventType ?? "";
  const eventName = params.eventName ?? "";
  const eventId = params.eventId ?? "";

  // Exact number entered on Step 2.
  const guestCount = params.guestCount ?? "";

  // Range selected on Step 2.
  const guestRange = params.guestRange ?? "";

  const eventDates = parseJsonParam<string[]>(params.eventDates, []);

  const locationName = params.locationName ?? "";
  const address = params.address ?? "";
  const locationDetails = params.locationDetails ?? "";

  const initialSelectedServices = parseJsonParam<string[]>(
    params.selectedServices,
    [],
  );

  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialSelectedServices,
  );

  const [customNeed, setCustomNeed] = useState(params.customNeed ?? "");

  const [openCategory, setOpenCategory] = useState<string | null>(
    SERVICE_CATEGORIES[0]?.title ?? null,
  );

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

  function toggleService(service: string) {
    setSelectedServices((current) => {
      if (current.includes(service)) {
        return current.filter((item) => item !== service);
      }

      return [...current, service];
    });
  }

  function continueToWorkspace() {
    // router.push({
    //   pathname: "/events/workspace",
    //   params: {
    //     eventType,
    //     eventName,

    //     // Keep both guest representations.
    //     guestCount: guestCount.trim(),
    //     guestRange: guestRange.trim(),

    //     eventDates: JSON.stringify(eventDates),

    //     locationName: locationName.trim(),
    //     address: address.trim(),
    //     locationDetails: locationDetails.trim(),

    //     selectedServices: JSON.stringify(selectedServices),

    //     customNeed: customNeed.trim(),
    //   },
    // });
    
async function continueToWorkspace() {
  const savedId =
    eventId ||
    `event-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  try {
    await saveEvent({
      id: savedId,
      title: eventName.trim() || capitalizeFirstLetter(eventType),
      type: eventType,
      guestCount: guestCount.trim(),
      guestRange: guestRange.trim(),
      dates: eventDates,
      locationName: locationName.trim(),
      address: address.trim(),
      locationDetails: locationDetails.trim(),
      selectedServices,
      customNeed: customNeed.trim(),
      status: "planning",
      updatedAt: new Date().toISOString(),
    });

    router.push({
      pathname: "/events/workspace",
      params: {
        eventId: savedId,
        eventType,
        eventName,
        guestCount: guestCount.trim(),
        guestRange: guestRange.trim(),
        eventDates: JSON.stringify(eventDates),
        locationName: locationName.trim(),
        address: address.trim(),
        locationDetails: locationDetails.trim(),
        selectedServices: JSON.stringify(selectedServices),
        customNeed: customNeed.trim(),
      },
    });
  } catch (error) {
    console.error("Failed to save event:", error);
  }
}

  }

  function goBackToLocation() {
    router.push({
      pathname: "/events/location",
      params: {
        eventType,
        eventName,
        guestCount: guestCount.trim(),
        guestRange: guestRange.trim(),
      },
    });
  }

  const guestDisplay =
    guestCount.trim() || guestRange.trim() || "Not specified";

  const locationDisplay =
    locationName.trim() || address.trim() || "Location not set";

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [
              {
                translateY: slideAnim,
              },
            ],
          }}
        >
          {/* HEADER */}

          <View style={styles.header}>
            <Pressable
              onPress={goBackToLocation}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.headerCenter}>
              <Text style={styles.stepLabel}>STEP 4 OF 4</Text>

              <Text style={styles.progressText}>100%</Text>
            </View>

            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>

          {/* INTRO */}

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>WHAT DO YOU NEED?</Text>

            <Text style={styles.title}>Let's plan your event</Text>

            <Text style={styles.subtitle}>
              Select the services you think you'll need. Don't worry if you're
              not sure yet — you can change your selections later.
            </Text>
          </View>

          {/* HELPER */}

          <View style={styles.helperCard}>
            <View style={styles.helperIcon}>
              <Text style={styles.helperIconText}>✦</Text>
            </View>

            <View style={styles.helperContent}>
              <Text style={styles.helperTitle}>Not sure what you need?</Text>

              <Text style={styles.helperText}>
                Start with the services that sound relevant. Flamingo can help
                you discover suitable options as you continue planning.
              </Text>
            </View>
          </View>

          {/* SELECTED SERVICES */}

          {selectedServices.length > 0 ? (
            <View style={styles.selectedSection}>
              <View style={styles.selectedHeader}>
                <Text style={styles.selectedTitle}>Selected services</Text>

                <Text style={styles.selectedCount}>
                  {selectedServices.length}
                </Text>
              </View>

              <View style={styles.chipContainer}>
                {selectedServices.map((service) => (
                  <Pressable
                    key={service}
                    onPress={() => toggleService(service)}
                    style={({ pressed }) => [
                      styles.serviceChip,
                      pressed && styles.chipPressed,
                    ]}
                  >
                    <Text style={styles.chipCheck}>✓</Text>

                    <Text style={styles.chipText}>{service}</Text>

                    <Text style={styles.chipRemove}>×</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ) : null}

          {/* CATEGORIES */}

          <View style={styles.categories}>
            {SERVICE_CATEGORIES.map((category) => {
              const isOpen = openCategory === category.title;

              const selectedInCategory = category.items.filter((item) =>
                selectedServices.includes(item),
              ).length;

              return (
                <View
                  key={category.title}
                  style={[
                    styles.categoryCard,
                    isOpen && styles.categoryCardOpen,
                  ]}
                >
                  <Pressable
                    onPress={() =>
                      setOpenCategory(isOpen ? null : category.title)
                    }
                    style={styles.categoryHeader}
                  >
                    <View style={styles.categoryHeaderText}>
                      <Text style={styles.categoryTitle}>{category.title}</Text>

                      <Text style={styles.categorySubtitle}>
                        {category.subtitle}
                      </Text>
                    </View>

                    {selectedInCategory > 0 ? (
                      <View style={styles.categoryBadge}>
                        <Text style={styles.categoryBadgeText}>
                          {selectedInCategory}
                        </Text>
                      </View>
                    ) : null}

                    <Text
                      style={[
                        styles.categoryArrow,
                        isOpen && styles.categoryArrowOpen,
                      ]}
                    >
                      ›
                    </Text>
                  </Pressable>

                  {isOpen ? (
                    <View style={styles.serviceGrid}>
                      {category.items.map((service) => {
                        const selected = selectedServices.includes(service);

                        return (
                          <Pressable
                            key={service}
                            onPress={() => toggleService(service)}
                            style={({ pressed }) => [
                              styles.serviceOption,
                              selected && styles.serviceOptionSelected,
                              pressed && styles.optionPressed,
                            ]}
                          >
                            <View
                              style={[
                                styles.optionCircle,
                                selected && styles.optionCircleSelected,
                              ]}
                            >
                              {selected ? (
                                <Text style={styles.optionCheck}>✓</Text>
                              ) : null}
                            </View>

                            <Text
                              style={[
                                styles.optionText,
                                selected && styles.optionTextSelected,
                              ]}
                            >
                              {service}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  ) : null}
                </View>
              );
            })}
          </View>

          {/* CUSTOM NEED */}

          <View style={styles.customCard}>
            <Text style={styles.customTitle}>Something else?</Text>

            <Text style={styles.customSubtitle}>
              Tell us about anything you need that isn't listed above.
            </Text>

            <TextInput
              value={customNeed}
              autoCapitalize="sentences"
              onChangeText={(text) => setCustomNeed(capitalizeFirstLetter(text))}
              placeholder="e.g. Traditional wedding items, live band..."
              placeholderTextColor={COLORS.textMuted}
              multiline
              textAlignVertical="top"
              style={styles.customInput}
            />
          </View>

          {/* EVENT SUMMARY */}

          <View style={styles.summaryCard}>
            <View style={styles.summaryHeader}>
              <View>
                <Text style={styles.summaryTitle}>Event summary</Text>

                <Text style={styles.summarySubtitle}>
                  We'll use these details to build your event workspace.
                </Text>
              </View>
            </View>

            <View style={styles.summaryDivider} />

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Event</Text>

              <Text style={styles.summaryValue} numberOfLines={1}>
                {eventName || eventType || "Your event"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Guests</Text>

              <Text style={styles.summaryValue}>{guestDisplay}</Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Dates</Text>

              <Text style={styles.summaryValue}>
                {eventDates.length} {eventDates.length === 1 ? "day" : "days"}
              </Text>
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Location</Text>

              <Text style={styles.summaryValue} numberOfLines={2}>
                {locationDisplay}
              </Text>
            </View>
          </View>

          {/* REASSURANCE */}

          <View style={styles.reassuranceCard}>
            <View style={styles.reassuranceIcon}>
              <Text style={styles.reassuranceCheck}>✓</Text>
            </View>

            <View style={styles.reassuranceContent}>
              <Text style={styles.reassuranceTitle}>
                You can change this later
              </Text>

              <Text style={styles.reassuranceText}>
                Your selections are a starting point. You can add, remove, or
                modify services from your event workspace.
              </Text>
            </View>
          </View>

          {/* CONTINUE */}

          <Pressable
            onPress={continueToWorkspace}
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.continuePressed,
            ]}
          >
            <Text style={styles.continueText}>Build My Event</Text>

            <Text style={styles.continueArrow}>→</Text>
          </Pressable>

          <Text style={styles.footerHint}>
            You can continue exploring and add services to your event later.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 55,
    maxWidth: 760,
    width: "100%",
    alignSelf: "center",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 31,
    lineHeight: 34,
    color: COLORS.text,
    marginTop: -3,
  },

  headerCenter: {
    alignItems: "center",
  },

  stepLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
    color: COLORS.primary,
  },

  progressText: {
    marginTop: 3,
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textMuted,
  },

  headerSpacer: {
    width: 44,
  },

  progressTrack: {
    height: 6,
    backgroundColor: "#F8DCE8",
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 15,
  },

  progressFill: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },

  intro: {
    marginTop: 32,
    marginBottom: 22,
  },

  eyebrow: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.7,
    color: COLORS.primary,
    marginBottom: 9,
  },

  title: {
    fontSize: 32,
    lineHeight: 39,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.8,
  },

  subtitle: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textSecondary,
  },

  helperCard: {
    flexDirection: "row",
    backgroundColor: COLORS.primarySoft,
    borderRadius: 19,
    padding: 16,
    marginBottom: 22,
  },

  helperIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },

  helperIconText: {
    color: COLORS.primary,
    fontSize: 19,
    fontWeight: "900",
  },

  helperContent: {
    flex: 1,
    marginLeft: 12,
  },

  helperTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.primaryDark,
  },

  helperText: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },

  selectedSection: {
    marginBottom: 18,
  },

  selectedHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  selectedTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.text,
  },

  selectedCount: {
    marginLeft: 8,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    color: COLORS.white,
    textAlign: "center",
    lineHeight: 22,
    fontSize: 11,
    fontWeight: "900",
  },

  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  serviceChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  chipPressed: {
    opacity: 0.75,
  },

  chipCheck: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "900",
    marginRight: 5,
  },

  chipText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },

  chipRemove: {
    color: COLORS.white,
    fontSize: 15,
    marginLeft: 6,
    lineHeight: 15,
  },

  categories: {
    gap: 10,
  },

  categoryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },

  categoryCardOpen: {
    borderColor: "#F0E3E9",
  },

  categoryHeader: {
    minHeight: 70,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  categoryHeaderText: {
    flex: 1,
  },

  categoryTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.text,
  },

  categorySubtitle: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  categoryBadge: {
    minWidth: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  categoryBadgeText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "900",
  },

  categoryArrow: {
    fontSize: 26,
    color: COLORS.textMuted,
    transform: [{ rotate: "0deg" }],
  },

  categoryArrowOpen: {
    transform: [{ rotate: "90deg" }],
    color: COLORS.primary,
  },

  serviceGrid: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: 12,
    gap: 8,
  },

  serviceOption: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    backgroundColor: COLORS.background,
  },

  serviceOptionSelected: {
    backgroundColor: COLORS.primarySoft,
    borderColor: "#F0E3E9",
  },

  optionPressed: {
    opacity: 0.75,
  },

  optionCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: "#F0E3E9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    backgroundColor: COLORS.white,
  },

  optionCircleSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  optionCheck: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "900",
  },

  optionText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textSecondary,
  },

  optionTextSelected: {
    color: COLORS.primaryDark,
    fontWeight: "800",
  },

  customCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    marginTop: 18,
  },

  customTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: COLORS.text,
  },

  customSubtitle: {
    marginTop: 4,
    marginBottom: 12,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textMuted,
  },

  customInput: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    backgroundColor: COLORS.background,
    padding: 13,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.text,
  },

  summaryCard: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 20,
    padding: 17,
    marginTop: 20,
  },

  summaryHeader: {
    flexDirection: "row",
  },

  summaryTitle: {
    fontSize: 15,
    fontWeight: "900",
    color: COLORS.primaryDark,
  },

  summarySubtitle: {
    marginTop: 4,
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textSecondary,
  },

  summaryDivider: {
    height: 1,
    backgroundColor: "#FCEBF2",
    marginVertical: 11,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 6,
  },

  summaryLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  summaryValue: {
    maxWidth: "62%",
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "right",
  },

  reassuranceCard: {
    flexDirection: "row",
    marginTop: 14,
    padding: 15,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  reassuranceIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  reassuranceCheck: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "900",
  },

  reassuranceContent: {
    flex: 1,
    marginLeft: 11,
  },

  reassuranceTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.text,
  },

  reassuranceText: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textMuted,
  },

  continueButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,

    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 15,

    elevation: 5,
  },

  continuePressed: {
    transform: [
      {
        scale: 0.985,
      },
    ],
    opacity: 0.9,
  },

  continueText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "900",
  },

  continueArrow: {
    color: COLORS.white,
    fontSize: 22,
    marginLeft: 10,
    marginTop: -2,
  },

  footerHint: {
    textAlign: "center",
    marginTop: 12,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  pressed: {
    opacity: 0.7,
  },
});

