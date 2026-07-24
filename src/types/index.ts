export interface BusinessProfile {
  id: string; // fixed "main"
  name: string;
  ownerName: string;
  phone: string;
  category: "shop" | "service" | "membership" | "mixed";
  upiId?: string;
  logoDataUrl?: string;
  address?: string;
  createdAt: string;
}

export interface Party {
  id: string;
  name: string;
  phone?: string;
  type: "customer" | "member" | "supplier";
  balance: number; // positive = they owe you, negative = you owe them
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CatalogItem {
  id: string;
  kind: "product" | "service" | "plan";
  name: string;
  price: number;
  unit?: string;
  stockQty?: number | null;
  lowStockThreshold?: number | null;
  durationDays?: number | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LineItem {
  catalogItemId: string;
  name: string;
  qty: number;
  rate: number;
  amount: number;
}

export interface Transaction {
  id: string;
  type: "sale" | "collection" | "expense" | "adjustment";
  partyId: string | null;
  amount: number; // always positive
  paymentMode: "cash" | "upi" | "credit";
  lineItems?: LineItem[]; // only for sale
  note?: string; // used for expense category/description
  createdAt: string;
}

export interface PlanBinding {
  id: string;
  partyId: string;
  catalogItemId: string;
  startDate: string;
  endDate: string;
  status: "active" | "expired" | "cancelled";
  createdAt: string;
}

export interface AppSettings {
  id: string; // fixed "settings"
  businessTypeTemplate: "shop" | "service" | "membership" | "mixed";
  currency: string; // fixed "INR"
  lastBackupAt: string | null;
  onboardingCompleted: boolean;
}
