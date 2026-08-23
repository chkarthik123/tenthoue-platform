'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Phone, ShieldCheck, ArrowRight, Tent, CheckCircle2, Sparkles, User, Zap } from 'lucide-react';

export default function CustomerLoginPage() {
  const router = useRouter();
  const { loginCustomer, showToast } = useApp();
  const [phone, setPhone] = useState('9849012345');
  const [name, setName] = useState('Priya Varma');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Fast 1-Click Demo Login
  const handleQuickDemoLogin = () => {
    setIsLoading(true);
    loginCustomer('9848099887', 'Priya & Rohan Varma');
    setTimeout(() => {
      router.push('/');
    }, 150);
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.trim().length < 10) {
      showToast('Please enter a valid 10-digit mobile number', 'error');
      return;
    }
    setOtpSent(true);
    setOtp('1234'); // Pre-fill demo OTP for effortless login
    showToast(`Verification code sent to +91 ${phone}! (Code: 1234)`, 'info');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    loginCustomer(phone, name || 'Event Host');
    setTimeout(() => {
      router.push('/');
    }, 150);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#121212]">
      <div className="w-full max-w-md bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF] shadow-cyan-sm">
            <Tent className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-white">Event Host / Customer Login</h2>
          <p className="text-xs text-[#9E9E9E]">
            Track your rental quotations, shamiana setups, and bookings with fast OTP login.
          </p>
        </div>

        {/* 1-Click Instant Demo Login Banner */}
        <div className="p-4 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-[#00E5FF]">
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
              <span>Instant 1-Tap Host Access</span>
            </span>
            <span className="text-[10px] text-emerald-400 font-bold">No OTP Required</span>
          </div>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            disabled={isLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs shadow-indigo-sm flex items-center justify-center gap-2 transition transform hover:-translate-y-0.5"
          >
            <User className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>Login as Demo Host (Priya Varma)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#2E2E2E] w-full" />
          <span className="bg-[#1E1E1E] px-3 text-[10px] text-[#757575] uppercase font-bold tracking-widest absolute">
            Or Login With Mobile Number
          </span>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                Host Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white placeholder-[#757575] focus:outline-none focus:border-[#00E5FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                Mobile Number
              </label>
              <div className="flex items-center rounded-xl bg-[#121212] border border-[#2E2E2E] px-3 py-2.5 focus-within:border-[#00E5FF]">
                <span className="text-xs font-bold text-[#00E5FF] mr-2">+91</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full bg-transparent text-xs text-white placeholder-[#757575] focus:outline-none font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#00E5FF]/40 text-[#00E5FF] font-black text-xs shadow-cyan-sm flex items-center justify-center gap-2 transition"
            >
              <span>Get Verification OTP (1234)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-[#E0E0E0]">Enter 4-Digit OTP</label>
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="text-[11px] text-[#00E5FF] hover:underline"
                >
                  Change Number
                </button>
              </div>
              <input
                type="text"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 1234"
                className="w-full bg-[#121212] border border-[#00E5FF] rounded-xl px-4 py-3 text-center text-xl font-black tracking-widest text-[#00E5FF] focus:outline-none shadow-cyan-sm"
              />
              <div className="text-[10px] text-emerald-400 text-center mt-1">
                ✓ Demo OTP is pre-filled as 1234
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] text-white font-black text-xs shadow-indigo-sm flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#00E5FF]" />
              <span>{isLoading ? 'Signing In...' : 'Verify & Continue'}</span>
            </button>
          </form>
        )}

        {/* Decorator Portal Switch */}
        <div className="pt-4 border-t border-[#2E2E2E] text-center space-y-2">
          <div className="text-xs text-[#9E9E9E]">Are you a tent house owner or decorator?</div>
          <Link
            href="/vendor/login"
            className="inline-block px-4 py-2 rounded-xl bg-[#121212] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold hover:bg-[#00E5FF] hover:text-[#121212] transition"
          >
            Switch to Tent House Owner Login →
          </Link>
        </div>
      </div>
    </div>
  );
}
