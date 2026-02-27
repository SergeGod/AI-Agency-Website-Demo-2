import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NeuralAxis — AI Agency | Building Intelligent Digital Systems',
  description:
    'We design and deploy advanced AI-driven web experiences. Cutting-edge AI solutions for forward-thinking businesses.',
  keywords: 'AI agency, artificial intelligence, web development, machine learning, digital transformation',
  openGraph: {
    title: 'NeuralAxis — AI Agency',
    description: 'Building Intelligent Digital Systems',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-dark-900 text-white antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
