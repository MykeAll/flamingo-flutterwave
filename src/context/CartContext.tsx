
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type CartItem = {
  id: string;
  cartItemId: string;
  title: string;
  category: string;
  vendor: string;
  location: string;
  price: string;
  image: string;
  quantity: number;
  selected: boolean;
  eventId?: string;
  eventName?: string;
};

type AddToCartInput = Omit<
  CartItem,
  "cartItemId" | "quantity" | "selected"
> & {
  quantity?: number;
};

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  selectedItems: CartItem[];
  selectedItemsCount: number;
  selectedSubtotal: number;
  addToCart: (item: AddToCartInput) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  toggleItemSelection: (cartItemId: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  isInCart: (id: string, eventId?: string) => boolean;
  getItemQuantity: (id: string, eventId?: string) => number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = "@flamingo_cart";

function parsePrice(price: string): number {
  const numeric = price.replace(/[^\d.]/g, "");
  return Number(numeric) || 0;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load the saved cart when the app starts.
  useEffect(() => {
    let isMounted = true;

    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);

        if (savedCart) {
          const parsedCart: unknown = JSON.parse(savedCart);

          if (Array.isArray(parsedCart) && isMounted) {
            setItems(parsedCart as CartItem[]);
          }
        }
      } catch (error) {
        console.error("Failed to load saved cart:", error);
      } finally {
        if (isMounted) {
          setIsHydrated(true);
        }
      }
    };

    loadCart();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save changes only after the initial cart has loaded.
  useEffect(() => {
    if (!isHydrated) return;

    const saveCart = async () => {
      try {
        await AsyncStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(items),
        );
      } catch (error) {
        console.error("Failed to save cart:", error);
      }
    };

    saveCart();
  }, [items, isHydrated]);

  const addToCart = useCallback((item: AddToCartInput) => {
    const cartItemId = `${item.id}::${item.eventId || "general"}`;

    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (cartItem) => cartItem.cartItemId === cartItemId,
      );

      if (existingItem) {
        return currentItems.map((cartItem) =>
          cartItem.cartItemId === cartItemId
            ? {
                ...cartItem,
                quantity: cartItem.quantity + (item.quantity ?? 1),
              }
            : cartItem,
        );
      }

      return [
        ...currentItems,
        {
          ...item,
          cartItemId,
          quantity: item.quantity ?? 1,
          selected: true,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.cartItemId !== cartItemId),
    );
  }, []);

  const updateQuantity = useCallback(
    (cartItemId: string, quantity: number) => {
      if (quantity <= 0) {
        setItems((currentItems) =>
          currentItems.filter((item) => item.cartItemId !== cartItemId),
        );
        return;
      }

      setItems((currentItems) =>
        currentItems.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [],
  );

  const toggleItemSelection = useCallback((cartItemId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, selected: !item.selected }
          : item,
      ),
    );
  }, []);

  const selectAll = useCallback(() => {
    setItems((currentItems) =>
      currentItems.map((item) => ({ ...item, selected: true })),
    );
  }, []);

  const clearSelection = useCallback(() => {
    setItems((currentItems) =>
      currentItems.map((item) => ({ ...item, selected: false })),
    );
  }, []);

  const isInCart = useCallback(
    (id: string, eventId?: string) =>
      items.some(
        (item) =>
          item.id === id &&
          (item.eventId ?? "") === (eventId ?? ""),
      ),
    [items],
  );

  const getItemQuantity = useCallback(
    (id: string, eventId?: string) =>
      items.find(
        (item) =>
          item.id === id &&
          (item.eventId ?? "") === (eventId ?? ""),
      )?.quantity ?? 0,
    [items],
  );

  const selectedItems = useMemo(
    () => items.filter((item) => item.selected),
    [items],
  );

  const totalItems = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const selectedItemsCount = useMemo(
    () =>
      selectedItems.reduce((total, item) => total + item.quantity, 0),
    [selectedItems],
  );

  const selectedSubtotal = useMemo(
    () =>
      selectedItems.reduce(
        (total, item) => total + parsePrice(item.price) * item.quantity,
        0,
      ),
    [selectedItems],
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      selectedItems,
      selectedItemsCount,
      selectedSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleItemSelection,
      selectAll,
      clearSelection,
      isInCart,
      getItemQuantity,
    }),
    [
      items,
      totalItems,
      selectedItems,
      selectedItemsCount,
      selectedSubtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleItemSelection,
      selectAll,
      clearSelection,
      isInCart,
      getItemQuantity,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
