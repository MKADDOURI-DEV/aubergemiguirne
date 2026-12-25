'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { getWhatsAppUrl } from '@/lib/config';

interface HeaderProps {
  lang?: 'fr' | 'en';
  onLangChange?: (lang: 'fr' | 'en') => void;
}

const navItems = [
  { labelFr: 'Accueil', labelEn: 'Home', href: '/' },
  { labelFr: "L\'Auberge", labelEn: 'The Lodge', href: '/#auberge' },
  { labelFr: 'Chambres', labelEn: 'Rooms', href: '/rooms' },
  { labelFr: 'Restaurant', labelEn: 'Restaurant', href: '/restaurant' },
  { labelFr: 'Randonnées', labelEn: 'Hikes', href: '/hikes-excursions' },
  { labelFr: 'Contact', labelEn: 'Contact', href: '/contact' },
];

export default function Header({ lang = 'fr', onLangChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const label = (fr: string, en: string) => lang === 'fr' ? fr : en;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="container-wide flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <AppLogo
              size={48}
              className="shrink-0"
              onClick={() => {}}
            />
            <div className="flex flex-col leading-tight">
              <span
                className={`font-display font-600 text-base tracking-wider uppercase transition-colors duration-300 ${
                  scrolled ? 'text-foreground' : 'text-white'
                }`}
                style={{ fontWeight: 600 }}
              >
                AUBERGE MIGUIRNE
              </span>
              <span
                className={`font-display text-sm italic transition-colors duration-300 ${
                  scrolled ? 'text-primary' : 'text-sand-light'
                }`}
                style={{ color: scrolled ? 'var(--primary)' : 'var(--sand-light)' }}
              >
                "Chez Ali"
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-200 group ${
                  scrolled ? 'text-foreground hover:text-primary' : 'text-white/90 hover:text-white'
                }`}
              >
                {label(item.labelFr, item.labelEn)}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <div className="hidden md:flex items-center gap-1 text-xs font-medium">
              <button
                onClick={() => onLangChange?.('fr')}
                className={`px-2 py-1 rounded transition-colors ${lang === 'fr' ? 'text-primary font-semibold' : scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/70 hover:text-white'}`}
              >
                FR
              </button>
              <span className={scrolled ? 'text-border' : 'text-white/30'}>|</span>
              <button
                onClick={() => onLangChange?.('en')}
                className={`px-2 py-1 rounded transition-colors ${lang === 'en' ? 'text-primary font-semibold' : scrolled ? 'text-muted-foreground hover:text-foreground' : 'text-white/70 hover:text-white'}`}
              >
                EN
              </button>
            </div>

            {/* WhatsApp */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold text-white bg-[#25D366] hover:bg-[#1EBE5A] transition-colors duration-200"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>

            {/* Reserve CTA */}
            <Link
              href="/reservation"
              className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-primary-foreground bg-primary hover:bg-terracotta-dark transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              {label('Réserver', 'Book')}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 ${scrolled ? 'text-foreground' : 'text-white'}`}
              aria-label="Menu"
            >
              <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-brown-deep/95 backdrop-blur-md" onClick={() => setMenuOpen(false)} />
          <div className="relative flex flex-col h-full pt-24 pb-8 px-6 overflow-y-auto">
            <nav className="flex flex-col gap-1 mb-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center py-4 text-xl font-display font-medium text-white border-b border-white/10 hover:text-sand-light transition-colors"
                >
                  {label(item.labelFr, item.labelEn)}
                </Link>
              ))}
            </nav>

            {/* Mobile lang switcher */}
            <div className="flex items-center gap-4 mb-6">
              <button onClick={() => { onLangChange?.('fr'); setMenuOpen(false); }} className={`text-sm font-medium ${lang === 'fr' ? 'text-primary' : 'text-white/60'}`}>Français</button>
              <span className="text-white/30">|</span>
              <button onClick={() => { onLangChange?.('en'); setMenuOpen(false); }} className={`text-sm font-medium ${lang === 'en' ? 'text-primary' : 'text-white/60'}`}>English</button>
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-white bg-[#25D366]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <Link
                href="/reservation"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center py-3 rounded-full font-semibold text-primary-foreground bg-primary"
              >
                {label('Réserver votre séjour', 'Book your stay')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}