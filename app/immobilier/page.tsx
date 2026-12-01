import type { Metadata } from 'next';
import Link from 'next/link';
import SectionBanner from '../components/SectionBanner';
import ProcessSteps from '../components/ProcessSteps';
import ServicesTabs from '../components/ServicesTabs';
import TeamSection from '../components/TeamSection';

export const metadata: Metadata = {
  title: 'EPIC – Conseil en immobilier professionnel et investissement en France',
  description: "EPIC accompagne entrepreneurs et investisseurs dans leurs projets immobiliers en France : locaux commerciaux, fonds de commerce, investissements locatifs et résidences secondaires.",
};

const COLOR = '#C9601A';

const services = [
  {
    title: "Immobilier professionnel",
    desc: "Nous accompagnons les entrepreneurs dans la recherche et l'acquisition de locaux commerciaux et fonds de commerce, en coordonnant l'ensemble des intervenants pour sécuriser votre projet.",
    bullets: [
      "Identification de biens adaptés à votre activité",
      "Analyse du marché immobilier local et régional",
      "Négociation et sécurisation des acquisitions",
      "Accompagnement juridique et stratégique",
    ],
  },
  {
    title: "Immobilier particulier",
    desc: "Que vous souhaitiez acheter votre résidence principale, une résidence secondaire ou un bien en France, nous vous guidons à chaque étape pour concrétiser votre projet en toute sérénité.",
    bullets: [
      "Définition de votre projet et de vos critères de recherche",
      "Accompagnement dans la recherche et la sélection du bien",
      "Suivi des démarches jusqu'à la signature",
    ],
  },
  {
    title: "Immobilier pour investissement",
    desc: "Nous vous aidons à structurer et sécuriser vos placements immobiliers en France, que vous soyez particulier ou professionnel, en optimisant la rentabilité et la fiscalité de votre investissement.",
    bullets: [
      "Acquisition de biens locatifs, résidences secondaires ou immeubles de rapport",
      "Analyse de rentabilité et planification financière",
      "Optimisation fiscale spécifique à l'investissement immobilier",
    ],
  },
  {
    title: "Financement immobilier",
    desc: "Particulier ou professionnel, nous vous accompagnons dans la structuration et l'obtention de votre financement immobilier. Nous faisons le lien entre vous et les établissements bancaires pour maximiser vos chances d'obtenir les meilleures conditions.",
    bullets: [
      "Analyse de votre capacité d'emprunt et faisabilité du projet",
      "Montage et optimisation du dossier de financement",
      "Coordination avec les banques et suivi des négociations",
    ],
    livrable: "Dossier de financement structuré et accompagnement bancaire.",
  },
];

const steps = [
  { num: "01", title: "Prise de contact", desc: "Vous nous expliquez votre projet et vos objectifs immobiliers.", cta: { label: "Demander un rendez-vous", href: "/contact" } },
  { num: "02", title: "Analyse de vos besoins", desc: "Définition précise du type de bien (professionnel ou investissement), localisation et budget." },
  { num: "03", title: "Recherche et sélection", desc: "Identification des biens adaptés à votre projet immobilier." },
  { num: "04", title: "Acquisition et suivi", desc: "Accompagnement dans la négociation, la sécurisation juridique et le suivi stratégique de votre projet." },
];

export default function ImmobilierPage() {
  return (
    <>
      <SectionBanner
        color={COLOR}
        label="Pôle Immobilier"
        title="Conseil et accompagnement immobilier en France"
        description="EPIC accompagne entrepreneurs, investisseurs et porteurs de projets dans leurs projets immobiliers en France. Un suivi personnalisé et multilingue pour sécuriser vos acquisitions."
        cta={{ label: "Nous contacter pour votre projet immobilier", href: "/contact" }}
        activeLetter="I"
      />

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <ServicesTabs
            services={services}
            color={COLOR}
            dark={false}
            image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200"
            heading="Nos services Immobilier"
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
        bgColor="#FDF3EC"
        label="Notre équipe"
        title="Notre experte Immobilier"
        experts={[
          {
            id: 'marine',
            initial: 'M',
            name: 'Marine',
            role: 'Experte en immobilier',
            desc: "Marine accompagne entrepreneurs, investisseurs et particuliers dans tous leurs projets immobiliers en France.",
            bullets: [
              "Expertise sur les locaux commerciaux et fonds de commerce",
              "Conseil en acquisition et investissement immobilier privé",
              "Suivi personnalisé et multilingue pour sécuriser vos projets",
            ],
            tags: 'Immobilier professionnel · Investissement · Acquisition · Multilingual',
            color: COLOR,
          },
        ]}
      />

      {/* CTA international */}
      <section className="py-20 text-white" style={{ backgroundColor: COLOR }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 uppercase">Acheter un bien immobilier en France</h2>
          <p className="text-white/75 mb-8 leading-relaxed">
            Vous êtes un investisseur international et souhaitez acquérir un bien immobilier en France ? EPIC vous accompagne dans la recherche, l&apos;acquisition et la sécurisation de vos projets immobiliers, qu&apos;ils soient professionnels ou à vocation d&apos;investissement.
          </p>
          <Link href="/contact" className="inline-block bg-white font-bold px-8 py-3 rounded hover:bg-gray-100 transition-colors" style={{ color: COLOR }}>
            Nous contacter →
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
            <Link href="/patrimoine" className="group md:w-1/3 px-0 md:px-12 py-8 md:py-0 flex flex-col justify-center hover:bg-white transition-colors duration-200">
              <div className="w-6 h-0.5 mb-4 transition-all duration-200 group-hover:w-10" style={{ backgroundColor: '#2D6A4F' }} />
              <p className="font-bold text-base uppercase tracking-wide mb-1" style={{ color: '#2D6A4F' }}>Patrimoine</p>
              <p className="text-sm text-gray-500 leading-relaxed">Gestion et optimisation de patrimoine</p>
              <span className="mt-4 text-xs font-semibold text-gray-400 group-hover:text-[#2D6A4F] transition-colors">Voir le pôle →</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
