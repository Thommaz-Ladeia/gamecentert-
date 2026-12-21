import type { Metadata, Viewport } from 'next';
import { Lexend } from 'next/font/google';
import { ServiceWorkerRegister } from '@/components/pwa/ServiceWorkerRegister';
import './globals.css';

const lexend = Lexend({ subsets: ['latin'], variable: '--font-lexend' });

export const metadata: Metadata = {
  title: { default: 'Game Center', template: '%s | Game Center' },
  description:
    'Imagem e Ação, Espião e Vítima, Detetive ou Ladrão em um só celular, com ou sem internet.',
  applicationName: 'Game Center',
  appleWebApp: { capable: true, title: 'Game Center', statusBarStyle: 'black-translucent' },
  formatDetection: { telephone: false },
  icons: { icon: '/icons/icon-192.png', apple: '/icons/apple-touch-icon.png' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1f1d36',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={lexend.variable}>
      <body className="min-h-[100dvh]">
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
