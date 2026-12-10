export interface CartItem {
  id: string;

  eventId: string;

  listingId: string;
  vendorId: string;

  listingName: string;
  vendorName: string;

  quantity: number;
  unitPrice: number;

  eventDate?: string;
  eventLocation?: string;
}

export interface Cart {
  id: string;

  items: CartItem[];

  subtotal: number;
  serviceFee: number;
  total: number;
}
