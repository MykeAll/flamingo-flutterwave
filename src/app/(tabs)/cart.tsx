import { useRouter } from "expo-router";
// import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { COLORS } from "../../constants/colors";
import { CartItem, useCart } from "../../context/CartContext";

function formatCurrency(value: number) {
  return `₦${value.toLocaleString("en-NG")}`;
}

function CartRow({ item }: { item: CartItem }) {
  const { toggleItemSelection, updateQuantity, removeFromCart } = useCart();

  return (
    <View style={styles.itemCard}>
      <Pressable
        style={[styles.checkbox, item.selected && styles.checkboxSelected]}
        // onPress={() => toggleItemSelection(item.id)}
        onPress={() => toggleItemSelection(item.cartItemId)}

        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.selected }}
      >
        {item.selected && (
          <Ionicons name="checkmark" size={16} color={COLORS.white} />
        )}
      </Pressable>

      <Image source={{ uri: item.image }} style={styles.itemImage} />

      <View style={styles.itemInfo}>
        <Text style={styles.itemCategory} numberOfLines={1}>
          {item.category}
        </Text>

        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.itemVendor} numberOfLines={1}>
          {item.vendor}
        </Text>

        <View style={styles.itemBottomRow}>
          <Text style={styles.itemPrice}>{item.price}</Text>

          <View style={styles.quantityControl}>
            <Pressable
              style={styles.quantityButton}
              // onPress={() => updateQuantity(item.id, item.quantity - 1)}
              onPress={() =>
  updateQuantity(item.cartItemId, item.quantity - 1)
}
            >
              <Ionicons name="remove" size={16} color={COLORS.text} />
            </Pressable>

            <Text style={styles.quantityText}>{item.quantity}</Text>

            <Pressable
              style={styles.quantityButton}
              // onPress={() => updateQuantity(item.id, item.quantity + 1)}
              onPress={() =>
  updateQuantity(item.cartItemId, item.quantity + 1)
}
            >
              <Ionicons name="add" size={16} color={COLORS.text} />
            </Pressable>
          </View>
        </View>
      </View>

      <Pressable
        style={styles.removeButton}
        // onPress={() => removeFromCart(item.id)}
        onPress={() => removeFromCart(item.cartItemId)}
        hitSlop={8}
      >
        <Ionicons name="trash-outline" size={19} color={COLORS.error} />
      </Pressable>
    </View>
  );
}

export default function CartScreen() {
  const router = useRouter();
  // const {
  //   items,
  //   totalItems,
  //   selectedItemsCount,
  //   selectedSubtotal,
  //   selectAll,
  //   clearSelection,
  // } = useCart();
  const {
    items,
    totalItems,
    selectedItems,
    selectedItemsCount,
    selectedSubtotal,
    removeFromCart,
    updateQuantity,
    toggleItemSelection,
    selectAll,
    clearSelection,
  } = useCart();

  const allSelected = items.length > 0 && items.every((item) => item.selected);

  // const handleCheckout = () => {
  //   if (selectedItemsCount === 0) {
  //     Alert.alert(
  //       "Select items",
  //       "Please select at least one item before continuing to checkout.",
  //     );
  //     return;
  //   }

  //   Alert.alert(
  //     "Checkout",
  //     `${selectedItemsCount} item${
  //       selectedItemsCount === 1 ? "" : "s"
  //     } selected for checkout.`,
  //   );
  // };
  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      Alert.alert(
        "Select an item",
        "Please select at least one item before checkout.",
      );
      return;
    }

    // router.push("/checkout");
    // router.push("/checkout/index");
    // router.push({
    //   pathname: "/checkout",
    // });
    router.push({
  pathname: "/checkout",
});
  };

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons name="cart-outline" size={42} color={COLORS.primary} />
          </View>

          <Text style={styles.emptyTitle}>Your cart is empty</Text>

          <Text style={styles.emptySubtitle}>
            Products and services you choose to purchase will appear here.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Your Cart</Text>

          <Text style={styles.subtitle}>
            {totalItems} item{totalItems === 1 ? "" : "s"} in your cart
          </Text>
        </View>

        <Pressable
          style={styles.selectAllButton}
          onPress={allSelected ? clearSelection : selectAll}
        >
          <Text style={styles.selectAllText}>
            {allSelected ? "Clear all" : "Select all"}
          </Text>
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* {items.map((item) => (
          <CartRow key={item.id} item={item} />
        ))} */}
        {items.map((item) => (
  <CartRow key={item.cartItemId} item={item} />
))}

        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Order Summary</Text>

            <Text style={styles.selectedCount}>
              {selectedItemsCount} selected
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Selected items</Text>

            <Text style={styles.summaryValue}>{selectedItemsCount}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Selected subtotal</Text>

            <Text style={styles.totalValue}>
              {formatCurrency(selectedSubtotal)}
            </Text>
          </View>

          <Text style={styles.checkoutNote}>
            Only selected items will continue to checkout. Other items will
            remain in your cart.
          </Text>

          <Pressable
            style={[
              styles.checkoutButton,
              selectedItemsCount === 0 && styles.checkoutButtonDisabled,
            ]}
            onPress={handleCheckout}
          >
            <Text style={styles.checkoutButtonText}>Continue to Checkout</Text>

            <Ionicons name="arrow-forward" size={19} color={COLORS.white} />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 14,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  selectAllButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
  },

  selectAllText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "700",
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },

  itemCard: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  checkboxSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  itemImage: {
    width: 82,
    height: 82,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
  },

  itemInfo: {
    flex: 1,
    marginLeft: 12,
    paddingRight: 26,
  },

  itemCategory: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
    textTransform: "uppercase",
  },

  itemTitle: {
    marginTop: 3,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: "700",
    color: COLORS.text,
  },

  itemVendor: {
    marginTop: 3,
    fontSize: 12,
    color: COLORS.textSecondary,
  },

  itemBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },

  itemPrice: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.primary,
  },

  quantityControl: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 9,
    overflow: "hidden",
  },

  quantityButton: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primarySoft,
  },

  quantityText: {
    minWidth: 30,
    textAlign: "center",
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },

  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  summaryCard: {
    marginTop: 8,
    padding: 18,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  selectedCount: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primary,
  },

  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  summaryLabel: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  summaryValue: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 14,
  },

  totalRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  totalLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
  },

  totalValue: {
    fontSize: 20,
    fontWeight: "900",
    color: COLORS.primary,
  },

  checkoutNote: {
    marginTop: 10,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },

  checkoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 50,
    marginTop: 18,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
  },

  checkoutButtonDisabled: {
    opacity: 0.5,
  },

  checkoutButtonText: {
    fontSize: 15,
    fontWeight: "800",
    color: COLORS.white,
  },

  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 35,
  },

  emptyIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
    marginBottom: 20,
  },

  emptyTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },

  emptySubtitle: {
    marginTop: 9,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    textAlign: "center",
  },
});
