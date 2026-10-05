import React from 'react';
import Link from 'next/link';
import Footer from '@/components/Footer';
import { AUBERGE_CONFIG } from '@/lib/config';

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container-wide max-w-3xl mx-auto py-24">
        <Link href="/" className="text-primary text-sm hover:underline mb-8 block">← Retour à l&apos;accueil</Link>
        <h1 className="font-display text-4xl text-foreground mb-8">Politique de confidentialité</h1>
        <div className="prose prose-stone max-w-none text-muted-foreground">
          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Collecte des données</h2>
          <p>Lors de l&apos;utilisation de nos formulaires de contact et de réservation, nous collectons les données suivantes : nom, email, téléphone, dates de séjour et message. Ces données sont utilisées uniquement pour répondre à vos demandes.</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Utilisation des données</h2>
          <p>Vos données personnelles sont utilisées exclusivement pour :</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Répondre à vos demandes de réservation</li>
            <li>Vous contacter concernant votre séjour</li>
            <li>Améliorer nos services</li>
          </ul>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Conservation des données</h2>
          <p>Vos données sont conservées pendant la durée nécessaire au traitement de votre demande et selon les obligations légales applicables.</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Vos droits</h2>
          <p>Conformément à la réglementation applicable, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données. Pour exercer ces droits, contactez-nous à : {AUBERGE_CONFIG?.contact?.email}</p>

          <h2 className="font-display text-xl text-foreground mt-6 mb-3">Contact</h2>
          <p>{AUBERGE_CONFIG?.fullName}</p>
          <p>{AUBERGE_CONFIG?.address?.full}</p>
          <p>Email : {AUBERGE_CONFIG?.contact?.email}</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}