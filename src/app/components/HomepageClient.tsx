'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import AppImage from '@/components/ui/AppImage';
import { AUBERGE_CONFIG, getWhatsAppUrl } from '@/lib/config';

function useScrollAnimation() {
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

const rooms = [
{
  id: 'familiale',
  name: 'Chambre Familiale',
  nameEn: 'Family Room',
  description: 'Salle de bain privative avec eau chaude, belle vue sur les montagnes, décoration berbère typique avec moulures et tapis berbères. Chauffage d\'appoint pour l\'hiver.',
  descriptionEn: 'Private bathroom with hot water, beautiful mountain views, typical Berber decoration with moldings and Berber rugs. Extra heating for winter.',
  capacity: 'Famille',
  features: ['Salle de bain privée', 'Vue montagne', 'Décoration berbère', 'Chauffage d\'appoint', 'Wi-Fi'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_43c62365c-1791197402312.png",
  imageAlt: 'Chambre familiale avec décoration berbère traditionnelle, tapis colorés et vue sur les montagnes du Dadès'
},
{
  id: 'double',
  name: 'Chambre Double',
  nameEn: 'Double Room',
  description: 'Salle de bain privative avec eau chaude, belle vue, décoration berbère typique avec moulures et tapis berbères. Climatisation et chauffage d\'appoint.',
  descriptionEn: 'Private bathroom with hot water, beautiful view, typical Berber decoration. Air conditioning and extra heating.',
  capacity: '2 personnes',
  features: ['Salle de bain privée', 'Vue montagne', 'Climatisation', 'Décoration berbère', 'Wi-Fi'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d89f6bf0-1775475165291.png",
  imageAlt: 'Chambre double lumineuse avec lit double, décoration marocaine et fenêtres donnant sur les gorges du Dadès'
},
{
  id: 'quadruple',
  name: 'Chambre Quadruple',
  nameEn: 'Quadruple Room',
  description: 'Salle de bain privative avec eau chaude, belle vue sur les gorges, décoration berbère typique avec moulures et tapis berbères. Chauffage d\'appoint pour l\'hiver.',
  descriptionEn: 'Private bathroom with hot water, beautiful gorge views, typical Berber decoration. Extra heating for winter.',
  capacity: '4 personnes',
  features: ['Salle de bain privée', 'Vue gorges', 'Décoration berbère', 'Chauffage d\'appoint', 'Wi-Fi'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_47b4d5bc7-1791197400999.png",
  imageAlt: 'Grande chambre quadruple avec quatre lits, motifs berbères aux murs et vue panoramique sur la vallée du Dadès'
},
{
  id: 'suite',
  name: 'Suite 4 Personnes',
  nameEn: 'Suite (4 persons)',
  description: 'Nouvelle chambre quadruple avec décoration berbère raffinée et tous les aménagements nécessaires pour un séjour confortable dans les gorges.',
  descriptionEn: 'New quadruple room with refined Berber decoration and all amenities for a comfortable stay in the gorges.',
  capacity: '4 personnes',
  features: ['Salle de bain privée', 'Vue montagne', 'Décoration berbère raffinée', 'Climatisation', 'Wi-Fi'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1068933b0-1784052318635.png",
  imageAlt: 'Suite luxueuse avec décoration berbère traditionnelle, tapis tissés à la main et vue spectaculaire sur les montagnes'
}];


const highlights = [
{
  icon:
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>,

  labelFr: '9 Chambres',
  labelEn: '9 Rooms',
  descFr: 'Décoration berbère authentique',
  descEn: 'Authentic Berber decoration'
},
{
  icon:
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>,

  labelFr: 'Monkey Fingers',
  labelEn: 'Monkey Fingers',
  descFr: '1 min à pied',
  descEn: '1 min walk'
},
{
  icon:
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21l-6-6m6 6l-6 6M3 21l6-6m-6 6l6 6" />
      </svg>,

  labelFr: 'Piscine',
  labelEn: 'Pool',
  descFr: 'Avec lazy river',
  descEn: 'With lazy river'
},
{
  icon:
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>,

  labelFr: 'Terrasses Panoramiques',
  labelEn: 'Panoramic Terraces',
  descFr: 'Vue sur les gorges',
  descEn: 'Gorges views'
}];


export default function HomepageClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const [heroLoaded, setHeroLoaded] = useState(false);

  const welcomeAnim = useScrollAnimation();
  const roomsAnim = useScrollAnimation();
  const hikeAnim = useScrollAnimation();
  const ratingAnim = useScrollAnimation();
  const locationAnim = useScrollAnimation();

  useEffect(() => {
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* ─── HERO SECTION ─── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <AppImage
            src="https://images.unsplash.com/photo-1718406331746-adabb2317081"
            alt="Vue spectaculaire des Gorges du Dadès au Maroc avec falaises rouges et verdure, atmosphère brumeuse du matin"
            fill
            priority
            className="object-cover"
            sizes="100vw" />
          
          {/* Scrim */}
          <div className="absolute inset-0 scrim-full" />
          {/* Noise texture */}
          <div className="absolute inset-0 noise-overlay opacity-30 pointer-events-none" />
        </div>

        {/* Ambient blobs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 blob-terracotta opacity-20 pointer-events-none animate-float" />
        <div className="absolute bottom-1/3 left-1/3 w-80 h-80 blob-sand opacity-15 pointer-events-none animate-float-delayed" />

        {/* Hero content */}
        <div className="relative z-10 container-wide pb-20 pt-32">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 glass-card-dark rounded-full px-4 py-2 mb-8 transition-all duration-700 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            
            <span className="w-2 h-2 rounded-full bg-[#25D366] shadow-[0_0_8px_rgba(37,211,102,0.6)]" />
            <span className="text-xs text-white/80 tracking-widest uppercase font-medium">
              {t('Km 14, Route des Gorges du Dadès • Boumalne Dadès, Maroc', 'Km 14, Route des Dadès Gorges • Boumalne Dadès, Morocco')}
            </span>
          </div>

          {/* Headline */}
          <h1
            className={`font-display text-hero-xl text-white text-shadow-hero mb-6 max-w-3xl transition-all duration-700 delay-100 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            
            {t(
              'Votre séjour au cœur des Gorges du Dadès',
              'Your stay at the heart of the Dadès Gorges'
            )}
          </h1>

          {/* Subheadline */}
          <p
            className={`text-white/80 text-lg max-w-2xl mb-10 leading-relaxed transition-all duration-700 delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            
            {t(
              'Bienvenue à l\'Auberge Miguirne "Chez Ali", une adresse authentique entre montagnes, nature, gastronomie marocaine et aventure.',
              'Welcome to Auberge Miguirne "Chez Ali", an authentic address among mountains, nature, Moroccan gastronomy and adventure.'
            )}
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-wrap gap-4 mb-16 transition-all duration-700 delay-300 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            
            <Link
              href="/reservation"
              className="flex items-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              
              {t('Réserver votre séjour', 'Book your stay')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              href="/#auberge"
              className="flex items-center gap-2 px-6 py-3.5 glass-card-dark text-white rounded-full font-medium text-sm hover:bg-white/15 transition-all duration-200 border border-white/20">
              
              {t("Découvrir l'auberge", 'Discover the lodge')}
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3.5 bg-[#25D366] text-white rounded-full font-medium text-sm hover:bg-[#1EBE5A] transition-all duration-200 shadow-lg">
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </div>

          {/* Floating highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {highlights.map((h, i) =>
            <div
              key={i}
              className={`glass-card-dark rounded-xl p-4 transition-all duration-700 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${400 + i * 80}ms` }}>
              
                <div className="text-primary mb-2">{h.icon}</div>
                <p className="text-white font-semibold text-sm">{t(h.labelFr, h.labelEn)}</p>
                <p className="text-white/60 text-xs mt-0.5">{t(h.descFr, h.descEn)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60">
          <span className="text-white text-xs tracking-widest uppercase">Scroll</span>
          <svg className="animate-bounce" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M7 10l5 5 5-5" />
          </svg>
        </div>
      </section>

      {/* ─── GOOGLE RATING STRIP ─── */}
      <div className="bg-primary text-primary-foreground py-4">
        <div className="container-wide flex flex-wrap items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) =>
              <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= 4 ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              )}
            </div>
            <span className="font-bold text-base">4.7/5</span>
            <span className="text-primary-foreground/80">— 386 {t('avis Google', 'Google reviews')}</span>
          </div>
          <span className="text-primary-foreground/60 hidden md:block">|</span>
          <span className="text-primary-foreground/80">
            {t('1 min à pied des Monkey Fingers (Doigts de singe)', '1 min walk from Monkey Fingers')}
          </span>
          <span className="text-primary-foreground/60 hidden md:block">|</span>
          <span className="text-primary-foreground/80">
            {t('9 chambres · Piscine · Terrasses panoramiques', '9 rooms · Pool · Panoramic terraces')}
          </span>
        </div>
      </div>

      {/* ─── WELCOME / ABOUT SECTION ─── */}
      <section id="auberge" className="section-padding" ref={welcomeAnim.ref}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className={`transition-all duration-700 ${welcomeAnim.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <span className="text-primary font-display italic text-2xl block mb-3">
                {t('Bienvenue chez Ali', 'Welcome to Ali\'s')}
              </span>
              <h2 className="font-display text-section-title text-foreground mb-6">
                {t('Une étape authentique dans les Gorges du Dadès', 'An authentic stop in the Dadès Gorges')}
              </h2>
              <div className="w-16 h-1 bg-primary mb-6 rounded-full" />
              <p className="text-muted-foreground leading-relaxed mb-4">
                {t(
                  'Idéalement située au kilomètre 14 de la Route des Gorges du Dadès, l\'Auberge Miguirne "Chez Ali" vous offre une halte authentique au cœur d\'un paysage montagneux d\'exception. Avec une vue magnifique sur les gorges et la vallée du Dadès, notre auberge est le point de départ idéal pour explorer les richesses naturelles et culturelles de la région.',
                  'Ideally located at kilometer 14 of the Route des Gorges du Dadès, Auberge Miguirne "Chez Ali" offers an authentic stop in the heart of an exceptional mountain landscape. With a magnificent view of the gorges and the Dadès valley, our auberge is the ideal starting point to explore the natural and cultural riches of the region.'
                )}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {t(
                  'Nos 9 chambres à décoration berbère authentique, nos terrasses panoramiques, notre cuisine marocaine et berbère, ainsi que notre piscine vous garantissent un séjour inoubliable entre nature, aventure et hospitalité marocaine.',
                  'Our 9 rooms with authentic Berber decoration, our panoramic terraces, our Moroccan and Berber cuisine, as well as our pool guarantee you an unforgettable stay between nature, adventure and Moroccan hospitality.'
                )}
              </p>
              <Link
                href="/rooms"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5">
                
                {t("Voir nos chambres", 'View our rooms')}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Image grid */}
            <div className={`relative transition-all duration-700 delay-200 ${welcomeAnim.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 rounded-2xl overflow-hidden h-64 group">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_4d5ec5d67-1791197401374.png"
                    alt="Terrasse panoramique de l'Auberge Miguirne avec vue sur les falaises rouges des Gorges du Dadès"
                    width={800}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                </div>
                <div className="rounded-2xl overflow-hidden h-44 group">
                  <AppImage
                    src="https://img.rocket.new/generatedImages/rocket_gen_img_1936e3407-1774886934994.png"
                    alt="Salon marocain traditionnel avec coussins brodés, zellige et lanterne en laiton, ambiance chaleureuse"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                </div>
                <div className="rounded-2xl overflow-hidden h-44 group">
                  <AppImage
                    src="https://images.unsplash.com/photo-1733784568884-dcbcaa9fba6b"
                    alt="Piscine extérieure avec vue sur les montagnes du Dadès, transats et végétation méditerranéenne"
                    width={400}
                    height={300}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 glass-card-light rounded-2xl p-4 shadow-xl border border-border animate-float">
                <p className="font-display font-semibold text-foreground text-lg">4.7 ★</p>
                <p className="text-muted-foreground text-xs">386 {t('avis', 'reviews')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ROOMS PREVIEW ─── */}
      <section className="section-padding bg-cream-dark" ref={roomsAnim.ref}>
        <div className="container-wide">
          <div className={`text-center mb-12 transition-all duration-700 ${roomsAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-primary font-display italic text-xl">{t('Hébergement', 'Accommodation')}</span>
            <h2 className="font-display text-section-title text-foreground mt-2 mb-4">
              {t('Nos Chambres', 'Our Rooms')}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t(
                '9 chambres à décoration berbère authentique, toutes avec salle de bain privative et vue sur les montagnes.',
                '9 rooms with authentic Berber decoration, all with private bathroom and mountain views.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rooms.map((room, i) =>
            <div
              key={room.id}
              className={`group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-border ${roomsAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}>
              
                <div className="relative h-56 overflow-hidden">
                  <AppImage
                  src={room.image}
                  alt={room.imageAlt}
                  width={600}
                  height={350}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-display font-semibold text-xl">{room.name}</span>
                  </div>
                  <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                    {room.capacity}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{t(room.description, room.descriptionEn)}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.features.slice(0, 3).map((f) =>
                  <span key={f} className="text-xs bg-cream-dark text-muted-foreground px-2.5 py-1 rounded-full border border-border">{f}</span>
                  )}
                  </div>
                  <Link
                  href="/reservation"
                  className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-terracotta-dark transition-colors">
                  
                    {t('Réserver cette chambre', 'Book this room')}
                  </Link>
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline">
              
              {t('Voir toutes les chambres', 'View all rooms')}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── HIKE TEASER ─── */}
      <section className="relative section-padding overflow-hidden" ref={hikeAnim.ref}>
        <div className="absolute inset-0 z-0">
          <AppImage
            src="https://images.unsplash.com/photo-1671332337971-53abe62f3043"
            alt="Randonneurs dans les Gorges du Dadès avec formations rocheuses spectaculaires et ciel bleu intense"
            fill
            className="object-cover"
            sizes="100vw" />
          
          <div className="absolute inset-0 bg-brown-deep/75" />
        </div>
        <div className="relative z-10 container-wide">
          <div className={`max-w-2xl transition-all duration-700 ${hikeAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="text-sand-light font-display italic text-xl block mb-3">
              {t('Aventure & Nature', 'Adventure & Nature')}
            </span>
            <h2 className="font-display text-section-title text-white mb-6">
              {t('Explorez les Gorges du Dadès', 'Explore the Dadès Gorges')}
            </h2>
            <p className="text-white/80 leading-relaxed mb-8 text-lg">
              {t(
                'L\'auberge est le point de départ idéal pour de nombreuses randonnées et excursions. Les célèbres Monkey Fingers (Doigts de singe) se trouvent à seulement 1 minute à pied. Location de VTT disponible à 80 Dh/jour.',
                'The auberge is the ideal starting point for many hikes and excursions. The famous Monkey Fingers are only 1 minute walk away. VTT rental available at 80 Dh/day.'
              )}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/hikes-excursions"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200">
                
                {t('Voir les randonnées', 'View hikes')}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={getWhatsAppUrl(t(
                  'Bonjour, je souhaite des informations sur les randonnées et excursions depuis l\'Auberge Miguirne.',
                  'Hello, I would like information about hikes and excursions from Auberge Miguirne.'
                ))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/40 text-white rounded-full font-medium text-sm hover:bg-white/10 transition-all duration-200">
                
                {t('Demander via WhatsApp', 'Ask via WhatsApp')}
              </a>
            </div>
          </div>

          {/* Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
            {[
            { icon: '🦶', titleFr: 'Monkey Fingers', titleEn: 'Monkey Fingers', descFr: '1 min à pied de l\'auberge', descEn: '1 min walk from the lodge' },
            { icon: '🚵', titleFr: 'Location VTT', titleEn: 'VTT Rental', descFr: '80 Dh / jour / personne', descEn: '80 Dh / day / person' },
            { icon: '🏔️', titleFr: 'Randonnées guidées', titleEn: 'Guided hikes', descFr: 'Guides locaux disponibles', descEn: 'Local guides available' }].
            map((item, i) =>
            <div
              key={i}
              className="glass-card-dark rounded-xl p-5 border border-white/10"
              style={{ transitionDelay: `${200 + i * 100}ms` }}>
              
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className="text-white font-semibold mb-1">{t(item.titleFr, item.titleEn)}</h3>
                <p className="text-white/60 text-sm">{t(item.descFr, item.descEn)}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ─── RESTAURANT TEASER ─── */}
      <section className="section-padding" ref={ratingAnim.ref}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`relative transition-all duration-700 ${ratingAnim.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="rounded-2xl overflow-hidden h-80 group">
                <AppImage
                  src="https://images.unsplash.com/photo-1726660174766-d6d304c19cea"
                  alt="Tajine marocain traditionnel avec légumes colorés et épices, servi dans un plat en terre cuite sur table en zellige"
                  width={700}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
              </div>
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-4 shadow-xl border border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">{t('Cuisine', 'Cuisine')}</p>
                <p className="font-display font-semibold text-foreground">{t('Marocaine & Berbère', 'Moroccan & Berber')}</p>
              </div>
            </div>
            <div className={`transition-all duration-700 delay-200 ${ratingAnim.visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <span className="text-primary font-display italic text-xl block mb-3">
                {t('Gastronomie', 'Gastronomy')}
              </span>
              <h2 className="font-display text-section-title text-foreground mb-6">
                {t('Les saveurs du Dadès', 'The flavors of Dadès')}
              </h2>
              <div className="w-16 h-1 bg-primary mb-6 rounded-full" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                {t(
                  'Notre cuisine propose des plats typiques marocains et berbères, préparés avec des produits locaux. Profitez de vos repas dans nos terrasses panoramiques avec vue sur les gorges, ou dans l\'un de nos 2 salons marocains.',
                  'Our cuisine offers typical Moroccan and Berber dishes, prepared with local products. Enjoy your meals on our panoramic terraces overlooking the gorges, or in one of our 2 Moroccan salons.'
                )}
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                { fr: '☀️ Petit-déjeuner riche', en: '☀️ Rich breakfast' },
                { fr: '🫕 Tajines traditionnels', en: '🫕 Traditional tajines' },
                { fr: '🍵 Thé marocain', en: '🍵 Moroccan tea' },
                { fr: '🌙 Dîner berbère', en: '🌙 Berber dinner' }].
                map((item, i) =>
                <div key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <span>{t(item.fr, item.en)}</span>
                  </div>
                )}
              </div>
              <Link
                href="/restaurant"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md">
                
                {t('Découvrir le restaurant', 'Discover the restaurant')}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LOCATION ─── */}
      <section className="section-padding bg-cream-dark" ref={locationAnim.ref}>
        <div className="container-wide">
          <div className={`text-center mb-12 transition-all duration-700 ${locationAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="font-display text-section-title text-foreground mb-4">
              {t('Au cœur des Gorges du Dadès', 'In the heart of the Dadès Gorges')}
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              {AUBERGE_CONFIG.address.full}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </div>
              <p className="font-semibold text-foreground mb-1">{t('Téléphone', 'Phone')}</p>
              <a href={`tel:${AUBERGE_CONFIG.contact.phone1Raw}`} className="text-primary text-sm hover:underline">{AUBERGE_CONFIG.contact.phone1}</a>
            </div>
            <div className="bg-card rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <p className="font-semibold text-foreground mb-1">{t('Adresse', 'Address')}</p>
              <p className="text-muted-foreground text-sm">Km 14, Route des Gorges du Dadès</p>
            </div>
            <div className="bg-card rounded-2xl p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <p className="font-semibold text-foreground mb-1">Email</p>
              <a href={`mailto:${AUBERGE_CONFIG.contact.email}`} className="text-primary text-sm hover:underline">{AUBERGE_CONFIG.contact.email}</a>
            </div>
          </div>
          <div className="text-center">
            <a
              href={AUBERGE_CONFIG.gps.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md">
              
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              {t('Itinéraire Google Maps', 'Google Maps Directions')}
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>);

}