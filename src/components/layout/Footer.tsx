import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ChevronRight, Facebook, Linkedin, Twitter, Shield, CheckCircle, FileText } from 'lucide-react';
import React, { useState } from 'react';
import logo from '../../image/logo_socoiam.png';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    
    const message = `Bonjour SOCOICAM Sarl, je souhaite m'abonner à votre newsletter professionnelle. Voici mon adresse e-mail : ${newsletterEmail.trim()}`;
    const url = `https://wa.me/237677897938?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#051c0d] text-gray-300 border-t-4 border-[#d32f2f] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Profile Column */}
          <div className="space-y-6">
            <div>
              <img
                src={logo}
                alt="SOCOICAM Sarl Logo"
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed font-medium">
              Leader incontournable de l'approvisionnement en matériaux de construction gros œuvre, outillage mécanique, quincaillerie industrielle et solutions logistiques pour les chantiers d'envergure au Cameroun et en Afrique Centrale.
            </p>

            <div className="flex space-x-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#d32f2f] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10" aria-label="Facebook">
                <Facebook className="h-4.5 w-4.5 text-gray-300" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#d32f2f] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10" aria-label="Linkedin">
                <Linkedin className="h-4.5 w-4.5 text-gray-300" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#d32f2f] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/10" aria-label="Twitter">
                <Twitter className="h-4.5 w-4.5 text-gray-300" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="font-extrabold text-white uppercase text-xs tracking-widest mb-6 border-l-2 border-[#d32f2f] pl-3">
              Liens Stratégiques
            </h3>
            <ul className="space-y-3.5">
              {[
                { name: "Présentation Institutionnelle", path: '/about' },
                { name: 'Catalogue B2B & Solutions', path: '/catalogue' },
                { name: 'Services de Logistique', path: '/services' },
                { name: "Implantations & Agences", path: '/locations' },
                { name: 'Demander un Devis Pro', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white hover:translate-x-1.5 transition-all duration-200 inline-flex items-center text-sm font-semibold">
                    <ChevronRight className="h-4 w-4 mr-1.5 text-[#d32f2f]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Sectors Column */}
          <div>
            <h3 className="font-extrabold text-white uppercase text-xs tracking-widest mb-6 border-l-2 border-[#d32f2f] pl-3">
              Pôles d'Activités
            </h3>
            <ul className="space-y-3.5">
              {[
                'Matériaux de Construction & Métal',
                'Mécanique & Machines Pro',
                'Menuiserie & Assemblage',
                'Adduction & Plomberie Pro',
                'Réseaux & Électricité Industrielle',
                'Peinture Haute Performance & Finition'
              ].map((dept) => (
                <li key={dept}>
                  <Link to="/catalogue" className="text-gray-400 hover:text-white hover:translate-x-1.5 transition-all duration-200 inline-flex items-center text-sm font-semibold">
                    <ChevronRight className="h-4 w-4 mr-1.5 text-[#d32f2f]" />
                    {dept}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate Newsletter & WhatsApp Direct Column */}
          <div className="space-y-6">
            <h3 className="font-extrabold text-white uppercase text-xs tracking-widest mb-2 border-l-2 border-[#d32f2f] pl-3">
              Newsletter & Veille B2B
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-semibold">
              Inscrivez-vous pour recevoir nos catalogues de prix trimestriels et nos arrivages de stocks industriels directement.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="votre-email@entreprise.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs font-semibold text-white placeholder-gray-500 outline-none focus:border-emerald-400 focus:bg-white/10 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#d32f2f] hover:bg-red-700 text-white font-extrabold text-[10px] uppercase tracking-widest py-3 px-4 rounded-lg transition-colors cursor-pointer flex justify-center items-center shadow-md"
              >
                S'abonner via WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* Corporate Certification Badges Banner */}
        <div className="border-t border-white/10 pt-8 mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 justify-center sm:justify-start">
            <Shield className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Qualité Certifiée</h4>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Normes Nationales NC & ISO-9001</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 justify-center sm:justify-start">
            <CheckCircle className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Sécurité BTP Garantie</h4>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Matériaux testés en laboratoires</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 justify-center sm:justify-start">
            <FileText className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider">Agrément Ministériel</h4>
              <p className="text-[10px] text-gray-400 font-semibold uppercase">Fournisseur officiel des chantiers d'État</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="bg-[#031309] py-5 border-t border-white/5 text-[11px] text-gray-500 font-semibold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center sm:text-left">
            &copy; {new Date().getFullYear()} SOCOICAM Sarl. Tous droits réservés. RCCM: RC/YAO/2026/B/145. Identifiant Unique Cameroun.
          </p>
          <div className="flex space-x-6">
            <Link to="/about" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Mentions Légales</Link>
            <Link to="/contact" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Conditions B2B</Link>
            <Link to="/locations" className="hover:text-white transition-colors uppercase tracking-wider text-[10px]">Support Agences</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
