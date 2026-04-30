import { useTranslations } from 'next-intl';
import Link from 'next/link';

const markets = [
  { key: 'usa', flag: '🇺🇸', highlights: ['Conformidade ANSI A137.1', 'Distribuidores em NY, FL, CA', 'Pool tiles certificadas', 'Entrega FOB Paranaguá'] },
  { key: 'europe', flag: '🇪🇺', highlights: ['CE Mark completo', 'REACH compliance', 'Preço 30–40% abaixo de concorrentes italianos', 'Agente em Portugal'] },
  { key: 'latam', flag: '🌎', highlights: ['Argentina, Chile, Colômbia, Peru, México', 'Suporte em Espanhol nativo', 'Logística DDP disponível', 'Transit time: 10–20 dias'] },
  { key: 'middle_east', flag: '🇦🇪', highlights: ['Projetos de hotéis 5★', 'Pastilhas para clima árido', 'Parceiros nos EAU e Qatar', 'Embalagem reforçada para distância'] },
];

export default function MercadosPage() {
  const t = useTranslations('markets');
  return (
    <div className="pt-16">
      <section className="py-20" style={{ background: 'linear-gradient(135deg, #4c1d95, #312e81)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
          <p className="text-violet-200 text-lg max-w-2xl mx-auto">{t('subtitle')}</p>
        </div>
      </section>
      <section className="py-16 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {markets.map((m, i) => (
            <div key={m.key} className={`flex flex-col ${i % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100`}>
              <div className="lg:w-2/5 flex items-center justify-center py-16 lg:py-0" style={{ background: 'linear-gradient(135deg, #ede9fe, #ddd6fe)' }}>
                <span className="text-8xl">{m.flag}</span>
              </div>
              <div className="p-8 lg:w-3/5 flex flex-col justify-center">
                <h2 className="text-2xl font-bold text-stone-800 mb-3">{m.flag} {t(`${m.key}_title` as any)}</h2>
                <p className="text-stone-500 leading-relaxed mb-6">{t(`${m.key}_desc` as any)}</p>
                <ul className="space-y-2">
                  {m.highlights.map(h => (
                    <li key={h} className="flex items-center gap-3 text-sm text-stone-700">
                      <span className="w-2 h-2 rounded-full bg-violet-600 shrink-0" />{h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20 bg-violet-700">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Link href="/pt/contato" className="inline-flex items-center bg-white text-violet-700 font-bold px-10 py-4 rounded-lg hover:bg-violet-50 transition-colors text-lg">
            {t('rfq_cta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
