import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Learning Next JS 15',
  description: 'A tutorial project',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header style={{ textAlign: 'right', padding: '1rem' }}>
          <nav>
            <Link href={'/'}> Home </Link>
            <Link href={'/about'}> About </Link>
            <Link href={'/contact'}> Contact </Link>
            <Link href={'/users'}> Users </Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
