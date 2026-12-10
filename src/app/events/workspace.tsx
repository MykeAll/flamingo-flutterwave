// WORKSPACE.TSX

import React, { useEffect, useRef } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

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
  success: "#16A34A",
};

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

export default function EventWorkspaceScreen() {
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

  const guestCount = params.guestCount ?? "";
  const guestRange = params.guestRange ?? "";

  const eventDates = parseJsonParam<string[]>(params.eventDates, []);

  const selectedServices = parseJsonParam<string[]>(
    params.selectedServices,
    [],
  );

  const locationName = params.locationName ?? "";

  const address = params.address ?? "";

  const locationDetails = params.locationDetails ?? "";

  const customNeed = params.customNeed ?? "";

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

  const guestDisplay = guestCount.trim()
    ? `${guestCount.trim()} guests`
    : guestRange.trim()
      ? `${guestRange.trim()} guests`
      : "Not set";

  const locationDisplay =
    locationName.trim() || address.trim() || "Location not set";

  function editRequirements() {
    router.push({
      pathname: "/events/requirements",
      params: {
        eventId,
        eventType,
        eventName,

        guestCount: guestCount.trim(),
        guestRange: guestRange.trim(),

        eventDates: JSON.stringify(eventDates),

        locationName,
        address,
        locationDetails,

        selectedServices: JSON.stringify(selectedServices),

        customNeed,
      },
    });
  }

  function editLocation() {
    router.push({
      pathname: "/events/location",
      params: {
        eventId,
        eventType,
        eventName,
        guestCount: guestCount.trim(),
        guestRange: guestRange.trim(),
      },
    });
  }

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
            <View>
              <Text style={styles.eyebrow}>YOUR EVENT</Text>

              <Text style={styles.title}>
                {eventName || eventType || "Event Workspace"}
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />

              <Text style={styles.statusText}>Planning</Text>
            </View>
          </View>

          <Text style={styles.subtitle}>
            Your event workspace is ready. Explore services, build your event
            and manage everything from one place.
          </Text>

          {/* EVENT OVERVIEW */}

          <View style={styles.overviewCard}>
            <View style={styles.overviewHeader}>
              <View>
                <Text style={styles.overviewTitle}>Event overview</Text>

                <Text style={styles.overviewSubtitle}>
                  Your planning information
                </Text>
              </View>

              <Pressable onPress={editRequirements} style={styles.editButton}>
                <Text style={styles.editButtonText}>Edit</Text>
              </Pressable>
            </View>

            <View style={styles.divider} />

            {/* GUESTS */}

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Text style={styles.infoIconText}>👥</Text>
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Guests</Text>

                <Text style={styles.infoValue}>{guestDisplay}</Text>
              </View>
            </View>

            {/* DATES */}

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Text style={styles.infoIconText}>📅</Text>
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Event dates</Text>

                <Text style={styles.infoValue}>
                  {eventDates.length > 0
                    ? `${eventDates.length} ${
                        eventDates.length === 1 ? "day" : "days"
                      } selected`
                    : "Dates not set"}
                </Text>

                {eventDates.length > 0 ? (
                  <Text style={styles.infoSecondary}>
                    {eventDates.join(" • ")}
                  </Text>
                ) : null}
              </View>
            </View>

            {/* LOCATION */}

            <View style={styles.infoRow}>
              <View style={styles.infoIcon}>
                <Text style={styles.infoIconText}>📍</Text>
              </View>

              <View style={styles.infoContent}>
                <Text style={styles.infoLabel}>Location</Text>

                <Text style={styles.infoValue}>{locationDisplay}</Text>

                {address.trim() ? (
                  <Text style={styles.infoSecondary}>{address}</Text>
                ) : null}

                {locationDetails.trim() ? (
                  <Text style={styles.infoSecondary} numberOfLines={2}>
                    {locationDetails}
                  </Text>
                ) : null}
              </View>

              <Pressable onPress={editLocation} style={styles.smallEditButton}>
                <Text style={styles.smallEditText}>Edit</Text>
              </Pressable>
            </View>
          </View>

          {/* SERVICES */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Your selected services</Text>

                <Text style={styles.sectionSubtitle}>
                  Services you've identified for this event.
                </Text>
              </View>

              <View style={styles.countBadge}>
                <Text style={styles.countBadgeText}>
                  {selectedServices.length}
                </Text>
              </View>
              {/* <Pressable onPress={editLocation} style={styles.smallEditButton}>
                <Text style={styles.smallEditText}>Edit</Text>
              </Pressable> */}
            </View>

            {selectedServices.length > 0 ? (
              <View style={styles.servicesCard}>
                {selectedServices.map((service, index) => (
                  <View
                    key={service}
                    style={[
                      styles.serviceRow,
                      index < selectedServices.length - 1 &&
                        styles.serviceRowBorder,
                    ]}
                  >
                    <View style={styles.serviceCheck}>
                      <Text style={styles.serviceCheckText}>✓</Text>
                    </View>

                    <Text style={styles.serviceName}>{service}</Text>

                    <Text style={styles.serviceArrow}>›</Text>
                  </View>
                ))}
              </View>
            ) : (
              <View style={styles.emptyCard}>
                <Text style={styles.emptyIcon}>+</Text>

                <Text style={styles.emptyTitle}>No services selected yet</Text>

                <Text style={styles.emptyText}>
                  Browse the marketplace to discover venues, catering, decor,
                  entertainment and more.
                </Text>

                <Pressable
                  onPress={editRequirements}
                  style={styles.emptyButton}
                >
                  <Text style={styles.emptyButtonText}>Add Services</Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* CUSTOM NEED */}

          {customNeed.trim() ? (
            <View style={styles.customCard}>
              <Text style={styles.customEyebrow}>SPECIAL REQUEST</Text>

              <Text style={styles.customText}>{customNeed}</Text>
            </View>
          ) : null}

          {/* MARKETPLACE CTA */}

          <View style={styles.marketplaceCard}>
            <View style={styles.marketplaceIcon}>
              <Text style={styles.marketplaceIconText}>✦</Text>
            </View>

            <Text style={styles.marketplaceTitle}>
              Start building your event
            </Text>

            <Text style={styles.marketplaceText}>
              Discover vendors and listings that match your event dates, guest
              size and location.
            </Text>

            <Pressable
              // onPress={() => {
                // Marketplace route will be connected
                // when the listing experience is added.
              // }}
              onPress={() => {
  router.push({
    pathname: "/(tabs)/search",
    params: {
      eventId,
      eventType,
      eventName,
      guestCount,
      guestRange,
      eventDates,
      locationName,
      address,
      locationDetails,
      selectedServices,
      customNeed,
    },
  });
}}
              style={styles.marketplaceButton}
            >
              <Text style={styles.marketplaceButtonText}>Explore Services</Text>

              <Text style={styles.marketplaceButtonArrow}>→</Text>
            </Pressable>
          </View>

          {/* PLANNING PROGRESS */}

          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressTitle}>Planning progress</Text>

                <Text style={styles.progressSubtitle}>
                  Your event foundation is ready.
                </Text>
              </View>

              <Text style={styles.progressPercentage}>25%</Text>
            </View>

            <View style={styles.progressBar}>
              <View style={styles.progressBarFill} />
            </View>

            <Text style={styles.progressHint}>
              Next: explore services and add suitable listings to your event.
            </Text>
          </View>

          <Text style={styles.footerHint}>
            Flamingo keeps your event details together as you plan.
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
    paddingTop: 25,
    paddingBottom: 55,
    maxWidth: 760,
    width: "100%",
    alignSelf: "center",
  },

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 1.5,
    color: COLORS.primary,
    marginBottom: 6,
  },

  title: {
    fontSize: 30,
    lineHeight: 37,
    fontWeight: "900",
    color: COLORS.text,
    letterSpacing: -0.7,
    maxWidth: "75%",
  },

  subtitle: {
    marginTop: 11,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.success,
    marginRight: 6,
  },

  statusText: {
    fontSize: 10,
    fontWeight: "900",
    color: "#166534",
  },

  overviewCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 21,
    padding: 17,
    marginTop: 22,
  },

  overviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  overviewTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.text,
  },

  overviewSubtitle: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
  },

  editButtonText: {
    fontSize: 11,
    fontWeight: "900",
    color: COLORS.primary,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 15,
  },

  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  infoIconText: {
    fontSize: 17,
  },

  infoContent: {
    flex: 1,
    marginLeft: 11,
    paddingRight: 7,
  },

  infoLabel: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },

  infoValue: {
    marginTop: 3,
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
  },

  infoSecondary: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textSecondary,
  },

  smallEditButton: {
    paddingHorizontal: 7,
    paddingVertical: 5,
  },

  smallEditText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
  },

  section: {
    marginTop: 27,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.text,
  },

  sectionSubtitle: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  countBadge: {
    minWidth: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  countBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "900",
  },

  servicesCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 19,
    overflow: "hidden",
  },

  serviceRow: {
    minHeight: 55,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  serviceRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  serviceCheck: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  serviceCheckText: {
    color: COLORS.success,
    fontSize: 14,
    fontWeight: "900",
  },

  serviceName: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },

  serviceArrow: {
    fontSize: 23,
    color: COLORS.textMuted,
  },

  emptyCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 19,
    padding: 20,
    alignItems: "center",
  },

  emptyIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    backgroundColor: COLORS.primarySoft,
    color: COLORS.primary,
    fontSize: 25,
    textAlign: "center",
    lineHeight: 42,
  },

  emptyTitle: {
    marginTop: 11,
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.text,
  },

  emptyText: {
    marginTop: 5,
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textMuted,
    textAlign: "center",
  },

  emptyButton: {
    marginTop: 13,
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 9,
  },

  emptyButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "900",
  },

  customCard: {
    marginTop: 16,
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  customEyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.2,
    color: COLORS.primary,
  },

  customText: {
    marginTop: 7,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.text,
  },

  marketplaceCard: {
    marginTop: 20,
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
  },

  marketplaceIcon: {
    width: 45,
    height: 45,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },

  marketplaceIconText: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "900",
  },

  marketplaceTitle: {
    marginTop: 12,
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.white,
    textAlign: "center",
  },

  marketplaceText: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 18,
    color: "#FCEBF2",
    textAlign: "center",
    maxWidth: 500,
  },

  marketplaceButton: {
    marginTop: 15,
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  marketplaceButtonText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: "900",
  },

  marketplaceButtonArrow: {
    color: COLORS.primaryDark,
    fontSize: 18,
    marginLeft: 8,
  },

  progressCard: {
    marginTop: 18,
    backgroundColor: COLORS.surface,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  progressTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.text,
  },

  progressSubtitle: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  progressPercentage: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.primary,
  },

  progressBar: {
    height: 7,
    borderRadius: 10,
    backgroundColor: "#F8DCE8",
    overflow: "hidden",
    marginTop: 14,
  },

  progressBarFill: {
    width: "25%",
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },

  progressHint: {
    marginTop: 8,
    fontSize: 10,
    lineHeight: 16,
    color: COLORS.textMuted,
  },

  footerHint: {
    textAlign: "center",
    marginTop: 13,
    fontSize: 11,
    color: COLORS.textMuted,
  },
});
