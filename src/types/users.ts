export type UserMode = "customer" | "vendor";

export type AccountStatus = "guest" | "customer" | "customer_vendor";

export type VendorVerificationStatus =
  | "not_started"
  | "pending"
  | "approved"
  | "rejected";

export interface User {
  id: string;
  name?: string;
  email?: string;
  phone?: string;

  accountStatus: AccountStatus;

  activeMode?: UserMode;

  vendorVerificationStatus?: VendorVerificationStatus;
}
