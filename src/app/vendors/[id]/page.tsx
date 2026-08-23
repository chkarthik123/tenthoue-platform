'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import { VendorProfileHeader } from '@/components/vendor/VendorProfileHeader';
import { VendorCatalog } from '@/components/vendor/VendorCatalog';
import { ChevronLeft, Store } from 'lucide-react';
import Link from 'next/link';

export default function VendorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { vendors } = useApp();

  const vendorId = params.id as string;
  const vendor = vendors.find((v) => v.id === vendorId) || vendors[0];

  if (!vendor) {
    return (
      <div className="p-16 text-center text-white bg-[#121212] min-h-screen">
        <h2 className="text-xl font-bold">Vendor Not Found</h2>
        <Link href="/vendors" className="text-[#00E5FF] underline text-xs mt-2 block">
          Back to directory
        </Link>
      </div>
    );
  }

  return (
    <div className="py-8 bg-[#121212] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Back Link */}
        <div>
          <button
            onClick={() => router.back()}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E0E0E0] hover:text-[#00E5FF] transition"
          >
            <ChevronLeft className="w-4 h-4 text-[#00E5FF]" />
            <span>Back to All Vendors</span>
          </button>
        </div>

        {/* Vendor Header Profile Component */}
        <VendorProfileHeader vendor={vendor} />

        {/* Catalog Tabs & Equipment Breakdown */}
        <VendorCatalog vendor={vendor} />
      </div>
    </div>
  );
}
