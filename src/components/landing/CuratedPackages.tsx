'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { Package } from '@/types';
import {
  Sparkles,
  Clock,
  Users,
  CheckCircle2,
  Calendar,
  Zap,
} from 'lucide-react';

export const CuratedPackages: React.FC = () => {
  const { packages, vendors, openQuoteModal, t } = useApp();

  return (
    <section id="packages" className="py-16 bg-[#121212] border-b border-[#252525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1E1E1E] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-black tracking-wide shadow-cyan-sm">
            <Zap className="w-3.5 h-3.5 fill-[#00E5FF] text-[#00E5FF]" />
            <span>Ready-to-Deploy Theme Bundles</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Curated All-Inclusive Event Packages
          </h2>
          <p className="text-xs sm:text-sm text-[#E0E0E0]">
            Pre-costed setups bundled with tents, stage lighting, floral artistry, and luxury seating.
          </p>
        </div>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => {
            const vendor = vendors.find((v) => v.id === pkg.vendorId) || vendors[0];
            return (
              <div
                key={pkg.id}
                className="group rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF] shadow-lg hover:shadow-cyan-md transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Image */}
                  <div className="relative h-52 w-full overflow-hidden bg-[#121212]">
                    <img
                      src={pkg.images[0]}
                      alt={pkg.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent" />
                    
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-full bg-[#00E5FF] text-[#121212] text-xs font-black shadow-md">
                        ₹{pkg.price.toLocaleString('en-IN')} All-In
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-semibold text-[#E0E0E0] backdrop-blur-md bg-[#121212]/80 p-2 rounded-xl border border-[#2E2E2E]">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <span>{pkg.setupTimeHours} Hrs Setup</span>
                      </span>
                      {pkg.guestCapacity && (
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-[#7C4DFF]" />
                          <span>Up to {pkg.guestCapacity} Guests</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="text-[11px] font-black text-[#00E5FF] uppercase tracking-wider mb-1">
                        By {vendor.businessName}
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-[#00E5FF] transition">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-[#9E9E9E] mt-1 line-clamp-2 leading-relaxed">
                        {pkg.description}
                      </p>
                    </div>

                    {/* What's Included */}
                    <div className="space-y-2 pt-2 border-t border-[#2E2E2E]">
                      <div className="text-[11px] font-bold uppercase text-[#E0E0E0] tracking-wider">
                        Package Inclusions:
                      </div>
                      <ul className="space-y-1.5">
                        {pkg.includesItems.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-[#E0E0E0]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] shrink-0 mt-0.5" />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer Button */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => openQuoteModal(vendor)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs flex items-center justify-center gap-2 shadow-indigo-sm transition transform hover:-translate-y-0.5"
                  >
                    <Calendar className="w-4 h-4 stroke-[2.5]" />
                    <span>Book Package & Inquire Dates</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
