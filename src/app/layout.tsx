import React from 'react';
import type { Metadata, Viewport } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import '../styles/tailwind.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-fraunces',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Auberge Miguirne Chez Ali — Gorges du Dadès, Maroc',
  description: 'Auberge authentique au cœur des Gorges du Dadès (Km 14). 9 chambres berbères, terrasses panoramiques, cuisine marocaine, randonnées, piscine. Boumalne Dadès, Maroc.',
  keywords: ['Auberge Miguirne', 'Gorges du Dadès', 'Boumalne Dadès', 'Hébergement Dadès', 'Randonnée Dadès', 'Monkey Fingers', 'Auberge Tinghir'],
  openGraph: {
    title: 'Auberge Miguirne "Chez Ali" — Gorges du Dadès',
    description: 'Une adresse authentique au cœur des Gorges du Dadès. Hébergement berbère, cuisine marocaine, randonnées, piscine.',
    images: [{ url: '/assets/images/logo-complet.png', width: 770, height: 553 }],
    type: 'website',
    locale: 'fr_FR',
  },
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body className={`${dmSans.className} bg-background text-foreground antialiased`}>
        {children}

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Faubergemig7687back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.21" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.3" /></body>
    </html>
  );
}