import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { COLORS } from "../../constants/colors";
import { useCart } from "../../context/CartContext";

type Listing = {
  id: string;
  title: string;
  category: string;
  vendor: string;
  location: string;
  rating: string;
  reviews: string;
  price: string;
  image: string;
  verified: boolean;
};

const LISTINGS: Listing[] = [
  {
    id: "1",
    title: "Royal Event Canopy & Chair Package",
    category: "Canopies & Chairs",
    vendor: "Royal Events & Rentals",
    location: "Lagos",
    rating: "4.8",
    reviews: "320",
    price: "₦300,000",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
    verified: true,
  },
  {
    id: "2",
    title: "Premium Event Catering Service",
    category: "Catering",
    vendor: "Tasty Bites Catering",
    location: "Lagos",
    rating: "4.9",
    reviews: "280",
    price: "₦100,000",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=900&q=80",
    verified: true,
  },
  {
    id: "3",
    title: "Professional DJ & Sound Package",
    category: "Sound & DJ",
    vendor: "VibeTunes Events",
    location: "Lagos",
    rating: "4.7",
    reviews: "190",
    price: "₦200,000",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    verified: true,
  },
  {
    id: "4",
    title: "Elegant Wedding Decoration Package",
    category: "Decor",
    vendor: "Flamingo Decor Studio",
    location: "Lagos",
    rating: "4.8",
    reviews: "156",
    price: "₦180,000",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    verified: true,
  },
];

const POPULAR_SEARCHES = [
  "Event chairs",
  "Canopies",
  "Wedding venue",
  "DJ",
  "Catering",
  "Decoration",
];

const CATEGORIES = [
  {
    id: "venues",
    title: "Venues",
    icon: "business-outline" as const,
  },
  {
    id: "catering",
    title: "Catering",
    icon: "restaurant-outline" as const,
  },
  {
    id: "sound",
    title: "Sound & DJ",
    icon: "musical-notes-outline" as const,
  },
  {
    id: "decor",
    title: "Decor",
    icon: "flower-outline" as const,
  },
  {
    id: "photography",
    title: "Photography",
    icon: "camera-outline" as const,
  },
];


