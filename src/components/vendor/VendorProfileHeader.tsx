'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Vendor } from '@/types';
import { VendorImageManagerModal } from './VendorImageManagerModal';
import {
  Star,
  ShieldCheck,
  Award,
  Phone,
  MessageSquare,
  MapPin,
  Calendar,
  Camera,
  Zap,
} from 'lucide-react';

export const VendorProfileHeader: React.FC<{ vendor: Vendor }> = ({ vendor }) => {
  const { role, t, openQuoteModal } = useApp();
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const isDecoratorOwner = role === 'VENDOR_OWNER';

  const whatsappMessage = encodeURIComponent(
    `Hello ${vendor.businessName}, I am viewing your catalog on DecorHub. I would like to check availability and get a quote for an upcoming event in ${vendor.city}.`
  );

  return (
    <>
      <div className="relative w-full rounded-3xl overflow-hidden bg-[#1E1E1E] border border-[#2E2E2E] shadow-2xl mb-8">
        {/* Banner Hero Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#121212]">
          <img
            src={vendor.coverImage}
            alt={vendor.businessName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-[#1E1E1E]/40 to-transparent" />

          {/* Change Banner button for decorators */}
          {isDecoratorOwner && (
            <button
              onClick={() => setIsImageModalOpen(true)}
              className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121212]/90 border border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF] hover:text-[#121212] text-xs font-bold shadow-cyan-sm backdrop-blur-md transition transform hover:scale-105"
            >
              <Camera className="w-4 h-4" />
              <span>{t('profile_change_banner')}</span>
            </button>
          )}

          {/* Badges on Top Left */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 z-10">
            {vendor.isGstVerified && (
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#121212]/90 border border-emerald-500/50 text-emerald-400 text-xs font-bold backdrop-blur-md shadow-md">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t('verified_badge')} ({vendor.gstNumber || 'Active'})</span>
              </span>
            )}
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#121212]/90 border border-[#7C4DFF]/50 text-[#7C4DFF] text-xs font-bold backdrop-blur-md shadow-md">
              <Award className="w-4 h-4 text-[#7C4DFF]" />
              <span>{vendor.experienceYears}+ {t('experience_badge')}</span>
            </span>
          </div>
        </div>

        {/* Profile Details Bar */}
        <div className="px-6 sm:px-8 pb-8 pt-4 -mt-16 sm:-mt-20 relative z-20 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            {/* Avatar & Title */}
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-[#1E1E1E] bg-[#121212] shadow-2xl shrink-0 group">
                <img
                  src={vendor.avatar}
                  alt={vendor.businessName}
                  className="w-full h-full object-cover"
                />
                {isDecoratorOwner && (
                  <button
                    onClick={() => setIsImageModalOpen(true)}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-[#00E5FF]"
                    title="Change Avatar"
                  >
                    <Camera className="w-6 h-6" />
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    {vendor.businessName}
                  </h1>
                </div>
                {vendor.tagline && (
                  <p className="text-xs sm:text-sm font-medium text-[#00E5FF]">
                    {vendor.tagline}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#E0E0E0] pt-1">
                  <div className="flex items-center gap-1 bg-[#121212] px-2.5 py-0.5 rounded-lg border border-[#2E2E2E]">
                    <Star className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
                    <span className="font-extrabold text-white">{vendor.rating.toFixed(1)}</span>
                    <span className="text-[#9E9E9E]">({vendor.reviewCount} Reviews)</span>
                  </div>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{vendor.city} ({vendor.pincode})</span>
                  </span>
                  <span className="text-[#9E9E9E]">• Radius: {vendor.serviceRadiusKm} km</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/${vendor.whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-md transition transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>{t('btn_whatsapp_inquiry')}</span>
              </a>

              <a
                href={`tel:${vendor.phone}`}
                className="py-3 px-4 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#2E2E2E] text-[#E0E0E0] font-bold text-xs flex items-center gap-2 transition"
              >
                <Phone className="w-4 h-4 text-[#00E5FF]" />
                <span>{t('btn_call_now')}</span>
              </a>

              <button
                type="button"
                onClick={() => openQuoteModal(vendor)}
                className="py-3 px-5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center gap-2 shadow-indigo-sm transition transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 stroke-[2.5]" />
                <span>{t('btn_request_quote')}</span>
              </button>
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#121212] border border-[#2E2E2E] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] text-[#00E5FF] shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">
                  {t('vendor_phone')}
                </div>
                <div className="font-bold text-white mt-0.5">{vendor.phone}</div>
                <div className="text-[10px] text-[#757575]">Direct warehouse phone</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] text-emerald-400 shrink-0">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">
                  {t('vendor_whatsapp')}
                </div>
                <div className="font-bold text-white mt-0.5">+{vendor.whatsapp}</div>
                <div className="text-[10px] text-[#757575]">Instant catalog & quote</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] text-[#7C4DFF] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">
                  {t('vendor_address')}
                </div>
                <div className="font-semibold text-white mt-0.5 truncate max-w-[200px]">
                  {vendor.address}
                </div>
                {vendor.landmark && (
                  <div className="text-[10px] text-[#757575]">Landmark: {vendor.landmark}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <VendorImageManagerModal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
      />
    </>
  );
};
