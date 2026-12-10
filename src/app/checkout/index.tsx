import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  Image,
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

import { COLORS } from "@/constants/colors";
import { useCart } from "@/context/CartContext";
import { useCheckout } from "@/context/CheckoutContext";

function capitalizeWords(value: string) {
  return value
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export default function CheckoutScreen() {
  const router = useRouter();

  const {
    selectedItems,
    selectedItemsCount,
    selectedSubtotal,
  } = useCart();

  const { setCheckoutDetails } = useCheckout();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [validationMessage, setValidationMessage] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<
    "card" | "transfer" | "ussd"
  >("card");

  const serviceFee = useMemo(() => {
    return selectedSubtotal * 0.02;
  }, [selectedSubtotal]);

  const total = useMemo(() => {
    return selectedSubtotal + serviceFee;
  }, [selectedSubtotal, serviceFee]);

  const formatCurrency = (amount: number) => {
    return `₦${amount.toLocaleString("en-NG", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}`;
  };

  const handlePhoneChange = (value: string) => {
    const digitsOnly = value.replace(/\D/g, "").slice(0, 11);
    setPhone(digitsOnly);
  };

  const handlePlaceOrder = () => {
  console.log("🔥 CONTINUE TO PAYMENT PRESSED");

  if (!fullName.trim()) {
    setValidationMessage("Please enter your full name before continuing.");
    return;
  }

  if (
    !email.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    setValidationMessage(
      "Please enter a valid email address before continuing.",
    );
    return;
  }

  if (!/^\d{11}$/.test(phone)) {
    setValidationMessage(
      "Please enter a valid 11-digit Nigerian phone number.",
    );
    return;
  }

  if (!location.trim()) {
    setValidationMessage(
      "Please enter the event or delivery location.",
    );
    return;
  }

  // Everything is valid
  setValidationMessage("");

  setCheckoutDetails({
    fullName: fullName.trim(),
    email: email.trim().toLowerCase(),
    phone,
    location: location.trim(),
    notes: notes.trim(),
    paymentMethod,
  });

  console.log("✅ Checkout details saved");
  console.log("➡️ Navigating to payment");

  router.push("/payment");
};

  // ---------------------------------------------------------
  // EMPTY CART / NOTHING SELECTED
  // ---------------------------------------------------------

  if (selectedItems.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            {/* <Ionicons
              name="arrow-back"
              size={22}
              color={COLORS.text}
            /> */}
          </Pressable>

          <Text style={styles.headerTitle}>Checkout</Text>

          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.emptyState}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="cart-outline"
              size={42}
              color={COLORS.primary}
            />
          </View>

          <Text style={styles.emptyTitle}>Nothing selected</Text>

          <Text style={styles.emptyText}>
            Select at least one item from your cart before continuing
            to checkout.
          </Text>

          <Pressable
            style={styles.emptyButton}
            onPress={() => router.replace("/(tabs)/cart")}
          >
            <Text style={styles.emptyButtonText}>Back to Cart</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // ---------------------------------------------------------
  // CHECKOUT SCREEN
  // ---------------------------------------------------------

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={COLORS.text}
          />
        </Pressable>

        <Text style={styles.headerTitle}>Checkout</Text>

        <View style={styles.headerSpacer} />
      </View>

      {/* MAIN CONTENT */}
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* SELECTED ITEMS */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>
                  Your order
                </Text>

                <Text style={styles.sectionSubtitle}>
                  {selectedItemsCount} item
                  {selectedItemsCount === 1 ? "" : "s"} selected
                </Text>
              </View>

              <Pressable
                onPress={() => router.replace("/(tabs)/cart")}
              >
                <Text style={styles.editText}>Edit cart</Text>
              </Pressable>
            </View>

            <View style={styles.orderCard}>
              {selectedItems.map((item, index) => (
                <View
                  key={item.cartItemId}
                  style={[
                    styles.orderItem,
                    index === selectedItems.length - 1 &&
                      styles.orderItemLast,
                  ]}
                >
                  <View style={styles.itemImagePlaceholder}>
                    {/* <Ionicons
                      name="image-outline"
                      size={23}
                      color={COLORS.primary}
                    /> */}
                    <Image
  source={{ uri: item.image }}
  style={styles.itemImagePlaceholder}
  resizeMode="cover"
/>
                  </View>

                  <View style={styles.itemDetails}>
                    <Text
                      style={styles.itemTitle}
                      numberOfLines={2}
                    >
                      {item.title}
                    </Text>

                    <Text style={styles.itemVendor}>
                      {item.vendor}
                    </Text>

                    <View style={styles.itemBottomRow}>
                      <Text style={styles.itemQuantity}>
                        Qty: {item.quantity}
                      </Text>

                      <Text style={styles.itemPrice}>
                        {item.price}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* CUSTOMER INFORMATION */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Customer information
            </Text>

            <Text style={styles.sectionSubtitle}>
              We'll use these details for your order.
            </Text>

            <View style={styles.formCard}>
              {/* FULL NAME */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Full name
                </Text>

                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="person-outline"
                    size={18}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    value={fullName}
                    onChangeText={(value) =>
                      setFullName(capitalizeWords(value))
                    }
                    placeholder="Enter your full name"
                    placeholderTextColor={COLORS.textMuted}
                    style={styles.input}
                    autoCapitalize="words"
                    autoCorrect={false}
                    returnKeyType="next"
                  />
                </View>
              </View>

              {/* EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Email address
                </Text>

                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="mail-outline"
                    size={18}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    placeholder="you@example.com"
                    placeholderTextColor={COLORS.textMuted}
                    style={styles.input}
                    keyboardType="email-address"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect={false}
                    returnKeyType="next"
                  />
                </View>

                <Text style={styles.inputHint}>
                  Required for payment confirmation
                </Text>
              </View>

              {/* PHONE */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Phone number
                </Text>

                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="call-outline"
                    size={18}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    value={phone}
                    onChangeText={handlePhoneChange}
                    placeholder="08012345678"
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="number-pad"
                    inputMode="numeric"
                    style={[styles.input, styles.phoneInput]}
                    maxLength={11}
                    autoCorrect={false}
                    returnKeyType="next"
                  />
                </View>

                <Text style={styles.inputHint}>
                  Enter exactly 11 digits
                </Text>
              </View>

              {/* LOCATION */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>
                  Event / delivery location
                </Text>

                <View
                  style={[
                    styles.inputWrapper,
                    styles.textAreaWrapper,
                  ]}
                >
                  <Ionicons
                    name="location-outline"
                    size={18}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    value={location}
                    onChangeText={setLocation}
                    placeholder="Enter venue or delivery address"
                    placeholderTextColor={COLORS.textMuted}
                    multiline
                    style={[styles.input, styles.textArea]}
                  />
                </View>
              </View>

              {/* NOTES */}
              <View style={styles.inputGroupLast}>
                <Text style={styles.inputLabel}>
                  Additional notes
                </Text>

                <View
                  style={[
                    styles.inputWrapper,
                    styles.textAreaWrapper,
                  ]}
                >
                  <Ionicons
                    name="create-outline"
                    size={18}
                    color={COLORS.textMuted}
                  />

                  <TextInput
                    value={notes}
                    onChangeText={setNotes}
                    placeholder="Anything the vendor should know?"
                    placeholderTextColor={COLORS.textMuted}
                    multiline
                    style={[styles.input, styles.textArea]}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* PAYMENT METHOD */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Payment method
            </Text>

            <Text style={styles.sectionSubtitle}>
              Choose how you'd like to pay.
            </Text>

            <View style={styles.paymentCard}>
              {/* CARD */}
              <Pressable
                style={[
                  styles.paymentOption,
                  paymentMethod === "card" &&
                    styles.paymentOptionActive,
                ]}
                onPress={() => setPaymentMethod("card")}
              >
                <View style={styles.paymentIcon}>
                  <Ionicons
                    name="card-outline"
                    size={21}
                    color={
                      paymentMethod === "card"
                        ? COLORS.primary
                        : COLORS.textSecondary
                    }
                  />
                </View>

                <View style={styles.paymentContent}>
                  <Text style={styles.paymentTitle}>
                    Card payment
                  </Text>

                  <Text style={styles.paymentSubtitle}>
                    Pay securely with your debit or credit card
                  </Text>
                </View>

                <View
                  style={[
                    styles.radio,
                    paymentMethod === "card" &&
                      styles.radioActive,
                  ]}
                >
                  {paymentMethod === "card" && (
                    <View style={styles.radioDot} />
                  )}
                </View>
              </Pressable>

              {/* BANK TRANSFER */}
              <Pressable
                style={[
                  styles.paymentOption,
                  paymentMethod === "transfer" &&
                    styles.paymentOptionActive,
                ]}
                onPress={() =>
                  setPaymentMethod("transfer")
                }
              >
                <View style={styles.paymentIcon}>
                  <Ionicons
                    name="swap-horizontal-outline"
                    size={21}
                    color={
                      paymentMethod === "transfer"
                        ? COLORS.primary
                        : COLORS.textSecondary
                    }
                  />
                </View>

                <View style={styles.paymentContent}>
                  <Text style={styles.paymentTitle}>
                    Bank transfer
                  </Text>

                  <Text style={styles.paymentSubtitle}>
                    Pay directly from your bank account
                  </Text>
                </View>

                <View
                  style={[
                    styles.radio,
                    paymentMethod === "transfer" &&
                      styles.radioActive,
                  ]}
                >
                  {paymentMethod === "transfer" && (
                    <View style={styles.radioDot} />
                  )}
                </View>
              </Pressable>

              {/* USSD */}
              <Pressable
                style={[
                  styles.paymentOption,
                  styles.paymentOptionLast,
                  paymentMethod === "ussd" &&
                    styles.paymentOptionActive,
                ]}
                onPress={() => setPaymentMethod("ussd")}
              >
                <View style={styles.paymentIcon}>
                  <Ionicons
                    name="phone-portrait-outline"
                    size={21}
                    color={
                      paymentMethod === "ussd"
                        ? COLORS.primary
                        : COLORS.textSecondary
                    }
                  />
                </View>

                <View style={styles.paymentContent}>
                  <Text style={styles.paymentTitle}>
                    USSD
                  </Text>

                  <Text style={styles.paymentSubtitle}>
                    Pay securely using your bank's USSD service
                  </Text>
                </View>

                <View
                  style={[
                    styles.radio,
                    paymentMethod === "ussd" &&
                      styles.radioActive,
                  ]}
                >
                  {paymentMethod === "ussd" && (
                    <View style={styles.radioDot} />
                  )}
                </View>
              </Pressable>
            </View>
          </View>

          {/* ORDER SUMMARY */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Order summary
            </Text>

            <View style={styles.summaryCard}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  Items subtotal
                </Text>

                <Text style={styles.summaryValue}>
                  {formatCurrency(selectedSubtotal)}
                </Text>
              </View>

              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  Service fee
                </Text>

                <Text style={styles.summaryValue}>
                  {formatCurrency(serviceFee)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.totalRow}>
                <View>
                  <Text style={styles.totalLabel}>
                    Total
                  </Text>

                  <Text style={styles.totalSubtext}>
                    {selectedItemsCount} selected item
                    {selectedItemsCount === 1 ? "" : "s"}
                  </Text>
                </View>

                <Text style={styles.totalValue}>
                  {formatCurrency(total)}
                </Text>
              </View>
            </View>
          </View>

          {/* SECURITY */}
          <View style={styles.securityNote}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color={COLORS.success}
            />

            <Text style={styles.securityText}>
              Your checkout information is handled securely.
            </Text>
          </View>

          {/* EXTRA SPACE FOR SMALL SCREENS */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* =====================================================
          BOTTOM CHECKOUT BAR
          IMPORTANT: OUTSIDE KeyboardAvoidingView
          ===================================================== */}

      {/* <View style={styles.bottomBar}>
        <View style={styles.bottomTotal}>
          <Text style={styles.bottomTotalLabel}>
            Total
          </Text>

          <Text style={styles.bottomTotalValue}>
            {formatCurrency(total)}
          </Text>
        </View>

        <Pressable
          style={styles.placeOrderButton}
          onPress={handlePlaceOrder}
          android_ripple={{ color: "rgba(255,255,255,0.15)" }}
        >
          <Text style={styles.placeOrderText}>
            Continue to Payment
          </Text>

          <Ionicons
            name="arrow-forward"
            size={19}
            color={COLORS.white}
          />
        </Pressable>
      </View> */}
      <View style={styles.bottomSection}>
  {validationMessage ? (
    <View style={styles.validationMessage}>
      <Ionicons
        name="alert-circle-outline"
        size={19}
        color="#B42318"
      />

      <Text style={styles.validationText}>
        {validationMessage}
      </Text>
    </View>
  ) : null}

  <View style={styles.bottomBar}>
    <View style={styles.bottomTotal}>
      <Text style={styles.bottomTotalLabel}>
        Total
      </Text>

      <Text style={styles.bottomTotalValue}>
        {formatCurrency(total)}
      </Text>
    </View>

    <Pressable
      style={styles.placeOrderButton}
      onPress={handlePlaceOrder}
    >
      <Text style={styles.placeOrderText}>
        Continue to Payment
      </Text>

      <Ionicons
        name="arrow-forward"
        size={19}
        color={COLORS.white}
      />
    </Pressable>
  </View>
</View>
    </SafeAreaView>
  );
}

// =============================================================
// STYLES
// =============================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  bottomSection: {
  backgroundColor: COLORS.white,
},

validationMessage: {
  marginHorizontal: 16,
  marginTop: 10,
  paddingHorizontal: 12,
  paddingVertical: 10,
  flexDirection: "row",
  alignItems: "center",
  borderRadius: 10,
  backgroundColor: "#FEE4E2",
  borderWidth: 1,
  borderColor: "#FDA29B",
},

validationText: {
  flex: 1,
  marginLeft: 8,
  fontSize: 12,
  lineHeight: 17,
  fontWeight: "700",
  color: "#B42318",
},

  keyboardContainer: {
    flex: 1,
  },

  header: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.text,
  },

  headerSpacer: {
    width: 40,
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 30,
  },

  section: {
    marginBottom: 24,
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
    marginTop: 4,
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  editText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.primary,
  },

  orderCard: {
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  orderItem: {
    padding: 13,
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  orderItemLast: {
    borderBottomWidth: 0,
  },

  itemImagePlaceholder: {
    width: 76,
    height: 76,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
  },

  itemDetails: {
    flex: 1,
    marginLeft: 12,
  },

  itemTitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  itemVendor: {
    marginTop: 4,
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  itemBottomRow: {
    marginTop: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  itemQuantity: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textMuted,
  },

  itemPrice: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.primary,
  },

  formCard: {
    marginTop: 12,
    padding: 15,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  inputGroup: {
    marginBottom: 16,
  },

  inputGroupLast: {
    marginBottom: 0,
  },

  inputLabel: {
    marginBottom: 7,
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
  },

  inputWrapper: {
    minHeight: 52,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 11,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  textAreaWrapper: {
    alignItems: "flex-start",
    paddingTop: 12,
  },

  input: {
    flex: 1,
    marginLeft: 9,
    paddingVertical: 8,
    paddingHorizontal: 5,
    fontSize: 13,
    color: COLORS.text,
  },

  phoneInput: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    minHeight: 50,
    letterSpacing: 0.5,
  },

  inputHint: {
    marginTop: 5,
    marginLeft: 3,
    fontSize: 10,
    color: COLORS.textMuted,
  },

  textArea: {
    minHeight: 94,
    textAlignVertical: "top",
    paddingVertical: 5,
    paddingHorizontal: 10,
  },

  paymentCard: {
    marginTop: 12,
    overflow: "hidden",
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  paymentOption: {
    minHeight: 76,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  paymentOptionLast: {
    borderBottomWidth: 0,
  },

  paymentOptionActive: {
    backgroundColor: COLORS.primarySoft,
  },

  paymentIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
  },

  paymentContent: {
    flex: 1,
    marginHorizontal: 11,
  },

  paymentTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
  },

  paymentSubtitle: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textSecondary,
  },

  radio: {
    width: 21,
    height: 21,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.border,
  },

  radioActive: {
    borderColor: COLORS.primary,
  },

  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
  },

  summaryCard: {
    marginTop: 12,
    padding: 16,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryRow: {
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  summaryLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  summaryValue: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },

  divider: {
    height: 1,
    marginVertical: 4,
    backgroundColor: COLORS.border,
  },

  totalRow: {
    marginTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "900",
    color: COLORS.text,
  },

  totalSubtext: {
    marginTop: 3,
    fontSize: 10,
    color: COLORS.textMuted,
  },

  totalValue: {
    fontSize: 21,
    fontWeight: "900",
    color: COLORS.primary,
  },

  securityNote: {
    padding: 13,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: COLORS.successLight,
  },

  securityText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textSecondary,
  },

  bottomSpacing: {
    height: 30,
  },

  // ===========================================================
  // BOTTOM ACTION BAR
  // ===========================================================

  bottomBar: {
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    zIndex: 1000,
    elevation: 10,
  },

  bottomTotal: {
    flex: 1,
  },

  bottomTotalLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
  },

  bottomTotalValue: {
    marginTop: 2,
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.primary,
  },

  placeOrderButton: {
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: COLORS.primary,
    zIndex: 1001,
    elevation: 10,
  },

  placeOrderText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.white,
  },

  // ===========================================================
  // EMPTY STATE
  // ===========================================================

  emptyState: {
    flex: 1,
    paddingHorizontal: 35,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
  },

  emptyTitle: {
    marginTop: 20,
    fontSize: 21,
    fontWeight: "900",
    color: COLORS.text,
  },

  emptyText: {
    maxWidth: 330,
    marginTop: 8,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    color: COLORS.textSecondary,
  },

  emptyButton: {
    marginTop: 22,
    minHeight: 48,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },

  emptyButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.white,
  },
});