import './globals.css';
import AuthProvider from './providers';
import Footer from './Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CertificaProKimi | Cursos online con certificado oficial',
  description: 'Plataforma de formación obligatoria para empresas. Certificado inmediato.',
  keywords: 'manipulador alimentos, cursos online, certificado oficial, formación empresas',
  openGraph: {
    title: 'CertificaProKimi',
    description: 'Cursos online con certificado oficial.',
    url: 'https://certificaprokimi.vercel.app',
    siteName: 'CertificaProKimi',
    images: [{ url: 'https://certificaprokimi.vercel.app/og.png', width: 1200, height: 630 }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen">
        <AuthProvider>{children}</AuthProvider>
        <Footer />
      </body>
    </html>
  );
}
