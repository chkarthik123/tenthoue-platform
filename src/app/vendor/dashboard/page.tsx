'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { VendorDashboardHeader } from '@/components/dashboard/VendorDashboardHeader';
import { MetricCards } from '@/components/dashboard/MetricCards';
import { PipelineKanban } from '@/components/dashboard/PipelineKanban';
import { InventoryManager } from '@/components/dashboard/InventoryManager';
import Link from 'next/link';
import { Layers, Store, Camera, Sparkles } from 'lucide-react';

export default function VendorDashboardPage() {
  const { activeVendor, t } = useApp();

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* 1. Header Banner & Actions */}
      <VendorDashboardHeader />

      {/* 2. Key Business Metrics */}
      <MetricCards />

      {/* 3. Live Order Pipeline Board */}
      <div className="space-y-4">
        <PipelineKanban />
      </div>

      {/* 4. Warehouse Inventory Manager */}
      <div className="pt-6 border-t border-slate-900">
        <InventoryManager />
      </div>
    </div>
  );
}
