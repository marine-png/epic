import type { Metadata } from 'next';
import Link from 'next/link';
import SectionBanner from '../components/SectionBanner';
import ProcessSteps from '../components/ProcessSteps';
import ServicesTabs from '../components/ServicesTabs';
import TeamSection from '../components/TeamSection';

export const metadata: Metadata = {
  title: 'Conseil en Entreprise en France – EPIC',
  description: 'EPIC guide les entrepreneurs et porteurs de projets à chaque étape de la création, acquisition ou développement d\'entreprise en France.',
};

const COLOR = '#1B3A6B';

const services = [
  {
    title: "Étude de faisabilité & financement",
    desc: "Nous analysons la cohérence globale de votre projet et évaluons votre capacité de financement avant toute décision, pour vous permettre d'avancer avec clarté et sécurité.",
    bullets: ["Évaluation du prix d'acquisition au regard des performances financières", "Analyse de votre capacité d'emprunt et de la faisabilité du projet", "Validation globale avant tout engagement (compromis, négociation)"],
    livrable: "Synthèse complète avec recommandations financières.",
  },
  {
    title: "Intermédiation",
    desc: "Nous coordonnons l'ensemble des parties prenantes de votre projet — banques, notaires, experts-comptables, avocats — pour fluidifier les échanges et vous éviter de gérer chaque interlocuteur séparément.",
    livrable: "Suivi coordonné jusqu'à la finalisation de votre projet.",
  },
  {
    title: "Business plan & prévisionnel financier",
    desc: "Nous construisons des prévisionnels financiers complets et structurés (société d'exploitation, SCI, holding si nécessaire) pour vos demandes de financement.",
    bullets: ["Analyse de la viabilité du projet", "Simulation de rentabilité", "Construction du plan de financement"],
    livrable: "Prévisionnels détaillés accompagnés d'un document explicatif.",
  },
  {
    title: "Accompagnement bancaire",
    desc: "Nous vous aidons à présenter un dossier solide et convaincant auprès des banques et des investisseurs.",
    bullets: ["Préparation du dossier de financement", "Assistance lors des rendez-vous bancaires", "Optimisation du plan de financement"],
  },
  {
    title: "Création d'entreprise",
    desc: "Nous vous accompagnons dans le choix de la structure juridique la plus adaptée à votre projet et à vos objectifs.",
  },
];

const steps = [
  { num: "01", title: "Prise de contact", desc: "Vous nous présentez votre projet et vos objectifs.", cta: { label: "Demander un rendez-vous", href: "/contact" } },
  { num: "02", title: "Analyse du projet", desc: "Étude de faisabilité et validation de la cohérence globale." },
  { num: "03", title: "Négociation (option)", desc: "Accompagnement dans la négociation du prix d'acquisition." },
  { num: "04", title: "Business plan & financement", desc: "Construction du prévisionnel et du plan de financement." },
  { num: "05", title: "Mise en œuvre et suivi", desc: "Accompagnement opérationnel et conseils stratégiques pour sécuriser votre projet." },
];

