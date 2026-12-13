import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/context/AuthContext";
import { COLORS } from "../../constants/colors";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState<"error" | "success">("error");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    if (isSubmitting) return;

    setFormMessage("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setMessageType("error");
      setFormMessage("Please enter your email address and password.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setMessageType("error");
      setFormMessage("Please enter a valid email address.");
      return;
    }

    try {
      setIsSubmitting(true);
      await signIn(trimmedEmail, password);
      setMessageType("success");
      setFormMessage("Login successful. Welcome back!");
      router.replace("/(tabs)");
    } catch (error) {
      setMessageType("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please check your details and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
            {/* BRAND */}
            <View style={styles.brandSection}>
              <View style={styles.logoContainer}>
                <Ionicons
                  name="flower-outline"
                  size={34}
                  color={COLORS.white}
                />
              </View>

              <Text style={styles.brandName}>FLAMINGO</Text>

              <Text style={styles.brandTagline}>
                Plan better. Celebrate beautifully.
              </Text>
            </View>

            {/* INTRODUCTION */}
            <View style={styles.headingSection}>
              <Text style={styles.heading}>Welcome back!</Text>

              <Text style={styles.description}>
                Sign in to continue planning your perfect event.
              </Text>
            </View>

            {/* FORM */}
            <View style={styles.form}>
              {/* EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email address</Text>

                <View
                  style={[
                    styles.inputContainer,
                    emailFocused && styles.inputFocused,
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
                      setFormMessage("");
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="email"
                    onFocus={() => setEmailFocused(true)}
                    onBlur={() => setEmailFocused(false)}
                    returnKeyType="next"
                    editable={!isSubmitting}
                  />
                </View>
              </View>

              {/* PASSWORD */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>

                <View
                  style={[
                    styles.inputContainer,
                    passwordFocused && styles.inputFocused,
                  ]}
                >
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    placeholderTextColor={COLORS.textMuted}
                    value={password}
                    onChangeText={(value) => {
                      setPassword(value);
                      setFormMessage("");
                    }}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete="password"
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                    editable={!isSubmitting}
                  />

                  <Pressable
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={isSubmitting}
                  >
                    <Ionicons
                      name={
                        showPassword ? "eye-off-outline" : "eye-outline"
                      }
                      size={21}
                      color={COLORS.textMuted}
                    />
                  </Pressable>
                </View>
              </View>

              {/* FORGOT PASSWORD */}
              <Pressable
                style={styles.forgotPassword}
                onPress={() => router.push("/(auth)/forgot-password")}
                disabled={isSubmitting}
              >
                <Text style={styles.forgotPasswordText}>
                  Forgot password?
                </Text>
              </Pressable>

              {/* LOGIN BUTTON */}
              <Pressable
                style={({ pressed }) => [
                  styles.loginButton,
                  pressed && !isSubmitting && styles.buttonPressed,
                  isSubmitting && styles.buttonDisabled,
                ]}
                onPress={handleLogin}
                accessibilityRole="button"
                accessibilityLabel="Sign in"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <ActivityIndicator color={COLORS.white} />
                    <Text style={styles.loginButtonText}>Signing In...</Text>
                  </>
                ) : (
                  <>
                    <Text style={styles.loginButtonText}>Sign In</Text>
                    <Ionicons
                      name="arrow-forward"
                      size={19}
                      color={COLORS.white}
                    />
                  </>
                )}
              </Pressable>

              {/* VALIDATION / FEEDBACK MESSAGE */}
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
                      messageType === "error"
                        ? COLORS.error
                        : COLORS.success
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

            {/* REGISTRATION NAVIGATION */}
            <View style={styles.registerSection}>
              <Text style={styles.registerText}>New to Flamingo? </Text>

              <Pressable
                onPress={() => router.push("/(auth)/register")}
                accessibilityRole="button"
                disabled={isSubmitting}
              >
                <Text style={styles.registerComingSoon}>
                  Create an account
                </Text>
              </Pressable>
            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
              <View style={styles.footerDivider} />

              <Text style={styles.footerText}>
                Your events. Your vendors. One place.
              </Text>

              <Text style={styles.footerCopyright}>
                © Flamingo Rentals
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingTop: 35,
    paddingBottom: 25,
  },

  brandSection: {
    alignItems: "center",
    marginBottom: 42,
  },

  logoContainer: {
    width: 68,
    height: 68,
    borderRadius: 23,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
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
    marginBottom: 29,
  },

  heading: {
    fontSize: 29,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.7,
  },

  description: {
    marginTop: 9,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },

  form: {
    width: "100%",
  },

  inputGroup: {
    marginBottom: 21,
  },

  label: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 9,
  },

  inputContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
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
    paddingVertical: 8,
    paddingHorizontal: 5,
    fontSize: 14,
    color: COLORS.text,
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: -4,
    marginBottom: 27,
    paddingVertical: 5,
  },

  forgotPasswordText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary,
  },

  loginButton: {
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    shadowColor: COLORS.primaryDark,
    shadowOffset: {
      width: 0,
      height: 5,
    },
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

  loginButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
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

  registerSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: 29,
  },

  registerText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  registerComingSoon: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary,
  },

  footer: {
    marginTop: "auto",
    paddingTop: 45,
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
});
