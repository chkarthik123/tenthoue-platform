'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Vendor } from '@/types';
import {
  Star,
  ShieldCheck,
  Award,
  Phone,
  MessageSquare,
  MapPin,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Zap,
} from 'lucide-react';

export const FeaturedVendors: React.FC = () => {
  const { vendors, t } = useApp();

  return (
    <section className="py-16 bg-[#121212] border-b border-[#252525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-black uppercase tracking-widest mb-1.5">
              <Star className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
              <span>Verified Top Suppliers</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              {t('featured_vendors_title')}
            </h2>
            <p className="text-xs sm:text-sm text-[#9E9E9E] mt-1">
              {t('featured_vendors_sub')}
            </p>
          </div>
          <Link
            href="/vendors"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF] text-[#00E5FF] font-bold text-xs transition"
          >
            <span>Browse All {vendors.length}+ Decorators</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Vendors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const VendorCard: React.FC<{ vendor: Vendor }> = ({ vendor }) => {
  const { t, openQuoteModal } = useApp();
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const photos = vendor.galleryPhotos.length > 0 ? vendor.galleryPhotos : [vendor.coverImage];

  const nextPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello ${vendor.businessName}, I found your tent house on DecorHub. I am planning an upcoming event in ${vendor.city} and would like to inquire about package pricing and date availability.`
  );

  return (
    <div className="group rounded-2xl sm:rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF] shadow-lg hover:shadow-cyan-md transition-all duration-300 overflow-hidden flex flex-col justify-between">
      {/* Top Media Carousel & Badges */}
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#121212]">
        <img
          src={photos[currentPhotoIdx]}
          alt={vendor.businessName}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent" />

        {/* Carousel Navigation */}
        {photos.length > 1 && (
          <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex items-center justify-between pointer-events-none">
            <button
              onClick={prevPhoto}
              className="p-1.5 rounded-full bg-[#121212]/80 border border-[#2E2E2E] text-white hover:bg-[#00E5FF] hover:text-[#121212] transition pointer-events-auto shadow-md"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextPhoto}
              className="p-1.5 rounded-full bg-[#121212]/80 border border-[#2E2E2E] text-white hover:bg-[#00E5FF] hover:text-[#121212] transition pointer-events-auto shadow-md"
              title="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Dots */}
        {photos.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
            {photos.map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  i === currentPhotoIdx ? 'w-4 bg-[#00E5FF]' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
        )}

        {/* Badges on Top Left */}
        <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 z-10">
          {vendor.isGstVerified && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121212]/90 border border-emerald-500/50 text-emerald-400 text-[11px] font-bold backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('verified_badge')}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#121212]/90 border border-[#7C4DFF]/50 text-[#7C4DFF] text-[11px] font-bold backdrop-blur-md">
            <Award className="w-3.5 h-3.5 text-[#7C4DFF]" />
            <span>{vendor.experienceYears}+ {t('experience_badge')}</span>
          </span>
        </div>

        {/* Rating Badge Top Right */}
        <div className="absolute top-4 right-4 z-10">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#121212]/90 border border-[#00E5FF]/40 shadow-lg backdrop-blur-md">
            <Star className="w-4 h-4 fill-[#00E5FF] text-[#00E5FF]" />
            <span className="text-xs font-black text-white">{vendor.rating.toFixed(1)}</span>
            <span className="text-[10px] text-[#9E9E9E]">({vendor.reviewCount})</span>
          </div>
        </div>

        {/* Starting Price Overlay */}
        <div className="absolute bottom-3 right-4 z-10">
          <div className="px-3 py-1 rounded-xl bg-[#6200EA] text-white text-xs font-black shadow-indigo-sm border border-[#7C4DFF]/40">
            <span>₹{vendor.startingPrice.toLocaleString('en-IN')}</span>
            <span className="text-[10px] font-medium opacity-80">{t('per_event')}</span>
          </div>
        </div>
      </div>

      {/* Main Body */}
      <div className="p-5 sm:p-6 space-y-4 flex-grow flex flex-col justify-between">
        <div className="space-y-2">
          <div>
            <Link
              href={`/vendors/${vendor.id}`}
              className="text-lg sm:text-xl font-bold text-white hover:text-[#00E5FF] transition"
            >
              {vendor.businessName}
            </Link>
            <div className="flex items-center gap-1.5 text-xs text-[#9E9E9E] mt-1">
              <MapPin className="w-3.5 h-3.5 text-[#00E5FF] shrink-0" />
              <span>
                {vendor.landmark ? `${vendor.landmark}, ` : ''}
                {vendor.city} ({vendor.pincode})
              </span>
              <span className="text-[#00E5FF]/60">•</span>
              <span className="text-[#E0E0E0]">Within {vendor.serviceRadiusKm} km</span>
            </div>
          </div>

          <p className="text-xs text-[#BDBDBD] line-clamp-2 leading-relaxed">
            {vendor.description}
          </p>
        </div>

        {/* Direct Contact Details Box */}
        <div className="p-3 rounded-xl bg-[#121212] border border-[#2E2E2E] space-y-1 text-xs">
          <div className="flex items-center justify-between text-[#E0E0E0]">
            <span className="text-[11px] text-[#9E9E9E]">Direct Contact:</span>
            <span className="font-bold text-[#00E5FF]">{vendor.phone}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#9E9E9E]">
            <span>Warehouse:</span>
            <span className="text-[#E0E0E0] truncate max-w-[220px]">{vendor.address}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {/* WhatsApp Direct Inquiry */}
          <a
            href={`https://wa.me/${vendor.whatsapp}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition transform hover:-translate-y-0.5"
            title="Chat directly on WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-white" />
            <span>{t('btn_whatsapp_inquiry')}</span>
          </a>

          {/* Direct Phone Call */}
          <a
            href={`tel:${vendor.phone}`}
            className="col-span-1 py-2.5 px-3 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#2E2E2E] text-[#E0E0E0] font-bold text-xs flex items-center justify-center gap-1.5 transition"
            title="Call vendor now"
          >
            <Phone className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>{t('btn_call_now')}</span>
          </a>

          {/* Request Custom Quote Modal */}
          <button
            type="button"
            onClick={() => openQuoteModal(vendor)}
            className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center justify-center gap-1.5 shadow-indigo-sm transition transform hover:-translate-y-0.5"
          >
            <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>{t('btn_request_quote')}</span>
          </button>
        </div>

        {/* Link to Full Catalog */}
        <div className="pt-1 text-center">
          <Link
            href={`/vendors/${vendor.id}`}
            className="text-[11px] text-[#00E5FF] hover:text-white font-bold hover:underline"
          >
            {t('btn_view_profile')} →
          </Link>
        </div>
      </div>
    </div>
  );
};
