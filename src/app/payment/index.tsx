import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { useCheckout } from "@/context/CheckoutContext";

const COLORS = Colors.light;

function formatCurrency(value: number) {
  return `₦${value.toLocaleString("en-NG", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})}`;
  // return `₦${value.toLocaleString("en-NG", {
  //   minimumFractionDigits: 2,
  //   maximumFractionDigits: 2,
  // })}`;
}

function parsePrice(price: string) {
  const numeric = price.replace(/[^\d.]/g, "");
  return Number(numeric) || 0;
}

export default function PaymentScreen() {
  const router = useRouter();

  const { selectedItems, selectedSubtotal } = useCart();
  const { checkout } = useCheckout();

  const serviceFee = useMemo(() => {
    return selectedSubtotal * 0.02;
  }, [selectedSubtotal]);

  const total = useMemo(() => {
    return selectedSubtotal + serviceFee;
  }, [selectedSubtotal, serviceFee]);

  const paymentMethodLabel = useMemo(() => {
    switch (checkout.paymentMethod) {
      case "transfer":
        return "Bank Transfer";

      case "ussd":
        return "USSD";

      case "card":
      default:
        return "Card";
    }
  }, [checkout.paymentMethod]);

  const paymentIcon = useMemo(() => {
    switch (checkout.paymentMethod) {
      case "transfer":
        return "business-outline" as const;

      case "ussd":
        return "phone-portrait-outline" as const;

      case "card":
      default:
        return "card-outline" as const;
    }
  }, [checkout.paymentMethod]);

  const handleBack = () => {
    router.back();
  };

  const handlePaySecurely = () => {
    console.log("💳 PAY SECURELY PRESSED");
    console.log("Customer:", checkout.fullName);
    console.log("Email:", checkout.email);
    console.log("Amount:", total);
    console.log("Payment method:", checkout.paymentMethod);

    // Paystack integration will be connected here next.
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          onPress={handleBack}
          style={styles.backButton}
          hitSlop={10}
          >
          {/*
          <Ionicons
            name="arrow-back"
            size={22}
            color={COLORS.text}
          />
          */}
        </Pressable>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Payment</Text>

          <Text style={styles.headerSubtitle}>
            Complete your booking securely
          </Text>
        </View>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* SECURE PAYMENT BANNER */}
        <View style={styles.securityBanner}>
          <View style={styles.securityIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.securityContent}>
            <Text style={styles.securityTitle}>
              Secure Payment
            </Text>

            <Text style={styles.securityText}>
              Your payment information is protected and processed
              securely.
            </Text>
          </View>
        </View>

        {/* ORDER SUMMARY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Order Summary
          </Text>

          {selectedItems.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons
                name="cart-outline"
                size={32}
                color={COLORS.textMuted}
              />

              <Text style={styles.emptyTitle}>
                No items selected
              </Text>

              <Text style={styles.emptyText}>
                Please return to your cart and select an item
                before making payment.
              </Text>

              <Pressable
                style={styles.returnButton}
                onPress={() => router.replace("/(tabs)/cart")}
              >
                <Text style={styles.returnButtonText}>
                  Return to Cart
                </Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.card}>
              {selectedItems.map((item, index) => (
                <View
                  key={item.cartItemId}
                  style={[
                    styles.orderItem,
                    index !== selectedItems.length - 1 &&
                      styles.orderItemBorder,
                  ]}
                >
                  <View style={styles.orderItemInfo}>
                    <Text
                      style={styles.orderItemTitle}
                      numberOfLines={2}
                    >
                      {item.title}
                    </Text>

                    <Text style={styles.orderItemVendor}>
                      {item.vendor}
                    </Text>

                    <Text style={styles.orderItemQuantity}>
                      Quantity: {item.quantity}
                    </Text>
                  </View>

                  <Text style={styles.orderItemPrice}>
                    {formatCurrency(
                      parsePrice(item.price) * item.quantity,
                    )}
                  </Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* CUSTOMER INFORMATION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Customer Information
          </Text>

          <View style={styles.card}>
            <InfoRow
              icon="person-outline"
              label="Full Name"
              value={checkout.fullName || "Not provided"}
            />

            <InfoRow
              icon="mail-outline"
              label="Email"
              value={checkout.email || "Not provided"}
            />

            <InfoRow
              icon="call-outline"
              label="Phone"
              value={checkout.phone || "Not provided"}
            />

            <InfoRow
              icon="location-outline"
              label="Location"
              value={checkout.location || "Not provided"}
            />

            {checkout.notes ? (
              <InfoRow
                icon="document-text-outline"
                label="Notes"
                value={checkout.notes}
                last
              />
            ) : null}
          </View>
        </View>

        {/* PAYMENT METHOD */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Payment Method
          </Text>

          <View style={styles.paymentMethodCard}>
            <View style={styles.paymentMethodIcon}>
              <Ionicons
                name={paymentIcon}
                size={24}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.paymentMethodContent}>
              <Text style={styles.paymentMethodTitle}>
                {paymentMethodLabel}
              </Text>

              <Text style={styles.paymentMethodText}>
                You selected {paymentMethodLabel.toLowerCase()} as
                your payment method.
              </Text>
            </View>

            <Ionicons
              name="checkmark-circle"
              size={22}
              color={COLORS.primary}
            />
          </View>
        </View>

        {/* PAYMENT SUMMARY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Payment Summary
          </Text>

          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>
                Subtotal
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

            <View style={styles.summaryRow}>
  <Text style={styles.summaryLabel}>
    Payment Method
  </Text>

  <Text style={styles.summaryValue}>
    {paymentMethodLabel}
  </Text>
</View>

            <View style={styles.divider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>
                Total
              </Text>

              <Text style={styles.totalValue}>
                {formatCurrency(total)}
              </Text>
            </View>
          </View>
        </View>

        {/* SECURITY NOTE */}
        <View style={styles.securityNote}>
          <Ionicons
            name="lock-closed-outline"
            size={18}
            color={COLORS.primary}
          />

          <Text style={styles.securityNoteText}>
            Flamingo uses secure payment processing. Your payment
            details are handled by the payment provider and are
            not stored directly on your device.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>

      {/* PAYMENT BAR */}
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
          style={[
            styles.payButton,
            selectedItems.length === 0 &&
              styles.payButtonDisabled,
          ]}
          onPress={handlePaySecurely}
          disabled={selectedItems.length === 0}
        >
          <Ionicons
            name="lock-closed-outline"
            size={18}
            color={COLORS.white}
          />

          <Text style={styles.payButtonText}>
            Pay Securely
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function InfoRow({
  icon,
  label,
  value,
  last = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View
      style={[
        styles.infoRow,
        !last && styles.infoRowBorder,
      ]}
    >
      <Ionicons
        name={icon}
        size={20}
        color={COLORS.primary}
      />

      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>
          {label}
        </Text>

        <Text style={styles.infoValue}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF9FB",
  },

  header: {
    minHeight: 72,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: "#F0E3E9",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
  },

  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.text,
  },

  headerSubtitle: {
    marginTop: 2,
    fontSize: 12,
    color: COLORS.textMuted,
  },

  headerSpacer: {
    width: 42,
  },

  scrollView: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  securityBanner: {
    padding: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  securityIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },

  securityContent: {
    flex: 1,
    marginLeft: 12,
  },

  securityTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primary,
  },

  securityText: {
    marginTop: 3,
    fontSize: 12,
    lineHeight: 17,
    color: COLORS.textMuted,
  },

  section: {
    marginTop: 22,
  },

  sectionTitle: {
    marginBottom: 10,
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
  },

  card: {
    overflow: "hidden",
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  orderItem: {
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },

  orderItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primaryLight,
  },

  orderItemInfo: {
    flex: 1,
    paddingRight: 12,
  },

  orderItemTitle: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: "800",
    color: COLORS.text,
  },

  orderItemVendor: {
    marginTop: 4,
    fontSize: 12,
    color: COLORS.textMuted,
  },

  orderItemQuantity: {
    marginTop: 4,
    fontSize: 11,
    color: COLORS.textMuted,
  },

  orderItemPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primary,
  },

  infoRow: {
    minHeight: 65,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
  },

  infoRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primaryLight,
  },

  infoContent: {
    flex: 1,
    marginLeft: 12,
  },

  infoLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.textMuted,
  },

  infoValue: {
    marginTop: 3,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: "600",
    color: COLORS.text,
  },

  paymentMethodCard: {
    padding: 15,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  paymentMethodIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
  },

  paymentMethodContent: {
    flex: 1,
    marginHorizontal: 12,
  },

  paymentMethodTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  paymentMethodText: {
    marginTop: 3,
    fontSize: 11,
    lineHeight: 16,
    color: COLORS.textMuted,
  },

  summaryCard: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  summaryRow: {
    minHeight: 34,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  summaryLabel: {
    fontSize: 13,
    color: COLORS.textMuted,
  },

  summaryValue: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },

  divider: {
    height: 1,
    marginVertical: 9,
    backgroundColor: COLORS.primaryLight,
  },

  totalRow: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
  },

  totalValue: {
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.primary,
  },

  securityNote: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: COLORS.primarySoft,
  },

  securityNoteText: {
    flex: 1,
    marginLeft: 9,
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textMuted,
  },

  emptyCard: {
    padding: 25,
    borderRadius: 14,
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primaryLight,
  },

  emptyTitle: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
  },

  emptyText: {
    marginTop: 6,
    maxWidth: 320,
    textAlign: "center",
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textMuted,
  },

  returnButton: {
    marginTop: 16,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 9,
    backgroundColor: COLORS.primary,
  },

  returnButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.white,
  },

  bottomSpace: {
    height: 25,
  },

  bottomBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.primaryLight,
  },

  bottomTotal: {
    flex: 1,
  },

  bottomTotalLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },

  bottomTotalValue: {
    marginTop: 2,
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.primary,
  },

  payButton: {
    minHeight: 50,
    paddingHorizontal: 18,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },

  payButtonDisabled: {
    opacity: 0.45,
  },

  payButtonText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.white,
  },
});
