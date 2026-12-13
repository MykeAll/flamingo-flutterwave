import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { COLORS } from "../../constants/colors";

// Set EXPO_PUBLIC_API_URL in your .env file if your backend URL changes.
const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "https://flamingo-rentals.vercel.app";

const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Federal Capital Territory",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

type RegisterResponse = {
  success?: boolean;
  message?: string;
  testOtp?: string;
  user?: {
    id?: string;
    email?: string;
    fullName?: string;
    role?: string;
  };
};

export default function RegisterScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showStatePicker, setShowStatePicker] = useState(false);
  const [focusedInput, setFocusedInput] = useState("");

  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success">("error");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const clearMessage = () => setFormMessage("");

  function capitalizeWords(value: string): string {
    return value.replace(/\S+/g, (word) =>
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
  }

  function handlePhoneChange(value: string): void {
    setPhone(value.replace(/\D/g, "").slice(0, 11));
    clearMessage();
  }

  async function handleRegister() {
    if (isSubmitting) return;
    setFormMessage("");

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !state ||
      !password ||
      !confirmPassword
    ) {
      setMessageType("error");
      setFormMessage("Please complete all the required fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setMessageType("error");
      setFormMessage("Please enter a valid email address.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setMessageType("error");
      setFormMessage("Please enter a valid phone number.");
      return;
    }

    if (password.length < 8) {
      setMessageType("error");
      setFormMessage("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessageType("error");
      setFormMessage("Your passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim().toLowerCase(),
          password,
          role: "CUSTOMER",
          state,
          ...(city.trim() ? { city: city.trim() } : {}),
          marketingEmailsOptIn: false,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as RegisterResponse;

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Registration failed. Please try again."
        );
      }

      if (!data.testOtp) {
        throw new Error(
          "Your account was created, but the server did not return the verification code. Please contact support before trying again."
        );
      }

      // The OTP is passed to the verification route for display during testing.
      router.push({
        pathname: "/(auth)/verify-otp",
        params: {
          email: email.trim().toLowerCase(),
          otp: String(data.testOtp),
        },
      });
    } catch (error) {
      setMessageType("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect. Please check your internet connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.brandSection}>
              <View style={styles.logoContainer}>
                <Ionicons name="flower-outline" size={31} color={COLORS.white} />
              </View>
              <Text style={styles.brandName}>FLAMINGO</Text>
              <Text style={styles.brandTagline}>
                Plan better. Celebrate beautifully.
              </Text>
            </View>

            <View style={styles.headingSection}>
              <Text style={styles.heading}>Create your account</Text>
              <Text style={styles.description}>
                Join Flamingo and start planning memorable events with trusted
                vendors.
              </Text>
            </View>

            <View style={styles.form}>
              {/* FULL NAME */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full name</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "name" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="person-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    placeholderTextColor={COLORS.textMuted}
                    value={fullName}
                    onChangeText={(value) => {
                      setFullName(capitalizeWords(value));
                      clearMessage();
                    }}
                    autoCapitalize="words"
                    autoCorrect={false}
                    autoComplete="name"
                    onFocus={() => setFocusedInput("name")}
                    onBlur={() => setFocusedInput("")}
                    returnKeyType="next"
                  />
                </View>
              </View>

              {/* EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email address</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "email" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="mail-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your email address"
                    placeholderTextColor={COLORS.textMuted}
                    value={email}
                    onChangeText={(value) => {
                      setEmail(value);
                      clearMessage();
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="email"
                    onFocus={() => setFocusedInput("email")}
                    onBlur={() => setFocusedInput("")}
                    returnKeyType="next"
                  />
                </View>
              </View>

              {/* PHONE */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone number</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "phone" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="call-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    value={phone}
                    onChangeText={handlePhoneChange}
                    placeholder="08012345678"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="number-pad"
                    inputMode="numeric"
                    maxLength={11}
                    autoCorrect={false}
                    returnKeyType="next"
                    onFocus={() => setFocusedInput("phone")}
                    onBlur={() => setFocusedInput("")}
                  />
                </View>
                <Text style={styles.helperText}>
                  Your phone number is collected here; the current customer
                  registration API does not list it as a supported field.
                </Text>
              </View>

              {/* STATE */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>State</Text>
                <Pressable
                  style={[
                    styles.inputContainer,
                    styles.selectContainer,
                    showStatePicker && styles.inputFocused,
                  ]}
                  onPress={() => {
                    clearMessage();
                    setShowStatePicker(true);
                  }}
                  accessibilityRole="button"
                  accessibilityLabel="Choose your state"
                >
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <Text
                    style={[
                      styles.selectText,
                      !state && styles.placeholderText,
                    ]}
                  >
                    {state || "Select your state"}
                  </Text>
                  <Ionicons
                    name="chevron-down"
                    size={19}
                    color={COLORS.textMuted}
                  />
                </Pressable>
              </View>

              {/* CITY */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>City (optional)</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "city" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="business-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Enter your city"
                    placeholderTextColor={COLORS.textMuted}
                    value={city}
                    onChangeText={(value) => {
                      setCity(capitalizeWords(value));
                      clearMessage();
                    }}
                    autoCapitalize="words"
                    autoCorrect={false}
                    onFocus={() => setFocusedInput("city")}
                    onBlur={() => setFocusedInput("")}
                    returnKeyType="next"
                  />
                </View>
              </View>

              {/* PASSWORD */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "password" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Create a password"
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={(value) => {
                      setPassword(value);
                      clearMessage();
                    }}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="new-password"
                    onFocus={() => setFocusedInput("password")}
                    onBlur={() => setFocusedInput("")}
                    returnKeyType="next"
                  />
                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={21}
                      color={COLORS.textMuted}
                    />
                  </Pressable>
                </View>
                <Text style={styles.helperText}>
                  Use at least 8 characters.
                </Text>
              </View>

              {/* CONFIRM PASSWORD */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm password</Text>
                <View
                  style={[
                    styles.inputContainer,
                    focusedInput === "confirmPassword" && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="shield-checkmark-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Re-enter your password"
                    placeholderTextColor={COLORS.textMuted}
                    value={confirmPassword}
                    onChangeText={(value) => {
                      setConfirmPassword(value);
                      clearMessage();
                    }}
                    secureTextEntry={!showConfirmPassword}
                    autoCapitalize="none"
                    autoComplete="new-password"
                    onFocus={() => setFocusedInput("confirmPassword")}
                    onBlur={() => setFocusedInput("")}
                    returnKeyType="done"
                    onSubmitEditing={handleRegister}
                  />
                  <Pressable
                    onPress={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    <Ionicons
                      name={
                        showConfirmPassword ? "eye-off-outline" : "eye-outline"
                      }
                      size={21}
                      color={COLORS.textMuted}
                    />
                  </Pressable>
                </View>
              </View>

              {/* CREATE ACCOUNT BUTTON */}
              <Pressable
                style={({ pressed }) => [
                  styles.registerButton,
                  pressed && !isSubmitting && styles.buttonPressed,
                  isSubmitting && styles.buttonDisabled,
                ]}
                onPress={handleRegister}
                disabled={isSubmitting}
                accessibilityRole="button"
              >
                {isSubmitting ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <>
                    <Text style={styles.registerButtonText}>
                      Create Account
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={19}
                      color={COLORS.white}
                    />
                  </>
                )}
              </Pressable>

              {formMessage !== "" && (
                <View
                  style={[
                    styles.messageContainer,
                    messageType === "error"
                      ? styles.errorMessage
                      : styles.successMessage,
                  ]}
                >
                  <Ionicons
                    name={
                      messageType === "error"
                        ? "alert-circle-outline"
                        : "checkmark-circle-outline"
                    }
                    size={19}
                    color={
                      messageType === "error" ? COLORS.error : COLORS.success
                    }
                  />
                  <Text
                    style={[
                      styles.messageText,
                      {
                        color:
                          messageType === "error"
                            ? COLORS.error
                            : COLORS.success,
                      },
                    ]}
                  >
                    {formMessage}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.loginSection}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <Pressable
                onPress={() => router.push("/(auth)/login")}
                accessibilityRole="button"
              >
                <Text style={styles.loginLink}>Sign In</Text>
              </Pressable>
            </View>

            <View style={styles.footer}>
              <View style={styles.footerDivider} />
              <Text style={styles.footerText}>
                Your events. Your vendors. One place.
              </Text>
              <Text style={styles.footerCopyright}>© Flamingo Rentals</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* STATE PICKER */}
      <Modal
        visible={showStatePicker}
        transparent
        animationType="slide"
        onRequestClose={() => setShowStatePicker(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setShowStatePicker(false)}
        >
          <Pressable style={styles.stateModal} onPress={() => undefined}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select your state</Text>
              <Pressable
                onPress={() => setShowStatePicker(false)}
                hitSlop={10}
              >
                <Ionicons
                  name="close"
                  size={23}
                  color={COLORS.textSecondary}
                />
              </Pressable>
            </View>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              {NIGERIAN_STATES.map((item) => (
                <Pressable
                  key={item}
                  style={[
                    styles.stateOption,
                    state === item && styles.stateOptionSelected,
                  ]}
                  onPress={() => {
                    setState(item);
                    setShowStatePicker(false);
                    clearMessage();
                  }}
                >
                  <Text
                    style={[
                      styles.stateOptionText,
                      state === item && styles.stateOptionTextSelected,
                    ]}
                  >
                    {item}
                  </Text>
                  {state === item && (
                    <Ionicons
                      name="checkmark"
                      size={20}
                      color={COLORS.primary}
                    />
                  )}
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingHorizontal: 25,
    paddingTop: 30,
    paddingBottom: 25,
  },
  brandSection: {
    alignItems: "center",
    marginBottom: 32,
  },
  logoContainer: {
    width: 62,
    height: 62,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 11,
  },
  brandName: {
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 4,
    color: COLORS.primaryDark,
  },
  brandTagline: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 7,
    letterSpacing: 0.4,
  },
  headingSection: {
    marginBottom: 25,
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.7,
  },
  description: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
  },
  form: {
    width: "100%",
  },
  inputGroup: {
    marginBottom: 17,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 8,
  },
  inputContainer: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    gap: 11,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    marginHorizontal: 9,
    paddingVertical: 8,
    paddingHorizontal: 5,
    fontSize: 13,
    color: COLORS.text,
  },
  selectContainer: {
    justifyContent: "flex-start",
  },
  selectText: {
    flex: 1,
    marginLeft: 9,
    fontSize: 13,
    color: COLORS.text,
  },
  placeholderText: {
    color: COLORS.textMuted,
  },
  helperText: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 7,
    lineHeight: 16,
  },
  registerButton: {
    minHeight: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 10,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.15,
    shadowRadius: 9,
    elevation: 3,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  registerButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.white,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    padding: 13,
    borderRadius: 12,
    marginTop: 14,
  },
  errorMessage: {
    backgroundColor: COLORS.errorLight,
  },
  successMessage: {
    backgroundColor: COLORS.successLight,
  },
  messageText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "500",
  },
  loginSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 25,
  },
  loginText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  loginLink: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.primary,
  },
  footer: {
    marginTop: 35,
    paddingTop: 15,
    alignItems: "center",
  },
  footerDivider: {
    width: 45,
    height: 3,
    borderRadius: 5,
    backgroundColor: COLORS.primaryLight,
    marginBottom: 15,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  footerCopyright: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.42)",
  },
  stateModal: {
    maxHeight: "75%",
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 28,
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
  },
  stateOption: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  stateOptionSelected: {
    backgroundColor: COLORS.primarySoft,
  },
  stateOptionText: {
    fontSize: 14,
    color: COLORS.text,
  },
  stateOptionTextSelected: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});
