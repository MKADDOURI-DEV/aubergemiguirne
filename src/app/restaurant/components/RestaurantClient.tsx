'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import AppImage from '@/components/ui/AppImage';
import { getWhatsAppUrl } from '@/lib/config';

const mealTimes = [
{
  icon: '☀️',
  nameFr: 'Petit-déjeuner',
  nameEn: 'Breakfast',
  descFr: 'Un petit-déjeuner riche et naturel pour bien commencer la journée avant vos randonnées. Pain frais, miel local, huile d\'argan, fromages, jus de fruits et thé marocain.',
  descEn: 'A rich and natural breakfast to start the day well before your hikes. Fresh bread, local honey, argan oil, cheeses, fruit juices and Moroccan tea.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_158344951-1764932140899.png",
  imageAlt: 'Petit-déjeuner marocain traditionnel avec pain msemen, miel, huile d\'argan, olives et thé à la menthe servi sur table en zellige'
},
{
  icon: '🫕',
  nameFr: 'Déjeuner',
  nameEn: 'Lunch',
  descFr: 'Profitez d\'un déjeuner savoureux sur nos terrasses panoramiques avec vue sur les gorges. Tajines marocains, couscous berbère, salades fraîches et plats locaux préparés avec des produits de la région.',
  descEn: 'Enjoy a delicious lunch on our panoramic terraces overlooking the gorges. Moroccan tajines, Berber couscous, fresh salads and local dishes prepared with regional products.',
  image: "https://images.unsplash.com/photo-1726660174766-d6d304c19cea",
  imageAlt: 'Tajine marocain traditionnel avec légumes colorés et épices, servi dans plat en terre cuite sur terrasse avec vue gorges'
},
{
  icon: '🌙',
  nameFr: 'Dîner',
  nameEn: 'Dinner',
  descFr: 'Le soir, dégustez notre cuisine berbère dans l\'atmosphère chaleureuse de nos salons marocains. Harira, couscous, méchoui, pastilla et plats traditionnels de la région du Dadès.',
  descEn: 'In the evening, enjoy our Berber cuisine in the warm atmosphere of our Moroccan salons. Harira, couscous, mechoui, pastilla and traditional dishes from the Dadès region.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_195736662-1774981273859.png",
  imageAlt: 'Dîner berbère traditionnel dans salon marocain avec couscous, tajine et lanterne en laiton, ambiance chaleureuse et tapis colorés'
},
{
  icon: '🍵',
  nameFr: 'Thé marocain',
  nameEn: 'Moroccan tea',
  descFr: 'Le rituel du thé à la menthe est au cœur de l\'hospitalité marocaine. Savourez notre thé marocain sur la terrasse avec une vue imprenable sur les montagnes du Dadès et les gorges.',
  descEn: 'The mint tea ritual is at the heart of Moroccan hospitality. Enjoy our Moroccan tea on the terrace with a breathtaking view of the Dadès mountains and gorges.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14d66b1e3-1772541415000.png",
  imageAlt: 'Service traditionnel du thé à la menthe marocain avec théière en argent et verres décorés, terrasse avec vue sur les montagnes'
}];


const spaces = [
{
  nameFr: 'Terrasses panoramiques',
  nameEn: 'Panoramic terraces',
  descFr: 'Nos terrasses panoramiques offrent une vue splendide sur les Gorges du Dadès. Le cadre idéal pour vos repas en plein air.',
  descEn: 'Our panoramic terraces offer a splendid view of the Dadès Gorges. The ideal setting for your outdoor meals.',
  icon: '🏔️'
},
{
  nameFr: '2 Salons marocains',
  nameEn: '2 Moroccan salons',
  descFr: 'Nos deux salons marocains traditionnels créent une atmosphère chaleureuse et authentique pour vos dîners et moments de détente.',
  descEn: 'Our two traditional Moroccan salons create a warm and authentic atmosphere for your dinners and moments of relaxation.',
  icon: '🕌'
}];