export default function EntreprisePage() {
  return (
    <>
      <SectionBanner
        color="#0f1e3c"
        label="Pôle Entreprise"
        title="Conseil et accompagnement pour votre entreprise en France"
        description="EPIC accompagne les entrepreneurs et porteurs de projets à chaque étape de l'acquisition, de la création ou du développement d'entreprise en France."
        cta={{ label: "Nous contacter pour votre projet", href: "/contact" }}
        activeLetter="E"
      />

      {/* Approche */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Gauche */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="w-10 h-0.5 bg-[#C9A96E] mb-6" />
              <h2 className="text-2xl md:text-3xl font-bold text-[#0f1e3c] leading-tight mb-5 uppercase">Une approche gagnant-gagnant</h2>
              <p className="text-sm text-gray-500 leading-relaxed">
                Nous travaillons avec des partenaires de confiance — notaires, banques, experts-comptables — pour sécuriser et accélérer votre projet à chaque étape.
              </p>
            </div>
            {/* Droite — liste numérotée */}
            <div className="flex-1 divide-y divide-gray-100">
              {[
                { num: "01", title: "Des honoraires maîtrisés", desc: "Une entrée en relation transparente, sans surprise, avec des frais clairs dès le départ." },
                { num: "02", title: "Une rémunération alignée sur le succès", desc: "Nos intérêts sont alignés sur les vôtres : nous réussissons ensemble." },
                { num: "03", title: "Une démarche claire et rassurante", desc: "Un processus structuré, progressif, conçu pour vous guider sans vous perdre." },
              ].map((item) => (
                <div key={item.num} className="flex items-start gap-7 py-7 first:pt-0 last:pb-0">
                  <span className="text-3xl font-bold text-[#C9A96E] tabular-nums flex-shrink-0 leading-none mt-0.5">{item.num}</span>
                  <div>
                    <p className="text-base font-bold text-[#0f1e3c] mb-1">{item.title}</p>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-[#0f1e3c]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 uppercase">Nos services pour votre entreprise</h2>
            <div className="w-12 h-1 bg-[#C9A96E]" />
          </div>
          <ServicesTabs services={services} color={COLOR} />
          <div className="text-center mt-12">
            <Link href="/contact" className="inline-block bg-[#C9A96E] text-[#0f1e3c] font-bold px-8 py-3 rounded hover:bg-[#e8d4a8] transition-colors">
              Planifiez votre accompagnement →
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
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
        bgColor="#EEF3FB"
        label="Notre équipe"
        title="Nos experts Entreprise"
        experts={[
          {
            id: 'pieter',
            initial: 'P',
            name: 'Pieter',
            role: 'Expert en acquisition et développement',
            desc: "Franco-belge, 55 ans, ingénieur commercial de formation, Pieter dispose d'une solide expérience en gestion, finance et entrepreneuriat.",
            bullets: [
              "9 ans dans les services financiers d'une entreprise de construction cotée",
              "6 ans dirigeant d'un hôtel en France",
              "9 ans dirigeant-fondateur d'une entreprise de distribution",
              "4 ans en conseil auprès de chefs d'entreprise",
            ],
            tags: 'Acquisition · Développement · Stratégie · Vente',
            color: COLOR,
          },
          {
            id: 'nicolas',
            initial: 'N',
            name: 'Nicolas',
            role: 'Expert en structuration et stratégie',
            desc: "Spécialisé dans l'accompagnement des entrepreneurs, Nicolas intervient sur la structuration juridique, la stratégie et le développement des projets. Il accompagne chaque client avec une approche personnalisée, en tenant compte des enjeux financiers, organisationnels et humains.",
            tags: 'Structuration · Stratégie · Développement · Conseil',
            color: COLOR,
          },
        ]}
      />

      {/* CTA international */}
      <section className="py-20 bg-[#0f1e3c] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 uppercase">Démarrer un projet en France</h2>
          <p className="text-white/75 mb-8 leading-relaxed">
            Vous êtes un investisseur ou entrepreneur et souhaitez créer ou acquérir une entreprise en France ? EPIC vous accompagne à chaque étape pour structurer votre projet et faciliter vos démarches administratives et financières.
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
            {/* Gauche — titre */}
            <div className="md:w-1/3 pr-0 md:pr-12 pb-8 md:pb-0 flex flex-col justify-center">
              <div className="w-8 h-0.5 bg-[#C9A96E] mb-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 mb-2">Nos pôles</p>
              <h2 className="text-lg font-bold text-[#0f1e3c] uppercase leading-snug">Découvrez nos autres domaines d&apos;expertise</h2>
            </div>
            {/* Milieu — Patrimoine */}
            <Link href="/patrimoine" className="group md:w-1/3 px-0 md:px-12 py-8 md:py-0 flex flex-col justify-center hover:bg-white transition-colors duration-200">
              <div className="w-6 h-0.5 mb-4 transition-all duration-200 group-hover:w-10" style={{ backgroundColor: '#2D6A4F' }} />
              <p className="font-bold text-base uppercase tracking-wide mb-1" style={{ color: '#2D6A4F' }}>Patrimoine</p>
              <p className="text-sm text-gray-500 leading-relaxed">Gestion et optimisation de patrimoine</p>
              <span className="mt-4 text-xs font-semibold text-gray-400 group-hover:text-[#2D6A4F] transition-colors">Voir le pôle →</span>
            </Link>
            {/* Droite — Immobilier */}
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
