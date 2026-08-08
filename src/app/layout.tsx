import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { Header } from '@/components/header';
import { BottomNav } from '@/components/bottom-nav';
import { DesktopSidebar } from '@/components/desktop-sidebar';

export const metadata: Metadata = {
  title: 'UBIT Student Portal — Department of Computer Science',
  description: 'Mobile-first academic management portal for BS Computer Science, University of Karachi.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased min-h-screen">
        <AuthProvider>
          <div className="flex min-h-screen">
            {/* Desktop Sidebar */}
            <DesktopSidebar />

            {/* Main Application Container */}
            <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
              <Header />
              <main className="flex-1 p-4 md:p-6 max-w-4xl w-full mx-auto pt-16 md:pt-0 pb-20 md:pb-0">
                {children}
              </main>
              {/* Mobile Bottom Navigation */}
              <BottomNav />
            </div>
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
