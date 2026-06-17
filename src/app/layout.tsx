import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const seoDescription =
  'CS student building Flutter mobile apps, web projects with React/Next.js, and exploring AI integration. Based in Nashik.';

export const metadata: Metadata = {
  title: 'Gaurav Khairnar — Flutter & Full Stack Developer',
  description: seoDescription,
  keywords: [
    'Gaurav Khairnar',
    'Flutter Developer',
    'Full Stack Developer',
    'Mobile App Builder',
    'Android Developer',
    'Firebase',
    'REST APIs',
    'Dart',
    'Portfolio',
    'AI Integration',
  ],
  authors: [{ name: 'Gaurav Khairnar', url: 'https://github.com/gaurav-khairnar' }],
  creator: 'Gaurav Khairnar',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Gaurav Khairnar — Flutter & Full Stack Developer',
    description: seoDescription,
    siteName: 'Gaurav Khairnar Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gaurav Khairnar — Flutter & Full Stack Developer',
    description: seoDescription,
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
