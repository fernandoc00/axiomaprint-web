import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Axiomaprint - Sistema de Gestión Empresarial',
  description: 'Plataforma completa para gestión de facturas, presupuestos y clientes',
  keywords: 'facturación, gestión empresarial, presupuestos, clientes, SaaS',
  authors: [{ name: 'Axiomaprint' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://axiomaprint.com',
    siteName: 'Axiomaprint',
    title: 'Axiomaprint - Sistema de Gestión Empresarial',
    description: 'Plataforma completa para gestión de facturas, presupuestos y clientes',
    images: [
      {
        url: 'https://axiomaprint.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Axiomaprint',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Axiomaprint - Sistema de Gestión Empresarial',
    description: 'Plataforma completa para gestión de facturas, presupuestos y clientes',
    images: ['https://axiomaprint.com/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}