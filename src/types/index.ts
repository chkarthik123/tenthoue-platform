export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'mr' | 'bn' | 'gu';

export type UserRole = 'CUSTOMER' | 'VENDOR_OWNER' | 'ADMIN';

export type BookingStatus =
  | 'INQUIRY_PENDING'
  | 'QUOTE_SENT'
  | 'CONFIRMED'
  | 'SETUP_IN_PROGRESS'
  | 'COMPLETED'
  | 'CANCELLED';

export type ItemCondition = 'MINT' | 'GOOD' | 'FAIR';
export type ItemSetupStatus = 'PENDING' | 'LOADED' | 'INSTALLED' | 'RETURNED';
export type QuoteStatus = 'DRAFT' | 'SENT' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';

export type EventType =
  | 'WEDDING'
  | 'BIRTHDAY'
  | 'HALDI_MEHNDI'
  | 'CORPORATE'
  | 'RECEPTION'
  | 'RELIGIOUS'
  | 'ANNIVERSARY'
  | 'OTHER';

export type PaymentMethod =
  | 'UPI'
  | 'CREDIT_CARD'
  | 'DEBIT_CARD'
  | 'NET_BANKING'
  | 'CASH_ON_SETUP';

export type PaymentType =
  | 'ADVANCE_DEPOSIT'
  | 'FINAL_BALANCE'
  | 'FULL_PAYMENT'
  | 'SECURITY_DEPOSIT';

export type PaymentStatus = 'SUCCESS' | 'PENDING' | 'FAILED' | 'REFUNDED';

export interface PaymentTransaction {
  id: string;
  transactionNumber: string; // e.g. TXN-DH-2026-98124
  bookingId: string;
  bookingNumber: string;
  customerId: string;
  customerName: string;
  vendorId: string;
  vendorName: string;
  amount: number;
  paymentType: PaymentType;
  paymentMethod: PaymentMethod;
  upiApp?: 'GPAY' | 'PHONEPE' | 'PAYTM' | 'BHIM';
  gatewayRefId: string; // e.g. pay_Nq8Y39dlaK23
  status: PaymentStatus;
  gstAmount: number;
  invoiceNumber: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  language: LanguageCode;
  avatar?: string;
  address?: string;
  city?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  slug: string;
  tagline?: string;
  description: string;
  experienceYears: number;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  latitude: number;
  longitude: number;
  serviceRadiusKm: number;
  coverImage: string;
  avatar: string;
  galleryPhotos: string[];
  isGstVerified: boolean;
  gstNumber?: string;
  rating: number;
  reviewCount: number;
  startingPrice: number;
  isAvailable: boolean;
  categories: string[]; // category slugs
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  image: string;
  itemCount?: number;
}

export interface InventoryItem {
  id: string;
  vendorId: string;
  categoryId: string;
  categoryName?: string;
  name: string;
  sku?: string;
  description: string;
  totalStock: number;
  availableStock: number;
  dailyRate: number;
  securityDeposit: number;
  setupTimeMinutes: number;
  dimensions?: string;
  condition: ItemCondition;
  images: string[];
  isAvailable: boolean;
  minBookingDays?: number;
}

export interface Package {
  id: string;
  vendorId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  setupTimeHours: number;
  guestCapacity?: number;
  includesItems: string[];
  images: string[];
  isFeatured: boolean;
  isAvailable: boolean;
}

export interface BookingItem {
  id: string;
  bookingId: string;
  inventoryItemId?: string;
  inventoryItemName?: string;
  packageId?: string;
  packageName?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  setupStatus: ItemSetupStatus;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  vendorId: string;
  vendorName: string;
  eventType: EventType;
  eventStartDate: string; // ISO date string
  eventEndDate: string;
  guestCount: number;
  venueName: string;
  venueAddress: string;
  venueLandmark?: string;
  venueCity: string;
  venuePincode: string;
  venueLatitude?: number;
  venueLongitude?: number;
  distanceKm?: number;
  status: BookingStatus;
  totalAmount: number;
  advancePaid: number;
  balanceDue: number;
  specialInstructions?: string;
  items: BookingItem[];
  createdAt: string;
  updatedAt: string;
  quotation?: Quotation;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  bookingId: string;
  vendorId: string;
  itemsSubtotal: number;
  laborCharges: number;
  transportCharges: number;
  discount: number;
  taxGst: number;
  grandTotal: number;
  advanceRequired: number;
  validityDate: string;
  notes?: string;
  status: QuoteStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorLocation?: string;
  rating: number;
  comment: string;
  date: string;
  eventPhotos?: string[];
  vendorReply?: string;
}

export interface CustomerLocation {
  city: string;
  pincode: string;
  state?: string;
  address?: string;
  latitude?: number;
  longitude?: number;
  isAutoDetected?: boolean;
}
