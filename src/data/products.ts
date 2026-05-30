import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // Matériaux de construction
  { 
    id: '1', 
    reference: 'CM-CPJ35-CM', 
    name: 'Ciment Portland CPJ-35 Cimencam', 
    category: 'Matériaux de construction', 
    description: 'Ciment de haute qualité pour fondations, béton armé et travaux de maçonnerie courante. Conforme aux normes NC 234.', 
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '2', 
    reference: 'FE-HA12-12M', 
    name: 'Fer à Béton Haute Adhérence 12mm', 
    category: 'Matériaux de construction', 
    description: 'Barres d\'acier nervurées FE E500 pour structures en béton armé exigentes. Longueur standard de 12 mètres.', 
    image: 'https://images.unsplash.com/photo-1533663673322-9907be118833?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '7', 
    reference: 'IP-STD140-AC', 
    name: 'Poutrelle IPN 140 Acier S235JR', 
    category: 'Matériaux de construction', 
    description: 'Profilé en I laminé à chaud pour charpentes métalliques, linteaux et structures portantes lourdes.', 
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: true 
  },

  // Mécanique & Outillage
  { 
    id: '3', 
    reference: 'PE-BOSH850-PR', 
    name: 'Perceuse à Percussion Pro Bosch GSB 21-2 RE', 
    category: 'Mécanique', 
    description: 'Moteur ultra-performant de 850W à couple élevé pour les applications les plus difficiles (diamètre de perçage béton 22mm).', 
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '8', 
    reference: 'GE-KIPOR15-TR', 
    name: 'Groupe Électrogène Insonorisé Diesel 15kVA', 
    category: 'Mécanique', 
    description: 'Générateur industriel triphasé Kipor, moteur refroidi par eau, idéal pour secours de chantiers et sites isolés.', 
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: true 
  },

  // Menuiserie
  { 
    id: '9', 
    reference: 'QU-CHARN-4X4', 
    name: 'Charnière Invisible Renforcée 3D', 
    category: 'Menuiserie', 
    description: 'Charnière haut de gamme pour portes lourdes en bois ou métal, réglable en 3 dimensions, finition nickelée.', 
    image: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },

  // Plomberie
  { 
    id: '4', 
    reference: 'VA-LAIT20-PN25', 
    name: 'Vanne d\'Arrêt Sphérique Laiton 2" PN25', 
    category: 'Plomberie', 
    description: 'Vanne à boisseau sphérique pour réseaux d\'eau industriels et BTP, passage intégral, étanchéité PTFE renforcée.', 
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '10', 
    reference: 'TU-PVC110-PR10', 
    name: 'Tube PVC Pression DN 110 PN10', 
    category: 'Plomberie', 
    description: 'Longueur de 6m à coller, qualité alimentaire pour adduction d\'eau potable et évacuations industrielles sous pression.', 
    image: 'https://images.unsplash.com/photo-1542060748-10c28b629f6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },

  // Électricité
  { 
    id: '5', 
    reference: 'CA-R2V3G25-NX', 
    name: 'Câble Électrique Armé R2V Nexans 3x2.5mm²', 
    category: 'Électricité', 
    description: 'Couronne de 100 mètres de câble rigide en cuivre pour installations électriques industrielles fixes et colonnes montantes.', 
    image: 'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '11', 
    reference: 'IN-LEG16A-DX3', 
    name: 'Disjoncteur Phase+Neutre Legrand DX³ 16A', 
    category: 'Électricité', 
    description: 'Disjoncteur magnétothermique courbe C, pouvoir de coupure 4500A, pour la protection des circuits de prises de courant.', 
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: true 
  },

  // Peinture
  { 
    id: '6', 
    reference: 'PE-ACR25-SEIG', 
    name: 'Peinture Acrylique Seignory Hermina 25Kg', 
    category: 'Peinture', 
    description: 'Peinture mate professionnelle à base de résine alkyde pour murs intérieurs et plafonds. Grand pouvoir couvrant et lessivable.', 
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: false 
  },
  { 
    id: '12', 
    reference: 'PE-EPOX-SOL20', 
    name: 'Peinture Époxy Bicomposante Sol Trafic Intense 20Kg', 
    category: 'Peinture', 
    description: 'Système époxy sans solvant pour sols industriels, garages, entrepôts. Haute résistance mécanique et chimique aux huiles/acides.', 
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', 
    isNew: true 
  }
];

export const CATEGORIES = ['Toutes', 'Matériaux de construction', 'Mécanique', 'Menuiserie', 'Plomberie', 'Électricité', 'Peinture'];
