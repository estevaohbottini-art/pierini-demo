'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

const profiles = ['Arquiteto / Designer', 'Distribuidor / Importador', 'Construtora', 'Comprador Direto', 'Outro'];
const collections = ['Pastilha Aqua Glass', 'Faixa Metropolitana', 'Mosaico Travertino', 'Decorado Arabesco', 'Pastilha Pedras Naturais', 'Faixa Tropical', 'Outra'];

export default function ContatoPage() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [form, setForm] = useState({ name: '', company: '', country: '', email: '', product: '', type: '', message: '' });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  if (status === 'success') return (
    <div className="pt-16 min-h-screen flex items-center justify-center bg-stone-50">
      <div className="text-center p-8"><div className="text-6xl mb-6">✅</div><h2 className="text-2xl font-bold text-stone-800 mb-3">{t('success')}</h2></div>
    </div>
  );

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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="space-y-6">
              {[
                { icon: '📍', title: t('address_title'), val: t('address') },
                { icon: '📧', title: t('email_title'), val: 'export@pierini.com.br' },
                { icon: '📞', title: t('phone_title'), val: '+55 (48) 0000-0000' },
              ].map(item => (
                <div key={item.title}>
                  <h3 className="font-bold text-stone-800 mb-1 flex items-center gap-2"><span>{item.icon}</span>{item.title}</h3>
                  <p className="text-stone-500 text-sm">{item.val}</p>
                </div>
              ))}
              <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
                <p className="font-semibold text-stone-800 text-sm mb-1">🌍 PT · EN · ES · IT</p>
                <p className="text-stone-500 text-xs">Atendimento em 4 idiomas</p>
              </div>
            </div>
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-stone-100 p-8">
              <form onSubmit={async e => { e.preventDefault(); setStatus('loading'); await new Promise(r => setTimeout(r, 1000)); setStatus('success'); }} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[['name', t('name'), 'text'], ['company', t('company'), 'text']].map(([k, label, type]) => (
                    <div key={k}><label className="block text-sm font-medium text-stone-700 mb-1">{label} *</label>
                    <input type={type} required value={(form as any)[k]} onChange={set(k)} className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-violet-600 text-sm" /></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[['country', t('country'), 'text'], ['email', t('email'), 'email']].map(([k, label, type]) => (
                    <div key={k}><label className="block text-sm font-medium text-stone-700 mb-1">{label} *</label>
                    <input type={type} required value={(form as any)[k]} onChange={set(k)} className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-violet-600 text-sm" /></div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('type')}</label>
                    <select value={form.type} onChange={set('type')} className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-violet-600 text-sm bg-white">
                      <option value="">Selecione</option>
                      {profiles.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">{t('product')}</label>
                    <select value={form.product} onChange={set('product')} className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-violet-600 text-sm bg-white">
                      <option value="">Selecione</option>
                      {collections.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>
                <div><label className="block text-sm font-medium text-stone-700 mb-1">{t('message')}</label>
                <textarea rows={4} value={form.message} onChange={set('message')} className="w-full border border-stone-200 rounded-lg px-4 py-3 text-stone-800 focus:outline-none focus:ring-2 focus:ring-violet-600 text-sm resize-none" placeholder="Descreva seu projeto, volumes e necessidades específicas..." /></div>
                <button type="submit" disabled={status === 'loading'} className="w-full bg-violet-700 hover:bg-violet-800 disabled:opacity-60 text-white font-bold py-4 rounded-lg transition-colors">
                  {status === 'loading' ? 'Enviando...' : t('submit')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
