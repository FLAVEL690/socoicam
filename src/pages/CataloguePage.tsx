import { useState, useEffect } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { Search, Filter, ShoppingCart, Plus, Check } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';

export default function CataloguePage() {
  const { cart, toggleCart } = useOutletContext<{ cart: string[]; toggleCart: (id: string) => void }>();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Toutes');

  // Handle category pre-filtering from HomePage links
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Toutes' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const triggerDrawerOpen = () => {
    window.dispatchEvent(new CustomEvent('open-quote-drawer'));
  };

  return (
    <div className="bg-[#f8faf7] min-h-screen">
      {/* Page Header */}
      <div className="bg-[#05140b] py-14 border-b-4 border-[#d32f2f] relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 z-10 pattern-grid-lg text-white"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center relative z-20 gap-6">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
              Espace B2B & Approvisionnement
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-white mt-3 tracking-tight uppercase">
              Catalogue Professionnel
            </h1>
            <p className="text-gray-300 text-xs sm:text-sm font-semibold mt-1">
              Commandez en direct vos aciers, ciments, outillage et fournitures industrielles certifiées.
            </p>
          </div>
          
          {/* Mini Cart Status */}
          <div 
            onClick={triggerDrawerOpen}
            className="bg-white rounded-2xl p-4 px-6 flex items-center shadow-lg border border-gray-100 hover:border-emerald-500/30 cursor-pointer transform hover:-translate-y-0.5 transition-all group shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-[#0b3a1a] mr-4 shrink-0 group-hover:bg-[#0b3a1a] group-hover:text-white transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div className="mr-6">
              <div className="text-[9px] uppercase tracking-widest text-gray-400 font-extrabold">Panier de devis</div>
              <div className="font-black text-gray-900 text-sm">{cart.length} RÉFÉRENCE(S)</div>
            </div>
            <button className="bg-[#d32f2f] hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-wider shadow transition-colors cursor-pointer shrink-0">
              Chiffrer le devis
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200/60 sticky top-28">
            <div className="flex items-center mb-6 pb-3 border-b border-gray-100">
              <Filter className="w-4 h-4 text-[#0b3a1a] mr-2.5" />
              <h2 className="font-extrabold text-xs uppercase tracking-widest text-gray-950">Filtrer par Catégorie</h2>
            </div>
            <ul className="space-y-1.5">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSearchParams(cat === 'Toutes' ? {} : { category: cat });
                    }}
                    className={`text-left w-full text-xs font-bold uppercase tracking-wider transition-all py-3 px-4 rounded-xl flex items-center justify-between cursor-pointer ${
                      selectedCategory === cat 
                        ? 'text-white bg-[#0b3a1a] shadow-md shadow-emerald-950/15' 
                        : 'text-gray-500 hover:text-[#0b3a1a] hover:bg-gray-50'
                    }`}
                  >
                    <span>{cat}</span>
                    {selectedCategory === cat && <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Search Bar */}
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200/60 mb-8 flex items-center gap-4 focus-within:border-emerald-500/30 transition-colors">
            <Search className="w-5 h-5 text-gray-400 shrink-0 ml-2" />
            <input 
              type="text" 
              placeholder="Rechercher une référence technique (ex: HA12, R2V, CPJ35), un nom de produit ou une marque..." 
              className="w-full bg-transparent border-none focus:ring-0 text-gray-950 placeholder-gray-400 outline-none font-semibold text-xs sm:text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => {
              const inCart = cart.includes(product.id);
              return (
                <div 
                  key={product.id} 
                  className="bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden hover:border-[#0b3a1a]/30 hover:shadow-xl transition-all duration-300 group relative flex flex-col justify-between"
                >
                  {/* Status Badges */}
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                    {product.isNew && (
                      <span className="bg-[#d32f2f] text-white text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md shadow">
                        Nouveau
                      </span>
                    )}
                    <span className="bg-white/90 backdrop-blur-sm text-[#0b3a1a] border border-gray-200 text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md shadow-sm">
                      Stock Garanti
                    </span>
                  </div>

                  {/* Image wrapper */}
                  <div className="h-52 bg-gray-50 overflow-hidden border-b border-gray-100 flex items-center justify-center p-4">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover rounded-lg group-hover:scale-103 transition-transform duration-300" 
                    />
                  </div>

                  {/* Text details */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[9px] font-black uppercase tracking-widest text-gray-400 mb-2">
                        <span>REF: <span className="text-gray-900 font-mono">{product.reference}</span></span>
                        <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{product.category}</span>
                      </div>
                      <h3 className="font-extrabold text-gray-900 text-sm mb-2 group-hover:text-[#0b3a1a] transition-colors leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 font-semibold leading-relaxed mb-6 line-clamp-3">
                        {product.description}
                      </p>
                    </div>

                    <button 
                      type="button"
                      onClick={() => toggleCart(product.id)}
                      className={`w-full py-3.5 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center transition-all cursor-pointer shadow-sm ${
                        inCart 
                          ? 'bg-emerald-50 text-[#0b3a1a] border border-[#0b3a1a]/40 shadow-inner' 
                          : 'bg-[#0b3a1a] text-white hover:bg-emerald-800'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          <span>Ajouté au panier</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 mr-2" />
                          <span>Ajouter au devis B2B</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Empty search results state */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-24 bg-white rounded-3xl border border-gray-200/60 shadow-sm">
              <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-gray-300 opacity-50" />
              <h3 className="font-extrabold text-gray-900 text-base uppercase tracking-wider">Aucune référence trouvée</h3>
              <p className="text-gray-500 text-xs font-semibold max-w-sm mx-auto mt-2">
                Aucun produit ne correspond à votre terme ou catégorie. Réessayez avec des termes plus larges ou contactez-nous.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('Toutes');
                  setSearchParams({});
                }}
                className="mt-6 bg-[#0b3a1a] text-white font-black text-xs uppercase tracking-widest py-3 px-6 rounded-xl hover:bg-emerald-800 cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
