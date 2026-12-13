
import React, { useMemo, useState } from "react";
import {
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { COLORS } from "../../constants/colors";

/* =========================================================
   LISTING DATA

   These are the four listings already defined in:
   src/app/listing/[id].tsx

   Keep their IDs consistent with the details screen.
========================================================= */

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
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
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
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85",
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
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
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
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
    verified: true,
  },
];

/* =========================================================
   CATEGORIES
========================================================= */

const CATEGORIES = [
  "All",
  "Canopies & Chairs",
  "Catering",
  "Sound & DJ",
  "Decor",
];

/* =========================================================
   DISCOVER SCREEN
========================================================= */

export default function DiscoverScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const contentWidth = Math.min(width - 40, 1120);
  const columns = width < 360 ? 1 : 2;
  const gap = 14;

  const cardWidth =
    (contentWidth - gap * (columns - 1)) / columns;

  /* -------------------------------------------------------
     FILTER LISTINGS
  ------------------------------------------------------- */

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();

    return LISTINGS.filter((listing) => {
      const matchesCategory =
        activeCategory === "All" ||
        listing.category === activeCategory;

      const matchesSearch =
        !query ||
        listing.title.toLowerCase().includes(query) ||
        listing.vendor.toLowerCase().includes(query) ||
        listing.category.toLowerCase().includes(query) ||
        listing.location.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  /* -------------------------------------------------------
     OPEN LISTING DETAILS
  ------------------------------------------------------- */

  const openListing = (id: string) => {
    router.push({
      pathname: "/listing/[id]",
      params: { id },
    });
  };

  /* -------------------------------------------------------
     RENDER LISTING CARD
  ------------------------------------------------------- */

  const renderListing = (listing: Listing) => (
    <Pressable
      key={listing.id}
      onPress={() => openListing(listing.id)}
      accessibilityRole="button"
      accessibilityLabel={`View ${listing.title}`}
      style={({ pressed }) => [
        styles.listingCard,
        { width: cardWidth },
        pressed && styles.cardPressed,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: listing.image }}
          style={styles.listingImage}
          resizeMode="cover"
        />

        {listing.verified && (
          <View style={styles.verifiedBadge}>
            <Ionicons
              name="checkmark-circle"
              size={13}
              color={COLORS.success}
            />
            <Text style={styles.verifiedText}>Verified</Text>
          </View>
        )}

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>
            {listing.category}
          </Text>
        </View>
      </View>

      <View style={styles.listingInfo}>
        <Text
          style={styles.vendorName}
          numberOfLines={1}
        >
          {listing.vendor}
        </Text>

        <Text
          style={styles.listingTitle}
          numberOfLines={2}
        >
          {listing.title}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.ratingContainer}>
            <Ionicons
              name="star"
              size={14}
              color="#E7A323"
            />
            <Text style={styles.ratingText}>
              {listing.rating}
            </Text>
            <Text style={styles.reviewText}>
              ({listing.reviews})
            </Text>
          </View>

          <View style={styles.locationContainer}>
            <Ionicons
              name="location-outline"
              size={13}
              color={COLORS.textSecondary}
            />
            <Text style={styles.locationText}>
              {listing.location}
            </Text>
          </View>
        </View>

        <View style={styles.cardDivider} />

        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>
              Starting from
            </Text>
            <Text style={styles.price}>
              {listing.price}
            </Text>
          </View>

          <View style={styles.arrowButton}>
            <Ionicons
              name="arrow-forward"
              size={17}
              color={COLORS.white}
            />
          </View>
        </View>
      </View>
    </Pressable>
  );

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View
          style={[
            styles.content,
            { width: contentWidth },
          ]}
        >
          {/* HEADER */}

          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>
                FLAMINGO MARKETPLACE
              </Text>

              <Text style={styles.title}>
                Discover
              </Text>

              <Text style={styles.subtitle}>
                Find everything you need to make your
                next event unforgettable.
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Ionicons
                name="compass-outline"
                size={27}
                color={COLORS.primary}
              />
            </View>
          </View>

          {/* SEARCH */}

          <View style={styles.searchContainer}>
            <Ionicons
              name="search-outline"
              size={21}
              color={COLORS.textSecondary}
            />

            <TextInput
              style={styles.searchInput}
              placeholder="Search vendors, services or categories..."
              placeholderTextColor={COLORS.textSecondary}
              value={search}
              onChangeText={setSearch}
              returnKeyType="search"
              clearButtonMode="while-editing"
            />

            {search.length > 0 && (
              <Pressable
                onPress={() => setSearch("")}
                hitSlop={10}
              >
                <Ionicons
                  name="close-circle"
                  size={19}
                  color={COLORS.textSecondary}
                />
              </Pressable>
            )}
          </View>

          {/* MARKETPLACE INTRO */}

          <View style={styles.heroCard}>
            <View style={styles.heroContent}>
              <Text style={styles.heroEyebrow}>
                PLAN WITH CONFIDENCE
              </Text>

              <Text style={styles.heroTitle}>
                Your perfect event starts here.
              </Text>

              <Text style={styles.heroDescription}>
                Explore event professionals and find
                services that bring your vision to life.
              </Text>
            </View>

            <View style={styles.heroIcon}>
              <Ionicons
                name="sparkles"
                size={37}
                color={COLORS.white}
              />
            </View>
          </View>

          {/* CATEGORY FILTERS */}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Explore categories
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {CATEGORIES.map((category) => {
              const selected =
                activeCategory === category;

              return (
                <Pressable
                  key={category}
                  onPress={() =>
                    setActiveCategory(category)
                  }
                  style={[
                    styles.categoryChip,
                    selected &&
                      styles.categoryChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryChipText,
                      selected &&
                        styles.categoryChipTextActive,
                    ]}
                  >
                    {category}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* LISTINGS HEADER */}

          <View style={styles.resultsHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Explore services
              </Text>

              <Text style={styles.resultsSubtitle}>
                Discover trusted event professionals
              </Text>
            </View>

            <Text style={styles.resultsCount}>
              {filteredListings.length}{" "}
              {filteredListings.length === 1
                ? "result"
                : "results"}
            </Text>
          </View>

          {/* LISTING GRID */}

          {filteredListings.length > 0 ? (
            <View style={styles.listingGrid}>
              {filteredListings.map(renderListing)}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="search-outline"
                  size={34}
                  color={COLORS.primary}
                />
              </View>

              <Text style={styles.emptyTitle}>
                No services found
              </Text>

              <Text style={styles.emptyDescription}>
                We couldn't find anything matching
                your search. Try another keyword or
                category.
              </Text>

              <Pressable
                onPress={() => {
                  setSearch("");
                  setActiveCategory("All");
                }}
                style={styles.resetButton}
              >
                <Text style={styles.resetButtonText}>
                  Clear filters
                </Text>
              </Pressable>
            </View>
          )}

          {/* TRUST FOOTER */}

          <View style={styles.trustCard}>
            <View style={styles.trustIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={23}
                color={COLORS.primary}
              />
            </View>

            <View style={styles.trustContent}>
              <Text style={styles.trustTitle}>
                Book with confidence
              </Text>

              <Text style={styles.trustDescription}>
                Discover verified vendors and explore
                services for your special occasions.
              </Text>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* =========================================================
   STYLES
========================================================= */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    alignItems: "center",
    paddingBottom: 35,
  },

  content: {
    paddingTop: 22,
    paddingBottom: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.8,
    color: COLORS.primary,
    marginBottom: 7,
  },

  title: {
    fontSize: 31,
    fontWeight: "900",
    color: COLORS.text,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 6,
    lineHeight: 21,
    maxWidth: 330,
  },

  headerIcon: {
    width: 53,
    height: 53,
    borderRadius: 17,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  searchContainer: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
    marginBottom: 23,
  },

  // searchInput: {
  //   flex: 1,
  //   fontSize: 13,
  //   color: COLORS.text,
  //   paddingVertical: 0,
  //   outlineStyle: "none",
  // },
  searchInput: {
  flex: 1,
  fontSize: 16,
  color: COLORS.text,
  paddingVertical: 10,
},

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 21,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
    marginBottom: 27,
    minHeight: 165,
  },

  heroContent: {
    flex: 1,
    paddingRight: 12,
  },

  heroEyebrow: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.3,
    color: "#FCEBF2",
    marginBottom: 10,
  },

  heroTitle: {
    fontSize: 21,
    fontWeight: "900",
    lineHeight: 27,
    color: COLORS.white,
    maxWidth: 270,
  },

  heroDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: "#FFFFFF",
    marginTop: 9,
    maxWidth: 280,
    opacity: 0.9,
  },

  heroIcon: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.17)",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionHeader: {
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "900",
    color: COLORS.text,
  },

  categoryScroll: {
    gap: 9,
    paddingBottom: 26,
  },

  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 30,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
  },

  categoryChipTextActive: {
    color: COLORS.white,
  },

  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 17,
  },

  resultsSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 5,
  },

  resultsCount: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.primary,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
  },

  listingGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },

  listingCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    marginBottom: 2,
  },

  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.985 }],
  },

  imageContainer: {
    height: 145,
    backgroundColor: COLORS.primarySoft,
    position: "relative",
  },

  listingImage: {
    width: "100%",
    height: "100%",
  },

  verifiedBadge: {
    position: "absolute",
    top: 10,
    left: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },

  verifiedText: {
    fontSize: 9,
    fontWeight: "800",
    color: COLORS.success,
  },

  categoryBadge: {
    position: "absolute",
    bottom: 9,
    left: 9,
    backgroundColor: "rgba(41,35,42,0.82)",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 7,
  },

  categoryBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: COLORS.white,
  },

  listingInfo: {
    padding: 12,
  },

  vendorName: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.primary,
    marginBottom: 6,
  },

  listingTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
    lineHeight: 19,
    minHeight: 38,
  },

  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    rowGap: 6,
    marginTop: 12,
  },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  ratingText: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.text,
  },

  reviewText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  locationText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  cardDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 12,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  priceLabel: {
    fontSize: 9,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },

  price: {
    fontSize: 14,
    fontWeight: "900",
    color: COLORS.text,
  },

  arrowButton: {
    width: 33,
    height: 33,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  emptyState: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    paddingHorizontal: 25,
    paddingVertical: 35,
  },

  emptyIcon: {
    width: 65,
    height: 65,
    borderRadius: 22,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.text,
  },

  emptyDescription: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 9,
    maxWidth: 280,
  },

  resetButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 11,
    marginTop: 18,
  },

  resetButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  trustCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primarySoft,
    borderRadius: 16,
    padding: 17,
    marginTop: 27,
    gap: 13,
  },

  trustIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.text,
  },

  trustDescription: {
    fontSize: 11,
    lineHeight: 17,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
