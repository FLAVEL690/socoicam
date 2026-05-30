import { MapPin, Phone, Clock, Mail, MessageSquare, Compass } from 'lucide-react';
import { useState } from 'react';

interface StoreLocation {
  id: string;
  city: string;
  sub: string;
  address: string;
  phone: string;
  hours: string;
  whatsapp: string;
  mapCoords: { x: number; y: number }; // Percentage coordinate for SVG map
}

const LOCATIONS: StoreLocation[] = [
  { 
    id: '1', 
    city: 'Yaoundé (Siège Central & SAFCA)', 
    sub: 'Direction Générale et Espace B2B',
    address: 'SAFCA, B.P: 2592, Yaoundé, Cameroun', 
    phone: '+237 677 89 79 38', 
    hours: 'Lun - Sam: 07h30 - 18h00',
    whatsapp: 'https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20contacter%20la%20direction%20de%20l%27agence%20principale%20de%20Yaound%C3%A9%20(Si%C3%A8ge%20SAFCA).',
    mapCoords: { x: 52, y: 70 }
  },
  { 
    id: '2', 
    city: 'Yaoundé - Nkozoa Hub', 
    sub: 'Hub Logistique et Dépôt Central de Matériaux',
    address: 'Quartier Nkozoa, face au grand marché de gros, Yaoundé', 
    phone: '+237 693 70 60 96', 
    hours: 'Lun - Sam: 08h00 - 17h30',
    whatsapp: 'https://wa.me/237693706096?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20contacter%20l%27équipe%20logistique%20et%20dépôt%20de%20l%27agence%20de%20Yaound%C3%A9%20Nkozoa.',
    mapCoords: { x: 55, y: 65 }
  },
  { 
    id: '3', 
    city: 'Douala - Akwa Commerce', 
    sub: 'Agence Commerciale et Showroom de Matériaux',
    address: 'Boulevard de la Liberté, face Direction Générale Orange, Douala', 
    phone: '+237 677 89 79 38', 
    hours: 'Lun - Sam: 08h00 - 18h00',
    whatsapp: 'https://wa.me/237677897938?text=Bonjour%20SOCOICAM%20Sarl,%20je%20souhaiterais%20contacter%20l%27agence%20commerciale%20de%20Douala%20Akwa%20pour%20des%20mat%C3%A9riaux.',
    mapCoords: { x: 38, y: 68 }
  },
];

