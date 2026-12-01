'use client';
import { useState, FormEvent } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phonePrefix: '+33', phone: '', country: '', requestType: '', timeline: '', message: '' });
  const [poles, setPoles] = useState<string[]>([]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function togglePole(pole: string) {
    setPoles(prev => prev.includes(pole) ? prev.filter(p => p !== pole) : [...prev, pole]);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0f1e3c] text-white">
        <div className="max-w-4xl mx-auto px-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] bg-white/10 px-3 py-1 rounded mb-6 text-[#C9A96E]">Contact</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 uppercase">Contactez-nous dès maintenant</h1>
          <p className="text-lg text-white/75 leading-relaxed max-w-2xl">
            Vous avez un projet d&apos;entreprise, un investissement patrimonial ou immobilier en France ? Remplissez le formulaire ci-dessous et notre équipe d&apos;experts vous accompagnera dans toutes les étapes.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-12">
          {/* Form */}
          <div className="md:col-span-3">
            <h2 className="text-2xl font-bold text-[#0f1e3c] mb-8 uppercase">Formulaire de contact</h2>

            {sent ? (
              <div className="bg-[#EEFAF4] border border-[#2D6A4F]/20 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-[#2D6A4F] mb-2">Message envoyé !</h3>
                <p className="text-gray-600">Notre équipe vous répondra sous 24 à 48 heures. Nous traitons chaque projet avec confidentialité et suivi personnalisé.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Nom et prénom <span className="text-red-500">*</span></label>
                    <input
                      id="name" name="name" type="text" required
                      value={form.name} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                      placeholder="Jean Dupont"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                    <input
                      id="email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                      placeholder="jean@exemple.fr"
                    />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">Téléphone <span className="text-red-500">*</span></label>
                    <div className="flex gap-2">
                      <select
                        name="phonePrefix"
                        value={form.phonePrefix} onChange={handleChange}
                        className="border border-gray-200 rounded-lg px-3 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors bg-white text-gray-700 w-28 flex-shrink-0"
                      >
                        <option value="+33">🇫🇷 +33</option>
                        <option value="+32">🇧🇪 +32</option>
                        <option value="+41">🇨🇭 +41</option>
                        <option value="+352">🇱🇺 +352</option>
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+49">🇩🇪 +49</option>
                        <option value="+34">🇪🇸 +34</option>
                        <option value="+39">🇮🇹 +39</option>
                        <option value="+212">🇲🇦 +212</option>
                        <option value="+213">🇩🇿 +213</option>
                        <option value="+216">🇹🇳 +216</option>
                        <option value="+221">🇸🇳 +221</option>
                        <option value="+225">🇨🇮 +225</option>
                        <option value="+237">🇨🇲 +237</option>
                      </select>
                      <input
                        id="phone" name="phone" type="tel" required
                        value={form.phone} onChange={handleChange}
                        className="flex-1 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                        placeholder="6 00 00 00 00"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1.5">Pays de résidence</label>
                    <input
                      id="country" name="country" type="text"
                      value={form.country} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors"
                      placeholder="France, Belgique, Canada…"
                    />
                  </div>
                </div>

                {/* Pôles */}
                <div>
                  <p className="block text-sm font-medium text-gray-700 mb-2">Pôle(s) concerné(s)</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: 'Entreprise', color: '#1B3A6B' },
                      { label: 'Patrimoine', color: '#2D6A4F' },
                      { label: 'Immobilier', color: '#C9601A' },
                    ].map(({ label, color }) => {
                      const active = poles.includes(label);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => togglePole(label)}
                          className="flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all"
                          style={{
                            borderColor: active ? color : '#e5e7eb',
                            backgroundColor: active ? color + '15' : 'white',
                            color: active ? color : '#6b7280',
                          }}
                        >
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: active ? color : '#d1d5db' }} />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="requestType" className="block text-sm font-medium text-gray-700 mb-1.5">Type de demande</label>
                    <select
                      id="requestType" name="requestType"
                      value={form.requestType} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors bg-white text-gray-700"
                    >
                      <option value="">Sélectionner…</option>
                      <option>Première prise de contact</option>
                      <option>Demande d&apos;information</option>
                      <option>Prise de rendez-vous</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1.5">Délai du projet</label>
                    <select
                      id="timeline" name="timeline"
                      value={form.timeline} onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors bg-white text-gray-700"
                    >
                      <option value="">Sélectionner…</option>
                      <option>Au plus vite</option>
                      <option>Dans les 3 mois</option>
                      <option>Dans les 6 mois</option>
                      <option>Dans l&apos;année à venir</option>
                      <option>Pas encore défini</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">Message / Description du projet <span className="text-red-500">*</span></label>
                  <textarea
                    id="message" name="message" required rows={5}
                    value={form.message} onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1B3A6B] focus:ring-1 focus:ring-[#1B3A6B] transition-colors resize-none"
                    placeholder="Décrivez votre projet ou votre question…"
                  />
                </div>
                <button type="submit" className="w-full bg-[#1B3A6B] text-white font-semibold py-4 rounded-lg hover:bg-[#0f2347] transition-colors">
                  Envoyer ma demande
                </button>
                <p className="text-xs text-gray-400 text-center">Vos informations sont traitées en toute confidentialité.</p>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-[#0f1e3c] uppercase">Autres moyens de contact</h2>

            <div className="bg-gray-50 rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EEF3FB] flex items-center justify-center flex-shrink-0">✉️</div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-medium">Email</p>
                  <a href="mailto:contact@epi-conseil.com" className="text-sm font-semibold text-[#1B3A6B] hover:underline">contact@epi-conseil.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EEF3FB] flex items-center justify-center flex-shrink-0">📍</div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-medium">Zone d&apos;intervention</p>
                  <p className="text-sm font-semibold text-[#0f1e3c]">Toute la France</p>
                  <p className="text-xs text-gray-400">Clientèle nationale & internationale</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#EEF3FB] flex items-center justify-center flex-shrink-0">🕐</div>
                <div>
                  <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider font-medium">Délai de réponse</p>
                  <p className="text-sm font-semibold text-[#0f1e3c]">24 à 48 heures</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0f1e3c] text-white rounded-2xl p-6">
              <p className="text-sm font-semibold text-[#C9A96E] mb-2">Notre promesse</p>
              <p className="text-sm text-white/75 leading-relaxed">Nous traitons chaque projet avec confidentialité et un suivi personnalisé. Chaque demande reçoit une réponse dédiée de notre équipe d&apos;experts.</p>
            </div>

            {/* Pôles */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-500">Nos pôles d&apos;expertise</p>
              {[
                { label: 'Entreprise', color: '#1B3A6B', href: '/entreprise' },
                { label: 'Patrimoine', color: '#2D6A4F', href: '/patrimoine' },
                { label: 'Immobilier', color: '#C9601A', href: '/immobilier' },
              ].map((p) => (
                <a key={p.label} href={p.href} className="flex items-center gap-3 p-3 rounded-lg border border-gray-100 hover:shadow-sm transition-all">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-sm font-medium text-gray-700">{p.label}</span>
                  <span className="ml-auto text-gray-300 text-xs">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
