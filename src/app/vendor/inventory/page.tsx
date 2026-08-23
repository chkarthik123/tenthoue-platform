'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { VendorDashboardHeader } from '@/components/dashboard/VendorDashboardHeader';
import { InventoryManager } from '@/components/dashboard/InventoryManager';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function VendorInventoryPage() {
  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/vendor/dashboard"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-gold-300 font-semibold transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      <VendorDashboardHeader />
      <InventoryManager />
    </div>
  );
}
