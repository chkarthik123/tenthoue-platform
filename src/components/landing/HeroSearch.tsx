'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Search,
  MapPin,
  Calendar,
  Sparkles,
  Navigation,
  PartyPopper,
  Zap,
} from 'lucide-react';

export const HeroSearch: React.FC = () => {
  const router = useRouter();
  const { t, customerLocation, detectCustomerLocation, isDetectingLocation } = useApp();

  const [city, setCity] = useState(customerLocation.city);
  const [eventType, setEventType] = useState('WEDDING');
  const [eventDate, setEventDate] = useState('2026-09-15');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      `/vendors?city=${encodeURIComponent(city || customerLocation.city)}&type=${encodeURIComponent(
        eventType
      )}&date=${encodeURIComponent(eventDate)}`
    );
  };

  const trendingTags = [
    { label: 'German Pagoda Tents', query: 'tents-shamianas' },
    { label: 'Haldi Marigold Mandap', query: 'flower-mandap' },
    { label: 'Stage Truss & Beam Lights', query: 'stage-lighting' },
    { label: 'Golden Chiavari Chairs', query: 'seating-dining' },
    { label: 'Live Audio & Sound Rig', query: 'sound-dj' },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#121212] pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#252525]">
      {/* High-Contrast Futuristic Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[520px] bg-gradient-to-b from-[#6200EA]/25 via-[#00E5FF]/10 to-transparent blur-3xl pointer-events-none -z-0" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#6200EA]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-[#00E5FF]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E1E1E] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-black tracking-wide shadow-cyan-sm animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
            <span>AI-Powered Event Infrastructure & Multi-Vendor Network</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            {t('hero_title').split(' ').map((word, i) => (
              <span
                key={i}
                className={
                  ['Tent', 'Houses', 'Stage', 'Decorators', 'टेंट', 'डेकोरेटर्स', 'డెకరేటర్లు', 'டெக்கரேட்டர்கள்'].some(
                    (kw) => word.toLowerCase().includes(kw.toLowerCase())
                  )
                    ? 'bg-gradient-to-r from-[#00E5FF] via-white to-[#7C4DFF] bg-clip-text text-transparent '
                    : 'text-white '
                }
              >
                {word}{' '}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#E0E0E0] max-w-2xl mx-auto leading-relaxed">
            {t('hero_subtitle')}
          </p>
        </div>

        {/* Dynamic High-Contrast Search Bar Card */}
        <div className="mt-8 lg:mt-12 max-w-4xl mx-auto">
          <form
            onSubmit={handleSearch}
            className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-[#1E1E1E] border-2 border-[#00E5FF]/40 shadow-cyan-md backdrop-blur-2xl grid grid-cols-1 md:grid-cols-12 gap-3"
          >
            {/* Field 1: City / Pincode (4 cols) */}
            <div className="md:col-span-4 p-3 rounded-xl bg-[#121212] border border-[#2E2E2E] focus-within:border-[#00E5FF] transition relative">
              <label className="block text-[10px] uppercase font-black tracking-wider text-[#00E5FF] mb-1 flex items-center justify-between">
                <span>{t('search_city_label')}</span>
                <button
                  type="button"
                  onClick={detectCustomerLocation}
                  disabled={isDetectingLocation}
                  className="text-[#00E5FF] hover:text-white text-[10px] font-bold flex items-center gap-1 normal-case underline"
                  title="Detect GPS location"
                >
                  <Navigation className={`w-2.5 h-2.5 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                  <span>{isDetectingLocation ? 'Locating...' : 'Use GPS'}</span>
                </button>
              </label>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={t('search_city_placeholder')}
                  className="w-full bg-transparent text-sm text-[#E0E0E0] font-semibold placeholder-[#757575] focus:outline-none"
                />
              </div>
            </div>

            {/* Field 2: Event Type (4 cols) */}
            <div className="md:col-span-4 p-3 rounded-xl bg-[#121212] border border-[#2E2E2E] focus-within:border-[#00E5FF] transition">
              <label className="block text-[10px] uppercase font-black tracking-wider text-[#00E5FF] mb-1">
                {t('search_event_label')}
              </label>
              <div className="flex items-center gap-2">
                <PartyPopper className="w-4 h-4 text-[#7C4DFF] shrink-0" />
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-transparent text-sm text-[#E0E0E0] font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="WEDDING" className="bg-[#1E1E1E] text-white">
                    💍 Grand Wedding & Mandap
                  </option>
                  <option value="HALDI_MEHNDI" className="bg-[#1E1E1E] text-white">
                    🌼 Haldi & Sangeet Canopy
                  </option>
                  <option value="BIRTHDAY" className="bg-[#1E1E1E] text-white">
                    🎂 Birthday Theme & Balloon Stage
                  </option>
                  <option value="CORPORATE" className="bg-[#1E1E1E] text-white">
                    🏢 Corporate Gala & LED Truss
                  </option>
                  <option value="RECEPTION" className="bg-[#1E1E1E] text-white">
                    🥂 Luxury Reception & Shamiana
                  </option>
                  <option value="RELIGIOUS" className="bg-[#1E1E1E] text-white">
                    🪔 Pooja, Jagran & Pandal
                  </option>
                </select>
              </div>
            </div>

            {/* Field 3: Event Date (2 cols) */}
            <div className="md:col-span-2 p-3 rounded-xl bg-[#121212] border border-[#2E2E2E] focus-within:border-[#00E5FF] transition">
              <label className="block text-[10px] uppercase font-black tracking-wider text-[#00E5FF] mb-1">
                {t('search_date_label')}
              </label>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-transparent text-xs text-[#E0E0E0] font-semibold focus:outline-none"
                />
              </div>
            </div>

            {/* Field 4: Search Button (2 cols) */}
            <div className="md:col-span-2 flex items-center">
              <button
                type="submit"
                className="w-full h-full min-h-[50px] rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-sm flex items-center justify-center gap-2 shadow-indigo-sm hover:shadow-indigo-md transition transform hover:-translate-y-0.5"
              >
                <Search className="w-4 h-4 text-[#00E5FF] stroke-[3]" />
                <span>Search</span>
              </button>
            </div>
          </form>

          {/* Trending Searches */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-[#9E9E9E] font-medium">Trending:</span>
            {trendingTags.map((tag) => (
              <button
                key={tag.label}
                onClick={() => router.push(`/vendors?cat=${tag.query}`)}
                className="px-3 py-1 rounded-full bg-[#1E1E1E] border border-[#2E2E2E] text-[#E0E0E0] hover:text-[#00E5FF] hover:border-[#00E5FF] transition text-[11px]"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Badges Strip */}
        <div className="mt-10 pt-8 border-t border-[#252525] max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-2">
            <div className="text-xl sm:text-2xl font-black text-[#00E5FF]">1,200+</div>
            <div className="text-[11px] text-[#9E9E9E] font-medium mt-0.5">Verified Tent Houses</div>
          </div>
          <div className="p-2">
            <div className="text-xl sm:text-2xl font-black text-[#7C4DFF]">₹0 Fee</div>
            <div className="text-[11px] text-[#9E9E9E] font-medium mt-0.5">Direct Warehouse Rates</div>
          </div>
          <div className="p-2">
            <div className="text-xl sm:text-2xl font-black text-[#00E5FF]">45,000+</div>
            <div className="text-[11px] text-[#9E9E9E] font-medium mt-0.5">Events Decorated</div>
          </div>
          <div className="p-2">
            <div className="text-xl sm:text-2xl font-black text-[#7C4DFF]">100%</div>
            <div className="text-[11px] text-[#9E9E9E] font-medium mt-0.5">On-Time Setup Guarantee</div>
          </div>
        </div>
      </div>
    </section>
  );
};
