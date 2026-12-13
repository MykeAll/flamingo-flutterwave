
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../../constants/colors";

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [focused, setFocused] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");

  const handleSubmit = () => {
    setMessage("");
    setMessageType("");

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      setMessageType("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      setMessageType("error");
      return;
    }

    setMessage(
      "Your email is valid. Password recovery will be available once the backend is connected."
    );
    setMessageType("success");
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/(auth)/login")}
          >
            <Ionicons name="arrow-back" size={21} color={COLORS.text} />
            <Text style={styles.backText}>Back to Login</Text>
          </TouchableOpacity>

          <View style={styles.iconContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={38}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.title}>Forgot Password?</Text>

          <Text style={styles.subtitle}>
            Don't worry! It happens. Enter the email address associated with
            your account and we'll help you recover access.
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Email Address</Text>

            <View
              style={[
                styles.inputContainer,
                focused && styles.inputFocused,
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
                  setMessage("");
                  setMessageType("");
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
              />
            </View>

            {message !== "" && (
              <View
                style={[
                  styles.messageContainer,
                  messageType === "error"
                    ? styles.errorContainer
                    : styles.successContainer,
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
                  {message}
                </Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.submitButton}
              onPress={handleSubmit}
              activeOpacity={0.85}
            >
              <Text style={styles.submitButtonText}>Send Reset Link</Text>
              <Ionicons
                name="arrow-forward"
                size={19}
                color={COLORS.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginLink}
              onPress={() => router.push("/(auth)/login")}
            >
              <Text style={styles.loginLinkText}>
                Remember your password?{" "}
                <Text style={styles.loginLinkHighlight}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingVertical: 35,
  },
  container: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    paddingHorizontal: 25,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginBottom: 45,
  },
  backText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  iconContainer: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 35,
  },
  form: {
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 9,
  },
  inputContainer: {
    height: 55,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    paddingHorizontal: 15,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
    height: "100%",
    marginLeft: 11,
    fontSize: 14,
    color: COLORS.text,
    outlineStyle: "none",
  } as any,
  messageContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 12,
    borderRadius: 9,
    marginTop: 15,
  },
  errorContainer: {
    backgroundColor: COLORS.errorLight,
  },
  successContainer: {
    backgroundColor: COLORS.successLight,
  },
  messageText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 8,
  },
  submitButton: {
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
    gap: 10,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
  },
  loginLink: {
    alignItems: "center",
    marginTop: 25,
  },
  loginLinkText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  loginLinkHighlight: {
    color: COLORS.primary,
    fontWeight: "700",
  },
});
