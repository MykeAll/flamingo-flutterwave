import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Easing,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";

import { COLORS } from "@/constants/colors";
import { useCart } from "@/context/CartContext";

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
  description: string;
  includes: string[];
  bookingInfo: string;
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
    description:
      "A complete event seating and canopy package designed for weddings, parties, corporate gatherings and other special occasions.",
    includes: [
      "Premium event canopy",
      "Guest chairs",
      "Professional setup",
      "Venue arrangement",
    ],
    bookingInfo:
      "Booking is subject to venue availability and event date confirmation.",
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
    description:
      "Complete catering services with professionally prepared meals and presentation for weddings, parties and corporate occasions.",
    includes: [
      "Professional catering team",
      "Food preparation",
      "Event food presentation",
      "Serving support",
    ],
    bookingInfo:
      "Menu options and guest quantity can be confirmed during booking.",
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
    description:
      "Professional DJ and sound services designed to provide quality music, entertainment and sound coverage for your event.",
    includes: [
      "Professional DJ",
      "Sound system",
      "Event music setup",
      "Technical support",
    ],
    bookingInfo:
      "Event date, venue and required sound coverage are confirmed during booking.",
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
    description:
      "Beautiful wedding decoration packages designed to transform your venue into an elegant and memorable celebration space.",
    includes: [
      "Venue decoration",
      "Backdrop decoration",
      "Table styling",
      "Decor installation",
    ],
    bookingInfo:
      "Decoration requirements are finalized according to the venue and event style.",
  },
];

