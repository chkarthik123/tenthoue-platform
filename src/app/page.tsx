'use client';

import React from 'react';
import { HeroSearch } from '@/components/landing/HeroSearch';
import { CategoryGrid } from '@/components/landing/CategoryGrid';
import { FeaturedVendors } from '@/components/landing/FeaturedVendors';
import { CuratedPackages } from '@/components/landing/CuratedPackages';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Award,
  Clock,
  ArrowRight,
  PhoneCall,
  Store,
} from 'lucide-react';

export default function HomePage() {
  const { t, setRole } = useApp();

  return (
    <div className="w-full">
      {/* 1. Hero with Dynamic Multi-Field Search & GPS */}
      <HeroSearch />

      {/* 2. Category Grid */}
      <CategoryGrid />

      {/* 3. Featured Verified Vendors */}
      <FeaturedVendors />

      {/* 4. Curated All-Inclusive Theme Packages */}
      <CuratedPackages />

      {/* 5. How It Works */}
      <HowItWorks />

      {/* 6. Dual Portal Banner for Tent House Owners & Decorators */}
      <section className="py-16 bg-gradient-to-r from-gold-950/80 via-slate-900 to-amber-950/80 border-b border-gold-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-slate-950/90 border-2 border-gold-500/40 p-8 sm:p-12 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-bold">
                <Store className="w-3.5 h-3.5 text-gold-400" />
                <span>For Tent House Owners, Fabricators & Light Technicians</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Own a Tent House or Stage Decor Business? Grow With DecorHub
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                List your rental inventory, manage real-time event pipeline bookings, send official itemized quotations, and reach verified event hosts in your city with 0% middleman cut.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                href="/vendor/register"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-gold-400 to-amber-500 hover:from-gold-300 hover:to-amber-400 text-slate-950 font-black text-xs text-center shadow-gold-md transition transform hover:-translate-y-0.5"
              >
                {t('nav_register_vendor')}
              </Link>
              <button
                type="button"
                onClick={() => setRole('VENDOR_OWNER')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-900 border border-gold-500/40 text-gold-300 hover:bg-slate-800 font-bold text-xs text-center transition"
              >
                Open Decorator Demo Portal →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
