'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Store, ShieldCheck, ArrowRight, Check, Zap } from 'lucide-react';

export default function VendorLoginPage() {
  const router = useRouter();
  const { loginVendor, vendors, showToast } = useApp();

  const [phone, setPhone] = useState('9849012345');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (vendorId: string) => {
    setIsLoading(true);
    loginVendor(vendorId);
    setTimeout(() => {
      router.push('/vendor/dashboard');
    }, 150);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="w-full max-w-lg bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF] shadow-cyan-sm">
            <Store className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Tent House Owner Portal</h2>
          <p className="text-xs text-[#9E9E9E]">
            Access your inventory stock manager, order dispatch board, and customer inquiries.
          </p>
        </div>

        {/* 1-Click Demo Profile Switcher */}
        <div className="space-y-2.5 p-4 rounded-2xl bg-[#121212] border border-[#00E5FF]/30">
          <div className="flex items-center justify-between text-[11px] uppercase font-black tracking-wider text-[#00E5FF]">
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
              <span>1-Click Instant Supplier Profiles:</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">Live Demo</span>
          </div>
          <div className="space-y-2 pt-1">
            {vendors.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => handleLogin(v.id)}
                disabled={isLoading}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-[#1E1E1E] hover:bg-[#252525] border border-[#2E2E2E] hover:border-[#00E5FF] text-left transition group shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={v.avatar}
                    alt={v.businessName}
                    className="w-10 h-10 rounded-lg object-cover border border-[#2E2E2E] group-hover:border-[#00E5FF]"
                  />
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#00E5FF] transition">
                      {v.businessName}
                    </div>
                    <div className="text-[10px] text-[#9E9E9E]">
                      {v.city} • {v.experienceYears}+ Yrs Experience • {v.rating}★
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-bold text-[#00E5FF] px-2.5 py-1 rounded-lg bg-[#121212] group-hover:bg-[#6200EA] group-hover:text-white transition">
                  <span>Enter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Manual Login */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLogin(vendors[0].id);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
              Registered Supplier Mobile Number
            </label>
            <div className="flex items-center rounded-xl bg-[#121212] border border-[#2E2E2E] px-3 py-2.5 focus-within:border-[#00E5FF]">
              <span className="text-xs font-bold text-[#00E5FF] mr-2">+91</span>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit phone"
                className="w-full bg-transparent text-xs text-white focus:outline-none font-semibold"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] text-white font-black text-xs shadow-indigo-sm flex items-center justify-center gap-2"
          >
            <span>{isLoading ? 'Opening Portal...' : 'Open Supplier Command Center'}</span>
            <ArrowRight className="w-4 h-4 text-[#00E5FF]" />
          </button>
        </form>

        {/* Register CTA */}
        <div className="pt-4 border-t border-[#2E2E2E] text-center space-y-2">
          <div className="text-xs text-[#9E9E9E]">New Tent House or Decorator?</div>
          <Link
            href="/vendor/register"
            className="inline-block px-4 py-2 rounded-xl bg-[#121212] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold hover:bg-[#00E5FF] hover:text-[#121212] transition"
          >
            Register Your Tent House on DecorHub →
          </Link>
        </div>
      </div>
    </div>
  );
}
