'use client';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useState } from 'react';

const locales = [{ code: 'pt', label: 'PT' }, { code: 'en', label: 'EN' }, { code: 'es', label: 'ES' }, { code: 'it', label: 'IT' }];

export default function Header({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/96 backdrop-blur-sm border-b border-stone-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}>
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <div>
              <span className="font-bold text-stone-800 text-base tracking-tight">PIERINI</span>
              <span className="hidden sm:inline text-stone-400 text-xs ml-2">Revestimentos</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-5">
            {[
              { href: `/${locale}`, label: t('home') },
              { href: `/${locale}/produtos`, label: t('products') },
              { href: `/${locale}/mercados`, label: t('markets') },
              { href: `/${locale}/sobre`, label: t('about') },
              { href: `/${locale}/onde-comprar`, label: t('where') },
            ].map(item => (
              <Link key={item.href} href={item.href} className="text-stone-600 hover:text-violet-700 text-sm font-medium transition-colors">{item.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-1 border border-stone-200 rounded-md p-1">
              {locales.map(l => (
                <Link key={l.code} href={`/${l.code}`} className={`px-2 py-0.5 text-xs font-medium rounded transition-colors ${locale === l.code ? 'bg-violet-700 text-white' : 'text-stone-500 hover:text-violet-700'}`}>{l.label}</Link>
              ))}
            </div>
            <Link href={`/${locale}/contato`} className="hidden md:inline-flex bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-violet-800 transition-colors">
              {t('rfq')}
            </Link>
            <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-stone-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-stone-100 py-4 space-y-3">
            {[`/${locale}`, `/${locale}/produtos`, `/${locale}/mercados`, `/${locale}/sobre`, `/${locale}/onde-comprar`, `/${locale}/contato`].map((href, i) => (
              <Link key={href} href={href} className="block text-stone-700 font-medium py-1" onClick={() => setOpen(false)}>
                {[t('home'), t('products'), t('markets'), t('about'), t('where'), t('contact')][i]}
              </Link>
            ))}
            <div className="flex gap-1 pt-2">
              {locales.map(l => (
                <Link key={l.code} href={`/${l.code}`} className={`px-2 py-1 text-xs font-medium rounded border ${locale === l.code ? 'bg-violet-700 text-white border-violet-700' : 'text-stone-500 border-stone-300'}`}>{l.label}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
