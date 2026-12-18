import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { COLORS } from "../../constants/colors";

const { width } = Dimensions.get("window");

import { LISTINGS } from "../../constants/listings";

/* =========================================================
   HOME CATEGORIES

   Category IDs match the shared listing categories so the
   Home and Discover screens use the same marketplace data.
========================================================= */

const categories = [
  { id: "Canopies & Chairs", name: "Canopies", icon: "⌂" },
  { id: "Catering", name: "Catering", icon: "♨" },
  { id: "Sound & DJ", name: "Sound", icon: "♫" },
  { id: "Decor", name: "Decor", icon: "✿" },
];

/* =========================================================
   FEATURED VENDORS

   Derived from the shared listings source.
========================================================= */

const vendors = LISTINGS.map((listing) => ({
  id: listing.id,
  name: listing.vendor,
  category: listing.category,
  title: listing.title,
  rating: listing.rating,
  reviews: listing.reviews,
  location: listing.location,
  price: listing.price,
  image: listing.image,
  verified: listing.verified,
}));

/* =========================================================
   FLAMINGO BRAND CAROUSEL
========================================================= */

const brandSlides = [
  {
    id: "01",
    eyebrow: "WELCOME TO FLAMINGO",
    title: "Everything for your event.",
    description:
      "Discover trusted vendors, plan effortlessly and bring your perfect event to life.",
    icon: "🦩",
    accent: "DISCOVER • PLAN • CELEBRATE",
  },
  {
    id: "02",
    eyebrow: "PLAN SMARTER",
    title: "Your event, beautifully organised.",
    description:
      "Create your event and bring venues, catering, décor, sound and more together.",
    icon: "✨",
    accent: "ONE EVENT • ONE EXPERIENCE",
  },
  {
    id: "03",
    eyebrow: "DISCOVER VENDORS",
    title: "Find the people behind the moments.",
    description:
      "Explore trusted event professionals and discover services that fit your occasion.",
    icon: "🤝",
    accent: "VENUES • CATERING • DECOR • MORE",
  },
  {
    id: "04",
    eyebrow: "MAKE IT MEMORABLE",
    title: "From planning to celebration.",
    description:
      "Flamingo helps you move from your first idea to an unforgettable experience.",
    icon: "🎉",
    accent: "YOUR MOMENT • YOUR WAY",
  },
];

/* =========================================================
   HOME SCREEN
========================================================= */

