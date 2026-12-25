import React from 'react';
import { BOOKING_URL } from '@/lib/config';

// Pas de champs ici : le client saisit ses dates une seule fois, dans Nozoul
export default function BookingBar({ lang }: { lang: 'fr' | 'en' }) {
  return (
    <div className="bg-card rounded-xl shadow-lg border border-border p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
      <p className="text-sm font-medium text-foreground">
        {lang === 'fr' ? 'Choisissez vos dates et vérifiez la disponibilité en ligne.' : 'Pick your dates and check availability online.'}
      </p>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer"
        className="w-full sm:w-auto text-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
        {lang === 'fr' ? 'Réserver en ligne' : 'Book online'}
      </a>
    </div>
  );
}
