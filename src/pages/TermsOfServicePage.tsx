import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { site } from '../config/site';

// =============================================================================
// PLACEHOLDER TERMS OF SERVICE — replace with your own legal text.
//
// This is a structural skeleton. It is NOT a substitute for legal advice.
// Before publishing, replace every section with wording reviewed by a lawyer
// familiar with the jurisdictions you serve.
// =============================================================================

export function TermsOfServicePage() {
  const { language } = useLanguage();

  useEffect(() => {
    document.title =
      language === 'fr'
        ? `Conditions d'utilisation — ${site.name}`
        : `Terms of Service — ${site.name}`;
  }, [language]);

  const lastUpdated = 'Last updated: {{DATE}}';

  if (language === 'fr') {
    return (
      <div className="min-h-screen bg-deepBg pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-invert prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white prose-a:text-cyan">
          <h1>Conditions d'utilisation</h1>
          <p className="text-sm text-gray-400">{lastUpdated}</p>

          <Placeholder lang="fr" />

          <h2>1. Acceptation</h2>
          <p>
            En accédant au site web de {site.name} à l'adresse {site.domain} ou
            en retenant ses services, vous acceptez d'être lié par les présentes
            conditions.
          </p>

          <h2>2. Services</h2>
          <p>
            Décrivez ici la portée des services offerts, leurs livrables et toute
            limitation importante (disponibilité, juridictions, exclusions).
          </p>

          <h2>3. Paiements</h2>
          <p>
            Expliquez vos conditions de paiement, calendrier de facturation,
            remboursements et conséquences en cas de retard.
          </p>

          <h2>4. Propriété intellectuelle</h2>
          <p>
            Précisez ce qui appartient au client après paiement et ce qui demeure
            la propriété de {site.name} (savoir-faire, outils internes, etc.).
          </p>

          <h2>5. Limitation de responsabilité</h2>
          <p>
            Insérez votre clause de limitation de responsabilité, préparée avec un
            conseiller juridique.
          </p>

          <h2>6. Résiliation</h2>
          <p>
            Décrivez les conditions de résiliation par le client et par vous-même.
          </p>

          <h2>7. Contact</h2>
          <p>
            Pour toute question concernant ces conditions, contactez-nous
            {site.supportEmail ? (
              <>
                {' '}à{' '}
                <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
              </>
            ) : (
              " à l'adresse courriel indiquée sur notre site."
            )}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-deepBg pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto prose prose-invert prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white prose-a:text-cyan">
        <h1>Terms of Service</h1>
        <p className="text-sm text-gray-400">{lastUpdated}</p>

        <Placeholder lang="en" />

        <h2>1. Acceptance</h2>
        <p>
          By accessing the {site.name} website at {site.domain} or engaging our
          services, you agree to be bound by these terms.
        </p>

        <h2>2. Services</h2>
        <p>
          Describe the scope of services offered, deliverables, and any material
          limitations (availability, jurisdictions, exclusions).
        </p>

        <h2>3. Payment</h2>
        <p>
          State payment terms, billing schedule, refund policy, and consequences
          of late payment.
        </p>

        <h2>4. Intellectual property</h2>
        <p>
          Clarify what the client owns on full payment vs what remains the property
          of {site.name} (know-how, internal tooling, etc.).
        </p>

        <h2>5. Limitation of liability</h2>
        <p>
          Insert your limitation-of-liability clause, drafted with legal counsel.
        </p>

        <h2>6. Termination</h2>
        <p>
          Describe termination rights for both the client and you.
        </p>

        <h2>7. Contact</h2>
        <p>
          For questions about these terms, contact us
          {site.supportEmail ? (
            <>
              {' '}at{' '}
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
            </>
          ) : (
            ' at the email address listed on our site.'
          )}
        </p>
      </div>
    </div>
  );
}

function Placeholder({ lang }: { lang: 'en' | 'fr' }) {
  return (
    <div className="not-prose border border-orange/50 bg-orange/10 rounded-lg p-4 my-6 text-orange-200">
      {lang === 'fr' ? (
        <p className="m-0 text-sm">
          <strong>⚠ Modèle à personnaliser.</strong> Ce texte est un squelette
          fourni par le gabarit. Remplacez chaque section par du texte juridique
          rédigé ou révisé par un avocat avant de publier le site.
        </p>
      ) : (
        <p className="m-0 text-sm">
          <strong>⚠ Template placeholder.</strong> This text is a skeleton shipped
          with the starter. Replace each section with legal copy drafted or
          reviewed by a lawyer before publishing the site.
        </p>
      )}
    </div>
  );
}
