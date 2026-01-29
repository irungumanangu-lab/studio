import type { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/contexts/auth-provider';
import { Header } from '@/components/header';
import { Concierge } from '@/components/concierge';
import { Toaster } from '@/components/ui/toaster';
import { BookingModal } from '@/components/booking-modal';
import './globals.css';

export const metadata: Metadata = {
  title: 'Tarz Elite',
  description: 'Premium Fabric Care & Laundry Services',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased bg-background text-foreground')}>
        <AuthProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
          <Concierge />
          <BookingModal />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
