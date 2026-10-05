'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import AppImage from '@/components/ui/AppImage';
import { getWhatsAppUrl } from '@/lib/config';

const rooms = [
{
  id: 'familiale',
  nameFr: 'Chambre Familiale',
  nameEn: 'Family Room',
  descFr: 'Idéale pour les familles, cette chambre offre une salle de bain privative avec eau chaude, une belle vue sur les montagnes et une décoration berbère typique avec moulures, tapis berbères et lumières d\'appoint. Chauffage d\'appoint disponible pour les nuits d\'hiver.',
  descEn: 'Ideal for families, this room offers a private bathroom with hot water, a beautiful mountain view and typical Berber decoration with moldings, Berber rugs and accent lighting. Extra heating available for winter nights.',
  capacity: 'Famille',
  capacityEn: 'Family',
  features: [
  { fr: 'Salle de bain privative', en: 'Private bathroom' },
  { fr: 'Eau chaude', en: 'Hot water' },
  { fr: 'Vue montagne', en: 'Mountain view' },
  { fr: 'Décoration berbère', en: 'Berber decoration' },
  { fr: 'Tapis berbères', en: 'Berber rugs' },
  { fr: 'Chauffage d\'appoint', en: 'Extra heating' },
  { fr: 'Wi-Fi', en: 'Wi-Fi' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_194422056-1784323686666.png",
  imageAlt: 'Chambre familiale spacieuse avec décoration berbère traditionnelle, tapis colorés et lumières chaleureuses, vue montagne',
  note: { fr: 'Enfants de 2 à 12 ans : 200 Dh/enfant en demi-pension', en: 'Children 2 to 12 years: 200 Dh/child half board' }
},
{
  id: 'double',
  nameFr: 'Chambre Double',
  nameEn: 'Double Room',
  descFr: 'Chambre double avec salle de bain privative et eau chaude, belle vue sur les montagnes et la vallée. Décoration berbère typique avec moulures, tapis berbères et lumières d\'appoint. Climatisation et chauffage d\'appoint disponibles.',
  descEn: 'Double room with private bathroom and hot water, beautiful views of the mountains and valley. Typical Berber decoration with moldings, Berber rugs and accent lighting. Air conditioning and extra heating available.',
  capacity: '2 personnes',
  capacityEn: '2 persons',
  features: [
  { fr: 'Salle de bain privative', en: 'Private bathroom' },
  { fr: 'Eau chaude', en: 'Hot water' },
  { fr: 'Vue montagne', en: 'Mountain view' },
  { fr: 'Climatisation', en: 'Air conditioning' },
  { fr: 'Décoration berbère', en: 'Berber decoration' },
  { fr: 'Chauffage d\'appoint', en: 'Extra heating' },
  { fr: 'Wi-Fi', en: 'Wi-Fi' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_12c1828b7-1773118932479.png",
  imageAlt: 'Chambre double lumineuse avec lit double, fenêtres panoramiques vue gorges Dadès, décoration marocaine authentique',
  note: null
},
{
  id: 'quadruple',
  nameFr: 'Chambre Quadruple',
  nameEn: 'Quadruple Room',
  descFr: 'Chambre quadruple avec salle de bain privative et eau chaude, belle vue sur les gorges et la vallée du Dadès. Décoration berbère typique avec moulures, tapis berbères et lumières d\'appoint. Chauffage d\'appoint pour les nuits fraîches.',
  descEn: 'Quadruple room with private bathroom and hot water, beautiful views of the gorges and Dadès valley. Typical Berber decoration with moldings, Berber rugs and accent lighting. Extra heating for cool nights.',
  capacity: '4 personnes',
  capacityEn: '4 persons',
  features: [
  { fr: 'Salle de bain privative', en: 'Private bathroom' },
  { fr: 'Eau chaude', en: 'Hot water' },
  { fr: 'Vue gorges', en: 'Gorge view' },
  { fr: 'Décoration berbère', en: 'Berber decoration' },
  { fr: 'Tapis berbères', en: 'Berber rugs' },
  { fr: 'Chauffage d\'appoint', en: 'Extra heating' },
  { fr: 'Wi-Fi', en: 'Wi-Fi' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_49fe30a82-1791197401203.png",
  imageAlt: 'Grande chambre quadruple avec quatre lits, décoration berbère authentique et vue panoramique sur les gorges du Dadès',
  note: null
},
{
  id: 'suite',
  nameFr: 'Suite 4 Personnes',
  nameEn: 'Suite (4 persons)',
  descFr: 'Notre nouvelle suite quadruple propose une décoration berbère raffinée et tous les aménagements nécessaires pour un séjour confortable. Une expérience authentique et élégante au cœur des Gorges du Dadès.',
  descEn: 'Our new quadruple suite offers refined Berber decoration and all the amenities needed for a comfortable stay. An authentic and elegant experience in the heart of the Dadès Gorges.',
  capacity: '4 personnes',
  capacityEn: '4 persons',
  features: [
  { fr: 'Salle de bain privative', en: 'Private bathroom' },
  { fr: 'Eau chaude', en: 'Hot water' },
  { fr: 'Vue montagne', en: 'Mountain view' },
  { fr: 'Décoration berbère raffinée', en: 'Refined Berber decoration' },
  { fr: 'Climatisation', en: 'Air conditioning' },
  { fr: 'Chauffage d\'appoint', en: 'Extra heating' },
  { fr: 'Wi-Fi', en: 'Wi-Fi' }],

  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cf78b66d-1784052318574.png",
  imageAlt: 'Suite luxueuse avec décoration berbère traditionnelle raffinée, tapis tissés à la main et vue spectaculaire sur montagnes',
  note: null
}];


export default function RoomsClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <AppImage
            src="https://img.rocket.new/generatedImages/rocket_gen_img_473317ee3-1791197402496.png"
            alt="Vue extérieure de l'Auberge Miguirne avec architecture en pisé marocaine et jardin verdoyant, montagnes en arrière-plan"
            fill
            priority
            className="object-cover"
            sizes="100vw" />
          
          <div className="absolute inset-0 bg-brown-deep/65" />
        </div>
        <div className="relative z-10 container-wide pb-12 pt-28">
          <span className="text-sand-light font-display italic text-lg block mb-2">{t('Hébergement', 'Accommodation')}</span>
          <h1 className="font-display text-4xl md:text-5xl text-white font-semibold">{t('Nos Chambres', 'Our Rooms')}</h1>
          <p className="text-white/70 mt-2">{t('9 chambres avec décoration berbère authentique', '9 rooms with authentic Berber decoration')}</p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 bg-cream-dark">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-muted-foreground leading-relaxed">
              {t(
                'Chacune de nos 9 chambres est décorée dans un style berbère authentique, avec des moulures traditionnelles, des tapis berbères et des lumières d\'appoint qui créent une atmosphère chaleureuse et enveloppante. Toutes les chambres disposent d\'une salle de bain privative avec eau chaude et d\'une belle vue sur les montagnes ou les gorges.',
                'Each of our 9 rooms is decorated in an authentic Berber style, with traditional moldings, Berber rugs and accent lighting that create a warm and enveloping atmosphere. All rooms have a private bathroom with hot water and a beautiful view of the mountains or gorges.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Rooms list */}
      <section className="section-padding">
        <div className="container-wide space-y-16">
          {rooms.map((room, i) =>
          <div
            key={room.id}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            
              {/* Image */}
              <div className={`relative rounded-2xl overflow-hidden h-72 md:h-96 group ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <AppImage
                src={room.image}
                alt={room.imageAlt}
                width={700}
                height={500}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-sm font-semibold px-4 py-1.5 rounded-full">
                  {t(room.capacity, room.capacityEn)}
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4">
                  {t(room.nameFr, room.nameEn)}
                </h2>
                <div className="w-12 h-1 bg-primary mb-5 rounded-full" />
                <p className="text-muted-foreground leading-relaxed mb-6">{t(room.descFr, room.descEn)}</p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {room.features.map((f, fi) =>
                <div key={fi} className="flex items-center gap-2 text-sm text-foreground">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t(f.fr, f.en)}
                    </div>
                )}
                </div>

                {room.note &&
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 mb-6 text-sm text-primary font-medium">
                    ℹ️ {t(room.note.fr, room.note.en)}
                  </div>
              }

                <div className="flex flex-wrap gap-3">
                  <Link
                  href="/reservation"
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-all duration-200 shadow-md">
                  
                    {t('Réserver cette chambre', 'Book this room')}
                  </Link>
                  <a
                  href={getWhatsAppUrl(t(
                    `Bonjour, je souhaite réserver la ${room.nameFr} à l'Auberge Miguirne. Pouvez-vous me confirmer les disponibilités ?`,
                    `Hello, I would like to book the ${room.nameEn} at Auberge Miguirne. Can you confirm availability?`
                  ))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 border border-border text-foreground rounded-full font-medium text-sm hover:bg-cream-dark transition-all duration-200">
                  
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-[#25D366]">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    {t('Demander via WhatsApp', 'Ask via WhatsApp')}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Amenities section */}
      <section className="section-padding bg-cream-dark">
        <div className="container-wide">
          <h2 className="font-display text-3xl text-foreground text-center mb-10">{t('Services inclus', 'Included services')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
            { icon: '🛁', fr: 'Salle de bain privée', en: 'Private bathroom' },
            { icon: '🌡️', fr: 'Eau chaude', en: 'Hot water' },
            { icon: '📶', fr: 'Wi-Fi gratuit', en: 'Free Wi-Fi' },
            { icon: '🏔️', fr: 'Vue montagne', en: 'Mountain view' },
            { icon: '🎨', fr: 'Décoration berbère', en: 'Berber decoration' },
            { icon: '❄️', fr: 'Climatisation*', en: 'Air conditioning*' },
            { icon: '🔥', fr: 'Chauffage d\'appoint', en: 'Extra heating' },
            { icon: '🍵', fr: 'Petit-déjeuner', en: 'Breakfast' }].
            map((item, i) =>
            <div key={i} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
                <span className="text-2xl">{item.icon}</span>
                <span className="text-sm text-foreground font-medium">{t(item.fr, item.en)}</span>
              </div>
            )}
          </div>
          <p className="text-muted-foreground text-xs mt-4 text-center">* {t('Disponible dans certaines chambres', 'Available in select rooms')}</p>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>);

}