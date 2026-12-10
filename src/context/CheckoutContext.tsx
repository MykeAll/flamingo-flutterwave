import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

export type CheckoutPaymentMethod = "card" | "transfer" | "ussd";

export type CheckoutDetails = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  notes: string;
  paymentMethod: CheckoutPaymentMethod;
};

type CheckoutContextValue = {
  checkout: CheckoutDetails;

  setCheckoutDetails: (details: CheckoutDetails) => void;

  clearCheckout: () => void;
};

const defaultCheckout: CheckoutDetails = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  notes: "",
  paymentMethod: "card",
};

const CheckoutContext = createContext<CheckoutContextValue | undefined>(
  undefined,
);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [checkout, setCheckout] =
    useState<CheckoutDetails>(defaultCheckout);

  const setCheckoutDetails = useCallback((details: CheckoutDetails) => {
    setCheckout(details);
  }, []);

  const clearCheckout = useCallback(() => {
    setCheckout(defaultCheckout);
  }, []);

  const value = useMemo(
    () => ({
      checkout,
      setCheckoutDetails,
      clearCheckout,
    }),
    [checkout, setCheckoutDetails, clearCheckout],
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error("useCheckout must be used inside CheckoutProvider");
  }

  return context;
}