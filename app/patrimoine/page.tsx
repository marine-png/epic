import type { Metadata } from 'next';
import Link from 'next/link';
import SectionBanner from '../components/SectionBanner';
import ProcessSteps from '../components/ProcessSteps';
import ServicesTabs from '../components/ServicesTabs';
import TeamSection from '../components/TeamSection';

export const metadata: Metadata = {
  title: 'EPIC – Conseil en gestion de patrimoine et optimisation fiscale',
  description: "EPIC accompagne les particuliers dans la gestion de patrimoine en France : optimisation fiscale, transmission, succession et stratégie patrimoniale sur mesure.",
};

const COLOR = '#2D6A4F';

const services = [
  {
    title: "Gestion et optimisation de patrimoine",
    desc: "Nous réalisons une analyse complète de votre situation afin de construire une stratégie patrimoniale cohérente et performante.",
    bullets: [
      "Analyse globale de votre situation financière et patrimoniale",
      "Optimisation fiscale dans le respect du cadre légal",
      "Mise en place de stratégies personnalisées pour valoriser votre patrimoine",
    ],
    livrable: "Stratégie patrimoniale personnalisée.",
  },
  {
    title: "Transmission et succession",
    desc: "Nous vous accompagnons dans l'anticipation et l'organisation de la transmission de votre patrimoine.",
    bullets: [
      "Préparation de la transmission et des successions",
      "Optimisation fiscale de la succession",
      "Structuration des donations et protection des proches",
    ],
    livrable: "Plan de transmission structuré.",
  },
  {
    title: "Investissements et diversification",
    desc: "Nous vous aidons à structurer et diversifier votre patrimoine en fonction de vos objectifs et de votre profil, en combinant solutions financières et immobilières.",
    bullets: [
      "Définition de stratégies d'investissement adaptées",
      "Sélection de solutions immobilières et financières",
      "Suivi et optimisation de votre portefeuille",
    ],
    livrable: "Plan d'investissement adapté à votre profil.",
  },
  {
    title: "Optimisation fiscale",
    desc: "Nous analysons votre situation pour identifier les leviers d'optimisation dans le respect du cadre légal français, et vous proposons des stratégies adaptées à votre profil et à vos objectifs patrimoniaux.",
    bullets: [
      "Réduction de la charge fiscale dans le cadre légal",
      "Montages patrimoniaux adaptés (SCI, holding, assurance-vie)",
      "Conseil sur les dispositifs fiscaux disponibles (PER, loi Girardin, etc.)",
    ],
    livrable: "Stratégie fiscale personnalisée.",
  },
];

const steps = [
  { num: "01", title: "Prise de contact", desc: "Nous échangeons sur votre situation et vos objectifs patrimoniaux.", cta: { label: "Demander un rendez-vous", href: "/contact" } },
  { num: "02", title: "Analyse complète", desc: "Étude de votre situation financière, fiscale et patrimoniale." },
  { num: "03", title: "Stratégie personnalisée", desc: "Mise en place d'un plan d'action adapté pour optimiser votre patrimoine." },
  { num: "04", title: "Mise en œuvre et suivi", desc: "Accompagnement dans la durée avec ajustements réguliers selon votre situation et l'évolution du cadre fiscal." },
];

