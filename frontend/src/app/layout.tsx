import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import '../styles/brand.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/layout/ThemeProvider';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

export const metadata: Metadata = {
  title: {
    default: 'LifeNextWay: Plan. Maintain. Improve.',
    template: '%s | LifeNextWay',
  },
  description:
    'Smarter home improvement, maintenance checklists, smart calculators, renovation planning, and expert guides for homeowners.',
  keywords: [
    'LifeNextWay',
    'home improvement',
    'home maintenance schedule',
    'paint quantity calculator',
    'flooring calculator',
    'home repair budget',
  ],
  icons: {
    icon: '/images/logo-icon.png',
    apple: '/images/logo-icon.png',
  },
  openGraph: {
    title: 'LifeNextWay: Plan. Maintain. Improve.',
    description:
      'Plan, maintain and improve your home with intelligent calculators, maintenance checklists, and step by step guides.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-white text-[#344E41] antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
