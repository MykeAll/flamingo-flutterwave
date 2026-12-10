// LOCATION.TSX
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Animated,
  Platform,



  
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { capitalizeFirstLetter } from "../../utils/textFormat";

const COLORS = {
  primary: "#B60152",
  primaryDark: "#C40032",
  primarySoft: "#FCEBF2",
  success: "#16A34A",
  danger: "#DC2626",
  background: "#FFF9FB",
  surface: "#FFFFFF",
  text: "#29232A",
  textSecondary: "#737373",
  textMuted: "#737373",
  border: "#F0E3E9",
  white: "#FFFFFF",
  black: "#000000",
};

type EventDate = {
  id: string;
  date: string;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function formatDate(dateString: string) {
  if (!dateString) return "";

  const date = new Date(`${dateString}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function toDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function EventLocationScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    eventType?: string;
    eventName?: string;
    guestCount?: string;
    guestRange?: string;
  }>();

  const eventType = params.eventType ?? "";
  const eventName = params.eventName ?? "";

  // Exact number entered by the customer.
  const guestCount = params.guestCount ?? "";

  // Guest range selected by the customer.
  const guestRange = params.guestRange ?? "";

  const today = useMemo(() => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    return date;
  }, []);

  const [calendarMonth, setCalendarMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [eventDates, setEventDates] = useState<EventDate[]>([
    {
      id: createId(),
      date: "",
    },
  ]);

  const [activeDateId, setActiveDateId] = useState<string | null>(
    eventDates[0].id,
  );

  const [locationName, setLocationName] = useState("");
  const [address, setAddress] = useState("");
  const [locationDetails, setLocationDetails] = useState("");

  const [error, setError] = useState("");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: false,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 650,
        useNativeDriver: false,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const activeDate = eventDates.find((item) => item.id === activeDateId);

  const daysInMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() + 1,
    0,
  ).getDate();

  const firstDayOfMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth(),
    1,
  ).getDay();

  const calendarDays: Array<number | null> = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  function changeMonth(direction: number) {
    setCalendarMonth(
      new Date(
        calendarMonth.getFullYear(),
        calendarMonth.getMonth() + direction,
        1,
      ),
    );
  }

  function selectCalendarDate(day: number) {
    const selectedDate = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day,
    );

    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return;
    }

    if (!activeDateId) {
      return;
    }

    const dateString = toDateString(selectedDate);

    setEventDates((current) =>
      current.map((item) => {
        if (item.id === activeDateId) {
          return {
            ...item,
            date: dateString,
          };
        }

        return item;
      }),
    );

    setError("");
  }

  function addAnotherDate() {
    const newDate: EventDate = {
      id: createId(),
      date: "",
    };

    setEventDates((current) => [...current, newDate]);
    setActiveDateId(newDate.id);
    setError("");
  }

  function removeDate(id: string) {
    if (eventDates.length === 1) {
      setError("Your event must have at least one date.");
      return;
    }

    const remainingDates = eventDates.filter((item) => item.id !== id);

    setEventDates(remainingDates);

    if (activeDateId === id) {
      setActiveDateId(remainingDates[0]?.id ?? null);
    }

    setError("");
  }

  function isDateSelected(day: number) {
    const dateString = toDateString(
      new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day),
    );

    return eventDates.some((item) => item.date === dateString);
  }

  function isActiveDate(day: number) {
    if (!activeDate?.date) {
      return false;
    }

    const dateString = toDateString(
      new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), day),
    );

    return activeDate.date === dateString;
  }

  function isPastDate(day: number) {
    const date = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day,
    );

    date.setHours(0, 0, 0, 0);

    return date < today;
  }

  function continueToRequirements() {
    const incompleteDate = eventDates.find((item) => !item.date);

    if (incompleteDate) {
      setError("Please select a date for every event day.");
      setActiveDateId(incompleteDate.id);
      return;
    }

    if (!locationName.trim()) {
      setError("Please enter the event location name.");
      return;
    }

    if (!address.trim()) {
      setError("Please enter the event address.");
      return;
    }

    const sortedDates = [...eventDates].map((item) => item.date).sort();

    router.push({
      pathname: "/events/requirements",

      params: {
        eventType,
        eventName,

        // Preserve exact guest number.
        guestCount: guestCount.trim(),

        // Preserve selected guest range.
        guestRange: guestRange.trim(),

        eventDates: JSON.stringify(sortedDates),

        locationName: locationName.trim(),
        address: address.trim(),
        locationDetails: locationDetails.trim(),
      },
    });
  }

  /*
   * What should be displayed in the summary:
   *
   * Exact number takes priority.
   * Otherwise show the selected range.
   */
  const guestDisplay =
    guestCount.trim() || guestRange.trim() || "Not specified";

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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
              onPress={() => router.back()}
              style={({ pressed }) => [
                styles.backButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.backIcon}>‹</Text>
            </Pressable>

            <View style={styles.headerCenter}>
              <Text style={styles.stepLabel}>STEP 3 OF 4</Text>

              <Text style={styles.progressText}>75%</Text>
            </View>

            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>

          {/* INTRO */}

          <View style={styles.intro}>
            <Text style={styles.eyebrow}>EVENT DETAILS</Text>

            <Text style={styles.title}>When & where is your event?</Text>

            <Text style={styles.subtitle}>
              Tell us when your event is happening and where it will take place.
              Your dates and location will help us find suitable services for
              you.
            </Text>
          </View>

          {/* EVENT DATES */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Event dates</Text>

                <Text style={styles.sectionSubtitle}>
                  Your event can span multiple days.
                </Text>
              </View>

              <View style={styles.requiredBadge}>
                <Text style={styles.requiredText}>Required</Text>
              </View>
            </View>

            {eventDates.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.dateCard,
                  activeDateId === item.id && styles.dateCardActive,
                ]}
              >
                <Pressable
                  onPress={() => setActiveDateId(item.id)}
                  style={styles.dateCardMain}
                >
                  <View style={styles.dayNumber}>
                    <Text style={styles.dayNumberText}>{index + 1}</Text>
                  </View>

                  <View style={styles.dateInfo}>
                    <Text style={styles.dateDayLabel}>
                      {index === 0 ? "Event Day 1" : `Event Day ${index + 1}`}
                    </Text>

                    {item.date ? (
                      <Text style={styles.selectedDateText}>
                        {formatDate(item.date)}
                      </Text>
                    ) : (
                      <Text style={styles.chooseDateText}>
                        Tap to choose a date
                      </Text>
                    )}
                  </View>

                  {item.date ? (
                    <View style={styles.checkCircle}>
                      <Text style={styles.checkText}>✓</Text>
                    </View>
                  ) : null}
                </Pressable>

                {eventDates.length > 1 ? (
                  <Pressable
                    onPress={() => removeDate(item.id)}
                    style={({ pressed }) => [
                      styles.removeDateButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.removeDateText}>Remove</Text>
                  </Pressable>
                ) : null}
              </View>
            ))}

            <Pressable
              onPress={addAnotherDate}
              style={({ pressed }) => [
                styles.addDateButton,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.addIcon}>
                <Text style={styles.addIconText}>+</Text>
              </View>

              <View>
                <Text style={styles.addDateTitle}>Add another date</Text>

                <Text style={styles.addDateSubtitle}>For multi-day events</Text>
              </View>
            </Pressable>
          </View>

          {/* CALENDAR */}

          <View style={styles.calendarCard}>
            <View style={styles.calendarHeader}>
              <Pressable
                onPress={() => changeMonth(-1)}
                style={({ pressed }) => [
                  styles.monthButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.monthArrow}>‹</Text>
              </Pressable>

              <View style={styles.monthTitleContainer}>
                <Text style={styles.monthTitle}>
                  {MONTHS[calendarMonth.getMonth()]}
                </Text>

                <Text style={styles.yearTitle}>
                  {calendarMonth.getFullYear()}
                </Text>
              </View>

              <Pressable
                onPress={() => changeMonth(1)}
                style={({ pressed }) => [
                  styles.monthButton,
                  pressed && styles.pressed,
                ]}
              >
                <Text style={styles.monthArrow}>›</Text>
              </Pressable>
            </View>

            <View style={styles.weekRow}>
              {WEEK_DAYS.map((day) => (
                <Text key={day} style={styles.weekDay}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return (
                    <View key={`empty-${index}`} style={styles.calendarDay} />
                  );
                }

                const selected = isDateSelected(day);

                const active = isActiveDate(day);

                const past = isPastDate(day);

                return (
                  <Pressable
                    key={`${calendarMonth.getFullYear()}-${calendarMonth.getMonth()}-${day}`}
                    disabled={past}
                    onPress={() => selectCalendarDate(day)}
                    style={({ pressed }) => [
                      styles.calendarDay,
                      pressed && !past && styles.calendarPressed,
                    ]}
                  >
                    <View
                      style={[
                        styles.calendarDayCircle,
                        selected && styles.calendarSelected,
                        active && styles.calendarActive,
                        past && styles.calendarPast,
                      ]}
                    >
                      <Text
                        style={[
                          styles.calendarDayText,
                          selected && styles.calendarSelectedText,
                          active && styles.calendarActiveText,
                          past && styles.calendarPastText,
                        ]}
                      >
                        {day}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.calendarHint}>
              <View style={styles.hintDot} />

              <Text style={styles.calendarHintText}>
                Select a date for the active event day above.
              </Text>
            </View>
          </View>

          {/* LOCATION */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Event location</Text>

                <Text style={styles.sectionSubtitle}>
                  Where should your services be delivered?
                </Text>
              </View>

              <View style={styles.requiredBadge}>
                <Text style={styles.requiredText}>Required</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Venue / location name</Text>

              <TextInput
                value={locationName}
                autoCapitalize="sentences"
                onChangeText={(text) =>
                  setLocationName(capitalizeFirstLetter(text))
                }
                placeholder="e.g. Civic Centre, Lekki"
                placeholderTextColor={COLORS.textMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Address</Text>

              <TextInput
                value={address}
                autoCapitalize="sentences"
                onChangeText={(value) => {
                  setAddress(value);
                  setError("");
                }}
                placeholder="Enter the full event address"
                placeholderTextColor={COLORS.textMuted}
                style={styles.input}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Additional location details
                <Text style={styles.optional}> Optional</Text>
              </Text>

              <TextInput
                value={locationDetails}
                onChangeText={setLocationDetails}
                placeholder="Landmark, gate, floor, parking instructions..."
                placeholderTextColor={COLORS.textMuted}
                style={[styles.input, styles.textArea]}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>

          {/* ERROR */}

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorIcon}>!</Text>

              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* SUMMARY */}

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Your event so far</Text>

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
                {eventDates.filter((item) => item.date).length}{" "}
                {eventDates.length === 1 ? "day" : "days"}
              </Text>
            </View>
          </View>

          {/* CONTINUE */}

          <Pressable
            onPress={continueToRequirements}
            style={({ pressed }) => [
              styles.continueButton,
              pressed && styles.continuePressed,
            ]}
          >
            <Text style={styles.continueText}>Continue</Text>

            <Text style={styles.continueArrow}>→</Text>
          </Pressable>

          <Text style={styles.footerHint}>
            You can review and change your event details later.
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
    paddingTop: Platform.OS === "web" ? 30 : 18,
    paddingBottom: 50,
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
    width: "75%",
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 10,
  },

  intro: {
    marginTop: 32,
    marginBottom: 28,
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
    maxWidth: 650,
  },

  section: {
    marginTop: 8,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: COLORS.textMuted,
  },

  requiredBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: COLORS.primarySoft,
  },

  requiredText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    marginBottom: 10,
    padding: 12,
  },

  dateCardActive: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },

  dateCardMain: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  dayNumber: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  dayNumberText: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.primary,
  },

  dateInfo: {
    flex: 1,
    marginLeft: 12,
  },

  dateDayLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  selectedDateText: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },

  chooseDateText: {
    marginTop: 3,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primary,
  },

  checkCircle: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: "#DCFCE7",
    alignItems: "center",
    justifyContent: "center",
  },

  checkText: {
    color: COLORS.success,
    fontWeight: "900",
    fontSize: 15,
  },

  removeDateButton: {
    paddingHorizontal: 8,
    paddingVertical: 9,
    marginLeft: 7,
  },

  removeDateText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: "700",
  },

  addDateButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#F0E3E9",
    borderStyle: "dashed",
    backgroundColor: "#FFF6F9",
    marginTop: 2,
  },

  addIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  addIconText: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: "500",
    lineHeight: 27,
  },

  addDateTitle: {
    marginLeft: 11,
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primary,
  },

  addDateSubtitle: {
    marginLeft: 11,
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textMuted,
  },

  calendarCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    marginTop: 22,
    marginBottom: 30,

    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.04,
    shadowRadius: 14,

    elevation: 2,
  },

  calendarHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  monthButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
  },

  monthArrow: {
    fontSize: 27,
    color: COLORS.text,
    marginTop: -2,
  },

  monthTitleContainer: {
    alignItems: "center",
  },

  monthTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
  },

  yearTitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textMuted,
  },

  weekRow: {
    flexDirection: "row",
    marginTop: 20,
    marginBottom: 8,
  },

  weekDay: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.textMuted,
  },

  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  calendarDay: {
    width: "14.2857%",
    height: 45,
    alignItems: "center",
    justifyContent: "center",
  },

  calendarPressed: {
    opacity: 0.65,
  },

  calendarDayCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },

  calendarSelected: {
    backgroundColor: COLORS.primarySoft,
  },

  calendarActive: {
    backgroundColor: COLORS.primary,
  },

  calendarPast: {
    opacity: 0.35,
  },

  calendarDayText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
  },

  calendarSelectedText: {
    color: COLORS.primary,
    fontWeight: "900",
  },

  calendarActiveText: {
    color: COLORS.white,
    fontWeight: "900",
  },

  calendarPastText: {
    color: COLORS.textMuted,
  },

  calendarHint: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 13,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  hintDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: 8,
  },

  calendarHintText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textMuted,
  },

  inputGroup: {
    marginBottom: 16,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 8,
  },

  optional: {
    color: COLORS.textMuted,
    fontWeight: "500",
  },

  input: {
    width: "100%",
    minHeight: 52,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 15,
    fontSize: 14,
    color: COLORS.text,

    ...(Platform.OS === "web"
      ? {
          outlineStyle: "none",
        }
      : {}),
  } as any,

  textArea: {
    minHeight: 105,
    paddingTop: 14,
    paddingBottom: 14,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 14,
    padding: 12,
    marginTop: 4,
    marginBottom: 16,
  },

  errorIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#FEE2E2",
    color: COLORS.danger,
    textAlign: "center",
    lineHeight: 22,
    fontWeight: "900",
    marginRight: 9,
  },

  errorText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: "#991B1B",
    fontWeight: "600",
  },

  summaryCard: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 19,
    padding: 17,
    marginTop: 12,
    marginBottom: 18,
  },

  summaryTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.primaryDark,
    marginBottom: 12,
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
    maxWidth: "60%",
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "right",
  },

  continueButton: {
    height: 56,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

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
    letterSpacing: 0.2,
  },

  continueArrow: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "400",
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
