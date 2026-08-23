'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Store, ShieldCheck, CheckCircle2, ArrowRight, Zap } from 'lucide-react';

export default function VendorRegisterPage() {
  const router = useRouter();
  const { loginVendor, showToast } = useApp();

  const [businessName, setBusinessName] = useState('Balaji Grand Tent & Shamiana');
  const [ownerName, setOwnerName] = useState('Ramesh Chandra');
  const [phone, setPhone] = useState('9849012345');
  const [whatsapp, setWhatsapp] = useState('919849012345');
  const [city, setCity] = useState('Hyderabad');
  const [address, setAddress] = useState('Plot 42, Godown Road, Kukatpally Industrial Area');
  const [landmark, setLandmark] = useState('Near Metro Station');
  const [serviceRadiusKm, setServiceRadiusKm] = useState(35);
  const [gstNumber, setGstNumber] = useState('36AAAAA0000A1Z5');
  const [experienceYears, setExperienceYears] = useState(8);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    loginVendor('v-1'); // Logs in and switches to supplier portal
    showToast(`Supplier onboarding successful for ${businessName}!`, 'success');
    setTimeout(() => {
      router.push('/vendor/dashboard');
    }, 150);
  };

  return (
    <div className="py-12 bg-[#121212] min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#1E1E1E] border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF] shadow-cyan-sm">
            <Store className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-black text-white">
            Register Your Tent House & Decor Studio
          </h1>
          <p className="text-xs sm:text-sm text-[#9E9E9E]">
            Join India&apos;s fastest growing multi-vendor event marketplace. Get direct host inquiries with zero commission.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Step 1: Business Identity */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
                1. Tent House & Business Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Business / Tent House Name
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Royal Balaji Tent & Shamiana House"
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Owner / Managing Partner Name
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Ramesh Chandra Varma"
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Contact & Warehouse Location */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
                2. Contact & Physical Warehouse Location
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Phone (Direct Calls)
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98490 12345"
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    WhatsApp (For Instant Quotes)
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="919849012345"
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Primary Operational City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Chennai">Chennai</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Service Delivery Radius (km)
                  </label>
                  <input
                    type="number"
                    value={serviceRadiusKm}
                    onChange={(e) => setServiceRadiusKm(Number(e.target.value))}
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                  Warehouse Physical Street Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Plot No., Road No., Industrial Area / Godown Street..."
                  className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>
            </div>

            {/* Step 3: Experience & GST */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
                3. Experience & Verification
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    Years of Event Industry Experience
                  </label>
                  <input
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(Number(e.target.value))}
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                    GST Number (Optional for Verified Badge)
                  </label>
                  <input
                    type="text"
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                    placeholder="36AAAAA0000A1Z5"
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  />
                </div>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] text-white font-black text-sm shadow-indigo-md flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#00E5FF]" />
                <span>{isLoading ? 'Onboarding Supplier...' : 'Complete Supplier Onboarding & Open Dashboard'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
