import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';

import { RootLayout } from '@/app/layouts';
import '@/app/styles/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Next.js App with Navigation',
  description: 'A Next.js application with About and Blog pages',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
}
