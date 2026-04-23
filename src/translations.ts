// =============================================================================
// Site copy — EDIT THIS FILE to rebrand the template for your client.
//
// Structure: translations[language].<section>.<key>
// Every string shown on the site flows through this object. Do not remove
// keys without also updating the component that consumes them.
// =============================================================================

export const translations = {
  en: {
    // Header / nav
    nav: {
      home: 'Home',
      services: 'Services',
      faqs: 'FAQs',
      contact: 'Contact',
      closeMenu: 'Close menu',
      openMenu: 'Open menu',
    },

    // Hero section
    hero: {
      badge: 'Your value proposition in one line',
      headline: 'The clear, specific promise you make to your customer.',
      subheadline:
        'One or two sentences explaining what you do, who it is for, and the outcome a customer can expect. Keep it concrete.',
      cta: 'Primary Call to Action →',
    },

    // Benefits / "why us" grid
    benefits: {
      heading: 'Why Choose',
      subheading: 'Subheading describing the outcomes your customers can expect',
      items: [
        { title: 'Benefit One',   description: 'One sentence explaining this benefit in concrete, measurable terms.' },
        { title: 'Benefit Two',   description: 'One sentence explaining this benefit in concrete, measurable terms.' },
        { title: 'Benefit Three', description: 'One sentence explaining this benefit in concrete, measurable terms.' },
        { title: 'Benefit Four',  description: 'One sentence explaining this benefit in concrete, measurable terms.' },
        { title: 'Benefit Five',  description: 'One sentence explaining this benefit in concrete, measurable terms.' },
        { title: 'Benefit Six',   description: 'One sentence explaining this benefit in concrete, measurable terms.' },
      ],
    },

    // Services grid
    services: {
      heading: 'Our Services',
      subheading: 'Short paragraph describing what you offer and who it is for',
      items: [
        {
          title: 'Service One',
          description: 'Describe the service in plain language. Focus on the outcome, not the process.',
          features: ['Feature A', 'Feature B', 'Feature C', 'Feature D'],
        },
        {
          title: 'Service Two',
          description: 'Describe the service in plain language. Focus on the outcome, not the process.',
          features: ['Feature A', 'Feature B', 'Feature C', 'Feature D'],
        },
        {
          title: 'Service Three',
          description: 'Describe the service in plain language. Focus on the outcome, not the process.',
          features: ['Feature A', 'Feature B', 'Feature C', 'Feature D'],
        },
        {
          title: 'Service Four',
          description: 'Describe the service in plain language. Focus on the outcome, not the process.',
          features: ['Feature A', 'Feature B', 'Feature C', 'Feature D'],
        },
      ],
    },

    // FAQ
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Answers to the questions customers ask most often',
      stillHaveQuestions: "Still have questions? Let's talk.",
      bookCall: 'Book a Free Call',
      items: [
        { question: 'Question one?',   answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
        { question: 'Question two?',   answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
        { question: 'Question three?', answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
        { question: 'Question four?',  answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
        { question: 'Question five?',  answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
        { question: 'Question six?',   answer: 'A clear, honest answer. Keep it short — one paragraph at most.' },
      ],
    },

    // Footer
    footer: {
      tagline: 'Your company tagline goes here',
      servicesHeading: 'Services',
      serviceLinks: ['Service One', 'Service Two', 'Service Three', 'Service Four'],
      companyHeading: 'Company',
      contact: 'Contact',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms of Service',
      getInTouchHeading: 'Get In Touch',
      getInTouchText: 'Short invitation to reach out — one sentence.',
      bookCall: 'Book a Free Call →',
      taglineBottom: 'Company Name · example.com',
      copyright: '© {{YEAR}} Company Name. All rights reserved.',
      ariaLinkedIn: 'Company on LinkedIn',
      ariaTwitter: 'Company on Twitter',
      ariaYouTube: 'Company on YouTube',
      ariaEmail: 'Email Company',
    },

    // 404
    notFound: {
      title: 'Page Not Found',
      message: "The page you're looking for doesn't exist or has been moved.",
      backHome: 'Back to Home',
    },

    // Pre-booking modal (contact form)
    modal: {
      title: 'Tell Us About Your Project',
      subtitle: 'Takes 30 seconds — helps us prepare for the call.',
      closeDialog: 'Close dialog',
      whatToBuild: 'What are you interested in?',
      briefDescription: 'Briefly describe what you need',
      placeholder: 'A short example of what a customer might type here...',
      nameLabel: 'Your name',
      namePlaceholder: 'Jane Smith',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      phoneLabel: 'Phone',
      phonePlaceholder: '(555) 123-4567',
      cta: 'Continue →',
      errorMessage: 'Something went wrong. Please try again.',
      serviceOptions: [
        'Option One',
        'Option Two',
        'Option Three',
        'Option Four',
        'Not sure yet — I need advice',
      ],
    },
  },

  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      faqs: 'FAQ',
      contact: 'Contact',
      closeMenu: 'Fermer le menu',
      openMenu: 'Ouvrir le menu',
    },

    hero: {
      badge: 'Votre proposition de valeur en une phrase',
      headline: 'La promesse claire et précise que vous faites à votre client.',
      subheadline:
        "Une ou deux phrases expliquant ce que vous faites, pour qui, et le résultat que le client peut attendre.",
      cta: "Appel à l'action principal →",
    },

    benefits: {
      heading: 'Pourquoi choisir',
      subheading: 'Sous-titre décrivant les résultats que vos clients peuvent attendre',
      items: [
        { title: 'Avantage un',    description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
        { title: 'Avantage deux',  description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
        { title: 'Avantage trois', description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
        { title: 'Avantage quatre', description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
        { title: 'Avantage cinq',  description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
        { title: 'Avantage six',   description: 'Une phrase expliquant cet avantage en termes concrets et mesurables.' },
      ],
    },

    services: {
      heading: 'Nos services',
      subheading: 'Court paragraphe décrivant ce que vous offrez et pour qui',
      items: [
        {
          title: 'Service un',
          description: 'Décrivez le service en langage clair. Mettez l’accent sur le résultat, pas sur le processus.',
          features: ['Caractéristique A', 'Caractéristique B', 'Caractéristique C', 'Caractéristique D'],
        },
        {
          title: 'Service deux',
          description: 'Décrivez le service en langage clair. Mettez l’accent sur le résultat, pas sur le processus.',
          features: ['Caractéristique A', 'Caractéristique B', 'Caractéristique C', 'Caractéristique D'],
        },
        {
          title: 'Service trois',
          description: 'Décrivez le service en langage clair. Mettez l’accent sur le résultat, pas sur le processus.',
          features: ['Caractéristique A', 'Caractéristique B', 'Caractéristique C', 'Caractéristique D'],
        },
        {
          title: 'Service quatre',
          description: 'Décrivez le service en langage clair. Mettez l’accent sur le résultat, pas sur le processus.',
          features: ['Caractéristique A', 'Caractéristique B', 'Caractéristique C', 'Caractéristique D'],
        },
      ],
    },

    faq: {
      heading: 'Questions fréquemment posées',
      subheading: 'Réponses aux questions les plus courantes',
      stillHaveQuestions: 'Vous avez encore des questions ? Parlons-en.',
      bookCall: 'Réserver un appel gratuit',
      items: [
        { question: 'Première question ?',  answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
        { question: 'Deuxième question ?',  answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
        { question: 'Troisième question ?', answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
        { question: 'Quatrième question ?', answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
        { question: 'Cinquième question ?', answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
        { question: 'Sixième question ?',   answer: 'Une réponse claire et honnête. Restez bref — un paragraphe au maximum.' },
      ],
    },

    footer: {
      tagline: 'Le slogan de votre entreprise va ici',
      servicesHeading: 'Services',
      serviceLinks: ['Service un', 'Service deux', 'Service trois', 'Service quatre'],
      companyHeading: 'Entreprise',
      contact: 'Contact',
      privacyPolicy: 'Politique de confidentialité',
      terms: "Conditions d'utilisation",
      getInTouchHeading: 'Contactez-nous',
      getInTouchText: 'Courte invitation à prendre contact — une phrase.',
      bookCall: 'Réserver un appel gratuit →',
      taglineBottom: 'Nom de l’entreprise · exemple.com',
      copyright: '© {{YEAR}} Nom de l’entreprise. Tous droits réservés.',
      ariaLinkedIn: 'Entreprise sur LinkedIn',
      ariaTwitter: 'Entreprise sur Twitter',
      ariaYouTube: 'Entreprise sur YouTube',
      ariaEmail: 'Envoyer un courriel',
    },

    notFound: {
      title: 'Page introuvable',
      message: "La page que vous cherchez n'existe pas ou a été déplacée.",
      backHome: "Retour à l'accueil",
    },

    modal: {
      title: 'Parlez-nous de votre projet',
      subtitle: 'Prend 30 secondes — nous aide à préparer l’appel.',
      closeDialog: 'Fermer la fenêtre',
      whatToBuild: 'Qu’est-ce qui vous intéresse ?',
      briefDescription: 'Décrivez brièvement ce dont vous avez besoin',
      placeholder: 'Un court exemple de ce qu’un client pourrait écrire ici...',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Jean Tremblay',
      emailLabel: 'Courriel',
      emailPlaceholder: 'vous@entreprise.com',
      phoneLabel: 'Téléphone',
      phonePlaceholder: '(514) 123-4567',
      cta: 'Continuer →',
      errorMessage: "Une erreur s'est produite. Veuillez réessayer.",
      serviceOptions: [
        'Option un',
        'Option deux',
        'Option trois',
        'Option quatre',
        "Pas encore sûr — j'ai besoin de conseils",
      ],
    },
  },
};

export type Translations = typeof translations.en;
