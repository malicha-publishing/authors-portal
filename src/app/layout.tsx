import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'Malicha Authors Self-Service Portal',
    template: '%s | Malicha Publishing',
  },
  description: 'Professional publishing platform for authors. Submit manuscripts, track publishing progress, manage payments, and access marketing tools.',
  keywords: ['publishing', 'authors', 'self-publishing', 'manuscript submission', 'book publishing', 'Nigeria publishing'],
  authors: [{ name: 'Malicha Publishing' }],
  creator: 'Malicha Publishing',
  publisher: 'Malicha Publishing',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://portal.malichapublishing.com',
    siteName: 'Malicha Authors Portal',
    title: 'Malicha Authors Self-Service Portal',
    description: 'Professional publishing platform for authors. Submit manuscripts, track publishing progress, manage payments, and access marketing tools.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Malicha Authors Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malicha Authors Self-Service Portal',
    description: 'Professional publishing platform for authors.',
    images: ['/images/og-image.png'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f1218' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://api.paystack.co" />
      </head>
      <body className={`${inter.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}