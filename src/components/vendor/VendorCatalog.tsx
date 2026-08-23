'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Vendor } from '@/types';
import {
  Sparkles,
  Layers,
  Calendar,
  Star,
  MapPin,
  Clock,
  CheckCircle2,
  Navigation,
} from 'lucide-react';

export const VendorCatalog: React.FC<{ vendor: Vendor }> = ({ vendor }) => {
  const { packages, inventory, bookings, openQuoteModal, t } = useApp();
  const [activeTab, setActiveTab] = useState<'packages' | 'inventory' | 'availability' | 'reviews' | 'location'>('packages');

  const vendorPackages = packages.filter((p) => p.vendorId === vendor.id);
  const vendorInventory = inventory.filter((item) => item.vendorId === vendor.id);

  const [checkDate, setCheckDate] = useState('2026-09-20');
  const [checkedAvailability, setCheckedAvailability] = useState<'AVAILABLE' | 'BUSY' | null>(null);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    const hasBooking = bookings.some(
      (b) =>
        b.vendorId === vendor.id &&
        b.eventStartDate.startsWith(checkDate) &&
        b.status !== 'CANCELLED'
    );
    setCheckedAvailability(hasBooking ? 'BUSY' : 'AVAILABLE');
  };

  const sampleReviews = [
    {
      author: 'Rajesh & Shweta Mittal',
      rating: 5,
      date: 'Aug 2026',
      event: 'Wedding Mandap & 400 Chiavari Chairs',
      comment:
        'Unbelievable craftsmanship! The mandap was set up 3 hours ahead of our morning Muhurtham time. The golden chairs and warm fairy lights made our reception look like a royal palace.',
    },
    {
      author: 'Karthik Somayajula',
      rating: 5,
      date: 'Jul 2026',
      event: 'Haldi & Sangeet Canopy Setup',
      comment:
        'Very transparent pricing with zero surprise charges. Direct WhatsApp coordination was seamless. Their crew handled both setup and packing very professionally.',
    },
    {
      author: 'Pooja Agarwal',
      rating: 5,
      date: 'Jun 2026',
      event: 'German Pagoda Tent for Monsoon Party',
      comment:
        'Heavy rains occurred on our party night, but not a single drop entered the German hanger tent! 100% waterproof and heavy-duty frame. Highly recommended.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="flex items-center gap-2 border-b border-[#252525] pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('packages')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'packages'
              ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
              : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{t('tab_packages')} ({vendorPackages.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'inventory'
              ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
              : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{t('tab_inventory')} ({vendorInventory.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('availability')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'availability'
              ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
              : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{t('btn_check_availability')}</span>
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'reviews'
              ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
              : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
          }`}
        >
          <Star className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{t('tab_reviews')} ({vendor.reviewCount})</span>
        </button>

        <button
          onClick={() => setActiveTab('location')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
            activeTab === 'location'
              ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
              : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
          }`}
        >
          <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{t('tab_location')}</span>
        </button>
      </div>

      {/* TAB 1: PACKAGES */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {vendorPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF] p-6 shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-48 rounded-xl overflow-hidden bg-[#121212]">
                  <img
                    src={pkg.images[0]}
                    alt={pkg.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#00E5FF] text-[#121212] font-black text-xs shadow-md">
                    ₹{pkg.price.toLocaleString('en-IN')} All-Inclusive
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00E5FF] transition">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-[#9E9E9E] mt-1 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-[#2E2E2E] text-xs">
                  <div className="font-bold text-[#E0E0E0] uppercase text-[10px] tracking-wider">
                    Included in Setup:
                  </div>
                  {pkg.includesItems.map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-[#E0E0E0] text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => openQuoteModal(vendor)}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center justify-center gap-2 shadow-indigo-sm transition transform hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Request Custom Quotation for this Package</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: RENTAL INVENTORY */}
      {activeTab === 'inventory' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {vendorInventory.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/50 p-4 shadow-lg transition flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative h-36 rounded-xl overflow-hidden bg-[#121212]">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#121212]/90 text-[10px] font-bold text-[#00E5FF] backdrop-blur-md">
                    {item.categoryName}
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-[#121212]/90 text-[10px] font-bold text-emerald-400 border border-emerald-500/30 backdrop-blur-md">
                    {item.condition}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-white text-sm">{item.name}</h4>
                  {item.dimensions && (
                    <div className="text-[11px] text-[#9E9E9E] mt-0.5">
                      Dimensions: {item.dimensions}
                    </div>
                  )}
                  <p className="text-xs text-[#9E9E9E] mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-[#121212] border border-[#2E2E2E] flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-[#9E9E9E]">Daily Rental:</span>
                    <div className="text-sm font-black text-[#00E5FF] font-mono">
                      ₹{item.dailyRate.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-[#9E9E9E]">Stock Count:</span>
                    <div className="text-xs font-bold text-white">
                      {item.availableStock} / {item.totalStock} Units
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => openQuoteModal(vendor)}
                  className="w-full py-2 rounded-lg bg-[#121212] hover:bg-[#6200EA] hover:text-white text-[#00E5FF] font-bold text-xs border border-[#2E2E2E] transition"
                >
                  Add to Quote Inquiry
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: DATE AVAILABILITY CHECKER */}
      {activeTab === 'availability' && (
        <div className="max-w-xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF]">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">{t('avail_check_title')}</h3>
            <p className="text-xs text-[#9E9E9E]">{t('avail_check_sub')}</p>
          </div>

          <form onSubmit={handleCheckAvailability} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                Select Your Event Date
              </label>
              <input
                type="date"
                required
                value={checkDate}
                onChange={(e) => setCheckDate(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00E5FF] font-semibold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs shadow-indigo-sm transition"
            >
              Verify Crew & Gear Availability
            </button>
          </form>

          {checkedAvailability && (
            <div
              className={`p-4 rounded-2xl border text-center space-y-2 animate-in fade-in ${
                checkedAvailability === 'AVAILABLE'
                  ? 'bg-[#121212] border-emerald-500/50 text-emerald-300'
                  : 'bg-[#121212] border-amber-500/50 text-amber-300'
              }`}
            >
              <div className="text-sm font-bold">
                {checkedAvailability === 'AVAILABLE'
                  ? t('avail_status_available')
                  : t('avail_status_busy')}
              </div>
              <p className="text-xs text-[#BDBDBD]">
                {checkedAvailability === 'AVAILABLE'
                  ? 'All shamiana setups, floral crews, and stage lights are ready for dispatch on this date.'
                  : 'Multiple events are booked for this date. We recommend locking your booking quote early.'}
              </p>
              <button
                type="button"
                onClick={() => openQuoteModal(vendor)}
                className="mt-2 px-5 py-2 rounded-xl bg-[#6200EA] text-white font-bold text-xs shadow-indigo-sm"
              >
                Lock Date & Request Quote
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {sampleReviews.map((r, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">{r.author}</div>
                  <div className="text-[11px] text-[#00E5FF] font-medium">{r.event}</div>
                </div>
                <div className="flex items-center gap-1 bg-[#121212] px-2.5 py-0.5 rounded-lg border border-[#2E2E2E]">
                  <Star className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
                  <span className="text-xs font-bold text-white">{r.rating}.0</span>
                </div>
              </div>
              <p className="text-xs text-[#BDBDBD] leading-relaxed italic">
                &ldquo;{r.comment}&rdquo;
              </p>
              <div className="text-[10px] text-[#757575]">{r.date} • Verified Event Setup</div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: PHYSICAL WAREHOUSE LOCATION & MAP */}
      {activeTab === 'location' && (
        <div className="p-6 sm:p-8 rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
                Supplier Warehouse & Office
              </div>
              <h3 className="text-xl font-bold text-white mt-0.5">{vendor.businessName}</h3>
              <p className="text-xs text-[#E0E0E0] mt-1">{vendor.address}</p>
              {vendor.landmark && (
                <p className="text-xs text-[#9E9E9E]">Landmark: {vendor.landmark}</p>
              )}
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${vendor.businessName} ${vendor.address} ${vendor.city}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#00E5FF] hover:bg-[#18FFFF] text-[#121212] font-black text-xs flex items-center gap-2 shrink-0 shadow-cyan-sm"
            >
              <Navigation className="w-4 h-4" />
              <span>{t('btn_directions')}</span>
            </a>
          </div>

          <div className="relative h-64 rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#121212] flex items-center justify-center p-6 text-center">
            <div className="relative z-10 space-y-3 max-w-sm">
              <div className="w-12 h-12 rounded-full bg-[#6200EA] text-white flex items-center justify-center mx-auto shadow-indigo-lg animate-bounce">
                <MapPin className="w-6 h-6 text-[#00E5FF]" />
              </div>
              <div className="text-sm font-bold text-white">
                {vendor.city} Warehouse Hub
              </div>
              <p className="text-xs text-[#9E9E9E]">
                GPS Coordinates: {vendor.latitude.toFixed(4)}° N, {vendor.longitude.toFixed(4)}° E
              </p>
              <div className="inline-block px-3 py-1 rounded-full bg-[#1E1E1E] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold">
                Serving anywhere within {vendor.serviceRadiusKm} km radius
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
