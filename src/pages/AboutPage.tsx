import { Calendar, Users, Award, ShieldCheck, ChevronRight, GraduationCap, Leaf } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutPage() {
  const milestones = [
    {
      year: '2012',
      title: 'Fondation & Démarrage',
      desc: 'Création de SOCOICAM Sarl à Yaoundé avec pour ambition de structurer l\'approvisionnement local en quincaillerie lourde.'
    },
    {
      year: '2016',
      title: 'Expansion Logistique & Douala',
      desc: 'Acquisition d\'une flotte logistique dédiée et ouverture de notre agence stratégique d\'Akwa à Douala pour couvrir la zone côtière.'
    },
    {
      year: '2020',
      title: 'Partenariat avec l\'État & Grands Chantiers',
      desc: 'Agrément officiel pour la fourniture des grandes infrastructures routières et portuaires nationales (ex: Port de Kribi).'
    },
    {
      year: '2024',
      title: 'Modernisation & Hub de Nkozoa',
      desc: 'Inauguration du grand hub logistique de Nkozoa (Yaoundé) et digitalisation complète du catalogue B2B.'
    }
  ];

  const leaders = [
    {
      name: 'M. Eric Flavel Nyobé',
      role: 'Directeur Général & Fondateur',
      desc: 'Plus de 20 ans d\'expertise dans le secteur industriel de l\'Afrique Centrale et le pilotage stratégique d\'infrastructures.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'Mme. Solange Kamga',
      role: 'Directrice Commerciale B2B',
      desc: 'Spécialiste de la relation grands comptes B2B, elle pilote les négociations cadres avec les groupes de BTP internationaux.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    },
    {
      name: 'M. Marc Antoine Omgba',
      role: 'Directeur Logistique & Opérations',
      desc: 'Ingénieur en chaîne d\'approvisionnement, il orchestre la flotte de camions et le respect strict des délais de livraison sur site.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="bg-[#f8faf7] pb-24">
      {/* Page Header */}
      <div className="bg-[#05140b] py-20 text-center relative overflow-hidden border-b-4 border-[#d32f2f]">
        <div className="absolute inset-0 opacity-15 z-10 pattern-grid-lg text-white"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md"
          >
            Qui Sommes-nous ?
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-black text-white mt-4 tracking-tight uppercase"
          >
            L'Histoire & la Vision de SOCOICAM
          </motion.h1>
          <div className="w-16 h-1 bg-[#d32f2f] mx-auto mt-4"></div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* 1. History Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-28">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">
              Bâtir le Cameroun de Demain
            </h2>
            <div className="w-12 h-1 bg-[#d32f2f]"></div>
            <p className="text-gray-600 leading-relaxed font-semibold text-sm">
              Fondée avec la certitude que la qualité des infrastructures structure la croissance d'un pays, la Société Commerciale et Industrielle du Cameroun (SOCOICAM Sarl) s'est rapidement forgée une place de choix au cœur des grands projets du pays.
            </p>
            <p className="text-gray-600 leading-relaxed font-semibold text-sm">
              Notre force réside dans notre capacité d'approvisionnement sans faille. En éliminant les intermédiaires spéculatifs et en travaillant en direct avec les plus grandes usines mondiales (Bosch, Legrand, Nexans), nous garantissons aux maîtres d'œuvre le meilleur rapport qualité/prix associé à une logistique nationale de pointe.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-[#051c0d] rounded-2xl transform translate-x-4 translate-y-4 -z-10 shadow-lg"></div>
            <img 
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="SOCOICAM Construction Logistics" 
              className="rounded-2xl shadow-md border border-gray-100 w-full h-[400px] object-cover"
            />
          </div>
        </div>

        {/* 2. Key Figures Banner */}
        <div className="mb-28 text-center bg-white p-12 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase mb-2">
            Notre Envergure en Chiffres
          </h2>
          <div className="w-12 h-1 bg-[#d32f2f] mx-auto mb-12"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             <div className="space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors">
               <div className="text-4xl sm:text-5xl font-black text-[#0b3a1a]">+12 Ans</div>
               <div className="text-gray-500 font-extrabold uppercase tracking-widest text-[9px]">D'Expérience B2B</div>
             </div>
             <div className="space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors">
               <div className="text-4xl sm:text-5xl font-black text-[#0b3a1a]">3 Agences</div>
               <div className="text-gray-500 font-extrabold uppercase tracking-widest text-[9px]">Et Dépôts Régionaux</div>
             </div>
             <div className="space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors">
               <div className="text-4xl sm:text-5xl font-black text-[#0b3a1a]">+10k Réf.</div>
               <div className="text-gray-500 font-extrabold uppercase tracking-widest text-[9px]">En Stock Permanent</div>
             </div>
             <div className="space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors">
               <div className="text-4xl sm:text-5xl font-black text-[#0b3a1a]">100% Pro</div>
               <div className="text-gray-500 font-extrabold uppercase tracking-widest text-[9px]">Satisfaction Client</div>
             </div>
          </div>
        </div>

        {/* 3. Historical Timeline Milestones */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight uppercase">
              Nos Grandes Étapes Historiques
            </h2>
            <div className="w-16 h-1 bg-[#d32f2f] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Timeline Line */}
            <div className="absolute top-1/2 left-0 w-full h-[3px] bg-emerald-100 -translate-y-1/2 hidden md:block -z-10"></div>
            
            {milestones.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative hover:shadow-md transition-shadow"
              >
                {/* Year Badge */}
                <div className="w-12 h-12 rounded-full bg-[#0b3a1a] text-white flex items-center justify-center font-black text-xs mx-auto mb-4 border-4 border-white shadow">
                  {item.year}
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm uppercase tracking-wider text-center mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 font-semibold leading-relaxed text-center">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Leadership & Governance (Organigram) */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight uppercase">
              Gouvernance & Leadership
            </h2>
            <div className="w-16 h-1 bg-[#d32f2f] mx-auto"></div>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
              Une équipe d'experts engagés au service de votre croissance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leaders.map((leader, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col group"
              >
                <div className="h-64 bg-gray-100 overflow-hidden relative">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-extrabold text-sm uppercase tracking-wider">{leader.name}</h3>
                    <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest">{leader.role}</p>
                  </div>
                </div>
                <div className="p-5 flex-grow">
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                    {leader.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Corporate CSR (Responsabilité Sociétale des Entreprises) */}
        <div className="bg-[#051c0d] rounded-3xl p-8 md:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-5 pattern-grid-lg text-white"></div>
          
          <div className="space-y-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
              Engagement Sociétal
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight">
              Normes, Qualité & RSE
            </h2>
            <div className="w-12 h-1 bg-[#d32f2f]"></div>
            
            <p className="text-xs text-emerald-100 leading-relaxed font-semibold">
              Chez SOCOICAM Sarl, nous sommes convaincus que le progrès économique est indissociable du respect social et environnemental. Nous structurons nos opérations de manière responsable.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider">Normes Techniques strictes</h4>
                  <p className="text-[11px] text-gray-300 font-semibold">Toutes nos livraisons de ciments et d'aciers répondent à la réglementation camerounaise NC-234.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <Leaf className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider">Flotte éco-optimisée</h4>
                  <p className="text-[11px] text-gray-300 font-semibold">Réduction active de l'empreinte CO2 par le regroupement logistique et l'optimisation des trajets.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0 border border-white/10">
                  <GraduationCap className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider">Formation locale des jeunes</h4>
                  <p className="text-[11px] text-gray-300 font-semibold">Programmes de stages réguliers en partenariat avec les écoles d'ingénieurs de Yaoundé et Douala.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[350px] rounded-2xl overflow-hidden border border-white/10 shadow-lg relative">
            <img 
              src="https://i.pinimg.com/1200x/c3/9b/2f/c39b2f844bf41a3ba370f082d8f7e83b.jpg" 
              alt="SOCOICAM Engineering" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
