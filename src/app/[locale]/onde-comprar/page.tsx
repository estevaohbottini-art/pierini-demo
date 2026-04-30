import { useTranslations } from 'next-intl';
import Link from 'next/link';

const dealers = [
  { name: 'Cerâmica Sul Premium', city: 'Porto Alegre, RS', type: 'Distribuidor', phone: '+55 (51) 0000-0000' },
  { name: 'Acabamentos & Arte', city: 'São Paulo, SP', type: 'Showroom', phone: '+55 (11) 0000-0000' },
  { name: 'Revestimentos Curitiba', city: 'Curitiba, PR', type: 'Distribuidor', phone: '+55 (41) 0000-0000' },
  { name: 'Casa & Design BH', city: 'Belo Horizonte, MG', type: 'Showroom', phone: '+55 (31) 0000-0000' },
  { name: 'Tiles & More Rio', city: 'Rio de Janeiro, RJ', type: 'Distribuidor', phone: '+55 (21) 0000-0000' },
  { name: 'Catarinense Acabamentos', city: 'Florianópolis, SC', type: 'Distribuidor', phone: '+55 (48) 0000-0000' },
];

export default function OndePage() {
  const t = useTranslations('where');
  return (
    <div className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #4c1d95, #312e81)' }}>
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-stone-800 mb-8">{t('dealers_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {dealers.map(d => (
              <div key={d.name} className="bg-white rounded-xl p-6 border border-stone-100 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-stone-800">{d.name}</h3>
                  <span className="bg-violet-100 text-violet-700 text-xs font-medium px-2 py-0.5 rounded">{d.type}</span>
                </div>
                <p className="text-stone-500 text-sm mb-2">📍 {d.city}</p>
                <p className="text-violet-600 text-sm font-medium">{d.phone}</p>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
                  '@context': 'https://schema.org', '@type': 'LocalBusiness', name: d.name,
                  address: { '@type': 'PostalAddress', addressLocality: d.city.split(',')[0], addressCountry: 'BR' },
                  telephone: d.phone, description: `${d.type} autorizado Pierini Revestimentos`,
                }) }} />
              </div>
            ))}
          </div>
          <div className="bg-violet-700 rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">{t('international_title')}</h2>
            <p className="text-violet-200 mb-6 max-w-xl mx-auto">{t('international_desc')}</p>
            <Link href="/pt/contato" className="inline-flex items-center bg-white text-violet-700 font-bold px-8 py-3 rounded-lg hover:bg-violet-50 transition-colors">
              Falar com exportação →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
