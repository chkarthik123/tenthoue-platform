'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  Search,
  FileSpreadsheet,
  Truck,
  Sparkles,
  ArrowRight,
  Zap,
} from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const { t } = useApp();

  const steps = [
    {
      number: '01',
      icon: <Search className="w-6 h-6 text-[#00E5FF]" />,
      title: 'Discover Local Suppliers',
      description:
        'Search verified tent houses, floral mandap artists, and stage technicians near your venue by city, pincode, or GPS location.',
    },
    {
      number: '02',
      icon: <FileSpreadsheet className="w-6 h-6 text-[#7C4DFF]" />,
      title: 'Get Itemized Quotation',
      description:
        'Select rental items or theme packages. Receive a 100% transparent quotation detailing gear rental, transport, and crew labor.',
    },
    {
      number: '03',
      icon: <Truck className="w-6 h-6 text-[#00E5FF]" />,
      title: 'Warehouse Dispatch & Setup',
      description:
        'Suppliers pack the equipment from their warehouse and dispatch the setup crew to your venue well ahead of the event Muhurtham.',
    },
    {
      number: '04',
      icon: <Sparkles className="w-6 h-6 text-[#7C4DFF]" />,
      title: 'Celebrate Stress-Free',
      description:
        'Enjoy your grand wedding or celebration with breathtaking decor ambiance. Post-event gear retrieval is handled completely by the vendor.',
    },
  ];

  return (
    <section className="py-16 bg-[#121212] border-b border-[#252525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="text-[#00E5FF] text-xs font-black uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
            <span>Seamless Marketplace Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            How DecorHub Works
          </h2>
          <p className="text-xs sm:text-sm text-[#9E9E9E]">
            Booking event infrastructure is now as simple as ordering online with direct local supplier trust.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((s, idx) => (
            <div
              key={s.number}
              className="relative p-6 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/50 shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#2E2E2E] flex items-center justify-center shadow-inner">
                    {s.icon}
                  </div>
                  <span className="text-3xl font-black text-[#2E2E2E] font-mono">
                    {s.number}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white">{s.title}</h3>
                  <p className="text-xs text-[#9E9E9E] leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-[#00E5FF]/40">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
