import type { Metadata } from 'next';
import './globals.css';

import { ThemeProvider } from '@/components/theme/ThemeProvider';

export const metadata: Metadata = {
  title: 'Airbnb – Find unique stays worldwide',
  description:
    'Discover and book unique accommodations around the world. Search homes, villas, cabins, and more on Airbnb V2 – a redesigned search experience.',
  keywords: ['airbnb', 'holiday rentals', 'vacation homes', 'stays', 'accommodation'],
  openGraph: {
    title: 'Airbnb – Find unique stays worldwide',
    description: 'Discover and book unique accommodations around the world.',
    type: 'website',
  },
};

export const viewport: import('next').Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="h-full antialiased bg-white text-gray-900">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
