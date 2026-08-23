'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  LanguageCode,
  UserRole,
  Vendor,
  InventoryItem,
  Package,
  Booking,
  BookingStatus,
  CustomerLocation,
  PaymentTransaction,
  PaymentMethod,
  PaymentType,
  PaymentStatus,
} from '@/types';
import { translations } from '@/utils/translations';
import {
  INITIAL_CATEGORIES,
  INITIAL_VENDORS,
  INITIAL_INVENTORY,
  INITIAL_PACKAGES,
  INITIAL_BOOKINGS,
  INITIAL_TRANSACTIONS,
} from '@/data/mockData';

export interface CurrentUser {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AppContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentUser: CurrentUser | null;
  user: CurrentUser | null;
  loginCustomer: (phone: string, name?: string) => void;
  loginVendor: (vendorId: string) => void;
  logout: () => void;

  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
  customerLocation: CustomerLocation;
  setCustomerLocation: (loc: CustomerLocation) => void;
  detectCustomerLocation: () => Promise<void>;
  isDetectingLocation: boolean;
  
  vendors: Vendor[];
  activeVendor: Vendor;
  currentVendor: Vendor;
  setActiveVendorId: (id: string) => void;
  setCurrentVendor: (vendor: Vendor) => void;
  setActiveVendor: (vendor: Vendor) => void;
  updateVendorImages: (vendorId: string, updates: { coverImage?: string; avatar?: string; newGalleryPhoto?: string }) => void;
  updateVendorProfileImages: (updates: { coverImage?: string; avatar?: string; newGalleryPhoto?: string }) => void;
  
  inventory: InventoryItem[];
  addInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  updateInventoryStock: (itemId: string, newStock: number) => void;
  deleteInventoryItem: (id: string) => void;
  
  packages: Package[];
  
  bookings: Booking[];
  updateBookingStatus: (bookingId: string, newStatus: BookingStatus) => void;
  addBookingInquiry: (inquiry: Partial<Booking>) => void;

  // Transactions & Financial Escrow
  transactions: PaymentTransaction[];
  processPayment: (params: {
    bookingId: string;
    amount: number;
    paymentType: PaymentType;
    paymentMethod: PaymentMethod;
    upiApp?: 'GPAY' | 'PHONEPE' | 'PAYTM' | 'BHIM';
  }) => PaymentTransaction;
  
  activePaymentModal: {
    booking: Booking;
    defaultAmount?: number;
    defaultType?: PaymentType;
  } | null;
  openPaymentModal: (booking: Booking, defaultAmount?: number, defaultType?: PaymentType) => void;
  closePaymentModal: () => void;

  activeInvoiceModal: PaymentTransaction | null;
  openInvoiceModal: (txn: PaymentTransaction) => void;
  closeInvoiceModal: () => void;

  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  
  quoteModalVendor: Vendor | null;
  openQuoteModal: (vendor: Vendor) => void;
  closeQuoteModal: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>('CUSTOMER');
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>({
    id: 'u-cust-1',
    name: 'Priya & Rohan Varma',
    phone: '+91 98480 99887',
    email: 'priya.varma@gmail.com',
    role: 'CUSTOMER',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  });

  const [language, setLanguageState] = useState<LanguageCode>('en');
  
  const [customerLocation, setCustomerLocation] = useState<CustomerLocation>({
    city: 'Hyderabad',
    pincode: '500081',
    state: 'Telangana',
    address: 'Hitech City, Madhapur',
    latitude: 17.4483,
    longitude: 78.3915,
    isAutoDetected: false,
  });
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  const [vendors, setVendors] = useState<Vendor[]>(INITIAL_VENDORS);
  const [activeVendorId, setActiveVendorIdState] = useState<string>('v-1');
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [packages, setPackages] = useState<Package[]>(INITIAL_PACKAGES);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(INITIAL_TRANSACTIONS);

  const [activePaymentModal, setActivePaymentModal] = useState<{
    booking: Booking;
    defaultAmount?: number;
    defaultType?: PaymentType;
  } | null>(null);

  const [activeInvoiceModal, setActiveInvoiceModal] = useState<PaymentTransaction | null>(null);

  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [quoteModalVendor, setQuoteModalVendor] = useState<Vendor | null>(null);

