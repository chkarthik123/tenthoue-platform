'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { LocationModal } from '@/components/ui/LocationModal';
import {
  Tent,
  Sparkles,
  MapPin,
  User,
  LayoutDashboard,
  Store,
  Menu,
  X,
  CalendarCheck2,
  Layers,
  ArrowRightLeft,
  Zap,
  Coins,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { role, setRole, t, customerLocation } = useApp();
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isVendor = role === 'VENDOR_OWNER';

  const toggleRole = () => {
    if (isVendor) {
      setRole('CUSTOMER');
      router.push('/');
    } else {
      setRole('VENDOR_OWNER');
      router.push('/vendor/dashboard');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#252525] bg-[#121212]/95 backdrop-blur-2xl transition-all">
        {/* Top Status & Quick Switch Strip */}
        <div className="w-full bg-[#181818] border-b border-[#252525] px-4 py-1.5 text-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Left: Location Chip */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsLocationModalOpen(true)}
                className="flex items-center gap-1.5 text-[#E0E0E0] hover:text-[#00E5FF] transition text-[11px] font-medium group"
              >
                <MapPin className="w-3.5 h-3.5 text-[#00E5FF] group-hover:scale-110 transition-transform" />
                <span>
                  {customerLocation.city} ({customerLocation.pincode})
                </span>
                <span className="text-[#00E5FF] text-[10px] uppercase font-bold tracking-wider ml-1 underline">
                  Change
                </span>
              </button>
            </div>

            {/* Right: Dual Role Switcher & Language Selector */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 bg-[#121212] border border-[#2E2E2E] rounded-full px-3 py-1 shadow-inner">
                <span className="text-[10px] text-[#9E9E9E] font-bold uppercase tracking-wider">
                  Mode:
                </span>
                <span
                  className={`text-[11px] font-extrabold flex items-center gap-1 ${
                    isVendor ? 'text-[#00E5FF]' : 'text-[#7C4DFF]'
                  }`}
                >
                  <Zap className="w-3 h-3 fill-current" />
                  <span>{isVendor ? 'Decorator / Supplier' : 'Host / Customer'}</span>
                </span>
                <button
                  type="button"
                  onClick={toggleRole}
                  className="flex items-center gap-1 ml-1 px-2.5 py-0.5 rounded-full bg-[#6200EA] hover:bg-[#7C4DFF] text-white font-bold text-[10px] transition shadow-indigo-sm hover:scale-105"
                  title="Switch Role"
                >
                  <ArrowRightLeft className="w-2.5 h-2.5" />
                  <span>{isVendor ? 'Customer View' : 'Decorator Portal'}</span>
                </button>
              </div>

              {/* Language Selector */}
              <LanguageSelector variant="navbar" />
            </div>
          </div>
        </div>

        {/* Main Navbar Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] via-[#6200EA] to-[#370084] p-0.5 shadow-indigo-sm group-hover:shadow-cyan-md transition-all duration-300">
                <div className="w-full h-full bg-[#121212] rounded-[10px] flex items-center justify-center">
                  <Tent className="w-5 h-5 text-[#00E5FF] group-hover:rotate-6 transition-transform" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-white via-[#E0E0E0] to-[#00E5FF] bg-clip-text text-transparent">
                    {t('brand_name')}
                  </span>
                  <span className="px-1.5 py-0.2 text-[9px] font-black uppercase tracking-wider rounded bg-[#6200EA]/30 text-[#00E5FF] border border-[#00E5FF]/30">
                    Pro
                  </span>
                </div>
                <p className="text-[10px] text-[#9E9E9E] font-medium hidden sm:block">
                  {t('brand_tagline')}
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {!isVendor ? (
                <>
                  <Link
                    href="/vendors"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                      pathname === '/vendors'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    {t('nav_find_vendors')}
                  </Link>
                  <Link
                    href="/#categories"
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#E0E0E0] hover:text-[#00E5FF] hover:bg-[#1E1E1E] transition"
                  >
                    {t('nav_categories')}
                  </Link>
                  <Link
                    href="/#packages"
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-[#E0E0E0] hover:text-[#00E5FF] hover:bg-[#1E1E1E] transition"
                  >
                    {t('nav_packages')}
                  </Link>
                  <Link
                    href="/customer/bookings"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      pathname === '/customer/bookings'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <CalendarCheck2 className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{t('nav_my_bookings')}</span>
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/vendor/dashboard"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      pathname === '/vendor/dashboard'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <LayoutDashboard className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    href="/vendor/pipeline"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      pathname === '/vendor/pipeline'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{t('dash_tab_pipeline')}</span>
                  </Link>
                  <Link
                    href="/vendor/inventory"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      pathname === '/vendor/inventory'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>{t('dash_tab_inventory')}</span>
                  </Link>
                  <Link
                    href="/vendor/transactions"
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                      pathname === '/vendor/transactions'
                        ? 'text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30'
                        : 'text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E]'
                    }`}
                  >
                    <Coins className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>Financials</span>
                  </Link>
                </>
              )}
            </nav>

            {/* Right Action CTA Buttons */}
            <div className="flex items-center gap-2.5">
              {!isVendor ? (
                <>
                  <Link
                    href="/vendor/register"
                    className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#00E5FF] bg-[#00E5FF]/10 border border-[#00E5FF]/30 hover:bg-[#00E5FF]/20 hover:border-[#00E5FF] transition"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{t('nav_register_vendor')}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={toggleRole}
                    className="inline-flex lg:hidden items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#6200EA] text-white text-xs font-bold"
                  >
                    <ArrowRightLeft className="w-3 h-3" />
                    <span>Decorator</span>
                  </button>

                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] shadow-indigo-sm transition transform hover:-translate-y-0.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>{t('nav_login')}</span>
                  </Link>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={toggleRole}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#121212] bg-[#00E5FF] hover:bg-[#18FFFF] shadow-cyan-sm transition"
                  >
                    <ArrowRightLeft className="w-3.5 h-3.5" />
                    <span>Customer View</span>
                  </button>

                  <Link
                    href="/vendor/login"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-[#E0E0E0] bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/50 transition"
                  >
                    <User className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>Owner Portal</span>
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl text-[#E0E0E0] hover:text-white hover:bg-[#1E1E1E] lg:hidden border border-[#2E2E2E]"
                aria-label="Toggle Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5 text-[#00E5FF]" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-[#252525] bg-[#121212] px-4 py-4 space-y-3 animate-in fade-in">
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#181818] border border-[#2E2E2E]">
              <div>
                <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">Active Mode:</div>
                <div className="text-xs font-bold text-[#00E5FF]">
                  {isVendor ? '🎪 Decorator / Supplier Portal' : '🎉 Host / Customer Interface'}
                </div>
              </div>
              <button
                onClick={() => {
                  toggleRole();
                  setIsMobileMenuOpen(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#6200EA] text-white font-bold text-xs"
              >
                Switch
              </button>
            </div>

            <div className="flex flex-col space-y-1">
              {!isVendor ? (
                <>
                  <Link
                    href="/vendors"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E]"
                  >
                    {t('nav_find_vendors')}
                  </Link>
                  <Link
                    href="/#categories"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E]"
                  >
                    {t('nav_categories')}
                  </Link>
                  <Link
                    href="/#packages"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E]"
                  >
                    {t('nav_packages')}
                  </Link>
                  <Link
                    href="/customer/bookings"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E] flex items-center justify-between"
                  >
                    <span>{t('nav_my_bookings')}</span>
                    <CalendarCheck2 className="w-4 h-4 text-[#00E5FF]" />
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href="/vendor/dashboard"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E] flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#00E5FF]" />
                    <span>Dashboard Overview</span>
                  </Link>
                  <Link
                    href="/vendor/pipeline"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E] flex items-center gap-2"
                  >
                    <Layers className="w-4 h-4 text-[#00E5FF]" />
                    <span>{t('dash_tab_pipeline')}</span>
                  </Link>
                  <Link
                    href="/vendor/inventory"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E] flex items-center gap-2"
                  >
                    <Store className="w-4 h-4 text-[#00E5FF]" />
                    <span>{t('dash_tab_inventory')}</span>
                  </Link>
                  <Link
                    href="/vendor/transactions"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-semibold text-[#E0E0E0] hover:bg-[#1E1E1E] flex items-center gap-2"
                  >
                    <Coins className="w-4 h-4 text-[#00E5FF]" />
                    <span>Financials & Payouts</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />
    </>
  );
};
