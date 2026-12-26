import type { Metadata } from 'next';
import React from 'react';
import '../styles/global.css';
import './portfolio.css';

export const metadata: Metadata = {
  title: {
    default: 'Arthur Schossler Dutra | Software Developer',
    template: '%s | Arthur Schossler Dutra – Software Developer',
  },
  description:
    'Arthur Dutra, full-stack developer building Barley for restaurant teams. Explore my work with TypeScript, React, PostgreSQL and Java.',
  keywords: [
    'Arthur Dutra',
    'Software Developer',
    'Web Developer',
    'React',
    'Next.js',
    'JavaScript',
    'TypeScript',
  ],
  authors: [{ name: 'Arthur Dutra' }],
  creator: 'Arthur Dutra',
  publisher: 'Arthur Dutra',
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
  manifest: '/manifest.json',
  openGraph: {
    title: 'Arthur Dutra | Software Developer',
    description:
      'Arthur Dutra, full-stack developer building Barley for restaurant teams. Explore my work with TypeScript, React, PostgreSQL and Java.',
    type: 'website',
    url: 'https://notdutra.dev',
    siteName: 'Arthur Dutra Portfolio',
  },
  twitter: {
    card: 'summary',
    title: 'Arthur Dutra | Software Developer',
    description:
      'Arthur Dutra, full-stack developer building Barley for restaurant teams. Explore my work with TypeScript, React, PostgreSQL and Java.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen text-white">
        <div id="root">{children}</div>
      </body>
    </html>
  );
}
