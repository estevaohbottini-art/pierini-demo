import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="bg-stone-900 text-stone-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-sm flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}>
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="font-bold text-white text-lg">PIERINI</span>
            </div>
            <p className="text-sm max-w-xs leading-relaxed">{t('tagline')}</p>
            <div className="flex gap-2 mt-4">
              <span className="bg-violet-900 text-violet-200 text-xs px-2 py-1 rounded font-medium">ISO 13006</span>
              <span className="bg-blue-900 text-blue-200 text-xs px-2 py-1 rounded font-medium">CE Mark</span>
              <span className="bg-stone-700 text-stone-200 text-xs px-2 py-1 rounded font-medium">ABNT</span>
            </div>
          </div>
          <div className="text-sm">
            <p className="text-stone-500 text-xs">Criciúma, SC — Brasil</p>
            <p className="text-stone-500 text-xs mt-1">export@pierini.com.br</p>
          </div>
        </div>
        <div className="border-t border-stone-800 mt-8 pt-6 text-center text-xs text-stone-600">
          © {new Date().getFullYear()} Pierini Revestimentos Cerâmicos. {t('rights')}
        </div>
      </div>
    </footer>
  );
}
