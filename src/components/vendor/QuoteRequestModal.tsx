'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { EventType } from '@/types';
import {
  X,
  Calendar,
  Sparkles,
  CheckCircle2,
  Plus,
  Minus,
  Zap,
} from 'lucide-react';

export const QuoteRequestModal: React.FC = () => {
  const { quoteModalVendor, closeQuoteModal, addBookingInquiry, customerLocation, inventory, t } =
    useApp();

  const [customerName, setCustomerName] = useState('Priya & Rohan Varma');
  const [customerPhone, setCustomerPhone] = useState('+91 98480 99887');
  const [customerEmail, setCustomerEmail] = useState('priya.varma@gmail.com');
  const [eventType, setEventType] = useState<EventType>('WEDDING');
  const [startDate, setStartDate] = useState('2026-09-20');
  const [endDate, setEndDate] = useState('2026-09-21');
  const [guestCount, setGuestCount] = useState(350);
  const [venueName, setVenueName] = useState('Fort Grand Convention Resort');
  const [venueAddress, setVenueAddress] = useState(
    customerLocation.address || 'Gandipet Main Road, Near Financial District'
  );
  const [venueLandmark, setVenueLandmark] = useState('Near ORR Exit 1');
  const [specialNotes, setSpecialNotes] = useState(
    'Need stage setup ready by 6:00 AM for morning wedding ceremony. Also need 300 golden chiavari chairs.'
  );

  const [selectedItems, setSelectedItems] = useState<{ [itemId: string]: number }>({
    'inv-2': 300,
    'inv-6': 1,
  });

  if (!quoteModalVendor) return null;

  const vendor = quoteModalVendor;
  const vendorInventory = inventory.filter((item) => item.vendorId === vendor.id);

  let baseEstimate = vendor.startingPrice;
  Object.entries(selectedItems).forEach(([itemId, qty]) => {
    const item = inventory.find((i) => i.id === itemId);
    if (item && qty > 0) {
      baseEstimate += item.dailyRate * qty;
    }
  });

  const handleQtyChange = (itemId: string, delta: number) => {
    setSelectedItems((prev) => {
      const current = prev[itemId] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [itemId]: next };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const bookingItems = Object.entries(selectedItems)
      .filter(([_, qty]) => qty > 0)
      .map(([itemId, qty]) => {
        const item = inventory.find((i) => i.id === itemId);
        return {
          id: `bi-${Date.now()}-${itemId}`,
          bookingId: '',
          inventoryItemId: itemId,
          inventoryItemName: item?.name || 'Rental Item',
          quantity: qty,
          unitPrice: item?.dailyRate || 0,
          totalPrice: (item?.dailyRate || 0) * qty,
          setupStatus: 'PENDING' as const,
        };
      });

    addBookingInquiry({
      customerName,
      customerPhone,
      customerEmail,
      vendorId: vendor.id,
      vendorName: vendor.businessName,
      eventType,
      eventStartDate: new Date(startDate).toISOString(),
      eventEndDate: new Date(endDate).toISOString(),
      guestCount,
      venueName,
      venueAddress,
      venueLandmark,
      venueCity: vendor.city,
      venuePincode: vendor.pincode,
      venueLatitude: vendor.latitude ? vendor.latitude - 0.02 : 17.4483,
      venueLongitude: vendor.longitude ? vendor.longitude - 0.01 : 78.3915,
      totalAmount: baseEstimate,
      specialInstructions: specialNotes,
      items: bookingItems,
    });

    closeQuoteModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl my-8">
        <button
          onClick={closeQuoteModal}
          className="absolute top-5 right-5 p-2 rounded-full text-[#9E9E9E] hover:text-white hover:bg-[#121212] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
            <Zap className="w-6 h-6 fill-[#00E5FF]" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">
              {t('quote_modal_title')}
            </h3>
            <p className="text-xs text-[#00E5FF] font-medium">
              To: {vendor.businessName} • {vendor.city}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Customer Details */}
          <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
              1. Host & Contact Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Phone (for WhatsApp Quote)</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
            </div>
          </div>

          {/* Event & Venue Details */}
          <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
              2. Event & Venue Location Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Event Type</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value as EventType)}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  <option value="WEDDING">Wedding & Reception</option>
                  <option value="HALDI_MEHNDI">Haldi & Sangeet</option>
                  <option value="BIRTHDAY">Birthday Party</option>
                  <option value="CORPORATE">Corporate Event</option>
                  <option value="RELIGIOUS">Religious Function</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Event Start Date</label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Guest Capacity</label>
                <input
                  type="number"
                  value={guestCount}
                  onChange={(e) => setGuestCount(Number(e.target.value))}
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">Venue Name & Hall</label>
                <input
                  type="text"
                  required
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  placeholder="e.g. Grand Convention Lawn"
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
              <div>
                <label className="block text-[11px] text-[#9E9E9E] mb-1">
                  Full Venue Address & Landmark
                </label>
                <input
                  type="text"
                  required
                  value={venueAddress}
                  onChange={(e) => setVenueAddress(e.target.value)}
                  placeholder="Full street address for crew navigation"
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
            </div>
          </div>

          {/* Equipment Add-Ons Selector */}
          {vendorInventory.length > 0 && (
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#00E5FF] flex items-center justify-between">
                <span>3. Select Equipment & Rental Add-Ons</span>
                <span className="text-[10px] text-[#9E9E9E] font-normal">Optional</span>
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {vendorInventory.map((item) => {
                  const qty = selectedItems[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] text-xs"
                    >
                      <div>
                        <div className="font-semibold text-white">{item.name}</div>
                        <div className="text-[10px] text-[#00E5FF] font-mono">
                          ₹{item.dailyRate.toLocaleString('en-IN')}/day • {item.setupTimeMinutes} min setup
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleQtyChange(item.id, -10)}
                          className="w-6 h-6 rounded-lg bg-[#121212] hover:bg-[#252525] text-white flex items-center justify-center font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-bold text-white">{qty}</span>
                        <button
                          type="button"
                          onClick={() => handleQtyChange(item.id, 10)}
                          className="w-6 h-6 rounded-lg bg-[#6200EA] hover:bg-[#7C4DFF] text-white flex items-center justify-center font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-[11px] text-[#9E9E9E] mb-1">
              Special Theme / Color / Muhurtham Timing Notes
            </label>
            <textarea
              rows={2}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
            />
          </div>

          {/* Bottom Total & Submit */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#2E2E2E]">
            <div>
              <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">
                Estimated Package Total:
              </div>
              <div className="text-2xl font-black text-[#00E5FF] font-mono">
                ₹{baseEstimate.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-[#757575]">
                Includes setup, labor & standard delivery
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeQuoteModal}
                className="px-4 py-2.5 rounded-xl bg-[#121212] hover:bg-[#252525] text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs shadow-indigo-sm transition transform hover:-translate-y-0.5 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Submit Free Quotation Request</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
