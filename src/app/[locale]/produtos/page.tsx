import { useTranslations } from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/products';

export default function ProdutosPage() {
  const t = useTranslations('products');
  return (
    <div className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #4c1d95, #312e81)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100 hover:shadow-lg transition-all group">
                <div className="relative h-60 overflow-hidden">
                  <Image src={p.image} alt={p.name.pt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
                    {p.certifications.map(c => <span key={c} className="bg-white/95 text-stone-700 text-xs font-bold px-2 py-0.5 rounded shadow-sm">{c}</span>)}
                  </div>
                  <span className="absolute top-3 right-3 bg-violet-700 text-white text-xs font-bold px-2 py-0.5 rounded capitalize">{p.category}</span>
                </div>
                <div className="p-6">
                  <h2 className="font-bold text-stone-800 text-xl mb-2 group-hover:text-violet-700 transition-colors">{p.name.pt}</h2>
                  <p className="text-stone-500 text-sm leading-relaxed mb-4">{p.description.pt}</p>
                  <div className="space-y-2 border-t border-stone-100 pt-4">
                    <div className="flex justify-between text-sm"><span className="text-stone-400 font-medium">{t('format')}</span><span className="text-stone-700">{p.format}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-stone-400 font-medium">{t('thickness')}</span><span className="text-stone-700">{p.thickness}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-stone-400 font-medium">{t('finish')}</span><span className="text-stone-700 text-right">{p.finish.join(', ')}</span></div>
                  </div>
                  <div className="mt-3">
                    <span className="text-stone-400 text-xs font-medium">{t('applications')}:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {p.applications.map(a => <span key={a} className="bg-violet-50 text-violet-700 text-xs px-2 py-0.5 rounded border border-violet-100">{a}</span>)}
                    </div>
                  </div>
                  <Link href="/pt/contato" className="mt-5 w-full inline-flex items-center justify-center bg-violet-700 hover:bg-violet-800 text-white text-sm font-semibold py-3 rounded-lg transition-colors">
                    {t('rfq_cta')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'ItemList', name: 'Pierini Ceramic Collections',
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem', position: i + 1,
          item: { '@type': 'Product', name: p.name.en, description: p.description.en, image: p.image,
            brand: { '@type': 'Brand', name: 'Pierini Revestimentos' },
            hasCertification: p.certifications.map(c => ({ '@type': 'Certification', name: c })),
          },
        })),
      }) }} />
    </div>
  );
}