  // Load saved preferences on mount
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('decorhub_lang') as LanguageCode;
      if (savedLang && translations[savedLang]) {
        setLanguageState(savedLang);
      }
      const savedRole = localStorage.getItem('decorhub_role') as UserRole;
      if (savedRole) {
        setRoleState(savedRole);
      }
      const savedVendorId = localStorage.getItem('decorhub_active_vendor');
      if (savedVendorId) {
        setActiveVendorIdState(savedVendorId);
      }
    } catch (e) {
      // LocalStorage fallback
    }
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    try {
      localStorage.setItem('decorhub_role', newRole);
    } catch (e) {}
    showToast(
      newRole === 'VENDOR_OWNER'
        ? 'Switched to Decorator / Tent House Owner Portal'
        : 'Switched to Customer Discovery View',
      'info'
    );
  };

  const loginCustomer = (phone: string, name = 'Event Host') => {
    const userObj: CurrentUser = {
      id: `u-cust-${Date.now()}`,
      name: name || 'Verified Event Host',
      phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
      email: `${name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      role: 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    };
    setCurrentUser(userObj);
    setRoleState('CUSTOMER');
    try {
      localStorage.setItem('decorhub_role', 'CUSTOMER');
      localStorage.setItem('decorhub_user', JSON.stringify(userObj));
    } catch (e) {}
    showToast(`Logged in successfully as ${userObj.name}!`, 'success');
  };

  const loginVendor = (vendorId: string) => {
    const selected = vendors.find((v) => v.id === vendorId) || vendors[0];
    setActiveVendorIdState(selected.id);
    setRoleState('VENDOR_OWNER');
    const vendorUser: CurrentUser = {
      id: selected.userId,
      name: selected.businessName,
      phone: selected.phone,
      email: selected.email,
      role: 'VENDOR_OWNER',
      avatar: selected.avatar,
    };
    setCurrentUser(vendorUser);
    try {
      localStorage.setItem('decorhub_role', 'VENDOR_OWNER');
      localStorage.setItem('decorhub_active_vendor', selected.id);
      localStorage.setItem('decorhub_user', JSON.stringify(vendorUser));
    } catch (e) {}
    showToast(`Welcome back, ${selected.businessName}!`, 'success');
  };

  const logout = () => {
    setCurrentUser(null);
    setRoleState('CUSTOMER');
    try {
      localStorage.removeItem('decorhub_user');
      localStorage.setItem('decorhub_role', 'CUSTOMER');
    } catch (e) {}
    showToast('Logged out successfully.', 'info');
  };

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('decorhub_lang', lang);
    } catch (e) {}
  };

  const setActiveVendorId = (id: string) => {
    setActiveVendorIdState(id);
    try {
      localStorage.setItem('decorhub_active_vendor', id);
    } catch (e) {}
  };

  const setCurrentVendor = (vendor: Vendor) => {
    if (vendor && vendor.id) {
      setActiveVendorIdState(vendor.id);
      try {
        localStorage.setItem('decorhub_active_vendor', vendor.id);
      } catch (e) {}
    }
  };

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const t = (key: string): string => {
    const langDict = translations[language] || translations.en;
    return langDict[key] || translations.en[key] || key;
  };

  const detectCustomerLocation = async () => {
    setIsDetectingLocation(true);
    showToast('Detecting your GPS location...', 'info');

    if (typeof window !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;
          setCustomerLocation({
            city: 'Hyderabad',
            pincode: '500081',
            state: 'Telangana',
            address: 'Hitech City Road (Near Cyber Towers)',
            latitude: lat,
            longitude: lng,
            isAutoDetected: true,
          });
          setIsDetectingLocation(false);
          showToast('GPS Location acquired: Hyderabad (500081)', 'success');
        },
        () => {
          setTimeout(() => {
            setCustomerLocation({
              city: 'Hyderabad',
              pincode: '500081',
              state: 'Telangana',
              address: 'Madhapur Main Road, Jubilee Hills',
              latitude: 17.4483,
              longitude: 78.3915,
              isAutoDetected: true,
            });
            setIsDetectingLocation(false);
            showToast('Location set: Hyderabad (500081)', 'success');
          }, 500);
        }
      );
    } else {
      setTimeout(() => {
        setCustomerLocation({
          city: 'Hyderabad',
          pincode: '500081',
          state: 'Telangana',
          address: 'Madhapur Main Road, Jubilee Hills',
          latitude: 17.4483,
          longitude: 78.3915,
          isAutoDetected: true,
        });
        setIsDetectingLocation(false);
        showToast('Location set: Hyderabad (500081)', 'success');
      }, 500);
    }
  };

  const updateVendorImages = (
    vendorId: string,
    updates: { coverImage?: string; avatar?: string; newGalleryPhoto?: string }
  ) => {
    setVendors((prev) =>
      prev.map((v) => {
        if (v.id === vendorId) {
          const updated = { ...v };
          if (updates.coverImage) updated.coverImage = updates.coverImage;
          if (updates.avatar) updated.avatar = updates.avatar;
          if (updates.newGalleryPhoto) {
            updated.galleryPhotos = [updates.newGalleryPhoto, ...v.galleryPhotos];
          }
          return updated;
        }
        return v;
      })
    );
    showToast('Decorator photos updated successfully!', 'success');
  };

  const activeVendor = vendors.find((v) => v.id === activeVendorId) || vendors[0];

  const updateVendorProfileImages = (updates: {
    coverImage?: string;
    avatar?: string;
    newGalleryPhoto?: string;
  }) => {
    updateVendorImages(activeVendor.id, updates);
  };

  const addInventoryItem = (item: Omit<InventoryItem, 'id'>) => {
    const newItem: InventoryItem = {
      ...item,
      id: `inv-${Date.now()}`,
    };
    setInventory((prev) => [newItem, ...prev]);
    showToast(`Added "${newItem.name}" to inventory`, 'success');
  };

  const updateInventoryItem = (id: string, updates: Partial<InventoryItem>) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
    showToast('Inventory item updated successfully', 'success');
  };

  const updateInventoryStock = (itemId: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, availableStock: newStock } : item))
    );
    showToast('Stock quantity updated', 'success');
  };

  const deleteInventoryItem = (id: string) => {
    setInventory((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from inventory', 'info');
  };

  const updateBookingStatus = (bookingId: string, newStatus: BookingStatus) => {
    setBookings((prev) =>
      prev.map((bk) => (bk.id === bookingId ? { ...bk, status: newStatus, updatedAt: new Date().toISOString() } : bk))
    );
    showToast(`Order status updated to: ${newStatus.replace(/_/g, ' ')}`, 'success');
  };

  const addBookingInquiry = (inquiry: Partial<Booking>) => {
    const newBk: Booking = {
      id: `bk-${Date.now()}`,
      bookingNumber: `DH-HYD-2026-${Math.floor(100 + Math.random() * 900)}`,
      customerId: currentUser?.id || 'u-cust-new',
      customerName: inquiry.customerName || currentUser?.name || 'New Event Host',
      customerPhone: inquiry.customerPhone || currentUser?.phone || '+91 98888 77777',
      customerEmail: inquiry.customerEmail || currentUser?.email || 'host@example.com',
      vendorId: inquiry.vendorId || activeVendorId,
      vendorName: inquiry.vendorName || activeVendor.businessName,
      eventType: inquiry.eventType || 'WEDDING',
      eventStartDate: inquiry.eventStartDate || new Date(Date.now() + 86400000 * 7).toISOString(),
      eventEndDate: inquiry.eventEndDate || new Date(Date.now() + 86400000 * 8).toISOString(),
      guestCount: inquiry.guestCount || 300,
      venueName: inquiry.venueName || 'Grand Palace Convention',
      venueAddress: inquiry.venueAddress || customerLocation.address || 'Hitech City, Hyderabad',
      venueLandmark: inquiry.venueLandmark || 'Near Metro Pillar 42',
      venueCity: inquiry.venueCity || customerLocation.city,
      venuePincode: inquiry.venuePincode || customerLocation.pincode,
      venueLatitude: customerLocation.latitude || 17.4483,
      venueLongitude: customerLocation.longitude || 78.3915,
      distanceKm: 6.4,
      status: 'INQUIRY_PENDING',
      totalAmount: inquiry.totalAmount || 45000,
      advancePaid: 0,
      balanceDue: inquiry.totalAmount || 45000,
      specialInstructions: inquiry.specialInstructions || 'Direct inquiry submitted via DecorHub portal.',
      items: inquiry.items || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBk, ...prev]);
    showToast('Quote request sent! Vendor will contact you shortly on WhatsApp/Phone.', 'success');
  };

  // Money Transaction Processor
  const processPayment = (params: {
    bookingId: string;
    amount: number;
    paymentType: PaymentType;
    paymentMethod: PaymentMethod;
    upiApp?: 'GPAY' | 'PHONEPE' | 'PAYTM' | 'BHIM';
  }) => {
    const booking = bookings.find((b) => b.id === params.bookingId);
    const txnNumber = `TXN-DH-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const invoiceNum = `INV-DH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const gst = Math.round(params.amount * 0.18);

    const newTxn: PaymentTransaction = {
      id: `txn-${Date.now()}`,
      transactionNumber: txnNumber,
      bookingId: params.bookingId,
      bookingNumber: booking?.bookingNumber || 'DH-2026-GEN',
      customerId: booking?.customerId || currentUser?.id || 'u-cust-1',
      customerName: booking?.customerName || currentUser?.name || 'Event Host',
      vendorId: booking?.vendorId || activeVendorId,
      vendorName: booking?.vendorName || activeVendor.businessName,
      amount: params.amount,
      paymentType: params.paymentType,
      paymentMethod: params.paymentMethod,
      upiApp: params.upiApp,
      gatewayRefId: `pay_${Math.random().toString(36).substring(2, 12)}_${params.paymentMethod}`,
      status: 'SUCCESS',
      gstAmount: gst,
      invoiceNumber: invoiceNum,
      createdAt: new Date().toISOString(),
    };

    // Update transactions ledger
    setTransactions((prev) => [newTxn, ...prev]);

    // Update booking financial totals and status
    if (booking) {
      const newAdvancePaid = (booking.advancePaid || 0) + params.amount;
      const newBalanceDue = Math.max(0, booking.totalAmount - newAdvancePaid);
      const newStatus =
        newBalanceDue === 0
          ? 'CONFIRMED'
          : booking.status === 'INQUIRY_PENDING' || booking.status === 'QUOTE_SENT'
          ? 'CONFIRMED'
          : booking.status;

      setBookings((prev) =>
        prev.map((b) =>
          b.id === params.bookingId
            ? {
                ...b,
                advancePaid: newAdvancePaid,
                balanceDue: newBalanceDue,
                status: newStatus,
                updatedAt: new Date().toISOString(),
              }
            : b
        )
      );
    }

    showToast(
      `Payment of ₹${params.amount.toLocaleString('en-IN')} successful via ${params.paymentMethod}!`,
      'success'
    );

    return newTxn;
  };

  const openPaymentModal = (
    booking: Booking,
    defaultAmount?: number,
    defaultType: PaymentType = 'ADVANCE_DEPOSIT'
  ) => {
    setActivePaymentModal({
      booking,
      defaultAmount: defaultAmount || booking.balanceDue || booking.totalAmount * 0.3,
      defaultType,
    });
  };

  const closePaymentModal = () => {
    setActivePaymentModal(null);
  };

  const openInvoiceModal = (txn: PaymentTransaction) => {
    setActiveInvoiceModal(txn);
  };

  const closeInvoiceModal = () => {
    setActiveInvoiceModal(null);
  };

  const openQuoteModal = (vendor: Vendor) => {
    setQuoteModalVendor(vendor);
  };

  const closeQuoteModal = () => {
    setQuoteModalVendor(null);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        currentUser,
        user: currentUser,
        loginCustomer,
        loginVendor,
        logout,
        language,
        setLanguage,
        t,
        customerLocation,
        setCustomerLocation,
        detectCustomerLocation,
        isDetectingLocation,
        vendors,
        activeVendor,
        currentVendor: activeVendor,
        setActiveVendorId,
        setCurrentVendor,
        setActiveVendor: setCurrentVendor,
        updateVendorImages,
        updateVendorProfileImages,
        inventory,
        addInventoryItem,
        updateInventoryItem,
        updateInventoryStock,
        deleteInventoryItem,
        packages,
        bookings,
        updateBookingStatus,
        addBookingInquiry,
        transactions,
        processPayment,
        activePaymentModal,
        openPaymentModal,
        closePaymentModal,
        activeInvoiceModal,
        openInvoiceModal,
        closeInvoiceModal,
        toast,
        showToast,
        quoteModalVendor,
        openQuoteModal,
        closeQuoteModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
