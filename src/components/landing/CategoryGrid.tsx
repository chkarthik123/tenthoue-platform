'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { INITIAL_CATEGORIES } from '@/data/mockData';
import {
  Tent,
  Flower2,
  Sparkles,
  Armchair,
  Volume2,
  UtensilsCrossed,
  ArrowUpRight,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ReactNode> = {
  Tent: <Tent className="w-5 h-5 text-[#00E5FF]" />,
  Flower2: <Flower2 className="w-5 h-5 text-[#7C4DFF]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#00E5FF]" />,
  Armchair: <Armchair className="w-5 h-5 text-[#7C4DFF]" />,
  Volume2: <Volume2 className="w-5 h-5 text-[#00E5FF]" />,
  UtensilsCrossed: <UtensilsCrossed className="w-5 h-5 text-[#7C4DFF]" />,
};

export const CategoryGrid: React.FC = () => {
  const { t } = useApp();

  const getCategoryTitle = (slug: string, fallback: string) => {
    switch (slug) {
      case 'tents-shamianas':
        return t('cat_tents');
      case 'flower-mandap':
        return t('cat_flowers');
      case 'stage-lighting':
        return t('cat_stage_lights');
      case 'seating-dining':
        return t('cat_seating');
      case 'sound-dj':
        return t('cat_sound_dj');
      case 'buffet-catering':
        return t('cat_catering_setup');
      default:
        return fallback;
    }
  };

  return (
    <section id="categories" className="py-16 bg-[#121212] border-b border-[#252525]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-black uppercase tracking-widest mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Rental Inventory Modules</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Explore Event Infrastructure
            </h2>
          </div>
          <Link
            href="/vendors"
            className="inline-flex items-center gap-1.5 text-[#00E5FF] hover:text-white font-bold text-xs group"
          >
            <span>View All Suppliers & Catalog</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_CATEGORIES.map((cat) => {
            const title = getCategoryTitle(cat.slug, cat.name);
            return (
              <Link
                key={cat.id}
                href={`/vendors?cat=${cat.slug}`}
                className="group relative h-64 rounded-2xl overflow-hidden border border-[#2E2E2E] bg-[#1E1E1E] shadow-lg hover:shadow-cyan-md hover:border-[#00E5FF] transition-all duration-300 flex flex-col justify-end p-6"
              >
                {/* Background Image with Overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-transparent group-hover:from-[#121212] group-hover:via-[#121212]/85 transition-all" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <div className="p-2.5 rounded-xl bg-[#121212]/90 border border-[#2E2E2E] group-hover:border-[#00E5FF]/40 backdrop-blur-md">
                    {ICON_MAP[cat.icon] || <Tent className="w-5 h-5 text-[#00E5FF]" />}
                  </div>
                </div>

                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-[#121212]/90 border border-[#2E2E2E] text-[#00E5FF] text-[11px] font-bold backdrop-blur-md">
                    {cat.itemCount}+ Items
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10 space-y-1.5">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#00E5FF] transition flex items-center justify-between">
                    <span>{title}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#00E5FF] opacity-0 group-hover:opacity-100 transition transform -translate-x-2 group-hover:translate-x-0" />
                  </h3>
                  <p className="text-xs text-[#BDBDBD] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