export default function ListingDetailsScreen() {
  const router = useRouter();
  // const params = useLocalSearchParams<{ id?: string }>();
  const { id, eventId, eventName } = useLocalSearchParams<{
  id: string;
  eventId?: string;
  eventName?: string;
}>();
  const { width } = useWindowDimensions();

  const { addToCart, isInCart, getItemQuantity } = useCart();

  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const buttonScale = useRef(new Animated.Value(1)).current;
  const buttonCheckScale = useRef(new Animated.Value(0.5)).current;
  const toastOpacity = useRef(new Animated.Value(0)).current;
  const toastTranslateY = useRef(new Animated.Value(20)).current;

  const listing = useMemo(() => {
  //   return LISTINGS.find((item) => item.id === params.id) ?? LISTINGS[0];
  // }, [params.id]);
  return LISTINGS.find((item) => item.id === id) ?? LISTINGS[0];
}, [id]);

  const galleryImages = useMemo(() => {
    return [
      listing.image,
      listing.image,
      listing.image,
    ];
  }, [listing.image]);

  const itemAlreadyInCart = isInCart(listing.id);
  const cartQuantity = getItemQuantity(listing.id);

  const isLargeScreen = width >= 900;

  useEffect(() => {
    setAddedToCart(false);
    setShowToast(false);
    setActiveImage(0);
  }, [listing.id]);

  const showSuccessFeedback = () => {
    setAddedToCart(true);
    setShowToast(true);

    buttonCheckScale.setValue(0.5);
    toastOpacity.setValue(0);
    toastTranslateY.setValue(20);

    Animated.parallel([
      Animated.sequence([
        Animated.timing(buttonScale, {
          toValue: 0.96,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.spring(buttonScale, {
          toValue: 1,
          friction: 5,
          tension: 120,
          useNativeDriver: true,
        }),
      ]),

      Animated.spring(buttonCheckScale, {
        toValue: 1,
        friction: 5,
        tension: 130,
        useNativeDriver: true,
      }),

      Animated.parallel([
        Animated.timing(toastOpacity, {
          toValue: 1,
          duration: 220,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(toastTranslateY, {
          toValue: 0,
          friction: 7,
          tension: 100,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    setTimeout(() => {
      Animated.parallel([
        Animated.timing(toastOpacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(toastTranslateY, {
          toValue: 20,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShowToast(false);
      });
    }, 2200);

    setTimeout(() => {
      setAddedToCart(false);

      Animated.spring(buttonScale, {
        toValue: 1,
        friction: 6,
        tension: 100,
        useNativeDriver: true,
      }).start();
    }, 2500);
  };

  const handleAddToCart = () => {
    if (addedToCart) {
      return;
    }

    addToCart({
      id: listing.id,
      title: listing.title,
      category: listing.category,
      vendor: listing.vendor,
      location: listing.location,
      price: listing.price,
      image: listing.image,
    });

    showSuccessFeedback();
  };

  const handleBuyNow = () => {
    if (!itemAlreadyInCart) {
      addToCart({
        id: listing.id,
        title: listing.title,
        category: listing.category,
        vendor: listing.vendor,
        location: listing.location,
        price: listing.price,
        image: listing.image,
      });
    }

    router.push("/(tabs)/cart");
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${listing.title} by ${listing.vendor} on Flamingo.`,
      });
    } catch {
      // Sharing cancelled or unavailable.
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Pressable
          style={styles.topBarButton}
          onPress={() => router.back()}
          hitSlop={8}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={COLORS.text}
          />
        </Pressable>

        <View style={styles.topBarActions}>
          <Pressable
            style={styles.topBarButton}
            onPress={handleShare}
            hitSlop={8}
          >
            <Ionicons
              name="share-outline"
              size={21}
              color={COLORS.text}
            />
          </Pressable>

          <Pressable
            style={styles.topBarButton}
            onPress={() => setIsFavorite((value) => !value)}
            hitSlop={8}
          >
            <Ionicons
              name={isFavorite ? "heart" : "heart-outline"}
              size={22}
              color={
                isFavorite ? COLORS.error : COLORS.text
              }
            />
          </Pressable>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          isLargeScreen && styles.scrollContentLarge,
        ]}
      >
        <View
          style={[
            styles.mainLayout,
            isLargeScreen && styles.mainLayoutLarge,
          ]}
        >
          <View
            style={[
              styles.gallerySection,
              isLargeScreen && styles.gallerySectionLarge,
            ]}
          >
            <View style={styles.mainImageContainer}>
              <Image
                source={{
                  uri: galleryImages[activeImage],
                }}
                style={styles.mainImage}
              />

              <View style={styles.imageCounter}>
                <Ionicons
                  name="images-outline"
                  size={15}
                  color={COLORS.white}
                />

                <Text style={styles.imageCounterText}>
                  {activeImage + 1}/{galleryImages.length}
                </Text>
              </View>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.thumbnailList}
            >
              {galleryImages.map((image, index) => (
                <Pressable
                  key={`${image}-${index}`}
                  style={[
                    styles.thumbnail,
                    activeImage === index &&
                      styles.thumbnailActive,
                  ]}
                  onPress={() => setActiveImage(index)}
                >
                  <Image
                    source={{ uri: image }}
                    style={styles.thumbnailImage}
                  />
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View
            style={[
              styles.detailsSection,
              isLargeScreen && styles.detailsSectionLarge,
            ]}
          >
            <View style={styles.categoryRow}>
              <Text style={styles.category}>
                {listing.category}
              </Text>

              {listing.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons
                    name="checkmark-circle"
                    size={15}
                    color={COLORS.success}
                  />

                  <Text style={styles.verifiedText}>
                    Verified
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.title}>{listing.title}</Text>

            <View style={styles.ratingRow}>
              <Ionicons
                name="star"
                size={17}
                color={COLORS.secondary}
              />

              <Text style={styles.rating}>
                {listing.rating}
              </Text>

              <Text style={styles.reviews}>
                ({listing.reviews} reviews)
              </Text>

              <View style={styles.dot} />

              <Ionicons
                name="location-outline"
                size={16}
                color={COLORS.textSecondary}
              />

              <Text style={styles.location}>
                {listing.location}
              </Text>
            </View>

            <View style={styles.priceCard}>
              <View>
                <Text style={styles.priceLabel}>
                  Starting from
                </Text>

                <Text style={styles.price}>
                  {listing.price}
                </Text>
              </View>

              {cartQuantity > 0 && (
                <View style={styles.cartStatus}>
                  <Ionicons
                    name="cart-outline"
                    size={16}
                    color={COLORS.primary}
                  />

                  <Text style={styles.cartStatusText}>
                    {cartQuantity} in cart
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                About this service
              </Text>

              <Text style={styles.description}>
                {listing.description}
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                What's included
              </Text>

              <View style={styles.includesList}>
                {listing.includes.map((item) => (
                  <View
                    key={item}
                    style={styles.includeRow}
                  >
                    <View style={styles.includeIcon}>
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color={COLORS.success}
                      />
                    </View>

                    <Text style={styles.includeText}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.infoCard}>
              <Ionicons
                name="calendar-outline"
                size={22}
                color={COLORS.primary}
              />

              <View style={styles.infoContent}>
                <Text style={styles.infoTitle}>
                  Booking information
                </Text>

                <Text style={styles.infoText}>
                  {listing.bookingInfo}
                </Text>
              </View>
            </View>

            <View style={styles.vendorCard}>
              <View style={styles.vendorAvatar}>
                <Ionicons
                  name="storefront-outline"
                  size={23}
                  color={COLORS.primary}
                />
              </View>

              <View style={styles.vendorInfo}>
                <Text style={styles.vendorLabel}>
                  Offered by
                </Text>

                <Text style={styles.vendorName}>
                  {listing.vendor}
                </Text>

                <View style={styles.vendorLocation}>
                  <Ionicons
                    name="location-outline"
                    size={13}
                    color={COLORS.textSecondary}
                  />

                  <Text style={styles.vendorLocationText}>
                    {listing.location}
                  </Text>
                </View>
              </View>

              {listing.verified && (
                <View style={styles.vendorVerified}>
                  <Ionicons
                    name="shield-checkmark"
                    size={18}
                    color={COLORS.success}
                  />
                </View>
              )}
            </View>

            {isLargeScreen && (
              <View style={styles.desktopActions}>
                <Animated.View
                  style={[
                    styles.addToCartWrapper,
                    {
                      transform: [
                        { scale: buttonScale },
                      ],
                    },
                  ]}
                >
                  <Pressable
                    style={[
                      styles.addToCartButton,
                      addedToCart &&
                        styles.addToCartButtonSuccess,
                    ]}
                    onPress={handleAddToCart}
                  >
                    {addedToCart ? (
                      <Animated.View
                        style={{
                          transform: [
                            {
                              scale: buttonCheckScale,
                            },
                          ],
                        }}
                      >
                        <Ionicons
                          name="checkmark-circle"
                          size={21}
                          color={COLORS.white}
                        />
                      </Animated.View>
                    ) : (
                      <Ionicons
                        name="cart-outline"
                        size={21}
                        color={COLORS.white}
                      />
                    )}

                    <Text style={styles.actionButtonText}>
                      {addedToCart
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </Text>
                  </Pressable>
                </Animated.View>

                <Pressable
                  style={styles.buyNowButton}
                  onPress={handleBuyNow}
                >
                  <Text style={styles.buyNowText}>
                    Buy Now
                  </Text>

                  <Ionicons
                    name="arrow-forward"
                    size={19}
                    color={COLORS.primary}
                  />
                </Pressable>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {!isLargeScreen && (
        <View style={styles.mobileActionBar}>
          <Animated.View
            style={[
              styles.mobileCartWrapper,
              {
                transform: [
                  {
                    scale: buttonScale,
                  },
                ],
              },
            ]}
          >
            <Pressable
              style={[
                styles.mobileAddToCartButton,
                addedToCart &&
                  styles.mobileAddToCartButtonSuccess,
              ]}
              onPress={handleAddToCart}
            >
              {addedToCart ? (
                <Animated.View
                  style={{
                    transform: [
                      {
                        scale: buttonCheckScale,
                      },
                    ],
                  }}
                >
                  <Ionicons
                    name="checkmark-circle"
                    size={21}
                    color={COLORS.primary}
                  />
                </Animated.View>
              ) : (
                <Ionicons
                  name="cart-outline"
                  size={21}
                  color={COLORS.primary}
                />
              )}

              <Text style={styles.mobileAddToCartText}>
                {addedToCart
                  ? "Added"
                  : itemAlreadyInCart
                    ? "Add Again"
                    : "Add to Cart"}
              </Text>
            </Pressable>
          </Animated.View>

          <Pressable
            style={styles.mobileBuyNowButton}
            onPress={handleBuyNow}
          >
            <Text style={styles.mobileBuyNowText}>
              Buy Now
            </Text>

            <Ionicons
              name="arrow-forward"
              size={19}
              color={COLORS.white}
            />
          </Pressable>
        </View>
      )}

      {showToast && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.toast,
            {
              opacity: toastOpacity,
              transform: [
                {
                  translateY: toastTranslateY,
                },
              ],
            },
          ]}
        >
          <View style={styles.toastIcon}>
            <Ionicons
              name="checkmark"
              size={16}
              color={COLORS.white}
            />
          </View>

          <View style={styles.toastTextContainer}>
            <Text style={styles.toastTitle}>
              Added to Cart
            </Text>

            <Text
              style={styles.toastMessage}
              numberOfLines={1}
            >
              {listing.title}
            </Text>
          </View>

          <Ionicons
            name="cart-outline"
            size={20}
            color={COLORS.primary}
          />
        </Animated.View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  topBar: {
    height: 58,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    zIndex: 20,
  },

  topBarActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  topBarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingBottom: 120,
  },

  scrollContentLarge: {
    paddingHorizontal: 32,
    paddingTop: 28,
    paddingBottom: 50,
  },

  mainLayout: {
    width: "100%",
  },

  mainLayoutLarge: {
    maxWidth: 1250,
    alignSelf: "center",
    flexDirection: "row",
    gap: 38,
  },

  gallerySection: {
    width: "100%",
    backgroundColor: COLORS.white,
  },

  gallerySectionLarge: {
    width: "50%",
    backgroundColor: "transparent",
  },

  mainImageContainer: {
    width: "100%",
    height: 310,
    position: "relative",
    backgroundColor: COLORS.primaryLight,
    overflow: "hidden",
  },

  mainImage: {
    width: "100%",
    height: "100%",
  },

  imageCounter: {
    position: "absolute",
    right: 14,
    bottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 15,
    backgroundColor: "rgba(0,0,0,0.58)",
  },

  imageCounterText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.white,
  },

  thumbnailList: {
    gap: 10,
    padding: 12,
  },

  thumbnail: {
    width: 74,
    height: 62,
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "transparent",
  },

  thumbnailActive: {
    borderColor: COLORS.primary,
  },

  thumbnailImage: {
    width: "100%",
    height: "100%",
  },

  detailsSection: {
    paddingHorizontal: 20,
    paddingTop: 22,
  },

  detailsSectionLarge: {
    flex: 1,
    paddingHorizontal: 0,
    paddingTop: 0,
  },

  categoryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  category: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },

  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: COLORS.successLight,
  },

  verifiedText: {
    fontSize: 10,
    fontWeight: "700",
    color: COLORS.success,
  },

  title: {
    marginTop: 10,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: "900",
    color: COLORS.text,
  },

  ratingRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 5,
  },

  rating: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  reviews: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  dot: {
    width: 4,
    height: 4,
    marginHorizontal: 3,
    borderRadius: 2,
    backgroundColor: COLORS.textMuted,
  },

  location: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  priceCard: {
    marginTop: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 14,
    backgroundColor: COLORS.primarySoft,
  },

  priceLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  price: {
    marginTop: 2,
    fontSize: 25,
    fontWeight: "900",
    color: COLORS.primary,
  },

  cartStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },

  cartStatusText: {
    fontSize: 11,
    fontWeight: "700",
    color: COLORS.primary,
  },

  section: {
    marginTop: 25,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.text,
  },

  description: {
    marginTop: 9,
    fontSize: 14,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },

  includesList: {
    marginTop: 12,
    gap: 10,
  },

  includeRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  includeIcon: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.successLight,
  },

  includeText: {
    flex: 1,
    marginLeft: 9,
    fontSize: 14,
    color: COLORS.text,
  },

  infoCard: {
    marginTop: 25,
    padding: 15,
    flexDirection: "row",
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
  },

  infoContent: {
    flex: 1,
    marginLeft: 11,
  },

  infoTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  infoText: {
    marginTop: 5,
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },

  vendorCard: {
    marginTop: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  vendorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primaryLight,
  },

  vendorInfo: {
    flex: 1,
    marginLeft: 11,
  },

  vendorLabel: {
    fontSize: 11,
    color: COLORS.textMuted,
  },

  vendorName: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
  },

  vendorLocation: {
    marginTop: 3,
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  vendorLocationText: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  vendorVerified: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.successLight,
  },

  desktopActions: {
    marginTop: 22,
    flexDirection: "row",
    gap: 12,
  },

  addToCartWrapper: {
    flex: 1,
  },

  addToCartButton: {
    minHeight: 52,
    paddingHorizontal: 18,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.primary,
  },

  addToCartButtonSuccess: {
    backgroundColor: COLORS.success,
  },

  actionButtonText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.white,
  },

  buyNowButton: {
    minHeight: 52,
    paddingHorizontal: 25,
    borderRadius: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.secondary,
  },

  buyNowText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.primaryDark,
  },

  mobileActionBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    gap: 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    elevation: 15,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: -3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  mobileCartWrapper: {
    flex: 1,
  },

  mobileAddToCartButton: {
    minHeight: 50,
    paddingHorizontal: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: COLORS.primaryLight,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },

  mobileAddToCartButtonSuccess: {
    backgroundColor: COLORS.successLight,
    borderColor: COLORS.success,
  },

  mobileAddToCartText: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.primary,
  },

  mobileBuyNowButton: {
    flex: 1,
    minHeight: 50,
    paddingHorizontal: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    backgroundColor: COLORS.primary,
  },

  mobileBuyNowText: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.white,
  },

  toast: {
    position: "absolute",
    left: 18,
    right: 18,
    bottom: 92,
    minHeight: 64,
    paddingHorizontal: 13,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    elevation: 12,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  toastIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.success,
  },

  toastTextContainer: {
    flex: 1,
    marginHorizontal: 10,
  },

  toastTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.text,
  },

  toastMessage: {
    marginTop: 2,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
});