import type { Metadata } from 'next';
import { Outfit, Geist_Mono, Architects_Daughter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const architectsDaughter = Architects_Daughter({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-handwritten',
});

export const metadata: Metadata = {
  title: {
    default: 'codingsick | Interactive Software Engineer Roadmaps',
    template: '%s | codingsick',
  },
  description:
    'Understand what to learn, why to learn it, when, and how deep. Explore interactive roadmaps for Java Backend, Frontend, and DevOps with real-world engineering contexts.',
  keywords: [
    'Developer Roadmap',
    'Java Backend Roadmap',
    'Frontend Developer Roadmap',
    'DevOps Roadmap',
    'Software Engineer Learning Path',
    'System Design',
    'Spring Boot',
    'React',
  ],
  metadataBase: new URL('https://codingsick.com'),
  openGraph: {
    title: 'codingsick | Interactive Software Engineer Roadmaps',
    description: 'Learn the right things in the right order. Structured learning graphs for modern engineers.',
    url: 'https://codingsick.com',
    siteName: 'codingsick',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${geistMono.variable} ${architectsDaughter.variable} dark`}>
      <body className="bg-background text-foreground min-h-screen flex flex-col font-sans antialiased selection:bg-indigo-500/30 selection:text-white">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
