'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  CalendarCheck2,
  Clock,
  CheckCircle2,
  Truck,
  Sparkles,
  MapPin,
  Phone,
  MessageSquare,
  ArrowRight,
  Receipt,
  CreditCard,
  Lock,
  Download,
  Zap,
} from 'lucide-react';

export default function CustomerBookingsPage() {
  const { bookings, transactions, openPaymentModal, openInvoiceModal, t } = useApp();
  const [activeTab, setActiveTab] = useState<'bookings' | 'transactions'>('bookings');

  return (
    <div className="py-10 bg-[#121212] min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#252525] pb-6">
          <div>
            <div className="flex items-center gap-2 text-[#00E5FF] text-xs font-black uppercase tracking-widest mb-1">
              <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
              <span>Host Financial & Event Hub</span>
            </div>
            <h1 className="text-3xl font-black text-white">{t('nav_my_bookings')}</h1>
            <p className="text-xs text-[#9E9E9E] mt-1">
              Manage equipment bookings, pay advance deposits securely, and download official GST tax invoices.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/vendors"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] text-white text-xs font-bold shadow-indigo-sm hover:scale-105 transition"
            >
              <span>Book New Event Decor</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex items-center gap-2 border-b border-[#252525] pb-3">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'bookings'
                ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
                : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
            }`}
          >
            <CalendarCheck2 className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>Active Event Bookings ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition ${
              activeTab === 'transactions'
                ? 'bg-[#6200EA] text-white shadow-indigo-sm border border-[#7C4DFF]/40'
                : 'bg-[#1E1E1E] text-[#E0E0E0] hover:text-[#00E5FF] border border-[#2E2E2E]'
            }`}
          >
            <Receipt className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span>Transactions & Payment Invoices ({transactions.length})</span>
          </button>
        </div>

        {/* TAB 1: BOOKINGS LIST */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {bookings.map((booking) => {
              const formattedDate = new Date(booking.eventStartDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              const isPaidInFull = booking.balanceDue === 0;
              const hasAdvancePaid = booking.advancePaid > 0;
              const bookingTxns = transactions.filter((t) => t.bookingId === booking.id);

              return (
                <div
                  key={booking.id}
                  className="rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 p-6 sm:p-7 shadow-xl space-y-5 transition"
                >
                  {/* Header Strip */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2E2E2E] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] font-mono text-xs font-black">
                        #{booking.bookingNumber.slice(-4)}
                      </div>
                      <div>
                        <div className="text-xs font-mono text-[#00E5FF]">
                          {booking.bookingNumber}
                        </div>
                        <h3 className="text-base font-bold text-white">
                          {booking.eventType} Setup • {booking.vendorName}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${
                          isPaidInFull
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                            : hasAdvancePaid
                            ? 'bg-[#6200EA]/20 text-[#00E5FF] border-[#7C4DFF]/40'
                            : 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        {isPaidInFull
                          ? 'PAID IN FULL'
                          : hasAdvancePaid
                          ? 'ADVANCE LOCKED'
                          : 'PAYMENT PENDING'}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#121212] border border-[#2E2E2E] text-[#E0E0E0]">
                        {booking.status.replace(/_/g, ' ')}
                      </span>
                    </div>
                  </div>

                  {/* Grid Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div className="p-3.5 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-1">
                      <div className="text-[10px] text-[#9E9E9E] uppercase font-bold">
                        Event Date & Muhurtham
                      </div>
                      <div className="font-bold text-white text-sm">{formattedDate}</div>
                      <div className="text-[11px] text-[#00E5FF]">{booking.guestCount} Guests Expected</div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-1">
                      <div className="text-[10px] text-[#9E9E9E] uppercase font-bold">
                        Venue Destination
                      </div>
                      <div className="font-bold text-white text-sm truncate">
                        {booking.venueName}
                      </div>
                      <div className="text-[11px] text-[#9E9E9E] truncate">
                        {booking.venueAddress}
                      </div>
                    </div>

                    {/* Financial Box */}
                    <div className="p-3.5 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-1">
                      <div className="text-[10px] text-[#9E9E9E] uppercase font-bold">
                        Payment & Escrow Status
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-[#9E9E9E]">Total Quote:</span>
                        <span className="font-mono font-bold text-white">
                          ₹{booking.totalAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] text-emerald-400">Advance Paid:</span>
                        <span className="font-mono font-bold text-emerald-400">
                          ₹{booking.advancePaid.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between pt-1 border-t border-[#2E2E2E]">
                        <span className="text-[11px] font-bold text-[#00E5FF]">Balance Due:</span>
                        <span className="font-mono font-black text-[#00E5FF] text-sm">
                          ₹{booking.balanceDue.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Triggers & Actions Strip */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#2E2E2E]">
                    <div className="flex items-center gap-2">
                      <a
                        href="tel:+919849012345"
                        className="px-3 py-2 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#2E2E2E] text-white text-xs font-bold flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#00E5FF]" />
                        <span>Call Supplier</span>
                      </a>
                      <a
                        href="https://wa.me/919849012345"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-white" />
                        <span>WhatsApp Desk</span>
                      </a>
                    </div>

                    {/* Pay Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      {bookingTxns.length > 0 && (
                        <button
                          onClick={() => openInvoiceModal(bookingTxns[0])}
                          className="px-3.5 py-2 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold flex items-center gap-1.5 transition"
                        >
                          <Receipt className="w-3.5 h-3.5" />
                          <span>View Invoice</span>
                        </button>
                      )}

                      {!isPaidInFull && !hasAdvancePaid && (
                        <button
                          onClick={() =>
                            openPaymentModal(
                              booking,
                              Math.round(booking.totalAmount * 0.3),
                              'ADVANCE_DEPOSIT'
                            )
                          }
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white text-xs font-black shadow-indigo-sm flex items-center gap-1.5 transition transform hover:-translate-y-0.5"
                        >
                          <Lock className="w-3.5 h-3.5 text-[#00E5FF]" />
                          <span>Pay 30% Advance (₹{Math.round(booking.totalAmount * 0.3).toLocaleString('en-IN')})</span>
                        </button>
                      )}

                      {!isPaidInFull && hasAdvancePaid && (
                        <button
                          onClick={() =>
                            openPaymentModal(booking, booking.balanceDue, 'FINAL_BALANCE')
                          }
                          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6200EA] to-[#7C4DFF] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white text-xs font-black shadow-indigo-sm flex items-center gap-1.5 transition transform hover:-translate-y-0.5"
                        >
                          <CreditCard className="w-3.5 h-3.5 text-[#00E5FF]" />
                          <span>Pay Balance (₹{booking.balanceDue.toLocaleString('en-IN')})</span>
                        </button>
                      )}

                      {isPaidInFull && (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>100% Settled & Gear Reserved</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: TRANSACTIONS & INVOICES LEDGER */}
        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <div className="p-6 rounded-3xl bg-[#1E1E1E] border border-[#2E2E2E] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Payment Transaction Ledger</h3>
                  <p className="text-xs text-[#9E9E9E]">
                    All transactions are protected by 256-bit encrypted digital escrow with official GST receipts.
                  </p>
                </div>
                <div className="text-xs text-[#00E5FF] font-mono font-bold bg-[#121212] px-3.5 py-1.5 rounded-xl border border-[#2E2E2E]">
                  {transactions.length} Verified Payments
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[#E0E0E0]">
                  <thead className="bg-[#121212] text-[10px] uppercase font-bold text-[#9E9E9E] border-b border-[#2E2E2E]">
                    <tr>
                      <th className="py-3 px-4">Txn ID & Date</th>
                      <th className="py-3 px-4">Booking & Supplier</th>
                      <th className="py-3 px-4">Method & Channel</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4 text-right">Amount (₹)</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E2E2E]/60">
                    {transactions.map((txn) => {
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
                            <div className="font-bold text-white">{txn.vendorName}</div>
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
          </div>
        )}
      </div>
    </div>
  );
}
