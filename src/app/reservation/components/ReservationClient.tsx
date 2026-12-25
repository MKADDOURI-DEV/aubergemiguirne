'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingBar from '@/components/BookingBar';
import WhatsAppButton from '@/components/WhatsAppButton';
import AppImage from '@/components/ui/AppImage';
import { AUBERGE_CONFIG, getWhatsAppUrl } from '@/lib/config';

type FormData = {
  nom: string;
  email: string;
  telephone: string;
  arrivee: string;
  depart: string;
  adultes: string;
  enfants: string;
  chambres: string;
  typeChambre: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const roomTypes = [
{ fr: 'Chambre Double', en: 'Double Room' },
{ fr: 'Chambre Twin', en: 'Twin Room' },
{ fr: 'Chambre Quadruple', en: 'Quadruple Room' },
{ fr: 'Suite avec Balcon', en: 'Suite with Balcony' },
{ fr: 'Suite', en: 'Suite' },
{ fr: 'Pas de préférence', en: 'No preference' }];


export default function ReservationClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [formData, setFormData] = useState<FormData>({
    nom: '', email: '', telephone: '', arrivee: '', depart: '',
    adultes: '2', enfants: '0', chambres: '1', typeChambre: '', message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.nom.trim()) newErrors.nom = t('Le nom est requis', 'Name is required');
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = t('Email invalide', 'Invalid email');
    if (!formData.telephone.trim()) newErrors.telephone = t('Le téléphone est requis', 'Phone is required');
    if (!formData.arrivee) newErrors.arrivee = t("La date d'arrivée est requise", 'Arrival date required');
    if (!formData.depart) newErrors.depart = t('La date de départ est requise', 'Departure date required');
    if (formData.arrivee && formData.depart && formData.arrivee >= formData.depart) {
      newErrors.depart = t('La date de départ doit être après l\'arrivée', 'Departure must be after arrival');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Pas de backend : la demande part sur WhatsApp
    const f = formData;
    window.open(getWhatsAppUrl(
      `Demande de réservation\nNom: ${f.nom}\nEmail: ${f.email}\nTél: ${f.telephone}\nArrivée: ${f.arrivee}\nDépart: ${f.depart}\nAdultes: ${f.adultes}, Enfants: ${f.enfants}, Chambres: ${f.chambres}\nType: ${f.typeChambre}\n${f.message}`
    ), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const inputClass = (field: keyof FormData) =>
  `w-full px-4 py-3 rounded-xl border text-foreground bg-card text-sm transition-colors ${
  errors[field] ? 'border-red-400 bg-red-50' : 'border-border hover:border-muted focus:border-primary'}`;


  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <AppImage
            src="https://img.rocket.new/generatedImages/rocket_gen_img_450e94fa2-1791197401919.png"
            alt="Vue panoramique des Gorges du Dadès depuis la terrasse de l'Auberge Miguirne, ciel bleu et falaises rouges"
            fill
            priority
            className="object-cover"
            sizes="100vw" />
          
          <div className="absolute inset-0 bg-brown-deep/70" />
        </div>
        <div className="relative z-10 container-wide pb-10 pt-28">
          <h1 className="font-display text-4xl md:text-5xl text-white font-semibold">
            {t('Réservation', 'Reservation')}
          </h1>
          <p className="text-white/70 mt-2">
            {t('Auberge Miguirne "Chez Ali" — Gorges du Dadès', 'Auberge Miguirne "Chez Ali" — Dadès Gorges')}
          </p>
        </div>
      </section>

      <div className="container-wide pt-10">
        <BookingBar lang={lang} />
      </div>

      <section className="section-padding">
        <div className="container-wide max-w-5xl mx-auto">
          {!submitted ?
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
                  <h2 className="font-display text-2xl text-foreground mb-2">
                    {t('Demande de réservation', 'Reservation request')}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">
                    {t(
                    'Remplissez ce formulaire et nous vous confirmerons les disponibilités dans les plus brefs délais.',
                    'Fill in this form and we will confirm availability as soon as possible.'
                  )}
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Dates row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          {t("Date d'arrivée", 'Arrival date')} *
                        </label>
                        <input
                        type="date"
                        name="arrivee"
                        value={formData.arrivee}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={inputClass('arrivee')} />
                      
                        {errors.arrivee && <p className="text-red-500 text-xs mt-1">{errors.arrivee}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          {t('Date de départ', 'Departure date')} *
                        </label>
                        <input
                        type="date"
                        name="depart"
                        value={formData.depart}
                        onChange={handleChange}
                        min={formData.arrivee || new Date().toISOString().split('T')[0]}
                        className={inputClass('depart')} />
                      
                        {errors.depart && <p className="text-red-500 text-xs mt-1">{errors.depart}</p>}
                      </div>
                    </div>

                    {/* Guests row */}
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Adultes', 'Adults')}</label>
                        <select name="adultes" value={formData.adultes} onChange={handleChange} className={inputClass('adultes')}>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Enfants', 'Children')}</label>
                        <select name="enfants" value={formData.enfants} onChange={handleChange} className={inputClass('enfants')}>
                          {[0, 1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Chambres', 'Rooms')}</label>
                        <select name="chambres" value={formData.chambres} onChange={handleChange} className={inputClass('chambres')}>
                          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Room type */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        {t('Type de chambre', 'Room type')}
                      </label>
                      <select name="typeChambre" value={formData.typeChambre} onChange={handleChange} className={inputClass('typeChambre')}>
                        <option value="">{t('Sélectionner...', 'Select...')}</option>
                        {roomTypes.map((rt) =>
                      <option key={rt.fr} value={rt.fr}>{t(rt.fr, rt.en)}</option>
                      )}
                      </select>
                    </div>

                    {/* Personal info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          {t('Nom complet', 'Full name')} *
                        </label>
                        <input
                        type="text"
                        name="nom"
                        value={formData.nom}
                        onChange={handleChange}
                        placeholder={t('Votre nom', 'Your name')}
                        className={inputClass('nom')} />
                      
                        {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">
                          {t('Téléphone', 'Phone')} *
                        </label>
                        <input
                        type="tel"
                        name="telephone"
                        value={formData.telephone}
                        onChange={handleChange}
                        placeholder="+33 6 00 00 00 00"
                        className={inputClass('telephone')} />
                      
                        {errors.telephone && <p className="text-red-500 text-xs mt-1">{errors.telephone}</p>}
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                      <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      className={inputClass('email')} />
                    
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        {t('Message (optionnel)', 'Message (optional)')}
                      </label>
                      <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder={t('Demandes spéciales, questions...', 'Special requests, questions...')}
                      className={`${inputClass('message')} resize-none`} />
                    
                    </div>

                    <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    
                      {submitting ?
                    <>
                          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 12a9 9 0 11-6.219-8.56" />
                          </svg>
                          {t('Envoi en cours...', 'Sending...')}
                        </> :

                    t('Envoyer ma demande', 'Send my request')
                    }
                    </button>
                  </form>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-5">
                {/* WhatsApp CTA */}
                <div className="bg-[#25D366]/10 border border-[#25D366]/30 rounded-2xl p-5">
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {t('Réservation rapide', 'Quick booking')}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {t('Contactez-nous directement sur WhatsApp pour une réponse immédiate.', 'Contact us directly on WhatsApp for an immediate response.')}
                  </p>
                  <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#25D366] text-white rounded-full font-semibold text-sm hover:bg-[#1EBE5A] transition-colors">
                  
                    WhatsApp
                  </a>
                </div>

                {/* Contact info */}
                <div className="bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-semibold text-foreground mb-4">{t('Contact direct', 'Direct contact')}</h3>
                  <div className="space-y-3 text-sm">
                    <a href={`tel:${AUBERGE_CONFIG.contact.phone1Raw}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                      {AUBERGE_CONFIG.contact.phone1}
                    </a>
                    <a href={`tel:${AUBERGE_CONFIG.contact.phone2Raw}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                      {AUBERGE_CONFIG.contact.phone2}
                    </a>
                    <a href={`mailto:${AUBERGE_CONFIG.contact.email}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                      {AUBERGE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                {/* Note */}
                <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5 text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">ℹ️ {t('Information', 'Information')}</p>
                  <p>{t('Les disponibilités vous seront confirmées par email ou WhatsApp. Aucun paiement n\'est requis à ce stade.', 'Availability will be confirmed by email or WhatsApp. No payment is required at this stage.')}</p>
                </div>
              </div>
            </div> : (

          /* Success state */
          <div className="max-w-lg mx-auto text-center py-16">
              <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="font-display text-3xl text-foreground mb-4">
                {t('Demande envoyée !', 'Request sent!')}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t(
                'Merci, votre demande a bien été envoyée. Nous vous contacterons prochainement pour confirmer les disponibilités et les détails de votre séjour.',
                'Thank you, your request has been sent. We will contact you shortly to confirm availability and the details of your stay.'
              )}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-semibold text-sm">
                
                  {t('Confirmer via WhatsApp', 'Confirm via WhatsApp')}
                </a>
                <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 border border-border text-foreground rounded-full font-medium text-sm hover:bg-cream-dark transition-colors">
                
                  {t('Nouvelle demande', 'New request')}
                </button>
              </div>
            </div>)
          }
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>);

}