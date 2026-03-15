import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'HeartGuard',
  description: 'HeartGuard uses advanced machine learning to predict cardiovascular disease risk based on your health metrics. Get instant, AI-powered heart health insights.',
  keywords: ['cardiovascular disease', 'heart health', 'ML prediction', 'machine learning', 'health assessment'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
