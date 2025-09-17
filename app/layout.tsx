import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GigDrop - Instant Gigs, Local Payouts',
  description: 'A Base MiniApp connecting users with same-day micro-gigs based on proximity',
  keywords: ['gigs', 'micro-jobs', 'local', 'base', 'crypto', 'payouts'],
  openGraph: {
    title: 'GigDrop - Instant Gigs, Local Payouts',
    description: 'Find immediate, local earning opportunities with minimal travel',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
