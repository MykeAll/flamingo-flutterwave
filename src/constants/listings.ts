
export type Listing = {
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

export const LISTINGS: Listing[] = [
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
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800",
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
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=800",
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
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800",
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
      "https://images.unsplash.com/photo-1519225421980-888cb7d9a3b7?w=800",
    verified: true,
  },
];

export const LISTING_CATEGORIES = [
  "All",
  "Canopies & Chairs",
  "Catering",
  "Sound & DJ",
  "Decor",
];
