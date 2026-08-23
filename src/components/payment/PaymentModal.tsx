'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { PaymentMethod, PaymentType } from '@/types';
import {
  X,
  ShieldCheck,
  CreditCard,
  Building2,
  QrCode,
  Smartphone,
  CheckCircle2,
  Lock,
  ArrowRight,
  Receipt,
  Sparkles,
  Zap,
} from 'lucide-react';

export const PaymentModal: React.FC = () => {
  const { activePaymentModal, closePaymentModal, processPayment, openInvoiceModal, t } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [upiApp, setUpiApp] = useState<'GPAY' | 'PHONEPE' | 'PAYTM' | 'BHIM'>('GPAY');
  const [upiId, setUpiId] = useState('host@okhdfcbank');
  
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8821');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('420');
  const [cardHolder, setCardHolder] = useState('Priya Varma');

  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [completedTxn, setCompletedTxn] = useState<any>(null);

  if (!activePaymentModal) return null;

  const { booking, defaultAmount, defaultType } = activePaymentModal;

  const [paymentType, setPaymentType] = useState<PaymentType>(
    defaultType || 'ADVANCE_DEPOSIT'
  );

  const advanceRequired = Math.round(booking.totalAmount * 0.3); // 30% advance standard
  const balanceAmount = Math.max(0, booking.totalAmount - (booking.advancePaid || 0));

  const payableAmount =
    paymentType === 'ADVANCE_DEPOSIT'
      ? Math.min(advanceRequired, balanceAmount || advanceRequired)
      : balanceAmount || booking.totalAmount;

  const gstBreakdown = Math.round(payableAmount * 0.18);
  const netAmount = payableAmount;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      const txn = processPayment({
        bookingId: booking.id,
        amount: netAmount,
        paymentType,
        paymentMethod,
        upiApp: paymentMethod === 'UPI' ? upiApp : undefined,
      });

      setIsProcessing(false);
      setIsSuccess(true);
      setCompletedTxn(txn);
    }, 900);
  };

  const handleDone = () => {
    setIsSuccess(false);
    setCompletedTxn(null);
    closePaymentModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in">
      <div className="relative w-full max-w-xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/40 rounded-3xl p-6 sm:p-8 shadow-2xl my-6">
        <button
          onClick={handleDone}
          className="absolute top-5 right-5 p-2 rounded-full text-[#9E9E9E] hover:text-white hover:bg-[#121212] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSuccess ? (
          <div className="space-y-6">
            {/* Modal Header */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#121212] border border-[#00E5FF]/30 flex items-center justify-center text-[#00E5FF] shrink-0 shadow-cyan-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white">DecorHub Secure Checkout</h3>
                  <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    256-bit SSL
                  </span>
                </div>
                <p className="text-xs text-[#00E5FF] font-medium">
                  Beneficiary: {booking.vendorName}
                </p>
              </div>
            </div>

            {/* Event Summary Card */}
            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9E9E9E]">Event Booking:</span>
                <span className="font-bold text-white">{booking.bookingNumber}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#9E9E9E]">Total Quotation:</span>
                <span className="font-bold text-white font-mono">
                  ₹{booking.totalAmount.toLocaleString('en-IN')}
                </span>
              </div>
              {booking.advancePaid > 0 && (
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>Already Paid:</span>
                  <span className="font-bold font-mono">
                    -₹{booking.advancePaid.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
            </div>

            {/* Payment Type Toggle */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                Select Payment Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentType('ADVANCE_DEPOSIT')}
                  className={`p-3.5 rounded-xl border text-left transition ${
                    paymentType === 'ADVANCE_DEPOSIT'
                      ? 'bg-[#6200EA]/20 border-[#00E5FF] text-white shadow-cyan-sm'
                      : 'bg-[#121212] border-[#2E2E2E] text-[#9E9E9E] hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-white">30% Advance Deposit</div>
                  <div className="text-base font-black text-[#00E5FF] font-mono mt-0.5">
                    ₹{advanceRequired.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#9E9E9E]">Locks gear & confirms crew</div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentType('FINAL_BALANCE')}
                  className={`p-3.5 rounded-xl border text-left transition ${
                    paymentType === 'FINAL_BALANCE'
                      ? 'bg-[#6200EA]/20 border-[#00E5FF] text-white shadow-cyan-sm'
                      : 'bg-[#121212] border-[#2E2E2E] text-[#9E9E9E] hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-white">Full Remaining Balance</div>
                  <div className="text-base font-black text-[#00E5FF] font-mono mt-0.5">
                    ₹{balanceAmount.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#9E9E9E]">100% full settlement</div>
                </button>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#00E5FF]">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'UPI'
                      ? 'bg-[#6200EA] text-white border-[#7C4DFF] shadow-indigo-sm'
                      : 'bg-[#121212] border-[#2E2E2E] text-[#E0E0E0] hover:text-white'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-[#00E5FF]" />
                  <span>UPI / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('CREDIT_CARD')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'CREDIT_CARD'
                      ? 'bg-[#6200EA] text-white border-[#7C4DFF] shadow-indigo-sm'
                      : 'bg-[#121212] border-[#2E2E2E] text-[#E0E0E0] hover:text-white'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#00E5FF]" />
                  <span>Cards</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('NET_BANKING')}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    paymentMethod === 'NET_BANKING'
                      ? 'bg-[#6200EA] text-white border-[#7C4DFF] shadow-indigo-sm'
                      : 'bg-[#121212] border-[#2E2E2E] text-[#E0E0E0] hover:text-white'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#00E5FF]" />
                  <span>Net Banking</span>
                </button>
              </div>

              {/* UPI Options */}
              {paymentMethod === 'UPI' && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-4 animate-in fade-in">
                  <div className="text-xs font-bold text-white flex items-center justify-between">
                    <span>Popular UPI Apps</span>
                    <span className="text-[10px] text-emerald-400 font-semibold">Zero Surcharge</span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'GPAY', name: 'Google Pay' },
                      { id: 'PHONEPE', name: 'PhonePe' },
                      { id: 'PAYTM', name: 'Paytm' },
                      { id: 'BHIM', name: 'BHIM UPI' },
                    ].map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => setUpiApp(app.id as any)}
                        className={`p-2 rounded-xl border text-center transition ${
                          upiApp === app.id
                            ? 'bg-[#1E1E1E] border-[#00E5FF] text-[#00E5FF]'
                            : 'bg-[#1E1E1E] border-[#2E2E2E] text-[#E0E0E0]'
                        }`}
                      >
                        <div className="text-[11px] font-bold">{app.name}</div>
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block text-[11px] text-[#9E9E9E] mb-1">
                      Enter UPI ID / VPA
                    </label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@upi"
                      className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                    />
                  </div>
                </div>
              )}

              {/* Card Options */}
              {paymentMethod === 'CREDIT_CARD' && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-3 animate-in fade-in">
                  <div>
                    <label className="block text-[11px] text-[#9E9E9E] mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF] font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] text-[#9E9E9E] mb-1">Expiry</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E9E9E] mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Net Banking */}
              {paymentMethod === 'NET_BANKING' && (
                <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-3 animate-in fade-in">
                  <label className="block text-[11px] text-[#9E9E9E] mb-1">Select Bank</label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full bg-[#1E1E1E] border border-[#2E2E2E] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#00E5FF]"
                  >
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="State Bank of India">State Bank of India</option>
                    <option value="Axis Bank">Axis Bank</option>
                    <option value="Kotak Mahindra">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}
            </div>

            {/* Total & Pay Button */}
            <div className="pt-3 border-t border-[#2E2E2E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase font-bold text-[#9E9E9E]">Amount Payable:</div>
                <div className="text-2xl font-black text-[#00E5FF] font-mono">
                  ₹{netAmount.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-[#757575]">
                  Includes 18% GST (₹{gstBreakdown.toLocaleString('en-IN')})
                </div>
              </div>

              <button
                type="button"
                onClick={handlePay}
                disabled={isProcessing}
                className="py-3.5 px-8 rounded-xl bg-gradient-to-r from-[#6200EA] via-[#7C4DFF] to-[#6200EA] hover:from-[#7C4DFF] hover:to-[#6200EA] text-white font-black text-xs shadow-indigo-md transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4 text-[#00E5FF]" />
                <span>{isProcessing ? 'Processing Transaction...' : `Pay ₹${netAmount.toLocaleString('en-IN')}`}</span>
              </button>
            </div>
          </div>
        ) : (
          /* SUCCESS STATE */
          <div className="text-center py-6 space-y-6 animate-in zoom-in-95">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-lg">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-2xl font-black text-white">Payment Successful!</h3>
              <p className="text-xs text-[#00E5FF] font-medium">
                Transaction ID: {completedTxn?.transactionNumber}
              </p>
              <p className="text-xs text-[#9E9E9E]">
                ₹{completedTxn?.amount.toLocaleString('en-IN')} received via {completedTxn?.paymentMethod}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#121212] border border-[#2E2E2E] space-y-2 text-xs text-left max-w-md mx-auto">
              <div className="flex items-center justify-between">
                <span className="text-[#9E9E9E]">Event Booking:</span>
                <span className="font-bold text-white">{completedTxn?.bookingNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9E9E9E]">Supplier:</span>
                <span className="font-bold text-white">{completedTxn?.vendorName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9E9E9E]">Payment Status:</span>
                <span className="font-bold text-emerald-400">100% VERIFIED & ESCROWED</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#9E9E9E]">Tax Invoice No:</span>
                <span className="font-mono font-bold text-[#00E5FF]">{completedTxn?.invoiceNumber}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  if (completedTxn) {
                    openInvoiceModal(completedTxn);
                  }
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#121212] hover:bg-[#252525] border border-[#00E5FF]/40 text-[#00E5FF] text-xs font-bold flex items-center justify-center gap-2 shadow-cyan-sm"
              >
                <Receipt className="w-4 h-4" />
                <span>View GST Tax Invoice</span>
              </button>

              <button
                onClick={handleDone}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#6200EA] hover:bg-[#7C4DFF] text-white text-xs font-bold shadow-indigo-sm"
              >
                Done / Back to Bookings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