export default function PatrimoinePage() {
  return (
    <>
      <SectionBanner
        color={COLOR}
        label="Pôle Patrimoine"
        title="Conseil et gestion de patrimoine en France"
        description="EPIC accompagne les particuliers dans la gestion, l'optimisation et la sécurisation de leur patrimoine en France, avec une approche personnalisée et adaptée à vos objectifs."
        cta={{ label: "Nous contacter pour votre projet patrimonial", href: "/contact" }}
        activeLetter="P"
      />

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <ServicesTabs
            services={services}
            color={COLOR}
            dark={false}
            image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1200"
            heading="Nos services Patrimoine"
          />
          <div className="text-center mt-12">
            <Link href="/contact" className="inline-block font-bold px-8 py-3 rounded text-white transition-colors" style={{ backgroundColor: COLOR }}>
              Planifiez votre accompagnement →
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="mb-12 text-center">
            <div className="w-12 h-0.5 bg-[#C9A96E] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-[#0f1e3c] uppercase">Comment ça marche ?</h2>
          </div>
          <div className="flex justify-center">
            <ProcessSteps steps={steps} color={COLOR} />
          </div>
        </div>
      </section>

      <TeamSection
        accentColor={COLOR}
        bgColor="#EEFAF4"
        label="Notre équipe"
        title="Notre experte Patrimoine"
        experts={[
          {
            id: 'griet',
            initial: 'G',
            name: 'Griet',
            role: 'Experte en gestion de patrimoine et optimisation fiscale',
            desc: "Spécialiste de la gestion de patrimoine en France, Griet accompagne ses clients dans la structuration, l'optimisation fiscale et la transmission de leur patrimoine. Grâce à une approche personnalisée et rigoureuse, elle propose des solutions adaptées à chaque situation, en tenant compte des objectifs à court, moyen et long terme.",
            tags: 'Optimisation fiscale · Structuration patrimoniale · Investissements',
            color: COLOR,
          },
        ]}
      />

      {/* CTA international */}
      <section className="py-20 text-white" style={{ backgroundColor: COLOR }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 uppercase">Investir en France</h2>
          <p className="text-white/75 mb-8 leading-relaxed">
            Vous êtes un investisseur international souhaitant structurer et optimiser votre patrimoine en France ? EPIC vous accompagne dans la mise en place de stratégies adaptées au cadre fiscal français, ainsi que dans la gestion et le développement de vos actifs.
          </p>
          <Link href="/contact" className="inline-block bg-[#C9A96E] text-[#0f1e3c] font-bold px-8 py-3 rounded hover:bg-[#e8d4a8] transition-colors">
            Commencez votre projet →
          </Link>
        </div>
      </section>

      {/* Autres pôles */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="md:w-1/3 pr-0 md:pr-12 pb-8 md:pb-0 flex flex-col justify-center">
              <div className="w-8 h-0.5 bg-[#C9A96E] mb-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-2">Nos pôles</p>
              <h2 className="text-lg font-bold text-[#0f1e3c] uppercase leading-snug">Découvrez nos autres domaines d&apos;expertise</h2>
            </div>
            <Link href="/entreprise" className="group md:w-1/3 px-0 md:px-12 py-8 md:py-0 flex flex-col justify-center hover:bg-white transition-colors duration-200">
              <div className="w-6 h-0.5 mb-4 transition-all duration-200 group-hover:w-10" style={{ backgroundColor: '#1B3A6B' }} />
              <p className="font-bold text-base uppercase tracking-wide mb-1" style={{ color: '#1B3A6B' }}>Entreprise</p>
              <p className="text-sm text-gray-500 leading-relaxed">Conseil et accompagnement entrepreneurial</p>
              <span className="mt-4 text-xs font-semibold text-gray-400 group-hover:text-[#1B3A6B] transition-colors">Voir le pôle →</span>
            </Link>
            <Link href="/immobilier" className="group md:w-1/3 px-0 md:px-12 py-8 md:py-0 flex flex-col justify-center hover:bg-white transition-colors duration-200">
              <div className="w-6 h-0.5 mb-4 transition-all duration-200 group-hover:w-10" style={{ backgroundColor: '#C9601A' }} />
              <p className="font-bold text-base uppercase tracking-wide mb-1" style={{ color: '#C9601A' }}>Immobilier</p>
              <p className="text-sm text-gray-500 leading-relaxed">Conseil en immobilier et investissement</p>
              <span className="mt-4 text-xs font-semibold text-gray-400 group-hover:text-[#C9601A] transition-colors">Voir le pôle →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
