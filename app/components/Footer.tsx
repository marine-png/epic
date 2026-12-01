import Link from 'next/link';
import Image from 'next/image';

const poles = [
  { href: '/entreprise', label: 'Entreprise', color: '#1B3A6B' },
  { href: '/patrimoine', label: 'Patrimoine', color: '#2D6A4F' },
  { href: '/immobilier', label: 'Immobilier', color: '#C9601A' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f1e3c] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/logo.svg" alt="EPIC" width={44} height={44} className="brightness-0 invert opacity-80" />
            <span className="text-lg font-bold tracking-widest text-white uppercase">EPIC</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Entreprise · Patrimoine · Immobilier · Conseil
          </p>
          <p className="text-sm text-gray-400 mt-2">Notre projet, c&apos;est votre réussite.</p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Entreprise</h3>
          <ul className="space-y-2">
            <li><Link href="/entreprise" className="text-sm text-gray-400 hover:text-white transition-colors">Vue d&apos;ensemble</Link></li>
            <li><Link href="/entreprise#services" className="text-sm text-gray-400 hover:text-white transition-colors">Étude de faisabilité</Link></li>
            <li><Link href="/entreprise#services" className="text-sm text-gray-400 hover:text-white transition-colors">Business plan</Link></li>
            <li><Link href="/entreprise#services" className="text-sm text-gray-400 hover:text-white transition-colors">Intermédiation</Link></li>
            <li><Link href="/entreprise#services" className="text-sm text-gray-400 hover:text-white transition-colors">Création d&apos;entreprise</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Patrimoine</h3>
          <ul className="space-y-2">
            <li><Link href="/patrimoine" className="text-sm text-gray-400 hover:text-white transition-colors">Vue d&apos;ensemble</Link></li>
            <li><Link href="/patrimoine#services" className="text-sm text-gray-400 hover:text-white transition-colors">Gestion de patrimoine</Link></li>
            <li><Link href="/patrimoine#services" className="text-sm text-gray-400 hover:text-white transition-colors">Optimisation fiscale</Link></li>
            <li><Link href="/patrimoine#services" className="text-sm text-gray-400 hover:text-white transition-colors">Transmission & succession</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Immobilier</h3>
          <ul className="space-y-2">
            <li><Link href="/immobilier" className="text-sm text-gray-400 hover:text-white transition-colors">Vue d&apos;ensemble</Link></li>
            <li><Link href="/immobilier#services" className="text-sm text-gray-400 hover:text-white transition-colors">Immobilier particulier</Link></li>
            <li><Link href="/immobilier#services" className="text-sm text-gray-400 hover:text-white transition-colors">Immobilier professionnel</Link></li>
            <li><Link href="/immobilier#services" className="text-sm text-gray-400 hover:text-white transition-colors">Investissement locatif</Link></li>
            <li><Link href="/immobilier#services" className="text-sm text-gray-400 hover:text-white transition-colors">Financement immobilier</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-10 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-10">
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">À propos & contact</h3>
          <ul className="space-y-2">
            <li><Link href="/a-propos" className="text-sm text-gray-400 hover:text-white transition-colors">Notre équipe</Link></li>
            <li><Link href="/a-propos" className="text-sm text-gray-400 hover:text-white transition-colors">Notre approche</Link></li>
            <li><Link href="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">Nous contacter</Link></li>
            <li><a href="mailto:contact@epi-conseil.com" className="text-sm text-gray-400 hover:text-white transition-colors">contact@epi-conseil.com</a></li>
          </ul>
        </div>
        <div className="flex flex-col justify-end">
          <p className="text-xs text-gray-500">Intervention partout en France · Clientèle nationale et internationale</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} EPIC – Entreprise, Patrimoine, Immobilier, Conseil. Tous droits réservés.
      </div>
    </footer>
  );
}
