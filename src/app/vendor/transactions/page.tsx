'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { VendorDashboardHeader } from '@/components/dashboard/VendorDashboardHeader';
import {
  Coins,
  Receipt,
  Building2,
  Smartphone,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  TrendingUp,
  Download,
  Plus,
  Zap,
} from 'lucide-react';

export default function VendorTransactionsPage() {
  const { currentVendor, bookings, transactions, openInvoiceModal, processPayment, showToast, t } =
    useApp();

  const [isCashModalOpen, setIsCashModalOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(bookings[0]?.id || '');
  const [cashAmount, setCashAmount] = useState(15000);

  if (!currentVendor) return null;

  const vendorBookings = bookings.filter((b) => b.vendorId === currentVendor.id);
  const vendorTransactions = transactions.filter((t) => t.vendorId === currentVendor.id);

  const totalGrossEarnings = vendorBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);
  const totalCollectedInBank = vendorBookings.reduce((sum, b) => sum + (b.advancePaid || 0), 0);
  const totalPendingBalance = Math.max(0, totalGrossEarnings - totalCollectedInBank);
  const totalGstCollected = Math.round(totalCollectedInBank * 0.18);

  const handleRecordCash = (e: React.FormEvent) => {
    e.preventDefault();
    processPayment({
      bookingId: selectedBookingId,
      amount: Number(cashAmount),
      paymentType: 'FINAL_BALANCE',
      paymentMethod: 'CASH_ON_SETUP',
    });
    setIsCashModalOpen(false);
    showToast('Offline cash payment recorded successfully!', 'success');
  };

  return (
    <div className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 bg-[#121212] min-h-screen">
      {/* Header */}
      <VendorDashboardHeader />

      {/* Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Earned */}
        <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
              Total Gross Bookings
            </span>
            <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-[#00E5FF]">
              <Coins className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-white font-mono">
              ₹{totalGrossEarnings.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-[#00E5FF] font-semibold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{vendorBookings.length} Total Events Booked</span>
            </div>
          </div>
        </div>

        {/* Collected in Escrow / Bank */}
        <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
              Collected & Escrowed
            </span>
            <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-emerald-400 font-mono">
              ₹{totalCollectedInBank.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold mt-1">
              Direct Bank Settlement Ready
            </div>
          </div>
        </div>

        {/* Pending Host Balance */}
        <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
              Pending Host Balances
            </span>
            <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-amber-400">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-amber-300 font-mono">
              ₹{totalPendingBalance.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-amber-400 font-semibold mt-1">
              Due upon setup completion on-site
            </div>
          </div>
        </div>

        {/* GST Invoicing */}
        <div className="p-5 rounded-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 shadow-lg transition flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#9E9E9E] uppercase tracking-wider">
              GST Output Tax (18%)
            </span>
            <div className="p-2 rounded-xl bg-[#121212] border border-[#2E2E2E] text-[#7C4DFF]">
              <Receipt className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-[#00E5FF] font-mono">
              ₹{totalGstCollected.toLocaleString('en-IN')}
            </div>
            <div className="text-[11px] text-[#9E9E9E] font-medium mt-1">
              Compliant GST Invoices generated
            </div>
          </div>
        </div>
      </div>

      {/* Payout Details & Record Cash Button */}
      <div className="p-6 rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-[#00E5FF]">
              Supplier Linked Payout Account (Auto-Settled Daily)
            </div>
            <div className="text-sm font-bold text-white mt-0.5">
              HDFC Bank Ltd • A/C No: 50200088921820 (IFSC: HDFC0000240)
            </div>
            <div className="text-xs text-[#9E9E9E]">
              Primary UPI ID: <span className="text-white font-mono">royalbalajitents@okhdfcbank</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => setIsCashModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] text-white text-xs font-black shadow-indigo-sm flex items-center gap-2 transition transform hover:-translate-y-0.5 shrink-0"
        >
          <Plus className="w-4 h-4 text-[#00E5FF]" />
          <span>Record Offline / Cash Payment</span>
        </button>
      </div>

      {/* Supplier Transaction Ledger */}
      <div className="p-6 rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2E2E2E] pb-4">
          <div>
            <h3 className="text-lg font-bold text-white">Event Payouts & Transaction Ledger</h3>
            <p className="text-xs text-[#9E9E9E]">
              Direct host advance deposits, remaining balance collections, and GST invoice records.
            </p>
          </div>
          <div className="text-xs text-[#00E5FF] font-mono font-bold bg-[#121212] px-3.5 py-1.5 rounded-xl border border-[#2E2E2E]">
            {vendorTransactions.length} Settled Transactions
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#E0E0E0]">
            <thead className="bg-[#121212] text-[10px] uppercase font-bold text-[#9E9E9E] border-b border-[#2E2E2E]">
              <tr>
                <th className="py-3 px-4">Txn Number & Date</th>
                <th className="py-3 px-4">Booking & Customer</th>
                <th className="py-3 px-4">Payment Channel</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4 text-right">Gross Amount (₹)</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Tax Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E]/60">
              {vendorTransactions.map((txn) => {
                const dt = new Date(txn.createdAt).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                });
                return (
                  <tr key={txn.id} className="hover:bg-[#121212]/50 transition">
                    <td className="py-3.5 px-4">
                      <div className="font-mono font-bold text-white">{txn.transactionNumber}</div>
                      <div className="text-[10px] text-[#757575]">{dt}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-white">{txn.customerName}</div>
                      <div className="text-[10px] text-[#00E5FF] font-mono">{txn.bookingNumber}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-semibold text-[#E0E0E0]">
                        {txn.paymentMethod} {txn.upiApp ? `(${txn.upiApp})` : ''}
                      </span>
                      <div className="text-[10px] text-[#757575] font-mono">{txn.gatewayRefId}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#121212] border border-[#2E2E2E] text-[#00E5FF]">
                        {txn.paymentType.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono font-black text-emerald-400 text-sm">
                      ₹{txn.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{txn.status}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => openInvoiceModal(txn)}
                        className="px-3 py-1 rounded-lg bg-[#121212] hover:bg-[#6200EA] hover:text-white text-[#00E5FF] font-bold text-[11px] border border-[#2E2E2E] transition"
                      >
                        Invoice
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Cash Modal */}
      {isCashModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-md bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5">
            <h3 className="text-lg font-bold text-white">Record Offline Cash Payment</h3>
            <p className="text-xs text-[#9E9E9E]">
              Record money received directly from event host at the venue.
            </p>

            <form onSubmit={handleRecordCash} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                  Select Event Booking
                </label>
                <select
                  value={selectedBookingId}
                  onChange={(e) => setSelectedBookingId(e.target.value)}
                  className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {vendorBookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.bookingNumber} • {b.customerName} (Bal: ₹{b.balanceDue.toLocaleString('en-IN')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#E0E0E0] mb-1">
                  Cash Amount Received (₹)
                </label>
                <input
                  type="number"
                  required
                  value={cashAmount}
                  onChange={(e) => setCashAmount(Number(e.target.value))}
                  className="w-full bg-[#121212] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#2E2E2E]">
                <button
                  type="button"
                  onClick={() => setIsCashModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#121212] text-white text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-sm"
                >
                  Confirm & Update Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
