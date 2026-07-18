import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Sidebar from '@/components/aegis/Sidebar';
import TopNav from '@/components/aegis/TopNav';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'AEGIS — Trading Intelligence Terminal',
  description: 'Premium AI-powered trading dashboard with real-time market intelligence, risk engine, and portfolio analytics.',
  openGraph: {
    title: 'AEGIS — Trading Intelligence Terminal',
    description: 'Premium AI-powered trading dashboard.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#09090B] relative overflow-x-hidden`}>
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px]" />
          <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-purple-500/10 blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]" />
        </div>

        <TopNav />
        <Sidebar />

        <div className="relative pt-16 pl-0 lg:pl-56">
          <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-[1600px] mx-auto">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}