export default function LocationsPage() {
  const [selectedId, setSelectedId] = useState<string>('1');

  const selectedLoc = LOCATIONS.find(loc => loc.id === selectedId) || LOCATIONS[0];

  return (
    <div className="bg-[#f8faf7] min-h-screen">
      {/* Page Header */}
      <div className="bg-[#05140b] py-20 text-center relative overflow-hidden border-b-4 border-[#d32f2f]">
        <div className="absolute inset-0 opacity-15 z-10 pattern-grid-lg text-white"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
            Présence Nationale
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-4 tracking-tight uppercase">
            Réseau d'Agences & Dépôts
          </h1>
          <div className="w-16 h-1 bg-[#d32f2f] mx-auto mt-4"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col lg:flex-row gap-12 items-stretch">
        
        {/* Sidebar Locations List */}
        <div className="w-full lg:w-5/12 space-y-6 flex flex-col justify-start">
          <div className="space-y-2">
            <h2 className="text-xl font-black text-gray-900 uppercase tracking-wider">Nos Implantations Stratégiques</h2>
            <p className="text-xs text-gray-500 font-semibold leading-relaxed">
              Sélectionnez une agence dans la liste ou sur la carte interactive pour afficher ses coordonnées et la contacter directement sur WhatsApp.
            </p>
          </div>

          <div className="space-y-4">
             {LOCATIONS.map((loc) => {
               const isSelected = loc.id === selectedId;
               return (
                 <div 
                   key={loc.id} 
                   onClick={() => setSelectedId(loc.id)}
                   className={`bg-white p-6 rounded-2xl transition-all cursor-pointer relative border ${
                     isSelected 
                       ? 'border-[#0b3a1a] shadow-lg ring-2 ring-[#0b3a1a]/10 scale-[1.01]' 
                       : 'border-gray-200/60 shadow-sm hover:border-gray-300'
                   }`}
                 >
                    {loc.id === '1' && (
                      <span className="bg-[#0b3a1a] text-white text-[8px] font-black px-2.5 py-1 uppercase tracking-widest rounded-md absolute top-4 right-4">
                        Siège Central
                      </span>
                    )}
                    
                    <h3 className="font-extrabold text-xs uppercase tracking-widest text-[#d32f2f] mb-1">
                      {loc.city.split(' (')[0]}
                    </h3>
                    <h4 className="font-black text-sm text-gray-900 leading-snug mb-4">
                      {loc.sub}
                    </h4>
                    
                    <ul className="space-y-3 border-t border-gray-100 pt-4 text-xs font-semibold text-gray-600">
                       <li className="flex items-start">
                          <MapPin className="w-4.5 h-4.5 text-[#0b3a1a] mr-3 shrink-0 mt-0.5" />
                          <span>{loc.address}</span>
                       </li>
                       <li className="flex items-center">
                          <Phone className="w-4.5 h-4.5 text-[#0b3a1a] mr-3 shrink-0" />
                          <span>{loc.phone}</span>
                       </li>
                       <li className="flex items-center">
                          <Clock className="w-4.5 h-4.5 text-[#0b3a1a] mr-3 shrink-0" />
                          <span>{loc.hours}</span>
                       </li>
                    </ul>

                    {/* WhatsApp CTA */}
                    {isSelected && (
                      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <a 
                          href={loc.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#25d366] hover:bg-[#128c7e] text-white py-3 px-5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-md flex items-center gap-2 transition-colors w-full justify-center"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>Contacter l'agence (WhatsApp)</span>
                        </a>
                      </div>
                    )}
                 </div>
               );
             })}
          </div>
        </div>

        {/* Cameroon Interactive SVG Map Section */}
        <div className="flex-1 bg-white p-6 rounded-3xl border border-gray-200/60 shadow-sm flex flex-col">
           <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
             <div className="flex items-center gap-2">
               <Compass className="w-5 h-5 text-[#0b3a1a]" />
               <h3 className="font-extrabold text-sm uppercase tracking-widest text-gray-900">Cartographie Opérationnelle</h3>
             </div>
             <span className="text-[9px] font-black uppercase tracking-widest text-[#0b3a1a] bg-emerald-50 px-2.5 py-1 rounded-md">
               Axe Sud / Littoral Actif
             </span>
           </div>

           {/* Interactive SVG Frame */}
           <div className="flex-grow bg-[#05140b]/5 rounded-2xl border border-gray-100 flex items-center justify-center p-8 relative overflow-hidden min-h-[450px]">
             {/* Map Grid Background pattern */}
             <div className="absolute inset-0 pattern-grid-lg text-[#05140b]/[0.02]"></div>

             {/* Dynamic Cameroun Simplified Technical SVG outline */}
             <svg 
               viewBox="0 0 400 500" 
               className="w-full max-w-sm h-full drop-shadow-xl relative z-10"
               style={{ maxHeight: '420px' }}
             >
               {/* Cameroon vector path */}
               <path
                 d="M200,10 L250,50 L270,70 L280,100 L300,130 L290,160 L240,190 L250,220 L270,250 L240,280 L255,320 L270,350 L230,420 L210,480 L180,490 L160,450 L140,440 L110,450 L110,410 L130,370 L100,350 L120,330 L80,310 L70,280 L90,260 L60,250 L80,220 L110,210 L140,220 L150,190 L170,160 L180,120 L195,60 Z"
                 fill="#ffffff"
                 stroke="#0b3a1a"
                 strokeWidth="2.5"
                 strokeLinejoin="round"
                 className="transition-all duration-300"
               />

               {/* Grid overlay lines on map for hi-tech blueprint effect */}
               <line x1="50" y1="0" x2="50" y2="500" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="150" y1="0" x2="150" y2="500" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="250" y1="0" x2="250" y2="500" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="350" y1="0" x2="350" y2="500" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="0" y1="100" x2="400" y2="100" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="0" y1="200" x2="400" y2="200" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="0" y1="300" x2="400" y2="300" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />
               <line x1="0" y1="400" x2="400" y2="400" stroke="#0b3a1a" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.1" />

               {/* Connection logistial path lines between Douala and Yaoundé */}
               <path 
                 d="M 152 340 Q 180 345 208 350" 
                 fill="none" 
                 stroke="#d32f2f" 
                 strokeWidth="2.5" 
                 strokeDasharray="5 5" 
                 opacity="0.75" 
                 className="animate-pulse"
               />

               {/* Interactive Location Points */}
               {LOCATIONS.map((loc) => {
                 const isSelected = loc.id === selectedId;
                 
                 // Map mock percentages to SVG coordinates
                 // 0-100 to 0-400 for X, and 0-500 for Y
                 const svgX = (loc.mapCoords.x / 100) * 400;
                 const svgY = (loc.mapCoords.y / 100) * 500;

                 return (
                   <g 
                     key={loc.id} 
                     onClick={() => setSelectedId(loc.id)}
                     className="cursor-pointer group"
                   >
                     {/* Pulsating Glow Ring (only when selected) */}
                     {isSelected ? (
                       <circle 
                         cx={svgX} 
                         cy={svgY} 
                         r="20" 
                         fill="#0b3a1a" 
                         opacity="0.25"
                         className="animate-ping" 
                         style={{ transformOrigin: `${svgX}px ${svgY}px` }}
                       />
                     ) : (
                       <circle 
                         cx={svgX} 
                         cy={svgY} 
                         r="14" 
                         fill="#d32f2f" 
                         opacity="0.15"
                         className="hover:scale-125 transition-transform"
                         style={{ transformOrigin: `${svgX}px ${svgY}px` }}
                       />
                     )}

                     {/* Center Core dot */}
                     <circle 
                       cx={svgX} 
                       cy={svgY} 
                       r={isSelected ? 7 : 5} 
                       fill={isSelected ? '#0b3a1a' : '#d32f2f'} 
                       stroke="#ffffff"
                       strokeWidth="2"
                       className="transition-all duration-300"
                     />

                     {/* Label on Map */}
                     <text
                       x={svgX + 12}
                       y={svgY + 4}
                       fill={isSelected ? '#0b3a1a' : '#4b5563'}
                       className="font-black text-[10px] uppercase tracking-wider select-none bg-white font-sans"
                       style={{ 
                         fontWeight: isSelected ? '900' : '700', 
                         filter: 'drop-shadow(1px 1px 2px rgba(255,255,255,1))' 
                       }}
                     >
                       {loc.id === '1' ? 'YAOUNDÉ (SIÈGE)' : loc.id === '2' ? 'NKOZOA HUB' : 'DOUALA AKWA'}
                     </text>
                   </g>
                 );
               })}
             </svg>
             
             {/* Dynamic tooltip on the bottom of the map */}
             <div className="absolute bottom-4 left-4 right-4 bg-[#05140b] text-white p-3 rounded-xl border border-white/10 z-20 flex justify-between items-center gap-4 shadow-md">
               <div>
                 <span className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">Agence Sélectionnée</span>
                 <h4 className="font-extrabold text-[11px] uppercase tracking-wider">{selectedLoc.city.split(' (')[0]}</h4>
               </div>
               <span className="text-[10px] text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded font-black tracking-widest uppercase">
                 Cliquez pour interagir
               </span>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
