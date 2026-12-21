import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Lexend } from 'next/font/google';
import { ServiceWorkerRegister } from '@/components/pwa/ServiceWorkerRegister';
import './globals.css';

const lexend = Lexend({ subsets: ['latin'], variable: '--font-lexend' });
const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  axes: ['opsz', 'wdth'],
});

export const metadata: Metadata = {
  title: { default: 'Game Center', template: '%s | Game Center' },
  description:
    'Imagem e Ação, Espião, Vítima, Detetive ou Ladrão, Quem Sou Eu? e Batata Quente em um só celular, com ou sem internet.',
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
    <html lang="pt-BR" className={`${lexend.variable} ${bricolage.variable}`}>
      <body className="min-h-[100dvh]">
        {/* Faixa sólida sob a barra de status: o Safari usa a cor dela em vez de desfocar o conteúdo. */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[env(safe-area-inset-top)] bg-ground"
        />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