export default function SearchScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{
    eventId?: string;
    eventName?: string;
  }>();

  const eventId = params.eventId ?? "";
  const eventName = params.eventName ?? "";

  const { addToCart } = useCart();

  // export default function SearchScreen() {
  // const router = useRouter();
  // const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return LISTINGS.filter((listing) => {
      const matchesSearch =
        !query ||
        listing.title.toLowerCase().includes(query) ||
        listing.category.toLowerCase().includes(query) ||
        listing.vendor.toLowerCase().includes(query) ||
        listing.location.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "all" ||
        listing.category.toLowerCase().includes(selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  const handlePopularSearch = (value: string) => {
    setSearch(value);
  };

  const handleListingPress = (listing: Listing) => {
  router.push({
    pathname: "/listing/[id]",
    params: {
      id: listing.id,
      eventId,
      eventName,
    },
  });
};

  // const handleListingPress = (listing: Listing) => {
  //   router.push({
  //     pathname: "/listing/[id]",
  //     params: {
  //       id: listing.id,
  //     },
  //   });
  // };

  const renderListing = ({ item }: { item: Listing }) => (
    <Pressable
      style={styles.listingCard}
      onPress={() => handleListingPress(item)}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.listingImage}
          resizeMode="cover"
        />

        {item.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons
              name="checkmark-circle"
              size={14}
              color={COLORS.success}
            />

            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}
      </View>

      <View style={styles.listingContent}>
        <Text style={styles.listingCategory}>{item.category}</Text>

        <Text style={styles.listingTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.vendorName} numberOfLines={1}>
          {item.vendor}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={COLORS.secondary} />

            <Text style={styles.rating}>{item.rating}</Text>

            <Text style={styles.reviewCount}>({item.reviews})</Text>
          </View>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={14}
              color={COLORS.textMuted}
            />

            <Text style={styles.location}>{item.location}</Text>
          </View>
        </View>

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.startingLabel}>Starting from</Text>

            <Text style={styles.price}>{item.price}</Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.addButton,
              pressed && styles.addButtonPressed,
            ]}
            // onPress={(event) => {
            //   event.stopPropagation();
            //   console.log("Add to cart:", item.id);
            // }}
            onPress={(event) => {
  event.stopPropagation();

  // addToCart({
  //   id: item.id,
  //   title: item.title,
  //   category: item.category,
  //   vendor: item.vendor,
  //   location: item.location,
  //   price: item.price,
  //   image: item.image,
  // });
  addToCart({
  id: item.id,
  title: item.title,
  category: item.category,
  vendor: item.vendor,
  location: item.location,
  price: item.price,
  image: item.image,
  eventId: eventId || undefined,
  eventName: eventName || undefined,
});
}}
          >
            <Ionicons name="cart-outline" size={19} color={COLORS.white} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  const renderHeader = () => (
    <View>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>FLAMINGO MARKETPLACE</Text>

          <Text style={styles.heading}>Find what you need</Text>
        </View>

        <Pressable
          style={styles.filterButton}
          onPress={() => {
            console.log("Open filters");
          }}
        >
          <Ionicons
            name="options-outline"
            size={21}
            color={COLORS.text}
          />
        </Pressable>
      </View>

      {/* LOCATION */}
      <Pressable
        style={styles.locationSelector}
        onPress={() => {
          console.log("Open location selector");
        }}
      >
        <View style={styles.locationIcon}>
          <Ionicons
            name="location-outline"
            size={18}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.locationTextContainer}>
          <Text style={styles.locationLabel}>Shopping in</Text>

          <Text style={styles.selectedLocation}>Lagos, Nigeria</Text>
        </View>

        <Ionicons
          name="chevron-forward"
          size={18}
          color={COLORS.textMuted}
        />
      </Pressable>

      {/* POPULAR SEARCHES */}
      {!search && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular searches</Text>

          <View style={styles.chipsContainer}>
            {POPULAR_SEARCHES.map((item) => (
              <Pressable
                key={item}
                style={styles.searchChip}
                onPress={() => handlePopularSearch(item)}
              >
                <Ionicons
                  name="trending-up-outline"
                  size={14}
                  color={COLORS.primary}
                />

                <Text style={styles.searchChipText}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      {/* CATEGORIES */}
      {!search && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse categories</Text>

            <Pressable onPress={() => setSelectedCategory("all")}>
              <Text style={styles.clearText}>View all</Text>
            </Pressable>
          </View>

          <FlatList
            horizontal
            data={CATEGORIES}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => {
              const active = selectedCategory === item.id;

              return (
                <Pressable
                  style={[
                    styles.categoryCard,
                    active && styles.categoryCardActive,
                  ]}
                  onPress={() =>
                    setSelectedCategory(active ? "all" : item.id)
                  }
                >
                  <Ionicons
                    name={item.icon}
                    size={21}
                    color={active ? COLORS.white : COLORS.primary}
                  />

                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {item.title}
                  </Text>
                </Pressable>
              );
            }}
          />
        </View>
      )}

      {/* RESULTS HEADER */}
      <View style={styles.resultsHeader}>
        <View style={styles.resultsTextContainer}>
          <Text style={styles.resultsTitle}>
            {search ? `Results for "${search}"` : "Popular near you"}
          </Text>

          <Text style={styles.resultsCount}>
            {filteredListings.length}{" "}
            {filteredListings.length === 1 ? "listing" : "listings"}
          </Text>
        </View>

        {search && (
          <Pressable onPress={() => setSearch("")}>
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* SEARCH BAR
          IMPORTANT:
          This is intentionally OUTSIDE FlatList so that
          typing does not recreate the TextInput.
      */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.textMuted}
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products, services..."
            placeholderTextColor={COLORS.textMuted}
            style={styles.searchInput}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            blurOnSubmit={false}
            submitBehavior="submit"
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch("")}
              hitSlop={10}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.textMuted}
              />
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={filteredListings}
        keyExtractor={(item) => item.id}
        renderItem={renderListing}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="search-outline"
                size={32}
                color={COLORS.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>Nothing found</Text>

            <Text style={styles.emptyText}>
              Try another search or browse our categories to discover event
              products and services.
            </Text>

            <Pressable
              style={styles.emptyButton}
              onPress={() => {
                setSearch("");
                setSelectedCategory("all");
              }}
            >
              <Text style={styles.emptyButtonText}>
                Browse everything
              </Text>
            </Pressable>
          </View>
        }
        ListFooterComponent={<View style={styles.footerSpace} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  searchWrapper: {
    paddingHorizontal: 18,
    paddingTop: 18,
    backgroundColor: COLORS.background,
  },

  searchContainer: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    marginRight: 8,
    fontSize: 15,
    color: COLORS.text,
    paddingVertical: 12,
  },

  contentContainer: {
    paddingHorizontal: 18,
    paddingTop: 14,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  eyebrow: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: COLORS.primary,
    marginBottom: 5,
  },

  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.text,
  },

  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  locationSelector: {
    minHeight: 58,
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  locationIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },

  locationTextContainer: {
    flex: 1,
    marginLeft: 10,
  },

  locationLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginBottom: 2,
  },

  selectedLocation: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.text,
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
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 12,
  },

  clearText: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.primary,
  },

  chipsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  searchChip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  searchChipText: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textSecondary,
  },

  categoriesContainer: {
    gap: 10,
    paddingRight: 18,
  },

  categoryCard: {
    width: 112,
    minHeight: 82,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    justifyContent: "space-between",
  },

  categoryCardActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.text,
  },

  categoryTextActive: {
    color: COLORS.white,
  },

  resultsHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  resultsTextContainer: {
    flex: 1,
    paddingRight: 12,
  },

  resultsTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  resultsCount: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 3,
  },

  listingCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    marginBottom: 14,
  },

  imageContainer: {
    height: 180,
    position: "relative",
  },

  listingImage: {
    width: "100%",
    height: "100%",
  },

  verifiedBadge: {
    position: "absolute",
    left: 12,
    top: 12,
    backgroundColor: COLORS.successLight,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  verifiedText: {
    fontSize: 10,
    fontWeight: "800",
    color: COLORS.success,
  },

  listingContent: {
    padding: 14,
  },

  listingCategory: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 5,
  },

  listingTitle: {
    fontSize: 17,
    fontWeight: "800",
    lineHeight: 22,
    color: COLORS.text,
  },

  vendorName: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  rating: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.text,
    marginLeft: 4,
  },

  reviewCount: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginLeft: 3,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  location: {
    fontSize: 11,
    color: COLORS.textMuted,
    marginLeft: 3,
  },

  priceRow: {
    marginTop: 14,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  startingLabel: {
    fontSize: 10,
    color: COLORS.textMuted,
    marginBottom: 2,
  },

  price: {
    fontSize: 17,
    fontWeight: "900",
    color: COLORS.text,
  },

  addButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  addButtonPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },

  emptyState: {
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 50,
    paddingBottom: 40,
  },

  emptyIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 8,
  },

  emptyText: {
    textAlign: "center",
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textSecondary,
  },

  emptyButton: {
    marginTop: 20,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
  },

  emptyButtonText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.white,
  },

  footerSpace: {
    height: 20,
  },
});