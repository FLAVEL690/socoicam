import { Truck, HardHat, PackageOpen, ShieldCheck, MapPin, ClipboardCheck, Clock, Send, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ServicesPage() {
  const steps = [
    {
      step: '01',
      title: 'Conseil & Dimensionnement',
      desc: 'Nos ingénieurs analysent vos plans BTP ou nomenclatures industrielles pour valider les normes techniques adaptées.'
    },
    {
      step: '02',
      title: 'Sécurisation en Entrepôt',
      desc: 'Nos équipes assurent la palettisation renforcée et le chargement via chariots lourds dans notre hub de Yaoundé Nkozoa.'
    },
    {
      step: '03',
      title: 'Transit Géolocalisé',
      desc: 'Acheminement via nos camions sur tout le réseau routier camerounais (Corridor Douala-Yaoundé-Nord).'
    },
    {
      step: '04',
      title: 'Levage & Réception Chantier',
      desc: 'Mise en œuvre d\'équipements de grue d\'appoint et déchargement sécurisé en coordination avec vos chefs de chantier.'
    }
  ];

  return (
    <div className="bg-[#f8faf7] pb-24">
      {/* Page Header */}
      <div className="bg-[#05140b] py-20 text-center relative overflow-hidden border-b-4 border-[#d32f2f]">
        <div className="absolute inset-0 opacity-15 z-10 pattern-grid-lg text-white"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
            Engagements de Services
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-4 tracking-tight uppercase">
            Services B2B & Logistique Lourde
          </h1>
          <div className="w-16 h-1 bg-[#d32f2f] mx-auto mt-4"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Service 1: Logistics */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-24 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#d32f2f]/5 rounded-bl-full"></div>
          <div className="flex-1 space-y-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mr-4 border border-emerald-100 shrink-0">
                <Truck className="w-6 h-6 text-[#0b3a1a]" />
              </div>
              <div>
                <span className="text-[9px] font-black text-[#d32f2f] uppercase tracking-widest">Transport National</span>
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Logistique Flotte Dédiée</h2>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed font-semibold text-xs sm:text-sm">
              Sur un chantier de BTP ou dans une usine, les retards d'approvisionnement se chiffrent en millions. C'est pourquoi SOCOICAM gère sa propre flotte intégrée de gros porteurs et d'utilitaires pour livrer vos commandes lourdes (ciments, aciers, câbles) directement sur site, n'importe où au Cameroun.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700 font-bold uppercase tracking-wider">
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Livraison 10 régions</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Camions de 10 à 30 tonnes</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Suivi géolocalisé</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Délais contractuels garantis</li>
            </ul>

            <div className="pt-4">
              <a 
                href="https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20obtenir%20un%20devis%20logistique%20et%20coordonner%20une%20livraison%20lourde%20sur%20mon%20chantier."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0b3a1a] hover:bg-emerald-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-emerald-950/10 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Planifier un transport (WhatsApp)
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full">
             <div className="h-80 bg-gray-100 rounded-2xl overflow-hidden relative shadow-sm border border-gray-100">
                <img 
                  src="https://i.pinimg.com/736x/53/26/6e/53266eaef2f4af78091456681658c97c.jpg" 
                  alt="SOCOICAM Logistics Fleet" 
                  className="w-full h-full object-cover" 
                />
             </div>
          </div>
        </div>

        {/* Service 2: Engineering */}
        <div className="flex flex-col lg:flex-row-reverse gap-12 items-center mb-24 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-24 h-24 bg-[#d32f2f]/5 rounded-br-full"></div>
          <div className="flex-1 space-y-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mr-4 border border-emerald-100 shrink-0">
                <HardHat className="w-6 h-6 text-[#0b3a1a]" />
              </div>
              <div>
                <span className="text-[9px] font-black text-[#d32f2f] uppercase tracking-widest">Expertise Technique</span>
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Assistance & Ingénierie</h2>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed font-semibold text-xs sm:text-sm">
              Au-delà de la vente, SOCOICAM vous accompagne techniquement. Nos ingénieurs partenaires en interne effectuent les vérifications de dimensionnement, valident les plans de ferraillage, et préconisent les classes de ciment adéquates selon l'exposition chimique du sol ou la hauteur de votre ouvrage.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700 font-bold uppercase tracking-wider">
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Validation de fiches techniques</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Analyse de plans BTP</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Préconisations matériaux</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Interventions d'experts sur site</li>
            </ul>

            <div className="pt-4">
              <a 
                href="https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20entrer%20en%20contact%20avec%20votre%20bureau%20d%27études%20pour%20une%20assistance%20technique%20ou%20des%20conseils%20matériaux."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0b3a1a] hover:bg-emerald-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-emerald-950/10 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Consulter un ingénieur (WhatsApp)
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full">
             <div className="h-80 bg-gray-100 rounded-2xl overflow-hidden relative shadow-sm border border-gray-100">
                <img 
                  src="https://i.pinimg.com/736x/e9/a9/32/e9a932acd0c759cc94793d3b6ac67798.jpg" 
                  alt="SOCOICAM B2B Technical Assistance" 
                  className="w-full h-full object-cover" 
                />
             </div>
          </div>
        </div>

        {/* Service 3: Material Handling */}
        <div className="flex flex-col lg:flex-row gap-12 items-center mb-28 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#d32f2f]/5 rounded-bl-full"></div>
          <div className="flex-1 space-y-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mr-4 border border-emerald-100 shrink-0">
                <PackageOpen className="w-6 h-6 text-[#0b3a1a]" />
              </div>
              <div>
                <span className="text-[9px] font-black text-[#d32f2f] uppercase tracking-widest">Sécurité logistique</span>
                <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Manutention & Levage</h2>
              </div>
            </div>
            
            <p className="text-gray-600 leading-relaxed font-semibold text-xs sm:text-sm">
              Décharger des tonnes de fers, manipuler des vannes d'adduction en fonte lourde ou soulever des tourets de câbles de 2,5 tonnes nécessite des équipements professionnels. SOCOICAM met à disposition ses engins de levage et ses manutentionnaires agréés pour que le déchargement s'effectue dans le respect absolu des règles de sécurité.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-700 font-bold uppercase tracking-wider">
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Chariots élévateurs de chantier</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Grues d'appoint mobiles</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Équipes d'arrimage agréées</li>
               <li className="flex items-center"><CheckCircle className="w-4.5 h-4.5 text-[#0b3a1a] mr-2.5 shrink-0" /> Zéro casse contractuel</li>
            </ul>

            <div className="pt-4">
              <a 
                href="https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20avoir%20des%20informations%20sur%20vos%20équipements%20de%20manutention%252c%20grues%20de%20levage%20et%20équipes%20de%20chantier."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0b3a1a] hover:bg-emerald-800 text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-emerald-950/10 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Coordonner une manutention (WhatsApp)
              </a>
            </div>
          </div>
          
          <div className="flex-1 w-full">
             <div className="h-80 bg-gray-100 rounded-2xl overflow-hidden relative shadow-sm border border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="SOCOICAM Heavy Cargo Lifting" 
                  className="w-full h-full object-cover" 
                />
             </div>
          </div>
        </div>

        {/* Operational B2B Workflow section */}
        <div className="bg-[#051c0d] rounded-3xl p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-5 pattern-grid-lg text-white"></div>
          
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
              Rigueur Opérationnelle
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Déploiement Opérationnel B2B
            </h2>
            <div className="w-12 h-1 bg-[#d32f2f] mx-auto"></div>
            <p className="text-xs text-gray-300 font-semibold leading-relaxed">
              Une méthodologie rodée pour garantir le respect de vos délais, de la commande à la livraison finale sur site.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white/5 border border-white/10 rounded-2xl p-6 relative flex flex-col hover:bg-white/10 transition-colors"
              >
                <div className="text-3xl font-black text-emerald-400 mb-4">{item.step}</div>
                <h3 className="font-extrabold text-sm uppercase tracking-wider mb-2">{item.title}</h3>
                <p className="text-[11px] text-gray-300 font-semibold leading-relaxed flex-grow">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
