import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';

import './globals.css';

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['400', '500', '600', '700'],
});

const bodyFont = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Aurelia Bay | Boutique Hotel & Resort',
    template: '%s | Aurelia Bay',
  },

  description:
    'Discover Aurelia Bay, a boutique coastal hotel offering elegant accommodation and exceptional hospitality in Sri Lanka.',

  applicationName: 'Aurelia Bay',

  openGraph: {
    type: 'website',
    siteName: 'Aurelia Bay',
    title: 'Aurelia Bay | Boutique Hotel & Resort',
    description: 'Experience an exceptional coastal escape.',
    images: ['/images/branding/og-hotel.jpg'],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Aurelia Bay | Boutique Hotel & Resort',
    description: 'Experience an exceptional coastal escape.',
    images: ['/images/branding/og-hotel.jpg'],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
