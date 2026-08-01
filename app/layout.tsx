import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import CursorGlow from '@/components/CursorGlow';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Shanaka Karunarathna | Video Editor & Videographer',
  description:
    'Professional portfolio of Shanaka Karunarathna, a Sri Lankan Video Editor and Videographer specializing in cinematic video production, social media content, promotional videos, and creative visual storytelling.',
  openGraph: {
    title: 'Shanaka Karunarathna | Video Editor & Videographer',
    description:
      'Cinematic video editing, videography and creative visual storytelling — portfolio of Shanaka Karunarathna.',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins antialiased bg-ink text-white">
        <div className="grain" />
        <CursorGlow />
        {children}
      </body>
    </html>
  );
}
