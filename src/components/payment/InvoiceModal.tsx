'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import {
  X,
  Printer,
  Download,
  ShieldCheck,
  Building2,
  Tent,
  CheckCircle2,
  QrCode,
  Sparkles,
} from 'lucide-react';

export const InvoiceModal: React.FC = () => {
  const { activeInvoiceModal, closeInvoiceModal } = useApp();

  if (!activeInvoiceModal) return null;

  const txn = activeInvoiceModal;

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(txn.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const baseSubtotal = Math.round(txn.amount / 1.18);
  const gstAmount = txn.amount - baseSubtotal;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-10 shadow-2xl my-6 space-y-6">
        {/* Close and Print Bar */}
        <div className="flex items-center justify-between border-b border-[#2E2E2E] pb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Tax Invoice / Payment Receipt
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#2E2E2E] text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Printer className="w-3.5 h-3.5 text-[#00E5FF]" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={closeInvoiceModal}
              className="p-1.5 rounded-full text-[#9E9E9E] hover:text-white hover:bg-[#121212]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Invoice Printable Area */}
        <div className="bg-[#121212] p-6 sm:p-8 rounded-2xl border border-[#2E2E2E] space-y-6 text-xs text-[#E0E0E0]">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#2E2E2E] pb-5">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-[#6200EA] flex items-center justify-center text-white">
                  <Tent className="w-4 h-4 text-[#00E5FF]" />
                </div>
                <span className="text-xl font-black text-white">DecorHub Escrow</span>
              </div>
              <p className="text-[11px] text-[#9E9E9E] mt-1">
                GSTIN: 36AAACD9918F1Z4 • PAN: AAACD9918F
              </p>
              <p className="text-[10px] text-[#757575]">
                Platform Escrow & Event Infrastructure Network, Hyderabad
              </p>
            </div>

            <div className="text-left sm:text-right space-y-0.5">
              <div className="text-sm font-black text-[#00E5FF] font-mono">
                {txn.invoiceNumber}
              </div>
              <div className="text-[10px] text-[#9E9E9E]">Date: {formattedDate}</div>
              <div className="text-[10px] text-[#9E9E9E]">
                Txn Ref: <span className="font-mono text-white">{txn.transactionNumber}</span>
              </div>
            </div>
          </div>

          {/* Billed To & Supplier Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#2E2E2E]">
            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#00E5FF]">
                Billed To (Customer)
              </div>
              <div className="font-bold text-white text-sm">{txn.customerName}</div>
              <div className="text-[11px] text-[#9E9E9E]">Booking Ref: {txn.bookingNumber}</div>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[#7C4DFF]">
                Event Supplier / Tent House
              </div>
              <div className="font-bold text-white text-sm">{txn.vendorName}</div>
              <div className="text-[11px] text-[#9E9E9E]">GST Verified Supplier Partner</div>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="space-y-2">
            <div className="grid grid-cols-12 text-[10px] font-bold uppercase text-[#9E9E9E] pb-1 border-b border-[#2E2E2E]">
              <div className="col-span-6">Description & Service Module</div>
              <div className="col-span-2 text-center">Type</div>
              <div className="col-span-4 text-right">Amount (₹)</div>
            </div>

            <div className="grid grid-cols-12 py-2 text-xs border-b border-[#2E2E2E]/60">
              <div className="col-span-6 font-semibold text-white">
                Event Setup & Rental Infrastructure Allocation ({txn.bookingNumber})
              </div>
              <div className="col-span-2 text-center text-[#00E5FF] font-mono text-[11px]">
                {txn.paymentType.replace(/_/g, ' ')}
              </div>
              <div className="col-span-4 text-right font-mono font-bold text-white">
                ₹{baseSubtotal.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="grid grid-cols-12 py-2 text-xs border-b border-[#2E2E2E]/60 text-[#9E9E9E]">
              <div className="col-span-6">Integrated Goods & Services Tax (IGST 18%)</div>
              <div className="col-span-2 text-center font-mono">18.00%</div>
              <div className="col-span-4 text-right font-mono">
                ₹{gstAmount.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Grand Total */}
          <div className="flex items-center justify-between pt-2">
            <div>
              <div className="text-[10px] text-[#9E9E9E] uppercase font-bold">
                Payment Channel:
              </div>
              <div className="font-bold text-white">
                {txn.paymentMethod} {txn.upiApp ? `(${txn.upiApp})` : ''} • Ref:{' '}
                <span className="font-mono text-[#00E5FF]">{txn.gatewayRefId}</span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] text-[#9E9E9E] uppercase font-bold">
                Total Paid & Escrowed:
              </div>
              <div className="text-2xl font-black text-emerald-400 font-mono">
                ₹{txn.amount.toLocaleString('en-IN')}
              </div>
            </div>
          </div>

          {/* Trust Seal */}
          <div className="pt-3 border-t border-[#2E2E2E] flex items-center justify-between text-[10px] text-[#757575]">
            <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Digitally Signed & Payment Secured by DecorHub Escrow Guarantee</span>
            </div>
            <div>Computer Generated Invoice</div>
          </div>
        </div>
      </div>
    </div>
  );
};
