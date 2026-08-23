'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import {
  MapPin,
  Navigation,
  X,
  Search,
  Check,
  Building2,
  Sparkles,
} from 'lucide-react';

export const LocationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { customerLocation, setCustomerLocation, detectCustomerLocation, isDetectingLocation, t } =
    useApp();

  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const popularCities = [
    { city: 'Hyderabad', pincode: '500081', state: 'Telangana', hub: 'Hitec City, Madhapur, Gachibowli' },
    { city: 'Delhi NCR', pincode: '110001', state: 'Delhi', hub: 'South Extension, Chattarpur, Gurgaon' },
    { city: 'Mumbai', pincode: '400001', state: 'Maharashtra', hub: 'Bandra, Andheri, Thane, Navi Mumbai' },
    { city: 'Jaipur', pincode: '302001', state: 'Rajasthan', hub: 'Vaishali Nagar, Mansarovar, C-Scheme' },
    { city: 'Bengaluru', pincode: '560001', state: 'Karnataka', hub: 'Indiranagar, Whitefield, Koramangala' },
    { city: 'Chennai', pincode: '600001', state: 'Tamil Nadu', hub: 'Anna Nagar, ECR, T Nagar' },
    { city: 'Pune', pincode: '411001', state: 'Maharashtra', hub: 'Koregaon Park, Baner, Wakad' },
    { city: 'Ahmedabad', pincode: '380001', state: 'Gujarat', hub: 'SG Highway, Bodakdev, Satellite' },
    { city: 'Kolkata', pincode: '700001', state: 'West Bengal', hub: 'Salt Lake, New Town, Park Street' },
  ];

  const filteredCities = popularCities.filter(
    (c) =>
      c.city.toLowerCase().includes(search.toLowerCase()) ||
      c.pincode.includes(search) ||
      c.state.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectCity = (c: { city: string; pincode: string }) => {
    setCustomerLocation({
      ...customerLocation,
      city: c.city,
      pincode: c.pincode,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#9E9E9E] hover:text-white hover:bg-[#121212] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
            <MapPin className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">
              {t('location_modal_title')}
            </h3>
            <p className="text-xs text-[#9E9E9E]">
              {t('location_modal_sub')}
            </p>
          </div>
        </div>

        {/* GPS Auto-Detect Button */}
        <button
          type="button"
          onClick={() => {
            detectCustomerLocation();
            onClose();
          }}
          disabled={isDetectingLocation}
          className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center justify-center gap-2 shadow-indigo-sm transition transform hover:-translate-y-0.5"
        >
          <Navigation className={`w-4 h-4 text-[#00E5FF] ${isDetectingLocation ? 'animate-spin' : ''}`} />
          <span>
            {isDetectingLocation ? 'Detecting coordinates...' : t('location_use_gps')}
          </span>
        </button>

        {/* Search Field */}
        <div className="relative">
          <Search className="w-4 h-4 text-[#00E5FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by Indian city, pincode, or state..."
            className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-[#757575] focus:outline-none focus:border-[#00E5FF]"
          />
        </div>

        {/* City Grid */}
        <div className="space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-[#00E5FF]">
            {t('location_popular_cities')}
          </div>
          <div className="max-h-60 overflow-y-auto space-y-1 pr-1">
            {filteredCities.map((c) => {
              const isSelected = customerLocation.city.toLowerCase() === c.city.toLowerCase();
              return (
                <button
                  key={c.city}
                  onClick={() => handleSelectCity(c)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition ${
                    isSelected
                      ? 'bg-[#6200EA] text-white font-bold border border-[#7C4DFF]/40 shadow-indigo-sm'
                      : 'bg-[#121212] hover:bg-[#252525] text-[#E0E0E0] border border-[#2E2E2E]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold">{c.city}</span>
                      <span className="text-[10px] text-[#00E5FF]">({c.pincode})</span>
                    </div>
                    <div className="text-[10px] text-[#9E9E9E]">{c.hub}</div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-[#00E5FF]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
