'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  Inbox,
  CalendarCheck,
  Coins,
  Truck,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';

export const MetricCards: React.FC = () => {
  const { currentVendor, bookings, inventory, t } = useApp();

  if (!currentVendor) return null;

  const vendorBookings = bookings.filter((b) => b.vendorId === currentVendor.id);
  const pendingCount = vendorBookings.filter(
    (b) => b.status === 'INQUIRY_PENDING' || b.status === 'QUOTE_SENT'
  ).length;
  const confirmedCount = vendorBookings.filter(
    (b) => b.status === 'CONFIRMED' || b.status === 'SETUP_IN_PROGRESS'
  ).length;

  const totalRevenue = vendorBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  const vendorInventory = inventory.filter((item) => item.vendorId === currentVendor.id);
  const totalStockCount = vendorInventory.reduce((sum, i) => sum + i.totalStock, 0);
  const availableStockCount = vendorInventory.reduce((sum, i) => sum + i.availableStock, 0);
  const deployedStock = Math.max(0, totalStockCount - availableStockCount);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
      {/* Metric 1: Pending Inquiries */}
      <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
            {t('metric_pending_inquiries')}
          </span>
          <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-[#00E5FF]">
            <Inbox className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl font-black text-white font-mono">{pendingCount}</div>
          <div className="flex items-center gap-1 text-[11px] text-amber-400 font-semibold mt-1">
            <span>Action needed within 2 hrs</span>
          </div>
        </div>
      </div>

      {/* Metric 2: Confirmed Bookings */}
      <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
            {t('metric_confirmed_bookings')}
          </span>
          <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-emerald-400">
            <CalendarCheck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl font-black text-white font-mono">{confirmedCount}</div>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold mt-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Locking warehouse stock</span>
          </div>
        </div>
      </div>

      {/* Metric 3: Pipeline Revenue */}
      <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
            {t('metric_monthly_revenue')}
          </span>
          <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-[#7C4DFF]">
            <Coins className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl font-black text-[#00E5FF] font-mono">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-[#9E9E9E] mt-1 font-medium">
            Direct host bookings & quotes
          </div>
        </div>
      </div>

      {/* Metric 4: Inventory Deployed on Field */}
      <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
            {t('metric_inventory_deployed')}
          </span>
          <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-[#00E5FF]">
            <Truck className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-4">
          <div className="text-3xl font-black text-white font-mono">
            {deployedStock} <span className="text-xs text-[#9E9E9E] font-normal">/ {totalStockCount} Units</span>
          </div>
          <div className="text-[11px] text-[#00E5FF] mt-1 font-semibold">
            {availableStockCount} Units ready in warehouse
          </div>
        </div>
      </div>
    </div>
  );
};
