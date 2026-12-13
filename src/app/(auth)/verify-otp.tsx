import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useAuth } from "@/context/AuthContext";
import { COLORS } from "../../constants/colors";

const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL || "https://flamingo-rentals.vercel.app";

type VerifyResponse = {
  success?: boolean;
  message?: string;
  sessionToken?: string;
  expiresAt?: string;
  user?: {
    id?: string;
    email?: string;
    name?: string;
    fullName?: string;
    role?: string;
    [key: string]: unknown;
  };
};

export default function VerifyOtpScreen() {
  const router = useRouter();
  const { setSession } = useAuth();
  const params = useLocalSearchParams<{ email?: string; otp?: string }>();

  const email = typeof params.email === "string" ? params.email : "";
  const returnedOtp = typeof params.otp === "string" ? params.otp : "";

  const [code, setCode] = useState(returnedOtp);
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleVerify() {
    setFormMessage("");

    if (!email) {
      setFormMessage("Your email address is missing. Please register again.");
      return;
    }

    if (!/^\d{6}$/.test(code.trim())) {
      setFormMessage("Please enter the six-digit verification code.");
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          code: code.trim(),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as VerifyResponse;

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "OTP verification failed.");
      }

      if (!data.sessionToken) {
        throw new Error(
          "Your email was verified, but the server did not return a session token."
        );
      }

      // Store the token and update the shared authentication state.
      await setSession(data.sessionToken, data.user);
      router.replace("/(tabs)");
    } catch (error) {
      setFormMessage(
        error instanceof Error
          ? error.message
          : "Unable to verify your code. Please try again."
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
        <View style={styles.container}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
          </Pressable>

          <View style={styles.iconContainer}>
            <Ionicons
              name="mail-open-outline"
              size={34}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.heading}>Verify your email</Text>
          <Text style={styles.description}>
            Enter the six-digit verification code for{" "}
            <Text style={styles.emailText}>{email}</Text>.
          </Text>

          <Text style={styles.label}>Verification code</Text>
          <TextInput
            style={styles.codeInput}
            value={code}
            onChangeText={(value) => {
              setCode(value.replace(/\D/g, "").slice(0, 6));
              setFormMessage("");
            }}
            placeholder="000000"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="number-pad"
            inputMode="numeric"
            maxLength={6}
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            textAlign="center"
            editable={!isSubmitting}
          />

          {returnedOtp ? (
            <View style={styles.testOtpNotice}>
              <Ionicons
                name="information-circle-outline"
                size={18}
                color={COLORS.primary}
              />
              <Text style={styles.testOtpText}>
                Development verification code: {returnedOtp}
              </Text>
            </View>
          ) : null}

          {formMessage ? (
            <View style={styles.errorMessage}>
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color={COLORS.error}
              />
              <Text style={styles.errorText}>{formMessage}</Text>
            </View>
          ) : null}

          <Pressable
            style={({ pressed }) => [
              styles.verifyButton,
              pressed && !isSubmitting && styles.buttonPressed,
              isSubmitting && styles.buttonDisabled,
            ]}
            onPress={handleVerify}
            disabled={isSubmitting}
            accessibilityRole="button"
          >
            {isSubmitting ? (
              <>
                <ActivityIndicator color={COLORS.white} />
                <Text style={styles.verifyButtonText}>Verifying...</Text>
              </>
            ) : (
              <>
                <Text style={styles.verifyButtonText}>Verify email</Text>
                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color={COLORS.white}
                />
              </>
            )}
          </Pressable>

          <Text style={styles.footerText}>
            Your events. Your vendors. One place.
          </Text>
        </View>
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
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    paddingHorizontal: 25,
    paddingTop: 25,
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
    marginTop: 65,
    marginBottom: 24,
  },
  heading: {
    fontSize: 27,
    fontWeight: "800",
    color: COLORS.text,
    letterSpacing: -0.7,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    marginTop: 10,
    marginBottom: 30,
  },
  emailText: {
    color: COLORS.text,
    fontWeight: "700",
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 9,
  },
  codeInput: {
    height: 60,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: 8,
  },
  testOtpNotice: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.primarySoft,
    padding: 12,
    borderRadius: 11,
    marginTop: 14,
  },
  testOtpText: {
    flex: 1,
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: "600",
  },
  errorMessage: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.errorLight,
    padding: 12,
    borderRadius: 11,
    marginTop: 14,
  },
  errorText: {
    flex: 1,
    color: COLORS.error,
    fontSize: 13,
    lineHeight: 18,
  },
  verifyButton: {
    minHeight: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 24,
  },
  verifyButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.white,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginTop: 45,
  },
});
