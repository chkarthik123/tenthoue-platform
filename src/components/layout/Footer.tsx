'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import {
  Tent,
  Sparkles,
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  ShieldCheck,
  Clock,
  Coins,
  ArrowRight,
  Zap,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, setCustomerLocation, customerLocation } = useApp();

  const cities = [
    { name: 'Hyderabad', pincode: '500081' },
    { name: 'Delhi NCR', pincode: '110001' },
    { name: 'Mumbai', pincode: '400001' },
    { name: 'Jaipur', pincode: '302001' },
    { name: 'Bengaluru', pincode: '560001' },
    { name: 'Chennai', pincode: '600001' },
    { name: 'Pune', pincode: '411001' },
    { name: 'Ahmedabad', pincode: '380001' },
    { name: 'Kolkata', pincode: '700001' },
  ];

  return (
    <footer className="w-full bg-[#121212] border-t border-[#252525] text-[#9E9E9E] text-xs">
      {/* Value Trust Strip */}
      <div className="border-b border-[#252525] bg-[#181818] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E]">
            <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#00E5FF]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Verified Suppliers</h4>
              <p className="text-[11px] text-[#BDBDBD] mt-0.5">
                Physical warehouse audits & GST verified gear inventory.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E]">
            <div className="w-10 h-10 rounded-xl bg-[#6200EA]/15 border border-[#6200EA]/40 flex items-center justify-center shrink-0">
              <Coins className="w-5 h-5 text-[#7C4DFF]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Direct Warehouse Rates</h4>
              <p className="text-[11px] text-[#BDBDBD] mt-0.5">
                Zero middleman commissions. Transparent itemized breakdown.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E]">
            <div className="w-10 h-10 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/30 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-[#00E5FF]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">On-Time Setup Guarantee</h4>
              <p className="text-[11px] text-[#BDBDBD] mt-0.5">
                Pre-event crew dispatch and live venue location navigation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6200EA] to-[#00E5FF] flex items-center justify-center text-white shadow-indigo-sm">
                <Tent className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black bg-gradient-to-r from-white via-[#E0E0E0] to-[#00E5FF] bg-clip-text text-transparent">
                {t('brand_name')}
              </span>
            </div>
            <p className="text-[#9E9E9E] text-xs leading-relaxed max-w-sm">
              Next-generation multi-vendor event infrastructure platform connecting wedding planners, families, and corporate organizers with local tent houses, shamiana fabricators, and stage decor artists.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-[#E0E0E0] text-xs">
                <Phone className="w-4 h-4 text-[#00E5FF] shrink-0" />
                <span>Helpline: +91 98490 12345 (24x7 Event Support)</span>
              </div>
              <div className="flex items-center gap-2 text-[#E0E0E0] text-xs">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>WhatsApp: +91 98490 12345 (Instant Quote Desk)</span>
              </div>
              <div className="flex items-center gap-2 text-[#E0E0E0] text-xs">
                <Mail className="w-4 h-4 text-[#7C4DFF] shrink-0" />
                <span>support@decorhub.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#00E5FF] mb-3">
              Rental Categories
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/vendors?cat=tents-shamianas" className="hover:text-[#00E5FF] transition">
                  {t('cat_tents')}
                </Link>
              </li>
              <li>
                <Link href="/vendors?cat=flower-mandap" className="hover:text-[#00E5FF] transition">
                  {t('cat_flowers')}
                </Link>
              </li>
              <li>
                <Link href="/vendors?cat=stage-lighting" className="hover:text-[#00E5FF] transition">
                  {t('cat_stage_lights')}
                </Link>
              </li>
              <li>
                <Link href="/vendors?cat=seating-dining" className="hover:text-[#00E5FF] transition">
                  {t('cat_seating')}
                </Link>
              </li>
              <li>
                <Link href="/vendors?cat=sound-dj" className="hover:text-[#00E5FF] transition">
                  {t('cat_sound_dj')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Cities */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#00E5FF] mb-3">
              Event Hub Cities
            </h4>
            <ul className="space-y-2">
              {cities.slice(0, 6).map((c) => (
                <li key={c.name}>
                  <button
                    onClick={() => {
                      setCustomerLocation({
                        ...customerLocation,
                        city: c.name,
                        pincode: c.pincode,
                      });
                    }}
                    className="hover:text-[#00E5FF] transition text-left flex items-center gap-1.5"
                  >
                    <MapPin className="w-3 h-3 text-[#00E5FF]/70" />
                    <span>
                      {c.name} ({c.pincode})
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: For Decorators */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#7C4DFF] mb-3">
              For Tent House Owners
            </h4>
            <ul className="space-y-2 mb-4">
              <li>
                <Link href="/vendor/register" className="text-[#00E5FF] hover:underline font-bold flex items-center gap-1">
                  <span>{t('nav_register_vendor')}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link href="/vendor/login" className="hover:text-[#00E5FF] transition">
                  Decorator Login
                </Link>
              </li>
              <li>
                <Link href="/vendor/dashboard" className="hover:text-[#00E5FF] transition">
                  Order Pipeline & Inventory
                </Link>
              </li>
            </ul>

            <div className="pt-2">
              <div className="text-[10px] text-[#9E9E9E] font-semibold mb-1.5 uppercase tracking-wider">
                Language / भाषा:
              </div>
              <LanguageSelector variant="footer" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#252525] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#757575]">
          <p>{t('footer_rights')}</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-[#E0E0E0] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#E0E0E0] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#E0E0E0] cursor-pointer">Supplier Code of Conduct</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
