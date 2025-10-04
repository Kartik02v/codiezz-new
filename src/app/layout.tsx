import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css'; // Verify this path (e.g., adjust to '../styles/globals.css' if needed)

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Codiezz - Code Your Vision Into Reality',
  description: 'Full-Stack Development, AI Solutions, and Digital Transformation Services',
  keywords: 'web development, app development, AI solutions, digital transformation, codiezz',
  authors: [{ name: 'Codiezz' }],
  metadataBase: new URL('http://localhost:3001'), // Set for local development only
  openGraph: {
    title: 'Codiezz - Code Your Vision Into Reality',
    description: 'Full-Stack Development, AI Solutions, and Digital Transformation Services',
    url: 'http://localhost:3001',
    siteName: 'Codiezz',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Codiezz - Code Your Vision Into Reality',
    description: 'Full-Stack Development, AI Solutions, and Digital Transformation Services',
    images: ['/twitter-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-deep-space text-pearl-white antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}