import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { site } from '../config/site';

// =============================================================================
// PLACEHOLDER PRIVACY POLICY — replace with your own legal text.
//
// This is a structural skeleton. It is NOT a substitute for legal advice.
// Before publishing, replace every section with wording reviewed by a lawyer
// familiar with the jurisdictions you serve (GDPR, CCPA, PIPEDA, Law 25, etc.).
// =============================================================================

export function PrivacyPolicyPage() {
  const { language } = useLanguage();

  useEffect(() => {
    document.title =
      language === 'fr'
        ? `Politique de confidentialité — ${site.name}`
        : `Privacy Policy — ${site.name}`;
  }, [language]);

  const lastUpdated = 'Last updated: {{DATE}}';

  if (language === 'fr') {
    return (
      <div className="min-h-screen bg-deepBg pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-invert prose-headings:text-white prose-p:text-gray-300 prose-li:text-gray-300 prose-strong:text-white prose-a:text-cyan">
          <h1>Politique de confidentialité</h1>
          <p className="text-sm text-gray-400">{lastUpdated}</p>

          <Placeholder lang="fr" />

          <h2>1. Qui nous sommes</h2>
          <p>
            {site.name} exploite le site web {site.domain}. Décrivez ici votre
            entreprise, votre juridiction et la manière dont les visiteurs peuvent
            vous joindre.
          </p>

          <h2>2. Renseignements que nous recueillons</h2>
          <p>
            Listez ici les catégories de données que vous recueillez (nom, courriel,
            téléphone, données d'utilisation, témoins, etc.) et la finalité de chaque
            collecte.
          </p>

          <h2>3. Comment nous utilisons vos renseignements</h2>
          <p>
            Expliquez comment vous utilisez les données recueillies, à quelles fins
            et sur quelle base juridique (consentement, contrat, intérêt légitime, etc.).
          </p>

          <h2>4. Partage avec des tiers</h2>
          <p>
            Listez tout fournisseur ou sous-traitant avec qui vous partagez des données
            (Supabase, services d'analytique, envoi de courriels, etc.).
          </p>

          <h2>5. Vos droits</h2>
          <p>
            Décrivez comment un visiteur peut accéder à ses données, les rectifier,
            les supprimer ou retirer son consentement, et comment déposer une plainte
            auprès d'une autorité de protection des données.
          </p>

          <h2>6. Contact</h2>
          <p>
            Pour toute question concernant cette politique, contactez-nous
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
        <h1>Privacy Policy</h1>
        <p className="text-sm text-gray-400">{lastUpdated}</p>

        <Placeholder lang="en" />

        <h2>1. Who we are</h2>
        <p>
          {site.name} operates the website at {site.domain}. Describe your business,
          jurisdiction, and how visitors can reach you.
        </p>

        <h2>2. Information we collect</h2>
        <p>
          List the categories of data you collect (name, email, phone, usage data,
          cookies, etc.) and the purpose of each.
        </p>

        <h2>3. How we use your information</h2>
        <p>
          Explain how collected data is used, for what purposes, and on what legal
          basis (consent, contract, legitimate interest, etc.).
        </p>

        <h2>4. Third-party sharing</h2>
        <p>
          List every vendor or processor with whom you share data (Supabase,
          analytics providers, email senders, etc.).
        </p>

        <h2>5. Your rights</h2>
        <p>
          Describe how a visitor can access, correct, delete their data or withdraw
          consent, and how to file a complaint with a data protection authority.
        </p>

        <h2>6. Contact</h2>
        <p>
          For questions about this policy, contact us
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
