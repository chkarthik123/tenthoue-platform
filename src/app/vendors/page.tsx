'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { VendorCard } from '@/components/landing/FeaturedVendors';
import {
  Search,
  Filter,
  MapPin,
  ShieldCheck,
  Award,
  Sparkles,
  Layers,
  Zap,
} from 'lucide-react';

function VendorsContent() {
  const searchParams = useSearchParams();
  const { vendors, customerLocation, t } = useApp();

  const queryParam = searchParams.get('q') || '';
  const cityParam = searchParams.get('city') || '';
  const catParam = searchParams.get('cat') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [selectedCity, setSelectedCity] = useState(cityParam || 'ALL');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);

  const filteredVendors = vendors.filter((v) => {
    const matchesSearch =
      v.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.city.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCity =
      selectedCity === 'ALL' || v.city.toLowerCase() === selectedCity.toLowerCase();

    const matchesVerified = !verifiedOnly || v.isGstVerified;
    const matchesRating = v.rating >= minRating;

    return matchesSearch && matchesCity && matchesVerified && matchesRating;
  });

  return (
    <div className="py-10 bg-[#121212] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#252525] pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-black uppercase tracking-widest mb-1">
              <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
              <span>Multi-Vendor Directory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white">
              {t('nav_find_vendors')}
            </h1>
            <p className="text-xs sm:text-sm text-[#9E9E9E] mt-1">
              Showing verified local suppliers with direct warehouse pricing and live equipment inventory.
            </p>
          </div>

          <div className="text-xs text-[#00E5FF] font-bold bg-[#1E1E1E] px-4 py-2 rounded-xl border border-[#2E2E2E]">
            {filteredVendors.length} Verified Decorators Available
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] shadow-xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#00E5FF] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search vendor name, item or area..."
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white placeholder-[#757575] focus:outline-none focus:border-[#00E5FF]"
              />
            </div>

            {/* City */}
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#00E5FF] absolute left-3 top-1/2 -translate-y-1/2" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-9 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              >
                <option value="ALL">All Indian Cities</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Delhi NCR">Delhi NCR</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Jaipur">Jaipur</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Chennai">Chennai</option>
              </select>
            </div>

            {/* Verified Toggle */}
            <button
              type="button"
              onClick={() => setVerifiedOnly(!verifiedOnly)}
              className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition border ${
                verifiedOnly
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 shadow-sm'
                  : 'bg-[#121212] text-[#9E9E9E] border-[#2E2E2E] hover:text-white'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>GST Verified Only</span>
            </button>

            {/* Rating Filter */}
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
            >
              <option value="0">All Ratings (3.0★+)</option>
              <option value="4.5">Top Rated (4.5★ & above)</option>
              <option value="4.8">Ultra Luxury (4.8★ & above)</option>
            </select>
          </div>
        </div>

        {/* Vendors Grid */}
        {filteredVendors.length === 0 ? (
          <div className="p-16 rounded-3xl bg-[#1E1E1E] border border-dashed border-[#2E2E2E] text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#121212] flex items-center justify-center mx-auto text-[#00E5FF]">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">No Suppliers Found Matching Criteria</h3>
            <p className="text-xs text-[#9E9E9E]">
              Try clearing your filters or search in another city or area.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCity('ALL');
                setVerifiedOnly(false);
                setMinRating(0);
              }}
              className="px-4 py-2 rounded-xl bg-[#6200EA] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredVendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function VendorsPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-white font-bold bg-[#121212] min-h-screen">
          Loading Directory...
        </div>
      }
    >
      <VendorsContent />
    </Suspense>
  );
}
