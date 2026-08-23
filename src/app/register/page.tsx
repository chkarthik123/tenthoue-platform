'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { Tent, Phone, User, Mail, MapPin, CheckCircle2, ArrowRight, Zap } from 'lucide-react';

export default function CustomerRegisterPage() {
  const router = useRouter();
  const { loginCustomer, showToast } = useApp();
  const [name, setName] = useState('Priya Varma');
  const [phone, setPhone] = useState('9848099887');
  const [email, setEmail] = useState('priya.varma@gmail.com');
  const [city, setCity] = useState('Hyderabad');
  const [pincode, setPincode] = useState('500081');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    loginCustomer(phone, name);
    setTimeout(() => {
      router.push('/');
    }, 150);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-[#121212]">
      <div className="w-full max-w-md bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center mx-auto text-[#00E5FF] shadow-cyan-sm">
            <Tent className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black text-white">Create Event Host Account</h1>
          <p className="text-xs text-[#9E9E9E]">
            Find the best local tent houses, floral mandap artists, and stage decorators
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#00E5FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
              Mobile Number (for WhatsApp Quotes)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#00E5FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#7C4DFF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#E0E0E0] mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#E0E0E0] mb-1">Pincode</label>
              <input
                type="text"
                required
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] text-white font-black text-xs shadow-indigo-sm transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-[#00E5FF]" />
            <span>{isLoading ? 'Creating Account...' : 'Create Account & Start Exploring'}</span>
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-[#9E9E9E]">
          Already have an account?{' '}
          <Link href="/login" className="text-[#00E5FF] font-bold underline">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}
