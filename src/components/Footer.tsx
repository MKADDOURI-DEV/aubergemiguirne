import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { AUBERGE_CONFIG, getWhatsAppUrl } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-brown-deep text-white pt-16 pb-8">
      <div className="container-wide">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <AppLogo size={44} />
              <div>
                <p className="font-display font-semibold text-lg tracking-wide uppercase text-white">
                  AUBERGE MIGUIRNE
                </p>
                <p className="font-display italic text-primary text-sm">"Chez Ali"</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs mb-6">
              Une adresse authentique au cœur des Gorges du Dadès. Km 14, Route des Gorges du Dadès, 45150 Boumalne Dadès, Province de Tinghir, Maroc.
            </p>
            <div className="flex flex-col gap-2 text-sm">
              <a href={`tel:${AUBERGE_CONFIG?.contact?.phone1Raw}`} className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                {AUBERGE_CONFIG?.contact?.phone1}
              </a>
              <a href={`mailto:${AUBERGE_CONFIG?.contact?.email}`} className="flex items-center gap-2 text-white/70 hover:text-primary transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                {AUBERGE_CONFIG?.contact?.email}
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#25D366] hover:text-[#1EBE5A] transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {[
                { label: "L'Auberge", href: '/#auberge' },
                { label: 'Chambres', href: '/rooms' },
                { label: 'Restaurant', href: '/restaurant' },
                { label: 'Randonnées', href: '/hikes-excursions' },
                { label: 'Contact', href: '/contact' },
                { label: 'Réservation', href: '/reservation' },
              ]?.map((item) => (
                <Link key={item?.href} href={item?.href} className="text-sm text-white/60 hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block">
                  {item?.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Location */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">Localisation</p>
            <p className="text-sm text-white/60 leading-relaxed mb-4">
              Km 14, Route des Gorges du Dadès<br />
              45150 Boumalne Dadès<br />
              Province de Tinghir<br />
              Maroc
            </p>
            <a
              href={AUBERGE_CONFIG?.gps?.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-terracotta-light transition-colors border border-primary/30 rounded-full px-3 py-1.5 hover:border-primary/60"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
              Itinéraire Google Maps
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {new Date()?.getFullYear()} {AUBERGE_CONFIG?.fullName}. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/mentions-legales" className="hover:text-white/70 transition-colors">Mentions légales</Link>
            <Link href="/politique-confidentialite" className="hover:text-white/70 transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}