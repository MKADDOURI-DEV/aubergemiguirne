import React from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { AUBERGE_CONFIG } from '@/lib/config';

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-wide max-w-3xl mx-auto py-24">
        <Link href="/" className="text-primary text-sm hover:underline mb-8 block">← Retour à l&apos;accueil</Link>
        <h1 className="font-display text-4xl text-foreground mb-8">Mentions légales</h1>
        <div className="prose prose-stone max-w-none text-muted-foreground">
          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Identification</h2>
          <p>{AUBERGE_CONFIG?.fullName}</p>
          <p>{AUBERGE_CONFIG?.address?.full}</p>
          <p>Téléphone : {AUBERGE_CONFIG?.contact?.phone1}</p>
          <p>Email : {AUBERGE_CONFIG?.contact?.email}</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Hébergement du site</h2>
          <p>Ce site est hébergé par un prestataire tiers. Pour toute question relative à l&apos;hébergement, veuillez nous contacter.</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Propriété intellectuelle</h2>
          <p>L&apos;ensemble du contenu de ce site (textes, images, graphismes) est la propriété exclusive de {AUBERGE_CONFIG?.fullName}. Toute reproduction est interdite sans autorisation préalable.</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Responsabilité</h2>
          <p>{AUBERGE_CONFIG?.fullName} ne saurait être tenu responsable des erreurs ou omissions dans les informations diffusées sur ce site. Les informations présentes sont données à titre indicatif et peuvent être modifiées à tout moment.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}