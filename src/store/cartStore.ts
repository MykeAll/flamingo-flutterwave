export type CartItem = {
  id: string;

  listingId: string;
  vendorId: string;

  title: string;
  image?: string;

  itemType: "product" | "service";

  unitPrice: number;
  quantity: number;

  selected: boolean;

  requiresLocation?: boolean;
  requiresDate?: boolean;

  eventId?: string;

  metadata?: {
    date?: string;
    locationId?: string;
  };
};

export function getSelectedItems(items: CartItem[]) {
  return items.filter((item) => item.selected);
}

export function getSelectedSubtotal(items: CartItem[]) {
  return getSelectedItems(items).reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0,
  );
}

export function removePurchasedItems(
  items: CartItem[],
  purchasedIds: string[],
) {
  return items.filter((item) => !purchasedIds.includes(item.id));
}