'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import AppImage from '@/components/ui/AppImage';
import { getWhatsAppUrl } from '@/lib/config';

function useScrollAnim() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {if (entry.isIntersecting) {setVisible(true);observer.disconnect();}},
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

const activities = [
{
  id: 'monkey-fingers',
  emoji: '🦶',
  nameFr: 'Monkey Fingers (Doigts de singe)',
  nameEn: 'Monkey Fingers',
  descFr: 'L\'attraction naturelle la plus emblématique des Gorges du Dadès. Ces formations rocheuses spectaculaires, sculptées par l\'érosion au fil des millénaires, offrent un spectacle visuel unique. L\'auberge se situe à seulement 1 minute à pied de ce site exceptionnel.',
  descEn: 'The most iconic natural attraction of the Dadès Gorges. These spectacular rock formations, sculpted by erosion over millennia, offer a unique visual spectacle. The auberge is only 1 minute walk from this exceptional site.',
  highlight: true,
  highlightFr: '1 min à pied de l\'auberge',
  highlightEn: '1 min walk from the lodge',
  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Patte_de_singes%2C_Gorges_du_Dad%C3%A8s.jpg/1920px-Patte_de_singes%2C_Gorges_du_Dad%C3%A8s.jpg',
  credit: 'Amine Bahdod, CC BY-SA 4.0',
  creditUrl: 'https://commons.wikimedia.org/wiki/File:Patte_de_singes%2C_Gorges_du_Dad%C3%A8s.jpg',
  imageAlt: 'Formations rocheuses spectaculaires des Monkey Fingers dans les Gorges du Dadès, roches rouges sculptées par l\'érosion',
  priceFr: null,
  priceEn: null
},
{
  id: 'randonnees',
  emoji: '🥾',
  nameFr: 'Randonnées dans les Gorges',
  nameEn: 'Gorges Hiking',
  descFr: 'L\'auberge est le point de départ idéal pour de nombreuses randonnées dans les Gorges du Dadès et les montagnes environnantes. Découvrez des paysages à couper le souffle, des villages berbères et une nature préservée. Des guides locaux sont disponibles pour vous accompagner.',
  descEn: 'The auberge is the ideal starting point for many hikes in the Dadès Gorges and surrounding mountains. Discover breathtaking landscapes, Berber villages and preserved nature. Local guides are available to accompany you.',
  highlight: false,
  highlightFr: 'Guides locaux disponibles',
  highlightEn: 'Local guides available',
  image: "https://images.unsplash.com/photo-1453383027199-57d726e11a99",
  imageAlt: 'Randonneurs traversant les Gorges du Dadès avec vue sur les falaises rouges et la végétation verte de la vallée',
  priceFr: null,
  priceEn: null
},
{
  id: 'vtt',
  emoji: '🚵',
  nameFr: 'Location de VTT',
  nameEn: 'VTT Rental',
  descFr: 'Explorez les gorges et la vallée du Dadès à vélo tout terrain. Une façon active et ludique de découvrir les paysages environnants, les villages et les points de vue panoramiques. Les vélos sont disponibles à la location directement à l\'auberge.',
  descEn: 'Explore the gorges and the Dadès valley by mountain bike. An active and fun way to discover the surrounding landscapes, villages and panoramic viewpoints. Bikes are available for rent directly at the auberge.',
  highlight: false,
  highlightFr: '80 Dh / jour / personne',
  highlightEn: '80 Dh / day / person',
  image: "https://images.unsplash.com/photo-1568679716601-84c9639caf26",
  imageAlt: 'VTT garé devant paysage montagneux marocain avec falaises rouges et vallée verdoyante du Dadès',
  priceFr: '80 Dh / jour / personne',
  priceEn: '80 Dh / day / person'
},
{
  id: 'vallee',
  emoji: '🏔️',
  nameFr: 'Découverte de la Vallée',
  nameEn: 'Valley Discovery',
  descFr: 'Partez à la découverte de la magnifique vallée du Dadès, ses palmeraies, ses villages berbères traditionnels, ses kasbahs et ses paysages d\'une beauté saisissante. Une immersion totale dans la culture et les traditions locales.',
  descEn: 'Set off to discover the magnificent Dadès valley, its palm groves, traditional Berber villages, kasbahs and breathtakingly beautiful landscapes. A total immersion in local culture and traditions.',
  highlight: false,
  highlightFr: 'Villages & palmeraies',
  highlightEn: 'Villages & palm groves',
  image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Gorges_de_Dad%C3%A8s.jpg/1920px-Gorges_de_Dad%C3%A8s.jpg',
  credit: 'Olivier Flambeau, CC BY-SA 4.0',
  creditUrl: 'https://commons.wikimedia.org/wiki/File:Gorges_de_Dad%C3%A8s.jpg',
  imageAlt: 'Vue aérienne de la vallée du Dadès avec palmeraies verdoyantes, village berbère en pisé et montagnes de l\'Atlas en arrière-plan',
  priceFr: null,
  priceEn: null
}];


