import type { Metadata } from 'next';
import React from 'react';
import '../styles/global.css';
import './portfolio.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.notdutra.dev'),
  title: {
    default: 'Arthur Schossler Dutra | Full-Stack Developer & Barley Founder',
    template: '%s | Arthur Dutra',
  },
  description:
    'Full-stack developer in Alberta, Canada. Explore how I built Barley for restaurant teams, my past work at Panvel and Dell, and my résumé.',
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
    title: 'Arthur Dutra | Full-Stack Developer & Barley Founder',
    description:
      'Full-stack developer in Alberta, Canada. Explore how I built Barley for restaurant teams, my past work at Panvel and Dell, and my résumé.',
    type: 'website',
    url: '/',
    images: ['/images/profile.webp'],
    siteName: 'Arthur Dutra Portfolio',
  },
  twitter: {
    card: 'summary',
    title: 'Arthur Dutra | Full-Stack Developer & Barley Founder',
    description:
      'Full-stack developer in Alberta, Canada. Explore how I built Barley for restaurant teams, my past work at Panvel and Dell, and my résumé.',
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
