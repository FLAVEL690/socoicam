import { Link } from 'react-router-dom';
import { ArrowRight, Box, Wrench, Hammer, Droplet, Zap, PaintRoller, Truck, Users, ShieldCheck, Award, Building, HardHat, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function HomePage() {
  const departments = [
    { 
      name: 'Matériaux de construction', 
      icon: Box, 
      desc: 'Ciment CPJ-35/45, fer à béton HA, poutrelles IPN/IPE et liants routiers.',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      tag: 'Gros Œuvre'
    },
    { 
      name: 'Mécanique & Outillage', 
      icon: Wrench, 
      desc: 'Équipements électroportatifs Bosch, groupes électrogènes et outillage de précision.',
      color: 'bg-blue-50 text-blue-700 border-blue-100',
      tag: 'Industrie'
    },
    { 
      name: 'Menuiserie Métallique & Bois', 
      icon: Hammer, 
      desc: 'Profilés alu, charnières renforcées, quincaillerie lourde de bâtiment.',
      color: 'bg-amber-50 text-amber-700 border-amber-100',
      tag: 'Structure'
    },
    { 
      name: 'Adduction & Plomberie', 
      icon: Droplet, 
      desc: 'Vannes industrielles, tubes PVC pression DN110, raccords fonte et sanitaires pro.',
      color: 'bg-cyan-50 text-cyan-700 border-cyan-100',
      tag: 'Fluides'
    },
    { 
      name: 'Électricité & Réseaux', 
      icon: Zap, 
      desc: 'Câbles R2V Nexans, disjoncteurs Legrand, armoires de distribution.',
      color: 'bg-yellow-50 text-yellow-700 border-yellow-100',
      tag: 'Énergie'
    },
    { 
      name: 'Peinture & Revêtements', 
      icon: PaintRoller, 
      desc: 'Peintures techniques Seigneurie, résines époxy sol à haute résistance chimique.',
      color: 'bg-rose-50 text-rose-700 border-rose-100',
      tag: 'Finition'
    },
  ];

  const partners = [
    { name: 'Cimencam', desc: 'Cimenterie du Cameroun' },
    { name: 'Bosch Professional', desc: 'Outillage électroportatif' },
    { name: 'Legrand', desc: 'Appareillage électrique' },
    { name: 'Nexans', desc: 'Câblage haute performance' },
    { name: 'Seigneurie', desc: 'Peintures industrielles' },
    { name: 'Saint-Gobain', desc: 'Isolation & Canalisation' }
  ];

  const projects = [
    {
      title: 'Port Autonome de Kribi',
      desc: 'Approvisionnement massif en fers à béton HA12/HA16 et ciments spéciaux pour les structures maritimes de la phase 2.',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      tag: 'Génie Civil'
    },
    {
      title: 'Autoroute Douala-Yaoundé',
      desc: 'Fourniture de liants hydrauliques, poutrelles métalliques et outillage mécanique pour les chantiers de franchissement.',
      image: 'https://i.pinimg.com/736x/84/47/1e/84471e7c5221645d06e3a64beca4b806.jpg',
      tag: 'Infrastructure'
    },
    {
      title: 'Complexe Sportif d\'Olembé',
      desc: 'Livraison intégrale des réseaux de câblage armé et disjoncteurs forte puissance pour l\'éclairage des tribunes.',
      image: 'https://i.pinimg.com/736x/53/6a/cc/536acc1c5b69edd52f037f7616a33e19.jpg',
      tag: 'Équipement Public'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* 1. Ultra-Professional Hero Section */}
      <section className="relative min-h-[650px] flex items-center justify-start overflow-hidden bg-[#05140b] py-20">
        {/* Background Images with Grid overlay */}
        <div className="absolute inset-0 opacity-25 z-10">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="SOCOICAM Industrial Warehouse" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05140b] via-[#05140b]/80 to-transparent"></div>
        </div>
        
        {/* Decorative SVG grid pattern for industrial look */}
        <div className="absolute inset-0 z-10 pattern-grid-lg text-white/[0.02]"></div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 text-left text-white space-y-6">
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d32f2f]/10 border border-[#d32f2f]/30 text-[#ff5252] text-xs font-black uppercase tracking-widest"
              >
                <Award className="w-3.5 h-3.5" />
                Partenaire de Confiance des Grands Chantiers
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.05] tracking-tight"
              >
                L'approvisionnement industriel de référence au <span className="text-emerald-400">Cameroun</span>
              </motion.h1>

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg text-gray-300 max-w-2xl font-medium leading-relaxed"
              >
                SOCOICAM Sarl est le partenaire stratégique du BTP et de l'industrie. Nous garantissons des matériaux certifiés, une logistique lourde réactive et des stocks permanents pour vos projets d'envergure.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-4 flex flex-col sm:flex-row gap-4 justify-start items-stretch sm:items-center"
              >
                <Link 
                  to="/catalogue" 
                  className="bg-[#0b3a1a] hover:bg-emerald-800 text-white px-8 py-4 font-black text-xs uppercase tracking-widest text-center rounded-lg shadow-lg hover:shadow-emerald-950/20 transition-all transform hover:-translate-y-0.5"
                >
                  Consulter le Catalogue B2B
                </Link>
                <Link 
                  to="/contact" 
                  className="bg-transparent border border-white/20 hover:border-white text-white px-8 py-4 font-black text-xs uppercase tracking-widest text-center rounded-lg hover:bg-white/5 transition-all"
                >
                  Demander un Devis Direct
                </Link>
              </motion.div>
            </div>

            {/* Right Side Corporate Metrics Panel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5 hidden lg:block bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl"></div>
              <h3 className="font-extrabold text-white text-sm uppercase tracking-wider mb-6 pb-2 border-b border-white/10 flex items-center gap-2">
                <Building className="w-4 h-4 text-emerald-400" />
                SOCOICAM Sarl en Chiffres
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="text-3xl font-black text-emerald-400 mb-1">10 000+ Tonnes</div>
                  <p className="text-[11px] text-gray-300 font-bold uppercase tracking-wider">De ciment & aciers livrés annuellement</p>
                </div>
                <div>
                  <div className="text-3xl font-black text-emerald-400 mb-1">24h / 48h</div>
                  <p className="text-[11px] text-gray-300 font-bold uppercase tracking-wider">Délai logistique garanti sur site</p>
                </div>
                <div>
                  <div className="text-3xl font-black text-emerald-400 mb-1">100% Certifié</div>
                  <p className="text-[11px] text-gray-300 font-bold uppercase tracking-wider">Matériaux conformes aux exigences NC/ISO</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-gray-400 font-semibold">
                <span>Réseau Logistique National</span>
                <span className="text-emerald-400 uppercase font-black tracking-widest text-[9px] bg-emerald-400/10 px-2 py-0.5 rounded">Actif</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Premium Corporate Value proposition (Trust Banner) */}
      <section className="bg-white py-12 border-b border-gray-100 shadow-sm relative z-30 -mt-8 max-w-7xl mx-auto rounded-xl px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100 shrink-0">
            <Truck className="w-7 h-7 text-[#0b3a1a]" />
          </div>
          <div>
            <h3 className="text-xs font-black leading-none mb-2 text-gray-900 uppercase tracking-widest">Logistique Spécifique</h3>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">Flotte dédiée de gros porteurs et livraison sur chantiers complexes.</p>
          </div>
        </div>
        <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100 shrink-0">
            <ShieldCheck className="w-7 h-7 text-[#0b3a1a]" />
          </div>
          <div>
            <h3 className="text-xs font-black leading-none mb-2 text-gray-900 uppercase tracking-widest">Traçabilité & Qualité</h3>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">Fiches techniques, certificats d'usine et approvisionnement direct.</p>
          </div>
        </div>
        <div className="flex items-center gap-5 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center border border-emerald-100 shrink-0">
            <Users className="w-7 h-7 text-[#0b3a1a]" />
          </div>
          <div>
            <h3 className="text-xs font-black leading-none mb-2 text-gray-900 uppercase tracking-widest">Assistance Technique</h3>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">Conseils ingénieurs dédiés et dimensionnements de structures.</p>
          </div>
        </div>
      </section>

      {/* 3. Pôles d'Expertise (Enriched Departments) */}
      <section className="py-24 bg-[#f8faf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
              Nos Pôles d'Activités & Expertise
            </h2>
            <div className="w-20 h-1 bg-[#d32f2f] mx-auto"></div>
            <p className="text-base text-gray-600 font-semibold">
              Nous couvrons l'ensemble des besoins industriels et de gros œuvre à travers des départements spécialisés avec stock garanti en continu.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept, index) => {
              const Icon = dept.icon;
              return (
                <div 
                  key={index} 
                  className="bg-white border border-gray-100 hover:border-emerald-500/20 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group relative overflow-hidden"
                >
                  {/* Category tag */}
                  <span className="absolute top-6 right-6 text-[9px] font-black uppercase tracking-widest text-[#0b3a1a] bg-emerald-50 px-2.5 py-1 rounded-md">
                    {dept.tag}
                  </span>

                  {/* Icon */}
                  <div className={`w-14 h-14 ${dept.color} border rounded-xl flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  
                  {/* Text */}
                  <h3 className="text-base font-extrabold text-gray-900 mb-3 uppercase tracking-wider">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-gray-500 mb-8 font-semibold leading-relaxed flex-grow">
                    {dept.desc}
                  </p>
                  
                  {/* Action Link */}
                  <Link 
                    to={`/catalogue?category=${dept.name}`} 
                    className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#0b3a1a] group-hover:text-[#d32f2f] transition-colors"
                  >
                    <span>Découvrir les Références</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
              );
            })}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              to="/catalogue" 
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#0b3a1a] hover:bg-emerald-800 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-emerald-950/10 hover:shadow-lg"
            >
              <span>Parcourir l'intégralité du Catalogue B2B</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Grands Projets & Références (Showcasing Enterprise Stature) */}
      <section className="py-24 bg-white border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#d32f2f] bg-red-50 px-3 py-1 rounded">
              Stature Corporative
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
              Nos Grands Chantiers de Référence
            </h2>
            <div className="w-20 h-1 bg-[#d32f2f] mx-auto"></div>
            <p className="text-base text-gray-600 font-semibold">
              SOCOICAM Sarl est le partenaire stratégique des plus grands maîtres d'ouvrage et entrepreneurs engagés dans l'émergence des infrastructures du Cameroun.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((proj, idx) => (
              <div 
                key={idx} 
                className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                {/* Image */}
                <div className="h-56 bg-gray-200 overflow-hidden relative">
                  <img 
                    src={proj.image} 
                    alt={proj.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <span className="absolute top-4 left-4 bg-emerald-600 text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">
                    {proj.tag}
                  </span>
                </div>

                {/* Details */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-extrabold text-gray-900 text-base uppercase tracking-wider">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-gray-200/50 mt-6 flex items-center justify-between text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">
                    <span>Statut Approvisionnement</span>
                    <span className="text-emerald-600 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                      Livré & Validé
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Distributed Brands section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-10">
            Nous Distribuons les Plus Grandes Marques Internationales
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {partners.map((brand, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-xl border border-gray-200 text-center hover:border-emerald-500/30 transition-all duration-300 cursor-pointer shadow-sm group hover:-translate-y-1"
              >
                <div className="text-xs font-black text-gray-800 uppercase tracking-widest group-hover:text-[#0b3a1a]">
                  {brand.name}
                </div>
                <div className="text-[9px] text-gray-400 font-bold uppercase tracking-wide mt-1">
                  {brand.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. High-end Call to Action direct WhatsApp */}
      <section className="py-20 bg-[#051c0d] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 z-10 pattern-grid-lg text-white"></div>
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl z-10"></div>
        
        <div className="relative z-20 max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
            Lancez Votre Projet avec SOCOICAM Sarl
          </h2>
          <p className="text-sm md:text-base text-emerald-100 max-w-2xl mx-auto font-medium">
            Maîtres d'ouvrage, ingénieurs et acheteurs B2B : notre équipe commerciale est à votre disposition pour chiffrer vos nomenclatures de chantiers directement sur WhatsApp.
          </p>
          <div className="pt-4">
            <a 
              href="https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20suis%20un%20professionnel%20et%20je%20souhaiterais%20entrer%20en%20relation%20commerciale%20pour%20un%20projet%20de%20BTP/Industrie."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25d366] hover:bg-[#128c7e] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-xl hover:-translate-y-0.5"
            >
              <Box className="w-4 h-4" />
              <span>Contacter la Direction Commerciale (WhatsApp)</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
