import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gaurav Khairnar — AI Engineer & Full Stack Developer',
  description:
    'Portfolio of Gaurav Khairnar — AI Engineer, Full Stack Developer, MERN & Flutter Developer, Open Source Contributor, and Tech Innovator building next-generation products and systems.',
  keywords: [
    'Gaurav Khairnar',
    'AI Engineer',
    'Full Stack Developer',
    'MERN Stack',
    'Flutter Developer',
    'Open Source',
    'Portfolio',
    'React',
    'Next.js',
    'Node.js',
    'Python',
    'Machine Learning',
  ],
  authors: [{ name: 'Gaurav Khairnar', url: 'https://github.com/gaurav-khairnar' }],
  creator: 'Gaurav Khairnar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Gaurav Khairnar — AI Engineer & Full Stack Developer',
    description: 'Building next-generation AI systems, full-stack platforms, and developer ecosystems.',
    siteName: 'Gaurav Khairnar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gaurav Khairnar — AI Engineer & Full Stack Developer',
    description: 'Building next-generation AI systems, full-stack platforms, and developer ecosystems.',
    creator: '@gauravkhairnar',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#0B0F19',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
