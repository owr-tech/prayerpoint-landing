import frRaw from '../../content/app-info.md?raw';
import enRaw from '../../content/app-info.en.md?raw';
import { parseAppInfo, type AppInfo } from './appInfo';

export type Locale = 'fr' | 'en';

export interface UiLabels {
  whatsapp: string;
  email: string;
  faqTitle: string;
  securityTitle: string;
  securityCaption: string;
  consentTitle: string;
  consentText: string;
  consentAccept: string;
  consentRefuse: string;
  consentSettings: string;
  consentPrivacy: string;
  consentFooter: string;
  formTitle: string;
  formSubtitle: string;
  phoneLabel: string;
  phonePlaceholder: string;
  codeLabel: string;
  countryCode: string;
  emailLabel: string;
  emailPlaceholder: string;
  submit: string;
  finePrint: string;
  featuresAria: string;
  screensTitle: string;
  screensSubtitle: string;
  screenCaptionCommunity: string;
  screenDetailCommunity: string;
  screenCaptionPoints: string;
  screenDetailPoints: string;
  screenCaptionRequest: string;
  screenDetailRequest: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTENT: Record<Locale, AppInfo> = {
  fr: parseAppInfo(frRaw),
  en: parseAppInfo(enRaw),
};

export const LABELS: Record<Locale, UiLabels> = {
  fr: {
    whatsapp: 'WhatsApp',
    email: 'Email',
    faqTitle: 'Questions fréquentes',
    securityTitle: 'Vérification et sécurité',
    securityCaption: 'Vérifie ton identité',
    consentTitle: 'Confidentialité',
    consentText: 'Nous utilisons des outils d’analyse pour comprendre la visite du site. Rien n’est activé avant ton choix. Tu peux changer d’avis à tout moment ; ce choix est conservé 6 mois.',
    consentAccept: 'Accepter',
    consentRefuse: 'Refuser',
    consentSettings: 'Paramètres',
    consentPrivacy: 'Politique de confidentialité',
    consentFooter: 'Gérer les cookies',
    formTitle: 'Rejoins la liste d’attente',
    formSubtitle: 'Sois prévenu dès que l’application est prête.',
    phoneLabel: 'Ton numéro WhatsApp',
    phonePlaceholder: '90 00 00 00',
    codeLabel: 'Indicatif',
    countryCode: '+228',
    emailLabel: 'Ton adresse email',
    emailPlaceholder: 'prenom@email.com',
    submit: 'Je rejoins la liste',
    finePrint: "Ton contact sert uniquement à t'annoncer le lancement.",
    featuresAria: 'Fonctionnalités',
    screensTitle: 'Découvre les premiers écrans',
    screensSubtitle: 'Trouve un point de prière, rejoins ta communauté et partage tes requêtes.',
    screenCaptionCommunity: 'Prie avec ta communauté',
    screenDetailCommunity: 'Requêtes, prédications et rencontres du groupe.',
    screenCaptionPoints: 'Trouve un point de prière',
    screenDetailPoints: 'Autour de toi, dans un rayon de 15 km.',
    screenCaptionRequest: 'Partage ta requête',
    screenDetailRequest: "Pour toi ou un proche, avec l'option anonyme.",
  },
  en: {
    whatsapp: 'WhatsApp',
    email: 'Email',
    faqTitle: 'Frequently asked questions',
    securityTitle: 'Verification and security',
    securityCaption: 'Verify your identity',
    consentTitle: 'Privacy',
    consentText: 'We use analytics tools to understand visits to this site. Nothing is enabled before you choose. You can change your mind at any time; this choice is kept for 6 months.',
    consentAccept: 'Accept',
    consentRefuse: 'Decline',
    consentSettings: 'Settings',
    consentPrivacy: 'Privacy policy',
    consentFooter: 'Manage cookies',
    formTitle: 'Join the waiting list',
    formSubtitle: 'Be notified as soon as the app is ready.',
    phoneLabel: 'Your WhatsApp number',
    phonePlaceholder: '90 00 00 00',
    codeLabel: 'Country code',
    countryCode: '+228',
    emailLabel: 'Your email address',
    emailPlaceholder: 'you@example.com',
    submit: 'Join the list',
    finePrint: 'Your contact is used only to announce the launch.',
    featuresAria: 'Features',
    screensTitle: 'Discover the first screens',
    screensSubtitle: 'Find a prayer point, join your community and share your requests.',
    screenCaptionCommunity: 'Pray with your community',
    screenDetailCommunity: 'Requests, teachings and group meetings.',
    screenCaptionPoints: 'Find a prayer point',
    screenDetailPoints: 'Near you, within a 15 km radius.',
    screenCaptionRequest: 'Share your request',
    screenDetailRequest: 'For yourself or someone else, with the anonymous option.',
  },
};

export const FAQ_ITEMS: Record<Locale, FaqItem[]> = {
  fr: [
    {
      question: "Qu'est-ce que Prayerpoint ?",
      answer:
        'Prayerpoint est une application mobile  qui permet de trouver des points de prière, de rejoindre ou créer des communautés, de partager des requêtes, de prier ensemble et de témoigner de Christ dans sa zone.',
    },
    {
      question: 'Notre vision',
      answer:
        "Rassembler une génération passionnée par Jésus autour de la prière, de la Parole de Dieu et de l'évangélisation. qui agit et qui transforme sa société avec Christ au centre.",
    },
    {
      question :'Notre plan d\'action',
      answer:
      'Au-delà de la croissance spirituelle, Prayerpoint encourage également les croyants à réfléchir, collaborer et développer des idées innovantes pour répondre aux défis de notre société dans des domaines tels que l\'éducation, la santé, l\'agriculture, la politique, l\'économie , la technologie et bien d\'autres.'
    },
    {
      question: 'Comment trouver un point de prière près de moi ?',
      answer: 'Tu cherches parmi les points de prière situés dans un rayon de 15 km autour de ta zone.',
    },
    {
      question: "Puis-je envoyer une requête sans donner mon nom ?",
      answer:
        "Oui. Tu peux soumettre une requête personnelle ou pour quelqu'un d'autre, en restant anonyme ou non. L'application peut aussi te proposer des versets ou reformuler ta requête.",
    },
    {
      question: 'Comment créer une communauté de prière ?',
      answer:
        "Tu crées une communauté autour d'un point de prière, avec des personnes de la même zone. Les prédicateurs du groupe ont un espace pour partager la Parole.",
    },
    {
      question: "Comment m'inscrire ?",
      answer:
        "Avec ton numéro de téléphone et un code OTP, puis ton email, ton nom et ton prénom. L'église de provenance est facultative. Une vérification d'identité (carte d'identité, passeport ou permis de conduire) est prévue pour la sécurité.",
    },
    {
      question: "L'application est-elle réservée à une église ?",
      answer: 'Non. Prayerpoint est non confessionnelle. Les non-croyants peuvent aussi se connecter pour prier.',
    },
    {
      question: 'Comment la sécurité de la communauté est-elle assurée ?',
      answer:
        "Par la vérification d'identité, l'évaluation de chaque rencontre de prière, le signalement des problèmes et des CGU fondées sur la Bible, la foi, la prière et l'amour.",
    },
    {
      question: "Quand l'application sera-t-elle disponible ?",
      answer:
        "Elle est en construction et sera sur Play Store et App Store. Laisse ton WhatsApp ou ton email dans la liste d'attente pour être prévenu du lancement.",
    },
    {
      question: 'Comment évitez-vous les contenus NSFW ?',
      answer:
        "La sécurité passe par la vérification d'identité (carte d'identité, passeport ou permis de conduire), l'évaluation de chaque rencontre de prière et le signalement des problèmes. Les contenus contraires à la Bible et à nos CGU sont modérés, les rencontres se font dans des lieux publics et les mineurs sont protégés.",
    },
  ],
  en: [
    {
      question: 'What is Prayerpoint?',
      answer:
        'Prayerpoint is a mobile app for finding prayer points, joining or creating communities, sharing requests, praying together and witnessing for Christ in your environment.',
    },
    {
      question: 'Our vision',
      answer:
        "To gather a generation passionate about Jesus around prayer, the Word of God and evangelism — a generation that acts and transforms its society with Christ at the centre.",
    },
    {
      question: 'Our action plan',
      answer:
        "Beyond spiritual growth, Prayerpoint also encourages believers to think, collaborate and develop innovative ideas to address the challenges of our society in areas such as education, health, agriculture, trade, technology and many others.",
    },
    {
      question: 'How do I find a prayer point near me?',
      answer: 'You search among prayer points located within a 15 km radius of your area.',
    },
    {
      question: 'Can I send a request without giving my name?',
      answer:
        "Yes. You can submit a request for yourself or for someone else, anonymously or not. The app can also suggest Bible verses or rephrase your request.",
    },
    {
      question: 'How do I create a prayer community?',
      answer:
        "You create a community around a prayer point with people from the same area. The group's preachers have a space to share the Word.",
    },
    {
      question: 'How do I sign up?',
      answer:
        "With your phone number and an OTP code, then your email, first name and last name. Your home church is optional. Identity verification (ID card, passport or driver's license) is planned for safety.",
    },
    {
      question: 'Is the app reserved for one church?',
      answer: 'No. Prayerpoint is non-denominational. Non-believers can also sign in to pray.',
    },
    {
      question: 'How is community safety ensured?',
      answer:
        "Through identity verification, reviews of every prayer meeting, problem reporting and terms of use grounded in the Bible, faith, prayer and love.",
    },
    {
      question: 'When will the app be available?',
      answer:
        'It is under development and will be on Play Store and App Store. Leave your WhatsApp or email in the waiting list to be notified at launch.',
    },
    {
      question: 'How do you prevent NSFW content?',
      answer:
        "Safety is enforced through identity verification (ID card, passport or driver's license), reviews of every prayer meeting and problem reporting. Content against the Bible and our terms is moderated, meetings take place in public spaces and minors are protected.",
    },
  ],
};
