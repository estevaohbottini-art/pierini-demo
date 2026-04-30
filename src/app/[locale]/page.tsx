import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { getFeaturedProducts } from '@/lib/products';

function OrgSchema() {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Pierini Revestimentos Cerâmicos',
      url: 'https://pierini-demo.vercel.app',
      description: 'Brazilian manufacturer specializing in premium mosaic tiles, borders, and decorative ceramic pieces. 35 years. ISO 13006 certified. Exporting to 20+ countries.',
      address: { '@type': 'PostalAddress', addressLocality: 'Criciúma', addressRegion: 'SC', addressCountry: 'BR' },
      foundingDate: '1990',
      areaServed: ['US', 'EU', 'LATAM', 'Middle East'],
      hasCredential: [{ '@type': 'EducationalOccupationalCredential', name: 'ISO 13006' }, { '@type': 'EducationalOccupationalCredential', name: 'CE Mark' }],
      knowsAbout: ['mosaic tiles', 'ceramic borders', 'decorative ceramics', 'pool tiles', 'pastilhas cerâmicas'],
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: 'export@pierini.com.br', availableLanguage: ['Portuguese', 'English', 'Spanish', 'Italian'] },
    }) }} />
  );
}

export default function HomePage() {
  const t = useTranslations('home');
  const featured = getFeaturedProducts();

  return (
    <>
      <OrgSchema />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1562101210-5a31e2b22f63?w=1920&q=85" alt="Pierini — cerâmica premium" fill className="object-cover" priority unoptimized />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(76,29,149,0.85) 0%, rgba(30,27,75,0.7) 50%, rgba(0,0,0,0.3) 100%)' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <div className="max-w-2xl">
            <div className="flex gap-2 mb-6 flex-wrap">
              <span className="bg-violet-600/80 text-white text-xs font-bold px-3 py-1 rounded-full">ISO 13006</span>
              <span className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">CE Mark</span>
              <span className="bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full">35 anos · Criciúma, SC</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">{t('hero_title')}</h1>
            <p className="text-lg text-violet-100 mb-10 leading-relaxed">{t('hero_subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/pt/produtos" className="inline-flex items-center justify-center bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors">{t('hero_cta')}</Link>
              <Link href="/pt/contato" className="inline-flex items-center justify-center border-2 border-white text-white hover:bg-white hover:text-violet-800 font-semibold px-8 py-4 rounded-lg transition-colors">{t('hero_rfq')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-violet-700 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { val: '35+', label: t('stats_years') },
              { val: '20+', label: t('stats_countries') },
              { val: '80+', label: t('stats_formats') },
              { val: '500+', label: t('stats_skus') },
            ].map(s => (
              <div key={s.label}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{s.val}</div>
                <div className="text-violet-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-12 text-center">{t('features_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '🏆', title: t('f1_title'), desc: t('f1_desc') },
              { icon: '🇧🇷', title: t('f2_title'), desc: t('f2_desc') },
              { icon: '✅', title: t('f3_title'), desc: t('f3_desc') },
              { icon: '📐', title: t('f4_title'), desc: t('f4_desc') },
            ].map(f => (
              <div key={f.title} className="bg-white rounded-xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-stone-800 mb-2 text-lg">{f.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2">{t('products_title')}</h2>
              <p className="text-stone-500">{t('products_subtitle')}</p>
            </div>
            <Link href="/pt/produtos" className="hidden md:flex text-violet-700 font-semibold hover:text-violet-800">{t('products_cta')} →</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.slice(0, 3).map(p => (
              <Link key={p.id} href="/pt/produtos" className="group bg-stone-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
                <div className="relative h-56 overflow-hidden">
                  <Image src={p.image} alt={p.name.pt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                    {p.certifications.slice(0, 2).map(c => <span key={c} className="bg-white/95 text-stone-700 text-xs font-bold px-2 py-0.5 rounded shadow-sm">{c}</span>)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-stone-800 text-lg mb-1 group-hover:text-violet-700 transition-colors">{p.name.pt}</h3>
                  <p className="text-stone-500 text-sm line-clamp-2 mb-3">{p.description.pt}</p>
                  <div className="flex items-center justify-between text-xs text-stone-400">
                    <span>{p.format}</span>
                    <span className="text-violet-600 font-medium">{p.applications.slice(0, 2).join(' · ')}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-stone-800">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('contact_title')}</h2>
          <p className="text-stone-300 text-lg mb-8">{t('contact_subtitle')}</p>
          <Link href="/pt/contato" className="inline-flex items-center bg-violet-600 hover:bg-violet-700 text-white font-bold px-10 py-4 rounded-lg transition-colors text-lg">{t('contact_cta')}</Link>
        </div>
      </section>
    </>
  );
}