export default function HikesClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [inquiryActivity, setInquiryActivity] = useState<string | null>(null);
  const [formData, setFormData] = useState({ nom: '', email: '', telephone: '', date: '', personnes: '2', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const submitting = false;

  const heroAnim = useScrollAnim();
  const activitiesAnim = useScrollAnim();

  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  const handleInquiry = (activityName: string) => {
    setInquiryActivity(activityName);
    setSubmitted(false);
    setTimeout(() => {
      document.getElementById('inquiry-form')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Le message part sur le WhatsApp de l'auberge
    const lignes = [
      'Demande d\'excursion',
      inquiryActivity && `Activité: ${inquiryActivity}`,
      formData.nom && `Nom: ${formData.nom}`,
      formData.email && `Email: ${formData.email}`,
      formData.telephone && `Téléphone: ${formData.telephone}`,
      formData.date && `Date: ${formData.date}`,
      formData.personnes && `Personnes: ${formData.personnes}`,
      formData.message && `Message: ${formData.message}`
    ];
    window.open(getWhatsAppUrl(lignes.filter(Boolean).join('\n')), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <AppImage
            src="https://images.unsplash.com/photo-1591131733130-5e0eddcafebc"
            alt="Panorama spectaculaire des Gorges du Dadès avec formations rocheuses rouges, végétation et ciel bleu au Maroc"
            fill
            priority
            className="object-cover"
            sizes="100vw" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/90 via-brown-deep/40 to-transparent" />
        </div>
        <div className="relative z-10 container-wide pb-16 pt-32">
          <span className="text-sand-light font-display italic text-xl block mb-3">
            {t('Aventure & Découverte', 'Adventure & Discovery')}
          </span>
          <h1 className="font-display text-hero-xl text-white font-semibold mb-4">
            {t('Explorez les Gorges du Dadès', 'Explore the Dadès Gorges')}
          </h1>
          <p className="text-white/80 max-w-xl text-lg leading-relaxed">
            {t(
              'L\'auberge est votre base idéale pour explorer les merveilles naturelles et culturelles des Gorges du Dadès.',
              'The auberge is your ideal base to explore the natural and cultural wonders of the Dadès Gorges.'
            )}
          </p>
        </div>
      </section>

      {/* Key facts strip */}
      <div className="bg-primary/10 border-y border-primary/20 py-4">
        <div className="container-wide flex flex-wrap justify-center gap-8 text-sm">
          <div className="flex items-center gap-2 text-foreground font-medium">
            <span className="text-primary">📍</span>
            {t('Monkey Fingers à 1 min à pied', 'Monkey Fingers 1 min walk')}
          </div>
          <div className="flex items-center gap-2 text-foreground font-medium">
            <span className="text-primary">🚵</span>
            {t('VTT : 80 Dh/jour/personne', 'VTT: 80 Dh/day/person')}
          </div>
          <div className="flex items-center gap-2 text-foreground font-medium">
            <span className="text-primary">🥾</span>
            {t('Guides locaux disponibles', 'Local guides available')}
          </div>
        </div>
      </div>

      {/* Activities */}
      <section className="section-padding" ref={activitiesAnim.ref}>
        <div className="container-wide">
          <div className={`text-center mb-12 transition-all duration-700 ${activitiesAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="font-display text-section-title text-foreground mb-4">
              {t('Activités & Excursions', 'Activities & Excursions')}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t(
                'Depuis l\'auberge, vous n\'aurez pas assez d\'une journée pour explorer toutes les richesses de la région.',
                'From the auberge, one day won\'t be enough to explore all the riches of the region.'
              )}
            </p>
          </div>

          <div className="space-y-16">
            {activities.map((activity, i) =>
            <div
              key={activity.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center transition-all duration-700 ${activitiesAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${activity.highlight ? 'bg-primary/5 rounded-3xl p-6 md:p-8 border border-primary/15' : ''}`}
              style={{ transitionDelay: `${i * 120}ms` }}>
              
                <div className={`relative rounded-2xl overflow-hidden h-72 md:h-80 group ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <AppImage
                  src={activity.image}
                  alt={activity.imageAlt}
                  width={700}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                  {'credit' in activity &&
                <a href={activity.creditUrl} target="_blank" rel="noopener noreferrer"
                  className="absolute bottom-2 right-2 z-10 bg-black/60 text-white text-xs px-2 py-1 rounded">
                      Photo : {activity.credit}
                    </a>
                  }
                  {activity.highlight &&
                <div className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                      {t('À ne pas manquer', 'Must see')}
                    </div>
                }
                  {activity.priceFr &&
                <div className="absolute bottom-4 right-4 bg-brown-deep/80 backdrop-blur-sm text-white text-sm font-semibold px-4 py-2 rounded-full">
                      {t(activity.priceFr, activity.priceEn || '')}
                    </div>
                }
                </div>

                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{activity.emoji}</span>
                    {activity.highlightFr &&
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                        {t(activity.highlightFr, activity.highlightEn || '')}
                      </span>
                  }
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                    {t(activity.nameFr, activity.nameEn)}
                  </h2>
                  <div className="w-12 h-1 bg-primary mb-5 rounded-full" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {t(activity.descFr, activity.descEn)}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                    onClick={() => handleInquiry(t(activity.nameFr, activity.nameEn))}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md">
                    
                      {t('Demander cette excursion', 'Request this excursion')}
                    </button>
                    <a
                    href={getWhatsAppUrl(t(
                      `Bonjour, je souhaite des informations sur : ${activity.nameFr}`,
                      `Hello, I would like information about: ${activity.nameEn}`
                    ))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 border border-border text-foreground rounded-full font-medium text-sm hover:bg-cream-dark transition-all duration-200">
                    
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="#25D366">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Inquiry form */}
      <section id="inquiry-form" className="section-padding bg-cream-dark">
        <div className="container-wide max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
            {!submitted ?
            <>
                <h2 className="font-display text-2xl text-foreground mb-2">
                  {t('Demander une excursion', 'Request an excursion')}
                </h2>
                {inquiryActivity &&
              <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-2 mb-4 text-sm text-primary font-medium">
                    {inquiryActivity}
                  </div>
              }
                <p className="text-muted-foreground text-sm mb-6">
                  {t('Remplissez ce formulaire et nous vous recontacterons rapidement.', 'Fill in this form and we will get back to you quickly.')}
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{t('Nom', 'Name')} *</label>
                      <input
                      type="text"
                      value={formData.nom}
                      onChange={(e) => setFormData((p) => ({ ...p, nom: e.target.value }))}
                      required
                      placeholder={t('Votre nom', 'Your name')}
                      className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                      <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      required
                      placeholder="votre@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors" />
                    
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{t('Téléphone', 'Phone')}</label>
                      <input
                      type="tel"
                      value={formData.telephone}
                      onChange={(e) => setFormData((p) => ({ ...p, telephone: e.target.value }))}
                      placeholder="+33 6 00 00 00 00"
                      className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors" />
                    
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">{t('Date souhaitée', 'Desired date')}</label>
                      <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData((p) => ({ ...p, date: e.target.value }))}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors" />
                    
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">{t('Nombre de personnes', 'Number of people')}</label>
                    <select
                    value={formData.personnes}
                    onChange={(e) => setFormData((p) => ({ ...p, personnes: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors">
                    
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">{t('Message', 'Message')}</label>
                    <textarea
                    value={formData.message}
                    onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    rows={3}
                    placeholder={t('Précisions, questions...', 'Details, questions...')}
                    className="w-full px-4 py-3 rounded-xl border border-border text-foreground bg-card text-sm focus:border-primary transition-colors resize-none" />
                  
                  </div>
                  <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2">
                  
                    {submitting ?
                  <>
                        <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 11-6.219-8.56" /></svg>
                        {t('Envoi...', 'Sending...')}
                      </> :
                  t('Envoyer ma demande', 'Send my request')}
                  </button>
                </form>
              </> :

            <div className="text-center py-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3">{t('Dernière étape', 'One last step')}</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  {t('WhatsApp s\'ouvre avec votre message : appuyez sur Envoyer pour nous le transmettre.', 'WhatsApp opens with your message: press Send to deliver it to us.')}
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
                  onClick={() => {setSubmitted(false);setInquiryActivity(null);}}
                  className="px-6 py-3 border border-border text-foreground rounded-full font-medium text-sm hover:bg-cream-dark transition-colors">
                  
                    {t('Nouvelle demande', 'New request')}
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      {/* CTA to reservation */}
      <section className="py-12 bg-brown-deep">
        <div className="container-wide text-center">
          <h2 className="font-display text-3xl text-white mb-4">
            {t('Prêt pour l\'aventure ?', 'Ready for adventure?')}
          </h2>
          <p className="text-white/70 mb-6 max-w-md mx-auto">
            {t('Réservez votre séjour et planifiez vos excursions depuis l\'Auberge Miguirne.', 'Book your stay and plan your excursions from Auberge Miguirne.')}
          </p>
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md">
            
            {t('Réserver votre séjour', 'Book your stay')}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
          </Link>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>);

}