import type { Metadata } from 'next';
import { Boogaloo, Nunito } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { PlausibleScript } from '@/components/PlausibleScript';

const boogaloo = Boogaloo({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-boogaloo',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.stinkfarmgame.com'),
  title: 'Stink Farm — Outbluff the Farmyard!',
  description:
    'The hilarious bluffing card game for the whole family. Play animal cards face-down and dare others to call your bluff. Ages 7+ | 2–8 Players | 20–40 min. Pre-order for $17.59, an introductory 20% off the planned $21.99 regular price.',
  keywords: ['stink farm', 'card game', 'family game', 'bluffing game', 'farm game', 'kids game'],
  verification: {
    google: 'thQZCa1naWsN7FdKWRJovYYlS4cy4f63y3sMzD2Ahfk',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Stink Farm — Outbluff the Farmyard!',
    description:
      'Pre-order Stink Farm for $17.59, an introductory 20% off the planned $21.99 regular price. Play animal cards face-down and dare others to call your bluff.',
    url: 'https://www.stinkfarmgame.com',
    siteName: 'Stink Farm',
    type: 'website',
    images: [
      {
        url: '/images/box/Stink Farm - 2.0 Box Top.png',
        width: 1200,
        height: 1200,
        alt: 'Stink Farm card game box — the hilarious bluffing game for the whole family',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stink Farm — Outbluff the Farmyard!',
    description:
      'Pre-order Stink Farm for $17.59, an introductory 20% off the planned $21.99 regular price.',
    images: ['/images/box/Stink Farm - 2.0 Box Top.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${boogaloo.variable} ${nunito.variable}`}>
      <head>
        <PlausibleScript />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
