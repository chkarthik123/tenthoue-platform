import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toast } from '@/components/ui/Toast';
import { QuoteRequestModal } from '@/components/vendor/QuoteRequestModal';
import { PaymentModal } from '@/components/payment/PaymentModal';
import { InvoiceModal } from '@/components/payment/InvoiceModal';

export const metadata: Metadata = {
  title: 'DecorHub | High-Tech Multi-Vendor Tent House & Event Marketplace',
  description:
    'High-contrast, cutting-edge multi-vendor event infrastructure platform connecting hosts with verified local tent house suppliers, stage lighting, and decor creators.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#121212] text-[#E0E0E0] antialiased selection:bg-[#00E5FF] selection:text-[#121212] tech-grid-pattern flex flex-col justify-between">
        <AppProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <QuoteRequestModal />
          <PaymentModal />
          <InvoiceModal />
          <Toast />
        </AppProvider>
      </body>
    </html>
  );
}
