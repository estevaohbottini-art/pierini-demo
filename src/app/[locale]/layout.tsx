import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import '../globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });
const locales = ['pt', 'en', 'es', 'it'];

export const metadata: Metadata = {
  title: { default: 'Pierini Revestimentos — Pastilhas & Cerâmica Premium', template: '%s | Pierini' },
  description: 'Especialistas em pastilhas, faixas e decorados cerâmicos. 35 anos. Criciúma, SC. Exportação para 20+ países com certificação ISO 13006.',
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main>{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
