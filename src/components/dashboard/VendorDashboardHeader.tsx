'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { VendorImageManagerModal } from '@/components/vendor/VendorImageManagerModal';
import {
  Camera,
  ExternalLink,
  ShieldCheck,
  Star,
  MapPin,
  Sparkles,
  Zap,
} from 'lucide-react';

export const VendorDashboardHeader: React.FC = () => {
  const { currentVendor, t } = useApp();
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  if (!currentVendor) return null;

  return (
    <>
      <div className="relative rounded-3xl overflow-hidden bg-[#1E1E1E] border border-[#2E2E2E] p-6 sm:p-8 shadow-2xl mb-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#6200EA]/20 via-[#00E5FF]/10 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left: Avatar & Info */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#00E5FF] bg-[#121212] shrink-0 group">
              <img
                src={currentVendor.avatar}
                alt={currentVendor.businessName}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setIsImageModalOpen(true)}
                className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-[#00E5FF]"
                title="Change Avatar"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-white">
                  {currentVendor.businessName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>ONLINE & DISPATCH READY</span>
                </span>
              </div>

              <p className="text-xs text-[#00E5FF] font-medium">
                {currentVendor.tagline || 'Leading Tent House Supplier & Decor Studio'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#9E9E9E] pt-1">
                <span className="flex items-center gap-1 text-[#E0E0E0]">
                  <MapPin className="w-3.5 h-3.5 text-[#00E5FF]" />
                  <span>{currentVendor.city} ({currentVendor.pincode})</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
                  <span className="font-bold text-white">{currentVendor.rating.toFixed(1)}</span>
                  <span>({currentVendor.reviewCount} Reviews)</span>
                </span>
                <span>•</span>
                <span className="text-[#7C4DFF] font-bold">
                  {currentVendor.experienceYears}+ Yrs Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right: Quick Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsImageModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold flex items-center gap-2 shadow-cyan-sm transition"
            >
              <Camera className="w-4 h-4" />
              <span>{t('profile_change_banner')}</span>
            </button>

            <Link
              href={`/vendors/${currentVendor.id}`}
              className="px-4 py-2.5 rounded-xl bg-[#6200EA] hover:bg-[#7C4DFF] text-white text-xs font-bold flex items-center gap-2 shadow-indigo-sm transition"
            >
              <span>{t('dash_btn_view_live_profile')}</span>
              <ExternalLink className="w-4 h-4 text-[#00E5FF]" />
            </Link>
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
