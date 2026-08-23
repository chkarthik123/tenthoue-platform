'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { BookingStatus, Booking } from '@/types';
import {
  Clock,
  CheckCircle2,
  Truck,
  Sparkles,
  MapPin,
  Phone,
  MessageSquare,
  Navigation,
  ArrowRight,
  User,
  Calendar,
  AlertCircle,
  Zap,
} from 'lucide-react';

export const PipelineKanban: React.FC = () => {
  const { currentVendor, bookings, updateBookingStatus, t } = useApp();

  if (!currentVendor) return null;

  const vendorBookings = bookings.filter((b) => b.vendorId === currentVendor.id);

  const columns: {
    status: BookingStatus;
    title: string;
    badgeColor: string;
    icon: React.ReactNode;
  } = [
    {
      status: 'INQUIRY_PENDING' as BookingStatus,
      title: t('pipe_col_inquiries'),
      badgeColor: 'text-[#00E5FF] bg-[#00E5FF]/10 border-[#00E5FF]/30',
      icon: <Clock className="w-4 h-4 text-[#00E5FF]" />,
    },
    {
      status: 'CONFIRMED' as BookingStatus,
      title: t('pipe_col_confirmed'),
      badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
      icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" />,
    },
    {
      status: 'SETUP_IN_PROGRESS' as BookingStatus,
      title: t('pipe_col_in_progress'),
      badgeColor: 'text-[#7C4DFF] bg-[#7C4DFF]/10 border-[#7C4DFF]/30',
      icon: <Truck className="w-4 h-4 text-[#7C4DFF]" />,
    },
    {
      status: 'COMPLETED' as BookingStatus,
      title: t('pipe_col_completed'),
      badgeColor: 'text-[#BDBDBD] bg-[#2E2E2E] border-[#3D3D3D]',
      icon: <Sparkles className="w-4 h-4 text-[#00E5FF]" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#00E5FF]">
            <Zap className="w-3.5 h-3.5 fill-[#00E5FF]" />
            <span>Live Field Dispatch & Event Pipeline</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
            Order Fulfillment Pipeline
          </h2>
          <p className="text-xs text-[#9E9E9E]">
            Track customer venue locations, dispatch crew trucks with GPS navigation, and progress orders.
          </p>
        </div>
      </div>

      {/* 4-Column Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {columns.map((col) => {
          const colBookings = vendorBookings.filter((b) => {
            if (col.status === 'INQUIRY_PENDING') {
              return b.status === 'INQUIRY_PENDING' || b.status === 'QUOTE_SENT';
            }
            return b.status === col.status;
          });

          return (
            <div
              key={col.status}
              className="rounded-2xl bg-[#181818] border border-[#252525] p-4 flex flex-col justify-between space-y-4 min-h-[500px]"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-[#2E2E2E]">
                <div className="flex items-center gap-2">
                  {col.icon}
                  <h3 className="font-bold text-white text-xs">{col.title}</h3>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black border ${col.badgeColor}`}
                >
                  {colBookings.length}
                </span>
              </div>

              {/* Booking Cards in Column */}
              <div className="space-y-3.5 flex-grow overflow-y-auto max-h-[620px] pr-1">
                {colBookings.length === 0 ? (
                  <div className="p-6 rounded-xl border border-dashed border-[#2E2E2E] text-center text-xs text-[#757575] mt-10">
                    No orders in this stage.
                  </div>
                ) : (
                  colBookings.map((b) => (
                    <PipelineCard
                      key={b.id}
                      booking={b}
                      onUpdateStatus={(newStatus) => updateBookingStatus(b.id, newStatus)}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const PipelineCard: React.FC<{
  booking: Booking;
  onUpdateStatus: (newStatus: BookingStatus) => void;
}> = ({ booking, onUpdateStatus }) => {
  const { t } = useApp();

  const formattedDate = new Date(booking.eventStartDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${booking.venueName}, ${booking.venueAddress}, ${booking.venueCity}`
  )}`;

  return (
    <div className="rounded-xl bg-[#1E1E1E] border border-[#2E2E2E] hover:border-[#00E5FF]/50 p-4 space-y-3 shadow-md transition group">
      {/* Top Details */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono text-[#00E5FF] font-black">
            {booking.bookingNumber}
          </span>
          <h4 className="font-bold text-white text-xs mt-0.5">{booking.customerName}</h4>
        </div>
        <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-[#121212] border border-[#2E2E2E] text-[#E0E0E0] shrink-0">
          {booking.eventType}
        </span>
      </div>

      {/* Date & Guests */}
      <div className="flex items-center justify-between text-[11px] text-[#9E9E9E] bg-[#121212] p-2 rounded-lg border border-[#2E2E2E]">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3 text-[#00E5FF]" />
          <span className="font-semibold text-white">{formattedDate}</span>
        </span>
        {booking.guestCount && (
          <span className="text-[#00E5FF] font-semibold">{booking.guestCount} Guests</span>
        )}
      </div>

      {/* Customer Location & Venue Map Box */}
      <div className="p-2.5 rounded-lg bg-[#121212] border border-[#2E2E2E] space-y-1.5 text-xs">
        <div className="flex items-start gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#00E5FF] shrink-0 mt-0.5" />
          <div className="flex-grow">
            <div className="font-bold text-white text-[11px] leading-tight">
              {booking.venueName}
            </div>
            <div className="text-[10px] text-[#9E9E9E] truncate">
              {booking.venueAddress}
            </div>
            {booking.venueLandmark && (
              <div className="text-[9px] text-[#757575]">Landmark: {booking.venueLandmark}</div>
            )}
          </div>
        </div>

        {/* Customer Location & Google Maps Navigation Button */}
        <div className="pt-1 flex items-center justify-between border-t border-[#2E2E2E]">
          <span className="text-[10px] text-[#00E5FF] font-semibold">
            {booking.distanceKm ? `📍 ~${booking.distanceKm} km away` : '📍 Local Venue'}
          </span>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#00E5FF]/10 hover:bg-[#00E5FF] text-[#00E5FF] hover:text-[#121212] text-[10px] font-bold border border-[#00E5FF]/30 transition"
            title="Navigate crew truck with Google Maps"
          >
            <Navigation className="w-2.5 h-2.5" />
            <span>{t('btn_open_maps')}</span>
          </a>
        </div>
      </div>

      {/* Items Summary */}
      {booking.items && booking.items.length > 0 && (
        <div className="text-[10px] text-[#9E9E9E]">
          <span className="font-semibold text-[#E0E0E0]">Gear:</span>{' '}
          {booking.items.map((it) => `${it.quantity}x ${it.inventoryItemName}`).join(', ')}
        </div>
      )}

      {/* Price & Contact Strip */}
      <div className="flex items-center justify-between pt-1 text-xs">
        <div>
          <span className="text-[9px] text-[#9E9E9E] uppercase">Total Quote:</span>
          <div className="text-sm font-black text-white font-mono">
            ₹{booking.totalAmount.toLocaleString('en-IN')}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={`tel:${booking.customerPhone}`}
            className="p-1.5 rounded-lg bg-[#121212] hover:bg-[#252525] border border-[#2E2E2E] text-[#00E5FF]"
            title="Call Customer"
          >
            <Phone className="w-3.5 h-3.5" />
          </a>
          <a
            href={`https://wa.me/${booking.customerPhone.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30"
            title="WhatsApp Customer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Stage Progression Action Buttons */}
      <div className="pt-2 border-t border-[#2E2E2E]">
        {booking.status === 'INQUIRY_PENDING' && (
          <button
            onClick={() => onUpdateStatus('CONFIRMED')}
            className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] flex items-center justify-center gap-1 shadow-sm transition"
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>Confirm & Lock Warehouse Stock</span>
          </button>
        )}

        {booking.status === 'CONFIRMED' && (
          <button
            onClick={() => onUpdateStatus('SETUP_IN_PROGRESS')}
            className="w-full py-1.5 rounded-lg bg-[#6200EA] hover:bg-[#7C4DFF] text-white font-bold text-[11px] flex items-center justify-center gap-1 shadow-indigo-sm transition"
          >
            <Truck className="w-3 h-3" />
            <span>Dispatch Crew & Start Setup</span>
          </button>
        )}

        {booking.status === 'SETUP_IN_PROGRESS' && (
          <button
            onClick={() => onUpdateStatus('COMPLETED')}
            className="w-full py-1.5 rounded-lg bg-[#00E5FF] hover:bg-[#18FFFF] text-[#121212] font-black text-[11px] flex items-center justify-center gap-1 shadow-cyan-sm transition"
          >
            <Sparkles className="w-3 h-3" />
            <span>Mark Completed & Gear Returned</span>
          </button>
        )}

        {booking.status === 'COMPLETED' && (
          <div className="text-center text-[10px] text-emerald-400 font-bold py-1 bg-emerald-500/10 rounded border border-emerald-500/20">
            ✓ Event Completed Successfully
          </div>
        )}
      </div>
    </div>
  );
};
