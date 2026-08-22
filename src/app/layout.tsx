import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vocational Trust | Micro-Loans for Vocational Students',
  description:
    'Empowering vocational institute students with fast, affordable micro-loans. Flexible repayment terms, 5% flat fee, and direct MTN/Airtel mobile cash disbursement in Uganda.',
  keywords: [
    'Vocational Trust',
    'Uganda Micro Loans',
    'Vocational Student Loans',
    'Tuition Loans Uganda',
    'Mobile Money Loans',
    'MTN Mobile Money',
    'Airtel Money',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-surface-bg text-charcoal font-sans antialiased min-h-screen flex flex-col selection:bg-emerald-mint selection:text-navy-950">
        {children}
      </body>
    </html>
  );
}
