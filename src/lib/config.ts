// Moteur de réservation Nozoul
export const BOOKING_URL =
  'https://miguirne-chez-ali.nozoul.ma/#/be/6de177a0-60d1-401f-974a-4a1fa041bd51/book';

// Central configuration — modify contact info here
export const AUBERGE_CONFIG = {
  name: 'Auberge Miguirne',
  subtitle: '"Chez Ali"',
  fullName: 'Auberge Miguirne "Chez Ali"',
  tagline: 'Une adresse authentique au cœur des Gorges du Dadès',
  address: {
    street: 'Km 14, Route des Gorges du Dadès',
    city: 'Boumalne Dadès',
    postalCode: '45150',
    region: 'Province de Tinghir',
    country: 'Maroc',
    zone: 'Tamlalte / Gorges du Dadès',
    full: 'Km 14, Route des Gorges du Dadès, 45150 Boumalne Dadès, Province de Tinghir, Maroc',
  },
  contact: {
    phone1: '+212 668 763 804',
    phone1Raw: '+212668763804',
    phone2: '+212 608 793 57',
    phone2Raw: '+212608793574',
    email: 'aubergemiguirne@gmail.com',
    whatsapp: '+212668763804',
    whatsappMessage: 'Bonjour, je souhaite obtenir des informations sur l\'Auberge Miguirne Chez Ali et connaître les disponibilités.',
  },
  gps: {
    lat: 31.439044,
    lng: -5.992817,
    googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=31.439044,-5.992817',
    googleMapsEmbed: 'https://www.google.com/maps?q=31.439044,-5.992817&z=15&output=embed',
  },
  social: {
    // Add social media URLs when available
    instagram: '',
    facebook: '',
    tripadvisor: '',
  },
  stats: {
    rating: 4.7,
    reviewCount: 386,
    rooms: 9,
    yearsActive: null, // Not confirmed
  },
  features: {
    pool: true,
    lazyRiver: true,
    panoramicTerrace: true,
    moroccanSalons: 2,
    vttRental: true,
    vttPrice: 80, // MAD/day/person
    guidedHikes: true,
    monkeyFingersDistance: '1 min à pied',
  },
};

export const getWhatsAppUrl = (message?: string) => {
  const msg = encodeURIComponent(message || AUBERGE_CONFIG.contact.whatsappMessage);
  return `https://wa.me/${AUBERGE_CONFIG.contact.whatsapp}?text=${msg}`;
};

export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      auberge: "L\'Auberge",
      rooms: 'Chambres',
      restaurant: 'Restaurant',
      hikes: 'Randonnées',
      gallery: 'Galerie',
      gorges: 'Gorges du Dadès',
      contact: 'Contact',
    },
    cta: {
      reserve: 'Réserver',
      whatsapp: 'WhatsApp',
      discover: "Découvrir l\'auberge",
      reserveStay: 'Réserver votre séjour',
      askReservation: 'Demander une réservation',
      sendRequest: 'Envoyer ma demande',
      checkAvailability: 'Vérifier les disponibilités',
    },
    hero: {
      title: 'Votre séjour au cœur des\nGorges du Dadès',
      subtitle: 'Bienvenue à l\'Auberge Miguirne "Chez Ali", une adresse authentique entre montagnes, nature, gastronomie marocaine et aventure.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      auberge: 'The Lodge',
      rooms: 'Rooms',
      restaurant: 'Restaurant',
      hikes: 'Hikes',
      gallery: 'Gallery',
      gorges: 'Dadès Gorges',
      contact: 'Contact',
    },
    cta: {
      reserve: 'Book Now',
      whatsapp: 'WhatsApp',
      discover: 'Discover the lodge',
      reserveStay: 'Book your stay',
      askReservation: 'Request a reservation',
      sendRequest: 'Send my request',
      checkAvailability: 'Check availability',
    },
    hero: {
      title: 'Your stay at the heart of\nthe Dadès Gorges',
      subtitle: 'Welcome to Auberge Miguirne "Chez Ali", an authentic address among mountains, nature, Moroccan gastronomy and adventure.',
    },
  },
};