export default function HomeScreen() {
  const router = useRouter();

  /* -------------------------------------------------------
     GENERAL STATE
  ------------------------------------------------------- */

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);

  /* -------------------------------------------------------
     BRAND CAROUSEL STATE
  ------------------------------------------------------- */

  const [activeBrandSlide, setActiveBrandSlide] = useState(0);

  const brandCarouselRef = useRef<ScrollView>(null);

  /* -------------------------------------------------------
     PAGE ANIMATION
  ------------------------------------------------------- */

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),

      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  /* -------------------------------------------------------
     AUTOMATIC BRAND CAROUSEL
     Changes every 10 seconds
  ------------------------------------------------------- */

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBrandSlide((current) => {
        const next =
          current === brandSlides.length - 1 ? 0 : current + 1;

        brandCarouselRef.current?.scrollTo({
          x: next * width,
          animated: true,
        });

        return next;
      });
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  /* -------------------------------------------------------
     FAVORITES
  ------------------------------------------------------- */

  const toggleFavorite = (id: string) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };
    /* -------------------------------------------------------
     HOME SEARCH
  ------------------------------------------------------- */

  const handleSearch = () => {
    router.push({
      pathname: "/(tabs)/discover",
      params: {
        search: search.trim(),
        category:
          selectedCategory === "all"
            ? "All"
            : selectedCategory,
      },
    });
  };

  /* -------------------------------------------------------
     FILTER VENDORS
  ------------------------------------------------------- */

  const filteredVendors = vendors.filter((vendor) => {
    const searchText = search.trim().toLowerCase();

    const matchesCategory =
      selectedCategory === "all" ||
      vendor.category === selectedCategory;

    const matchesSearch =
      !searchText ||
      vendor.name.toLowerCase().includes(searchText) ||
      vendor.title.toLowerCase().includes(searchText) ||
      vendor.category.toLowerCase().includes(searchText) ||
      vendor.location.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  /* =========================================================
     RENDER
  ========================================================= */

  return (
    <View style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* =================================================
              HEADER
          ================================================= */}

          <View style={styles.header}>
            <View>
              <Text style={styles.brand}>Flamingo</Text>

              <Text style={styles.tagline}>
                Events made easier, moments made brighter.
              </Text>
            </View>

            <View style={styles.headerActions}>
              <Pressable style={styles.iconButton}>
                <Text style={styles.iconText}>♡</Text>
              </Pressable>

              <Pressable style={styles.iconButton}>
                <Text style={styles.iconText}>🔔</Text>
              </Pressable>
            </View>
          </View>

          {/* =================================================
              LOCATION
          ================================================= */}

          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>⌖</Text>

            <View>
              <Text style={styles.locationLabel}>Your location</Text>

              <Text style={styles.locationValue}>
                Lagos, Nigeria
              </Text>
            </View>

            <Text style={styles.locationArrow}>⌄</Text>
          </View>

          {/* =================================================
              SEARCH
          ================================================= */}

          <View style={styles.searchContainer}>
            {/* <Text style={styles.searchIcon}>⌕</Text> */}
            <Pressable
  onPress={handleSearch}
  accessibilityRole="button"
  accessibilityLabel="Search listings"
  hitSlop={10}
>
  <Text style={styles.searchIcon}>⌕</Text>
</Pressable>

            {/* <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search venues, catering, decor..."
              placeholderTextColor="#96919F"
              style={styles.searchInput}
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
            /> */}
            <TextInput
  value={search}
  onChangeText={setSearch}
  placeholder="Search venues, catering, decor..."
  placeholderTextColor="#96919F"
  style={styles.searchInput}
  autoCorrect={false}
  autoCapitalize="none"
  returnKeyType="search"
  onSubmitEditing={handleSearch}
/>

            <Pressable style={styles.filterButton}>
              <Text style={styles.filterIcon}>☷</Text>
            </Pressable>
          </View>

          {/* =================================================
              FLAMINGO BRAND CAROUSEL
          ================================================= */}

          <View style={styles.brandCarouselWrapper}>
            <ScrollView
              ref={brandCarouselRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              bounces={false}
              scrollEventThrottle={16}
              keyboardShouldPersistTaps="handled"
              onMomentumScrollEnd={(event) => {
                const index = Math.round(
                  event.nativeEvent.contentOffset.x / width,
                );

                setActiveBrandSlide(index);
              }}
            >
              {brandSlides.map((slide) => (
                <View key={slide.id} style={styles.brandSlide}>
                  {/* Decorative background circles */}

                  <View style={styles.brandSlideGlowOne} />

                  <View style={styles.brandSlideGlowTwo} />

                  {/* Main content */}

                  <View style={styles.brandSlideContent}>
                    <Text style={styles.brandSlideEyebrow}>
                      {slide.eyebrow}
                    </Text>

                    <Text style={styles.brandSlideTitle}>
                      {slide.title}
                    </Text>

                    <Text style={styles.brandSlideDescription}>
                      {slide.description}
                    </Text>

                    <Text style={styles.brandSlideAccent}>
                      {slide.accent}
                    </Text>
                  </View>

                  {/* Visual */}

                  <View style={styles.brandSlideVisual}>
                    <View style={styles.brandCircleOuter}>
                      <View style={styles.brandCircleInner}>
                        <Text style={styles.brandFlamingoIcon}>
                          {slide.icon}
                        </Text>
                      </View>
                    </View>

                    <View
                      style={[
                        styles.brandSpark,
                        styles.sparkOne,
                      ]}
                    >
                      
                      <Text
  style={[
    styles.brandSpark,
    // styles.sparkThree,
  ]}
>
  ✦
</Text>
                    </View>

                    <View
                      style={[
                        styles.brandSpark,
                        styles.sparkTwo,
                      ]}
                    >
                      
                      <Text
  style={[
    styles.brandSpark,
    // styles.sparkThree,
  ]}
>
  ✧
</Text>
                    </View>

                    <View
                      style={[
                        styles.brandSpark,
                        styles.sparkThree,
                      ]}
                    >
                      <Text
  style={[
    styles.brandSpark,
    styles.sparkThree,
  ]}
>
  •
</Text>
                    </View>
                  </View>

                  {/* Slide number */}

                  <View style={styles.brandSlideNumber}>
                    <Text style={styles.brandSlideNumberText}>
                      {slide.id}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Carousel indicators */}

            <View style={styles.brandDots}>
              {brandSlides.map((slide, index) => (
                <View
                  key={slide.id}
                  style={[
                    styles.brandDot,
                    index === activeBrandSlide &&
                      styles.brandDotActive,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* =================================================
              CATEGORIES
          ================================================= */}

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Explore categories
            </Text>

            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/discover",
                  params: {
                    category:
                      selectedCategory === "all" ? "All" : selectedCategory,
                  },
                })
              }
              hitSlop={10}
            >
              <Text style={styles.seeAll}>See all</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
            keyboardShouldPersistTaps="handled"
          >
            {/* ALL */}

            <Pressable
              onPress={() => setSelectedCategory("all")}
              style={[
                styles.categoryCard,
                selectedCategory === "all" &&
                  styles.categoryCardActive,
              ]}
            >
              <View
                style={[
                  styles.categoryIcon,
                  selectedCategory === "all" &&
                    styles.categoryIconActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryIconText,
                    selectedCategory === "all" &&
                      styles.categoryIconTextActive,
                  ]}
                >
                  ✦
                </Text>
              </View>

              <Text
                style={[
                  styles.categoryName,
                  selectedCategory === "all" &&
                    styles.categoryNameActive,
                ]}
              >
                All
              </Text>
            </Pressable>

            {/* OTHER CATEGORIES */}

            {categories.map((category) => (
              <Pressable
                key={category.id}
                onPress={() =>
                  setSelectedCategory(category.id)
                }
                style={[
                  styles.categoryCard,
                  selectedCategory === category.id &&
                    styles.categoryCardActive,
                ]}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    selectedCategory === category.id &&
                      styles.categoryIconActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryIconText,
                      selectedCategory === category.id &&
                        styles.categoryIconTextActive,
                    ]}
                  >
                    {category.icon}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.categoryName,
                    selectedCategory === category.id &&
                      styles.categoryNameActive,
                  ]}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* =================================================
              EVENT PLANNER
          ================================================= */}

          <View style={styles.plannerCard}>
            <View style={styles.plannerContent}>
              <View style={styles.plannerBadge}>
                <Text style={styles.plannerBadgeText}>
                  NEW
                </Text>
              </View>

              <Text style={styles.plannerTitle}>
                Plan your perfect event
              </Text>

              <Text style={styles.plannerDescription}>
                Create your event and discover everything you
                need in one place.
              </Text>

              {/* IMPORTANT:
                  START PLANNING FUNCTIONALITY PRESERVED
              */}

              <Pressable
                onPress={() => router.push("/events/create")}
                style={({ pressed }) => [
                  styles.plannerButton,
                  pressed && styles.plannerButtonPressed,
                ]}
              >
                <Text style={styles.plannerButtonText}>
                  Start planning
                </Text>

                <Text style={styles.plannerArrow}>
                  →
                </Text>
              </Pressable>
            </View>

            <View style={styles.plannerDecoration}>
              <Text style={styles.plannerEmoji}>
                🎉
              </Text>
            </View>
          </View>

          {/* =================================================
              FEATURED VENDORS
          ================================================= */}

          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Featured vendors near you
              </Text>

              <Text style={styles.sectionSubtitle}>
                Trusted professionals for your next event
              </Text>
            </View>

            <Pressable
  onPress={() =>
    router.push({
      pathname: "/(tabs)/discover",
      params: { search },
    })
  }
  hitSlop={10}
>
  <Text style={styles.seeAll}>
    See all
  </Text>
</Pressable>
          </View>

          {/* =================================================
              VENDOR CARDS
          ================================================= */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.vendorScroll}
            keyboardShouldPersistTaps="handled"
          >
            {filteredVendors.map((vendor) => {
              const isFavorite = favorites.includes(
                vendor.id,
              );

              return (
                <Pressable
  key={vendor.id}
  onPress={() =>
    router.push({
      pathname: "/listing/[id]",
      params: { id: vendor.id },
    })
  }
  style={({ pressed }) => [
    styles.vendorCard,
    pressed && styles.vendorCardPressed,
  ]}
>
                  {/* IMAGE */}

                  <View>
                    <Image
                      source={{ uri: vendor.image }}
                      style={styles.vendorImage}
                    />

                    {/* FAVORITE */}

                    <Pressable
                      onPress={() =>
                        toggleFavorite(vendor.id)
                      }
                      style={styles.favoriteButton}
                    >
                      <Text
                        style={[
                          styles.favoriteIcon,
                          isFavorite &&
                            styles.favoriteActive,
                        ]}
                      >
                        {isFavorite ? "♥" : "♡"}
                      </Text>
                    </Pressable>

                    {/* VERIFIED */}

                    <View style={styles.verifiedBadge}>
                      <Text style={styles.verifiedText}>
                        ✓ Verified
                      </Text>
                    </View>
                  </View>

                  {/* INFORMATION */}

                  <View style={styles.vendorInfo}>
                    <Text
                      style={styles.vendorName}
                      numberOfLines={1}
                    >
                      {vendor.name}
                    </Text>

                    <Text style={styles.vendorCategory}>
                      {vendor.category}
                    </Text>

                    <View style={styles.vendorMeta}>
                      <Text style={styles.rating}>
                        ★ {vendor.rating}
                      </Text>

                      <Text style={styles.reviewCount}>
                        ({vendor.reviews})
                      </Text>

                      <Text style={styles.dot}>
                        •
                      </Text>

                      <Text style={styles.vendorLocation}>
                        {vendor.location}
                      </Text>
                    </View>

                    <View style={styles.vendorBottom}>
                      <Text style={styles.startingFrom}>
                        From{" "}
                        <Text style={styles.vendorPrice}>
                          {vendor.price}
                        </Text>
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* =================================================
              TRUST SECTION
          ================================================= */}

          <View style={styles.trustCard}>
            <View style={styles.trustIcon}>
              <Text style={styles.trustIconText}>
                ✓
              </Text>
            </View>

            <View style={styles.trustContent}>
              <Text style={styles.trustTitle}>
                Book with confidence
              </Text>

              <Text style={styles.trustText}>
                Verified vendors, protected payments and
                support when you need it.
              </Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

/* ===========================================================
   STYLES
=========================================================== */

const styles = StyleSheet.create({
  /* ---------------------------------------------------------
     SCREEN
  --------------------------------------------------------- */

  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingBottom: 110,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 58,
  },

  /* ---------------------------------------------------------
     HEADER
  --------------------------------------------------------- */

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  brand: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.primary,
    letterSpacing: -0.8,
  },

  tagline: {
    marginTop: 3,
    fontSize: 11,
    color: COLORS.textSecondary,
    maxWidth: 220,
  },

  headerActions: {
    flexDirection: "row",
    gap: 8,
  },

  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  iconText: {
    fontSize: 22,
    color: COLORS.text,
  },

  /* ---------------------------------------------------------
     LOCATION
  --------------------------------------------------------- */

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.primaryLight,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 11,
    marginBottom: 14,
  },

  locationIcon: {
    fontSize: 23,
    color: COLORS.primary,
    marginRight: 10,
  },

  locationLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  locationValue: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 2,
  },

  locationArrow: {
    marginLeft: "auto",
    fontSize: 20,
    color: COLORS.primary,
  },

  /* ---------------------------------------------------------
     SEARCH
  --------------------------------------------------------- */

  searchContainer: {
    height: 54,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },

  searchIcon: {
    fontSize: 27,
    color: COLORS.textSecondary,
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
    paddingVertical: 0,
  },

  filterButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },

  filterIcon: {
    fontSize: 21,
    color: COLORS.primary,
  },

  /* ---------------------------------------------------------
     FLAMINGO BRAND CAROUSEL
  --------------------------------------------------------- */

  brandCarouselWrapper: {
    marginTop: 4,
    marginBottom: 26,
    marginHorizontal: -18,
    position: "relative",
  },

  brandSlide: {
    width,
    minHeight: 215,
    backgroundColor: COLORS.primary,
    overflow: "hidden",
    position: "relative",
    paddingHorizontal: 24,
    paddingVertical: 23,
    flexDirection: "row",
  },

  brandSlideContent: {
    flex: 1,
    zIndex: 5,
    paddingRight: 2,
  },

  brandSlideEyebrow: {
    color: "rgba(255,255,255,0.72)",
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 9,
  },

  brandSlideTitle: {
    color: COLORS.white,
    fontSize: 25,
    lineHeight: 29,
    fontWeight: "900",
    maxWidth: 235,
    letterSpacing: -0.6,
  },

  brandSlideDescription: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 9,
    maxWidth: 245,
  },

  brandSlideAccent: {
    color: COLORS.white,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
    marginTop: 15,
    opacity: 0.7,
  },

  brandSlideVisual: {
    width: 125,
    height: 170,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },

  brandCircleOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "rgba(255,255,255,0.10)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },

  brandCircleInner: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: "rgba(255,255,255,0.16)",
    justifyContent: "center",
    alignItems: "center",
  },

  brandFlamingoIcon: {
    fontSize: 48,
    transform: [{ rotate: "-8deg" }],
  },

  brandSlideGlowOne: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 85,
    right: -70,
    top: -70,
    backgroundColor: "rgba(255,255,255,0.07)",
  },

  brandSlideGlowTwo: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    left: -65,
    bottom: -75,
    backgroundColor: "rgba(255,255,255,0.05)",
  },

  brandSlideNumber: {
    position: "absolute",
    right: 20,
    bottom: 13,
  },

  brandSlideNumberText: {
    color: "rgba(255,255,255,0.35)",
    fontSize: 10,
    fontWeight: "900",
  },

  brandSpark: {
    position: "absolute",
    color: COLORS.white,
    opacity: 0.7,
  },

  sparkOne: {
    top: 19,
    right: 23,
    fontSize: 17,
  },

  sparkTwo: {
    bottom: 25,
    right: 8,
    fontSize: 14,
  },

  sparkThree: {
    top: 58,
    left: 1,
    fontSize: 16,
  },

  brandDots: {
    position: "absolute",
    bottom: 11,
    left: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  brandDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.35)",
  },

  brandDotActive: {
    width: 18,
    backgroundColor: COLORS.white,
  },

  /* ---------------------------------------------------------
     SECTION
  --------------------------------------------------------- */

  sectionHeader: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginBottom: 13,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  sectionSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 3,
  },

  seeAll: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.primary,
  },

  /* ---------------------------------------------------------
     CATEGORIES
  --------------------------------------------------------- */

  categoryScroll: {
    paddingBottom: 8,
    gap: 10,
  },

  categoryCard: {
    width: 78,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categoryCardActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  categoryIconActive: {
    backgroundColor: "rgba(255,255,255,0.18)",
  },

  categoryIconText: {
    fontSize: 20,
    color: COLORS.primary,
  },

  categoryIconTextActive: {
    color: COLORS.white,
  },

  categoryName: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
  },

  categoryNameActive: {
    color: COLORS.white,
  },

  /* ---------------------------------------------------------
     EVENT PLANNER
  --------------------------------------------------------- */

  plannerCard: {
    marginTop: 25,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    padding: 20,
    overflow: "hidden",
    flexDirection: "row",
    minHeight: 170,
  },

  plannerContent: {
    flex: 1,
    zIndex: 2,
  },

  plannerBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },

  plannerBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: "900",
  },

  plannerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "900",
    maxWidth: 220,
  },

  plannerDescription: {
    color: "rgba(255,255,255,0.78)",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 7,
    maxWidth: 230,
  },

  plannerButton: {
    alignSelf: "flex-start",
    marginTop: 15,
    backgroundColor: COLORS.white,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  plannerButtonPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.9,
  },

  plannerButtonText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
  },

  plannerArrow: {
    color: COLORS.primary,
    fontSize: 16,
    marginLeft: 7,
  },

  plannerDecoration: {
    position: "absolute",
    right: -20,
    bottom: -20,
    width: 145,
    height: 145,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },

  plannerEmoji: {
    fontSize: 55,
    transform: [{ rotate: "-12deg" }],
  },

  /* ---------------------------------------------------------
     VENDORS
  --------------------------------------------------------- */

  vendorScroll: {
    gap: 14,
    paddingBottom: 8,
  },

  vendorCard: {
    width: Math.min(width * 0.68, 280),
    backgroundColor: COLORS.white,
    borderRadius: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  vendorCardPressed: {
    transform: [{ scale: 0.98 }],
  },

  vendorImage: {
    width: "100%",
    height: 155,
  },

  favoriteButton: {
    position: "absolute",
    right: 10,
    top: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.94)",
    justifyContent: "center",
    alignItems: "center",
  },

  favoriteIcon: {
    fontSize: 21,
    color: COLORS.text,
  },

  favoriteActive: {
    color: "#B60152",
  },

  verifiedBadge: {
    position: "absolute",
    left: 10,
    bottom: 10,
    backgroundColor: COLORS.success,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 20,
  },

  verifiedText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: "800",
  },

  vendorInfo: {
    padding: 13,
  },

  vendorName: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  vendorCategory: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 3,
  },

  vendorMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 9,
  },

  rating: {
    fontSize: 11,
    fontWeight: "800",
    color: COLORS.warning,
  },

  reviewCount: {
    fontSize: 10,
    color: COLORS.textSecondary,
    marginLeft: 3,
  },

  dot: {
    marginHorizontal: 5,
    color: COLORS.textSecondary,
  },

  vendorLocation: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  vendorBottom: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: 10,
    paddingTop: 9,
  },

  startingFrom: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  vendorPrice: {
    fontSize: 13,
    fontWeight: "900",
    color: COLORS.primary,
  },

  /* ---------------------------------------------------------
     TRUST
  --------------------------------------------------------- */

  trustCard: {
    marginTop: 25,
    padding: 16,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
  },

  trustIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  trustIconText: {
    color: COLORS.success,
    fontSize: 22,
    fontWeight: "900",
  },

  trustContent: {
    flex: 1,
  },

  trustTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
  },

  trustText: {
    fontSize: 10,
    lineHeight: 15,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
});