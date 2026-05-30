import React, { useState, useEffect } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { MessageCircle, X, Send, ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PRODUCTS } from '../../data/products';

export default function Layout() {
  const [cart, setCart] = useState<string[]>(() => {
    const saved = localStorage.getItem('socoicam_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  // Drawer States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  
  // Client Info States
  const [formName, setFormName] = useState('');
  const [formCompany, setFormCompany] = useState('');
  const [formCity, setFormCity] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMessage, setFormMessage] = useState('');

  // Floating Chat Widget States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('socoicam_cart', JSON.stringify(cart));
  }, [cart]);

  // Synchronize quantities with cart items (default to 1)
  useEffect(() => {
    const updatedQuantities = { ...quantities };
    let changed = false;
    
    cart.forEach(id => {
      if (!updatedQuantities[id]) {
        updatedQuantities[id] = 1;
        changed = true;
      }
    });

    Object.keys(updatedQuantities).forEach(id => {
      if (!cart.includes(id)) {
        delete updatedQuantities[id];
        changed = true;
      }
    });

    if (changed) {
      setQuantities(updatedQuantities);
    }
  }, [cart]);

  // Handle open drawer custom event listener
  useEffect(() => {
    const handleOpenDrawer = () => {
      setIsDrawerOpen(true);
    };
    window.addEventListener('open-quote-drawer', handleOpenDrawer);
    return () => window.removeEventListener('open-quote-drawer', handleOpenDrawer);
  }, []);

  const toggleCart = (id: string) => {
    setCart(prev => prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]);
  };

  const clearCart = () => {
    setCart([]);
  };

  const adjustQuantity = (id: string, amount: number) => {
    setQuantities(prev => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + amount);
      return { ...prev, [id]: next };
    });
  };

  const handleWhatsAppChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultText = chatMessage.trim() || "Bonjour SOCOICAM Sarl, je souhaiterais en savoir plus sur vos produits et services.";
    const url = `https://wa.me/237677897938?text=${encodeURIComponent(defaultText)}`;
    window.open(url, '_blank');
    setChatMessage('');
    setIsChatOpen(false);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const selectedProducts = cart.map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      const qty = quantities[id] || 1;
      return { product, qty };
    }).filter(item => item.product !== undefined);

    let messageText = `*SOCOICAM SARL - DEMANDE DE DEVIS COMMERCIAL*\n`;
    messageText += `----------------------------------------\n`;
    messageText += `*🏢 Entreprise :* ${formCompany || 'Non renseignée'}\n`;
    messageText += `*👤 Responsable :* ${formName}\n`;
    messageText += `*📞 Téléphone :* ${formPhone}\n`;
    messageText += `*📍 Ville de livraison :* ${formCity}\n`;
    
    if (formMessage.trim()) {
      messageText += `*💬 Notes client :* _${formMessage.trim()}_\n`;
    }
    
    messageText += `\n*📦 LISTE DES MATÉRIAUX DEMANDÉS :*\n`;
    selectedProducts.forEach((item, index) => {
      messageText += `${index + 1}. *${item.qty}x* ${item.product?.name} (REF: ${item.product?.reference})\n`;
      messageText += `   _Catégorie: ${item.product?.category}_\n`;
    });
    
    messageText += `----------------------------------------\n`;
    messageText += `_Généré depuis l'espace B2B de socoicam.com_`;

    const whatsappNumber = '237677897938';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
    
    window.open(whatsappUrl, '_blank');

    // Clean up
    clearCart();
    setFormName('');
    setFormCompany('');
    setFormCity('');
    setFormPhone('');
    setFormMessage('');
    setIsDrawerOpen(false);
  };

  const cartProducts = cart.map(id => {
    return PRODUCTS.find(p => p.id === id);
  }).filter((p): p is typeof PRODUCTS[0] => p !== undefined);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#f8faf7] relative">
      <Header cartLength={cart.length} onOpenDrawer={() => setIsDrawerOpen(true)} />
      
      <main className="flex-grow">
        <Outlet context={{ cart, toggleCart, clearCart }} />
      </main>
      
      <Footer />

      {/* Floating WhatsApp Widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        {/* Chat window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 sm:w-96 mb-4 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-[#0b3a1a] p-4 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center font-bold border-2 border-emerald-400">
                    S
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Service B2B SOCOICAM</h4>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                      <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider">En ligne</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors text-gray-200 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Body */}
              <div className="p-4 bg-gray-50 max-h-60 overflow-y-auto space-y-3">
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-gray-100 text-xs text-gray-600 leading-relaxed font-medium">
                  Bonjour ! 👋 Bienvenue chez SOCOICAM Sarl. Comment pouvons-nous vous aider aujourd'hui dans vos projets de BTP ou d'industrie ?
                </div>
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-gray-100 text-xs text-gray-600 leading-relaxed font-medium">
                  Posez-nous vos questions ou demandez un devis rapide en direct. Notre équipe commerciale vous répond instantanément !
                </div>
              </div>

              {/* Chat Footer / Input Form */}
              <form onSubmit={handleWhatsAppChatSubmit} className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Écrivez votre message ici..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  className="flex-grow border border-gray-200 rounded-full px-4 py-2 text-xs font-medium outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                />
                <button 
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full transition-colors shadow-md shrink-0 flex items-center justify-center cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse Button */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          aria-label="Discuter sur WhatsApp"
          className="relative bg-[#25d366] hover:bg-[#128c7e] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group cursor-pointer"
        >
          <span className="absolute inset-0 rounded-full bg-[#25d366] opacity-75 animate-ping group-hover:hidden"></span>
          <MessageCircle className="w-6 h-6 relative z-10" />
          
          <span className="absolute right-16 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Chatter sur WhatsApp
          </span>
        </button>
      </div>

      {/* B2B Slide-Over Quote Drawer (Rendered at Viewport Root) */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Drawer Container */}
            <div className="absolute inset-y-0 right-0 max-w-lg w-full flex pl-10">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-lg bg-white shadow-2xl flex flex-col h-full border-l border-gray-100"
              >
                {/* Drawer Header */}
                <div className="p-6 bg-[#0b3a1a] text-white flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="w-6 h-6 text-emerald-400" />
                    <div>
                      <h3 className="font-extrabold text-base uppercase tracking-wider">Demande de Devis B2B</h3>
                      <p className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider">{cart.length} référence(s) sélectionnée(s)</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-white cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Drawer Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                  {/* 1. Items List */}
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3 mb-4">
                      1. Articles sélectionnés
                    </h4>

                    {cartProducts.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30 text-gray-400" />
                        <p className="text-xs font-semibold uppercase tracking-wider">Votre panier est vide</p>
                        <Link 
                          to="/catalogue" 
                          onClick={() => setIsDrawerOpen(false)}
                          className="text-xs text-[#0b3a1a] hover:text-[#d32f2f] font-black underline mt-2 inline-block uppercase tracking-widest"
                        >
                          Consulter le Catalogue
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartProducts.map(product => {
                          const qty = quantities[product.id] || 1;
                          return (
                            <div key={product.id} className="flex gap-4 p-3 bg-gray-50 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors relative group">
                              <div className="w-16 h-16 rounded-md bg-white overflow-hidden border border-gray-200 shrink-0">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                              </div>
                              
                              <div className="flex-grow min-w-0 pr-6">
                                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest font-mono">
                                  REF: {product.reference}
                                </span>
                                <h5 className="font-bold text-xs text-gray-900 truncate leading-snug mb-1.5">
                                  {product.name}
                                </h5>
                                
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500 mr-2">Qte:</span>
                                  <button
                                    type="button"
                                    onClick={() => adjustQuantity(product.id, -1)}
                                    className="w-6 h-6 rounded bg-white hover:bg-gray-200 text-gray-600 flex items-center justify-center border border-gray-200 cursor-pointer text-xs"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="w-8 text-center text-xs font-black text-gray-900 bg-white py-0.5 border border-gray-200 rounded">
                                    {qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => adjustQuantity(product.id, 1)}
                                    className="w-6 h-6 rounded bg-white hover:bg-gray-200 text-gray-600 flex items-center justify-center border border-gray-200 cursor-pointer text-xs"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={() => toggleCart(product.id)}
                                className="absolute top-3 right-3 text-gray-400 hover:text-[#d32f2f] transition-colors p-1 rounded-full hover:bg-gray-200/50 cursor-pointer shrink-0"
                                aria-label="Supprimer l'article"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          );
                        })}

                        <button
                          type="button"
                          onClick={clearCart}
                          className="text-[10px] text-gray-400 hover:text-[#d32f2f] font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer ml-auto mt-2 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Vider le panier
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 2. Customer Form */}
                  {cartProducts.length > 0 && (
                    <form onSubmit={handleQuoteSubmit} className="space-y-5">
                      <h4 className="font-bold text-xs uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-3 mb-2">
                        2. Informations Professionnelles
                      </h4>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-500 mb-1.5">Nom Complet *</label>
                          <input
                            type="text"
                            required
                            value={formName}
                            onChange={(e) => setFormName(e.target.value)}
                            placeholder="Ex: Jean Dupont"
                            className="w-full border border-gray-200 rounded-lg p-2.5 text-xs font-semibold outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-500 mb-1.5">Entreprise / Société</label>
                          <input
                            type="text"
                            value={formCompany}
                            onChange={(e) => setFormCompany(e.target.value)}
                            placeholder="Ex: SARL BTP Cameroun"
                            className="w-full border border-gray-200 rounded-lg p-2.5 text-xs font-semibold outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-500 mb-1.5">Téléphone WhatsApp *</label>
                          <input
                            type="tel"
                            required
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            placeholder="Ex: +237 677 00 00 00"
                            className="w-full border border-gray-200 rounded-lg p-2.5 text-xs font-semibold outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-500 mb-1.5">Ville de livraison *</label>
                          <input
                            type="text"
                            required
                            value={formCity}
                            onChange={(e) => setFormCity(e.target.value)}
                            placeholder="Ex: Yaoundé, Douala, Garoua..."
                            className="w-full border border-gray-200 rounded-lg p-2.5 text-xs font-semibold outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] uppercase tracking-wider font-extrabold text-gray-500 mb-1.5">Instructions ou Message spécial (Optionnel)</label>
                        <textarea
                          rows={3}
                          value={formMessage}
                          onChange={(e) => setFormMessage(e.target.value)}
                          placeholder="Ex: Livraison demandée sous 48h..."
                          className="w-full border border-gray-200 rounded-lg p-2.5 text-xs font-semibold outline-none focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a]"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full mt-6 bg-[#25d366] hover:bg-[#128c7e] text-white rounded-xl py-4 px-6 text-xs font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-3 transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Envoyer la demande sur WhatsApp</span>
                      </button>
                      
                      <p className="text-[10px] text-gray-400 font-semibold text-center italic mt-2">
                        Votre devis sera instantanément formaté et transmis à notre service commercial sur WhatsApp.
                      </p>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