export default function RestaurantClient() {
  const [lang, setLang] = useState<'fr' | 'en'>('fr');
  const t = (fr: string, en: string) => lang === 'fr' ? fr : en;

  return (
    <div className="min-h-screen bg-background">
      <Header lang={lang} onLangChange={setLang} />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <AppImage
            src="https://img.rocket.new/generatedImages/rocket_gen_img_15e94d556-1784169479358.png"
            alt="Table dressée sur terrasse marocaine avec vue panoramique sur les Gorges du Dadès, tajines et thé à la menthe"
            fill
            priority
            className="object-cover"
            sizes="100vw" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/90 via-brown-deep/40 to-transparent" />
        </div>
        <div className="relative z-10 container-wide pb-16 pt-32">
          <span className="text-sand-light font-display italic text-xl block mb-3">
            {t('Gastronomie', 'Gastronomy')}
          </span>
          <h1 className="font-display text-hero-xl text-white font-semibold mb-4">
            {t('Les saveurs du Dadès', 'The flavors of Dadès')}
          </h1>
          <p className="text-white/80 max-w-xl text-lg leading-relaxed">
            {t(
              'Une cuisine marocaine et berbère authentique, préparée avec des produits locaux, servie dans un cadre unique face aux gorges.',
              'Authentic Moroccan and Berber cuisine, prepared with local products, served in a unique setting facing the gorges.'
            )}
          </p>
        </div>
      </section>

      {/* Spaces */}
      <section className="py-10 bg-primary/5 border-y border-primary/10">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {spaces.map((space, i) =>
            <div key={i} className="flex items-center gap-4 bg-card rounded-2xl p-5 border border-border">
                <span className="text-3xl shrink-0">{space.icon}</span>
                <div>
                  <h3 className="font-semibold text-foreground">{t(space.nameFr, space.nameEn)}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{t(space.descFr, space.descEn)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Meal times */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h2 className="font-display text-section-title text-foreground mb-4">
              {t('Notre offre culinaire', 'Our culinary offer')}
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              {t(
                'Du petit-déjeuner au dîner, découvrez les saveurs authentiques de la cuisine marocaine et berbère.',
                'From breakfast to dinner, discover the authentic flavors of Moroccan and Berber cuisine.'
              )}
            </p>
          </div>

          <div className="space-y-16">
            {mealTimes.map((meal, i) =>
            <div key={i} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center`}>
                <div className={`relative rounded-2xl overflow-hidden h-72 md:h-80 group ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <AppImage
                  src={meal.image}
                  alt={meal.imageAlt}
                  width={700}
                  height={500}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">{meal.icon}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                    {t(meal.nameFr, meal.nameEn)}
                  </h2>
                  <div className="w-12 h-1 bg-primary mb-5 rounded-full" />
                  <p className="text-muted-foreground leading-relaxed">
                    {t(meal.descFr, meal.descEn)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Menu note */}
      <section className="py-10 bg-cream-dark">
        <div className="container-wide max-w-2xl mx-auto text-center">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <span className="text-3xl block mb-3">📋</span>
            <h3 className="font-display text-xl text-foreground mb-3">
              {t('Menu complet bientôt disponible', 'Full menu coming soon')}
            </h3>
            <p className="text-muted-foreground text-sm mb-5">
              {t(
                'Notre menu détaillé avec les plats et les prix sera disponible prochainement. En attendant, contactez-nous pour toute information sur notre offre culinaire.',
                'Our detailed menu with dishes and prices will be available soon. In the meantime, contact us for any information about our culinary offer.'
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={getWhatsAppUrl(t(
                  'Bonjour, je souhaite des informations sur le menu et la restauration à l\'Auberge Miguirne.',
                  'Hello, I would like information about the menu and dining at Auberge Miguirne.'
                ))}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-semibold text-sm hover:bg-[#1EBE5A] transition-colors">
                
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {t('Demander via WhatsApp', 'Ask via WhatsApp')}
              </a>
              <Link
                href="/reservation"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-terracotta-dark transition-colors">
                
                {t('Réserver une table', 'Book a table')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cuisine highlights */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="font-display text-3xl text-foreground text-center mb-10">
            {t('Notre cuisine en quelques mots', 'Our cuisine in a few words')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
            { icon: '🌿', fr: 'Produits locaux', en: 'Local products' },
            { icon: '🫕', fr: 'Tajines traditionnels', en: 'Traditional tajines' },
            { icon: '🍞', fr: 'Pain fait maison', en: 'Homemade bread' },
            { icon: '🫒', fr: 'Huile d\'argan', en: 'Argan oil' },
            { icon: '🍯', fr: 'Miel local', en: 'Local honey' },
            { icon: '🌶️', fr: 'Épices du Dadès', en: 'Dadès spices' },
            { icon: '🍵', fr: 'Thé à la menthe', en: 'Mint tea' },
            { icon: '🫐', fr: 'Fruits de saison', en: 'Seasonal fruits' }].
            map((item, i) =>
            <div key={i} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3 hover:border-primary/30 transition-colors">
                <span className="text-2xl shrink-0">{item.icon}</span>
                <span className="text-sm text-foreground font-medium">{t(item.fr, item.en)}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>);

}