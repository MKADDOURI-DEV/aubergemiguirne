'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { AUBERGE_CONFIG, getWhatsAppUrl } from '@/lib/config';

type ContactFormData = {
  nom: string;
  email: string;
  telephone: string;
  arrivee: string;
  depart: string;
  personnes: string;
  sujet: string;
  message: string;
};

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export default function ContactClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [formData, setFormData] = useState<ContactFormData>({
    nom: '', email: '', telephone: '', arrivee: '', depart: '',
    personnes: '2', sujet: '', message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const submitting = false;

  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  const validate = (): boolean => {
    const newErrors: ContactFormErrors = {};
    if (!formData.nom.trim()) newErrors.nom = t('Le nom est requis', 'Name is required');
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = t('Email invalide', 'Invalid email');
    if (!formData.message.trim()) newErrors.message = t('Le message est requis', 'Message is required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Le message part sur le WhatsApp de l'auberge
    const lignes = [
      'Message depuis le site',
      formData.nom && `Nom: ${formData.nom}`,
      formData.email && `Email: ${formData.email}`,
      formData.telephone && `Téléphone: ${formData.telephone}`,
      formData.personnes && `Personnes: ${formData.personnes}`,
      formData.arrivee && `Arrivée: ${formData.arrivee}`,
      formData.depart && `Départ: ${formData.depart}`,
      formData.sujet && `Sujet: ${formData.sujet}`,
      formData.message && `Message: ${formData.message}`
    ];
    window.open(getWhatsAppUrl(lignes.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const inputClass = (field: keyof ContactFormData) =>
    `w-full px-4 py-3 rounded-xl border text-foreground bg-card text-sm transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50' : 'border-border hover:border-muted focus:border-primary'
    }`;

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <div className="w-full h-full bg-gradient-to-br from-brown-deep via-brown-mid to-primary" />
        </div>
        <div className="relative z-10 container-wide pb-10 pt-28">
          <h1 className="font-display text-4xl md:text-5xl text-white font-semibold">{t('Contact', 'Contact')}</h1>
          <p className="text-white/70 mt-2">{t('Nous sommes à votre disposition', 'We are at your disposal')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="font-display text-3xl text-foreground mb-6">
                {t('Auberge Miguirne "Chez Ali"', 'Auberge Miguirne "Chez Ali"')}
              </h2>
              <div className="w-12 h-1 bg-primary mb-8 rounded-full" />

              <div className="space-y-6 mb-10">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t('Adresse', 'Address')}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Km 14, Route des Gorges du Dadès<br />
                      45150 Boumalne Dadès<br />
                      Province de Tinghir, Maroc
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">GPS: 31.439044, -5.992817</p>
                  </div>
                </div>

                {/* Phone 1 */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{t('Téléphones', 'Phones')}</p>
                    <a href={`tel:${AUBERGE_CONFIG.contact.phone1Raw}`} className="text-primary text-sm hover:underline block">{AUBERGE_CONFIG.contact.phone1}</a>
                    <a href={`tel:${AUBERGE_CONFIG.contact.phone2Raw}`} className="text-primary text-sm hover:underline block mt-1">{AUBERGE_CONFIG.contact.phone2}</a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">Email</p>
                    <a href={`mailto:${AUBERGE_CONFIG.contact.email}`} className="text-primary text-sm hover:underline">{AUBERGE_CONFIG.contact.email}</a>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${AUBERGE_CONFIG.contact.phone1Raw}`}
                  className="flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-terracotta-dark transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  {t('Appeler', 'Call')}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 bg-[#25D366] text-white rounded-xl font-semibold text-sm hover:bg-[#1EBE5A] transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
                <a
                  href={`mailto:${AUBERGE_CONFIG.contact.email}`}
                  className="flex items-center justify-center gap-2 py-3 border border-border text-foreground rounded-xl font-medium text-sm hover:bg-cream-dark transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                  </svg>
                  {t('Email', 'Email')}
                </a>
                <a
                  href={AUBERGE_CONFIG.gps.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 border border-border text-foreground rounded-xl font-medium text-sm hover:bg-cream-dark transition-colors"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {t('Itinéraire', 'Directions')}
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
              {!submitted ? (
                <>
                  <h3 className="font-display text-2xl text-foreground mb-6">{t('Envoyer un message', 'Send a message')}</h3>
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Nom', 'Name')} *</label>
                        <input type="text" name="nom" value={formData.nom} onChange={handleChange} placeholder={t('Votre nom', 'Your name')} className={inputClass('nom')} />
                        {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="votre@email.com" className={inputClass('email')} />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Téléphone', 'Phone')}</label>
                        <input type="tel" name="telephone" value={formData.telephone} onChange={handleChange} placeholder="+33 6 00 00 00 00" className={inputClass('telephone')} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Personnes', 'Persons')}</label>
                        <select name="personnes" value={formData.personnes} onChange={handleChange} className={inputClass('personnes')}>
                          {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t("Date d'arrivée", 'Arrival')}</label>
                        <input type="date" name="arrivee" value={formData.arrivee} onChange={handleChange} min={new Date().toISOString().split('T')[0]} className={inputClass('arrivee')} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1.5">{t('Date de départ', 'Departure')}</label>
                        <input type="date" name="depart" value={formData.depart} onChange={handleChange} min={formData.arrivee || new Date().toISOString().split('T')[0]} className={inputClass('depart')} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{t('Sujet', 'Subject')}</label>
                      <select name="sujet" value={formData.sujet} onChange={handleChange} className={inputClass('sujet')}>
                        <option value="">{t('Choisir un sujet...', 'Choose a subject...')}</option>
                        <option value="reservation">{t('Réservation', 'Reservation')}</option>
                        <option value="info">{t('Informations générales', 'General information')}</option>
                        <option value="randonnee">{t('Randonnées & Excursions', 'Hikes & Excursions')}</option>
                        <option value="restaurant">{t('Restaurant', 'Restaurant')}</option>
                        <option value="autre">{t('Autre', 'Other')}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{t('Message', 'Message')} *</label>
                      <textarea name="message" value={formData.message} onChange={handleChange} rows={4} placeholder={t('Votre message...', 'Your message...')} className={`${inputClass('message')} resize-none`} />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <>
                          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
                          {t('Envoi...', 'Sending...')}
                        </>
                      ) : t('Envoyer le message', 'Send message')}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <h3 className="font-display text-2xl text-foreground mb-3">{t('Dernière étape', 'One last step')}</h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {t('WhatsApp s\'ouvre avec votre message : appuyez sur Envoyer pour nous le transmettre.', 'WhatsApp opens with your message: press Send to deliver it to us.')}
                  </p>
                  <button onClick={() => setSubmitted(false)} className="px-6 py-2.5 border border-border text-foreground rounded-full text-sm hover:bg-cream-dark transition-colors">
                    {t('Nouveau message', 'New message')}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-12 bg-card rounded-2xl overflow-hidden border border-border h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <p className="font-semibold text-foreground mb-1">Km 14, Route des Gorges du Dadès</p>
              <p className="text-muted-foreground text-sm mb-4">45150 Boumalne Dadès, Maroc</p>
              <a
                href={AUBERGE_CONFIG.gps.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-colors"
              >
                {t('Ouvrir dans Google Maps', 'Open in Google Maps')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}