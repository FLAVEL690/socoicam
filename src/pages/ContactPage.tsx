import { Mail, Phone, MapPin, Send, Upload, ShieldCheck, Building } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formType, setFormType] = useState<'contact' | 'devis'>('devis');

  // Devis Pro State
  const [devisCompany, setDevisCompany] = useState('');
  const [devisTaxId, setDevisTaxId] = useState('');
  const [devisName, setDevisName] = useState('');
  const [devisEmail, setDevisEmail] = useState('');
  const [devisPhone, setDevisPhone] = useState('');
  const [devisCity, setDevisCity] = useState('');
  const [devisDetails, setDevisDetails] = useState('');

  // Contact State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const handleDevisSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile B2B Quote WhatsApp message
    let messageText = `*SOCOICAM SARL - DEMANDE DE DEVIS PRO*\n`;
    messageText += `----------------------------------------\n`;
    messageText += `*🏢 Société :* ${devisCompany}\n`;
    messageText += `*📄 N° Contribuable :* ${devisTaxId || 'Non renseigné'}\n`;
    messageText += `*👤 Nom du Contact :* ${devisName}\n`;
    messageText += `*📧 Email :* ${devisEmail}\n`;
    messageText += `*📞 Téléphone :* ${devisPhone}\n`;
    messageText += `*📍 Ville de livraison :* ${devisCity}\n`;
    messageText += `\n*💬 Détails techniques demandés :*\n${devisDetails}\n`;
    messageText += `----------------------------------------\n`;
    messageText += `_Soumis depuis le formulaire de contact SOCOICAM_`;

    const url = `https://wa.me/237677897938?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank');

    // Reset fields
    setDevisCompany('');
    setDevisTaxId('');
    setDevisName('');
    setDevisEmail('');
    setDevisPhone('');
    setDevisCity('');
    setDevisDetails('');
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile Institutional Contact WhatsApp message
    let messageText = `*SOCOICAM SARL - INQUIÉTUDE / CONTACT INSTITUTIONNEL*\n`;
    messageText += `----------------------------------------\n`;
    messageText += `*👤 Nom Complet :* ${contactName}\n`;
    messageText += `*📧 Email :* ${contactEmail}\n`;
    messageText += `*📞 Téléphone :* ${contactPhone}\n`;
    messageText += `*📌 Sujet :* ${contactSubject || 'Information générale'}\n`;
    messageText += `\n*💬 Message client :*\n${contactMessage}\n`;
    messageText += `----------------------------------------\n`;
    messageText += `_Soumis depuis le formulaire institutionnel SOCOICAM_`;

    const url = `https://wa.me/237677897938?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank');

    // Reset fields
    setContactName('');
    setContactEmail('');
    setContactPhone('');
    setContactSubject('');
    setContactMessage('');
  };

  return (
    <div className="bg-[#f8faf7] min-h-screen pb-24">
      {/* Page Header */}
      <div className="bg-[#05140b] py-20 text-center relative overflow-hidden border-b-4 border-[#d32f2f]">
        <div className="absolute inset-0 opacity-15 z-10 pattern-grid-lg text-white"></div>
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1.5 rounded-md">
            Secrétariat Commercial & Technique
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-4 tracking-tight uppercase">
            Contact & Devis Commercial
          </h1>
          <div className="w-16 h-1 bg-[#d32f2f] mx-auto mt-4"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col items-stretch lg:flex-row gap-12">
        
        {/* Contact Info Sidebar */}
        <div className="w-full lg:w-4/12 space-y-8 flex flex-col justify-start">
          <div className="bg-white border border-gray-200/60 p-8 rounded-2xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#0b3a1a]"></div>
            <h3 className="text-sm font-extrabold text-gray-900 mb-8 uppercase tracking-widest pb-2 border-b border-gray-100">
              Direction Commerciale
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-5.5 h-5.5 text-[#0b3a1a] mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs mb-1 uppercase tracking-wider text-gray-900">Siège Social SAFCA</h4>
                  <p className="text-gray-500 text-xs font-semibold leading-relaxed">Face immeuble SAFCA, B.P: 2592<br/>Yaoundé, Cameroun</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Phone className="w-5.5 h-5.5 text-[#0b3a1a] mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs mb-1 uppercase tracking-wider text-gray-900">Assistance Téléphonique</h4>
                  <p className="text-gray-500 text-xs font-bold leading-relaxed font-mono text-emerald-800">+237 677 89 79 38<br/>+237 693 70 60 96</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <Mail className="w-5.5 h-5.5 text-[#0b3a1a] mr-4 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs mb-1 uppercase tracking-wider text-gray-900">Email Officiel</h4>
                  <a href="mailto:socoicam@gmail.com" className="text-[#0b3a1a] hover:text-[#d32f2f] hover:underline font-extrabold text-xs">
                    socoicam@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0b3a1a] text-white p-8 rounded-2xl shadow-sm border border-emerald-950/20 relative overflow-hidden flex-grow flex flex-col justify-between">
            <div className="absolute inset-0 opacity-5 pattern-grid-lg text-white"></div>
            <div className="space-y-4">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
              <h3 className="font-extrabold text-sm uppercase tracking-wider">Traitement Prioritaire B2B</h3>
              <p className="text-xs text-emerald-100 font-semibold leading-relaxed">
                Les demandes avec numéro de contribuable ou envoyées par les entreprises du BTP font l'objet d'un chiffrage sous 4h ouvrées.
              </p>
            </div>
            <div className="pt-8 text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
              SOCOICAM Sarl &copy; {new Date().getFullYear()}
            </div>
          </div>
        </div>

        {/* Forms Area */}
        <div className="flex-grow w-full bg-white rounded-2xl shadow-sm border border-gray-200/60 overflow-hidden flex flex-col">
          {/* Tabs */}
          <div className="flex border-b border-gray-100 bg-gray-50/50">
            <button 
              onClick={() => setFormType('devis')}
              className={`flex-1 py-5 px-6 text-center font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                formType === 'devis' 
                  ? 'bg-white text-[#0b3a1a] border-t-4 border-t-[#0b3a1a]' 
                  : 'text-gray-500 hover:bg-gray-100 border-t-4 border-transparent'
              }`}
            >
              1. Demande de Devis Pro
            </button>
            <button 
              onClick={() => setFormType('contact')}
              className={`flex-1 py-5 px-6 text-center font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer ${
                formType === 'contact' 
                  ? 'bg-white text-[#0b3a1a] border-t-4 border-t-[#0b3a1a]' 
                  : 'text-gray-500 hover:bg-gray-100 border-t-4 border-transparent'
              }`}
            >
              2. Contact Institutionnel
            </button>
          </div>

          {/* Form Devis */}
          <div className="p-8 md:p-10 flex-grow">
            {formType === 'devis' && (
              <form onSubmit={handleDevisSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Société / Entreprise *</label>
                    <input 
                      type="text" 
                      required
                      value={devisCompany}
                      onChange={(e) => setDevisCompany(e.target.value)}
                      placeholder="Ex: ETS Cameroun BTP"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Numéro de Contribuable (Optionnel)</label>
                    <input 
                      type="text" 
                      value={devisTaxId}
                      onChange={(e) => setDevisTaxId(e.target.value)}
                      placeholder="Ex: M128000XXXXXX"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Nom du Contact *</label>
                    <input 
                      type="text" 
                      required
                      value={devisName}
                      onChange={(e) => setDevisName(e.target.value)}
                      placeholder="Ex: M. Jean Dupont"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Email Professionnel *</label>
                    <input 
                      type="email" 
                      required
                      value={devisEmail}
                      onChange={(e) => setDevisEmail(e.target.value)}
                      placeholder="Ex: contact@entreprise.com"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Téléphone WhatsApp *</label>
                    <input 
                      type="tel" 
                      required
                      value={devisPhone}
                      onChange={(e) => setDevisPhone(e.target.value)}
                      placeholder="Ex: +237 677 89 79 38"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Ville de livraison *</label>
                    <input 
                      type="text" 
                      required
                      value={devisCity}
                      onChange={(e) => setDevisCity(e.target.value)}
                      placeholder="Ex: Douala, Yaoundé, Garoua..."
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Détails de la demande (Références, Quantités, Délais) *</label>
                  <textarea 
                    rows={5} 
                    required
                    value={devisDetails}
                    onChange={(e) => setDevisDetails(e.target.value)}
                    placeholder="Veuillez lister les références souhaitées (ex: 200 sacs de ciment CPJ-35, 50 barres fer HA12, etc.)"
                    className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#25d366] hover:bg-[#128c7e] text-white font-black text-xs uppercase tracking-widest py-4 px-6 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2.5 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Soumettre ma demande via WhatsApp</span>
                </button>
              </form>
            )}

            {/* Form Contact */}
            {formType === 'contact' && (
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Nom Complet *</label>
                    <input 
                      type="text" 
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ex: M. Jean Dupont"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Email *</label>
                    <input 
                      type="email" 
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Ex: j.dupont@gmail.com"
                      className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Téléphone WhatsApp *</label>
                  <input 
                    type="tel" 
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="Ex: +237 693 70 60 96"
                    className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                  />
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Sujet Institutionnel *</label>
                  <select 
                    required
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-3 outline-none bg-white font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                  >
                     <option value="">Sélectionnez un sujet</option>
                     <option value="Demande d'information générale">Demande d'information générale</option>
                     <option value="Devenir Partenaire / Fournisseur">Devenir Partenaire / Fournisseur</option>
                     <option value="Recrutement & Carrières">Recrutement & Carrières</option>
                     <option value="Autre demande">Autre demande</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-[9px] uppercase tracking-widest font-extrabold text-gray-500 mb-2">Votre Message *</label>
                  <textarea 
                    rows={5} 
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Comment pouvons-nous vous aider aujourd'hui ?"
                    className="w-full border border-gray-200 rounded-lg p-3 outline-none font-semibold text-xs sm:text-sm focus:border-[#0b3a1a] focus:ring-1 focus:ring-[#0b3a1a] transition-all" 
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#05140b] hover:bg-[#0b3a1a] text-white font-black text-xs uppercase tracking-widest py-4 px-6 rounded-xl shadow-lg transition-colors flex justify-center items-center gap-2.5 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Envoyer mon message sur WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
