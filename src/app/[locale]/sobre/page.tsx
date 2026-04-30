import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function SobrePage() {
  const t = useTranslations('about');
  return (
    <div className="pt-16">
      <section className="relative py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, #4c1d95, #1e1b4b)' }}>
        <div className="relative max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-stone-800 mb-6">Nossa História</h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>{t('story_p1')}</p>
                <p>{t('story_p2')}</p>
                <p>{t('story_p3')}</p>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80" alt="Fábrica Pierini" fill className="object-cover" unoptimized />
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-violet-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[['35+', 'Anos'], ['20+', 'Países'], ['500+', 'SKUs'], ['ISO 13006', 'Cert.']].map(([v, l]) => (
              <div key={l}><div className="text-3xl font-bold text-white mb-1">{v}</div><div className="text-violet-200 text-sm">{l}</div></div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-stone-800 mb-12 text-center">{t('cert_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🇪🇺', badge: 'ISO 13006', title: t('cert_iso'), desc: t('cert_iso_desc') },
              { icon: '🇧🇷', badge: 'ABNT', title: t('cert_abnt'), desc: t('cert_abnt_desc') },
              { icon: '✅', badge: 'CE', title: t('cert_ce'), desc: t('cert_ce_desc') },
            ].map(c => (
              <div key={c.badge} className="bg-stone-50 rounded-2xl p-8 border border-stone-100 text-center">
                <div className="text-5xl mb-4">{c.icon}</div>
                <div className="inline-block bg-violet-700 text-white text-sm font-bold px-4 py-1 rounded-full mb-4">{c.badge}</div>
                <h3 className="font-bold text-stone-800 text-lg mb-2">{c.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
