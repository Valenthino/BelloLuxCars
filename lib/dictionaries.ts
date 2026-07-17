import type { Locale } from "./i18n";

const fr = {
  langName: "Français",
  switchLabel: "English",
  nav: {
    home: "Accueil",
    vehicles: "Véhicules",
    services: "Services",
    process: "Processus",
    about: "À propos",
    contact: "Contact",
    cta: "Parler à Adam",
  },
  hero: {
    kicker: "Import automobile de prestige · USA → Niamey",
    title: "L'excellence automobile,",
    titleAccent: "livrée à Niamey.",
    subtitle:
      "Depuis plus de 10 ans, Bello Lux Cars sélectionne aux États-Unis des véhicules de luxe et des véhicules économiques, et les achemine par conteneur via les ports de Cotonou et de Lomé jusqu'à Niamey.",
    ctaPrimary: "Démarrer sur WhatsApp",
    ctaSecondary: "Découvrir le processus",
    stats: [
      { value: "10+", label: "Années d'expérience" },
      { value: "USA", label: "Sélection à la source" },
      { value: "2", label: "Ports partenaires : Cotonou · Lomé" },
      { value: "1", label: "Destination : Niamey" },
    ],
  },
  pillars: {
    kicker: "Pourquoi Bello Lux Cars",
    title: "Une maison de confiance, du showroom au conteneur",
    items: [
      {
        title: "Sélection sur mesure",
        text: "Du SUV de prestige à la berline économique, nous trouvons le véhicule exact qui correspond à vos goûts et à votre budget.",
      },
      {
        title: "Paiement sécurisé à Niamey",
        text: "Vous déposez vos fonds auprès de notre représentant à Niamey et repartez avec un reçu signé. Aucun transfert hasardeux.",
      },
      {
        title: "Logistique maîtrisée",
        text: "Achat, emballage et expédition en conteneur via les ports de Cotonou ou de Lomé, avec un suivi jusqu'à l'arrivée.",
      },
      {
        title: "10 ans d'expérience",
        text: "Adam Bello accompagne depuis plus d'une décennie une clientèle exigeante entre les États-Unis et le Niger.",
      },
    ],
  },
  showcase: {
    kicker: "La collection",
    title: "Des véhicules d'exception, choisis à la source",
    text: "Chaque véhicule est inspecté et sélectionné aux États-Unis avant l'achat. Luxe, sport ou économique : dites-nous ce que vous cherchez.",
    cta: "Voir les véhicules",
    cards: [
      { title: "SUV de prestige", text: "Lamborghini Urus, Mercedes-AMG G63, Range Rover…" },
      { title: "Berlines & coupés", text: "Mercedes-Benz, BMW, Lexus, Audi…" },
      { title: "Véhicules économiques", text: "Toyota, Honda et autres valeurs sûres, fiables et durables." },
    ],
  },
  processTeaser: {
    kicker: "Le processus",
    title: "Simple, transparent, sécurisé",
    cta: "Voir le processus complet",
  },
  steps: [
    {
      title: "Contactez Adam sur WhatsApp",
      text: "Décrivez le véhicule de vos rêves — marque, modèle, budget. Adam vous conseille et vous propose les meilleures options disponibles aux États-Unis.",
    },
    {
      title: "Déposez vos fonds à Niamey",
      text: "Quand vous êtes prêt, vous déposez vos fonds auprès de notre représentant à Niamey et recevez immédiatement un reçu signé. Votre argent reste au pays jusqu'à l'engagement d'achat.",
    },
    {
      title: "Nous achetons votre véhicule",
      text: "Nous procédons à l'achat du véhicule aux États-Unis, avec vérification de l'historique et inspection avant paiement.",
    },
    {
      title: "Emballage & expédition en conteneur",
      text: "Le véhicule est soigneusement emballé et expédié en conteneur via le port de Cotonou ou de Lomé, puis acheminé jusqu'à Niamey.",
    },
  ],
  homeAbout: {
    kicker: "Le fondateur",
    title: "Adam Bello",
    text: "Depuis plus de 10 ans, Adam Bello met son réseau américain et sa connaissance du terrain ouest-africain au service d'une clientèle qui exige le meilleur : des véhicules irréprochables, un paiement sécurisé et une livraison sans surprise.",
    cta: "En savoir plus",
  },
  finalCta: {
    title: "Votre prochain véhicule vous attend.",
    text: "Écrivez à Adam sur WhatsApp et recevez une sélection personnalisée sous 48 heures.",
    button: "Écrire sur WhatsApp",
    call: "Ou appelez le",
  },
  vehiclesPage: {
    kicker: "La collection",
    title: "Nos véhicules",
    intro:
      "Un aperçu des véhicules que nous sélectionnons pour nos clients. Chaque import est unique : nous recherchons pour vous le modèle exact, la couleur et la finition que vous désirez.",
    videoTitle: "En mouvement",
    videoText: "Un aperçu de nos véhicules sur la route.",
    items: [
      {
        title: "Lamborghini Urus",
        tag: "SUV de prestige",
        text: "Le super-SUV par excellence : V8 bi-turbo, présence inimitable. Sélectionné et inspecté aux États-Unis.",
      },
      {
        title: "Mercedes-AMG G63",
        tag: "Icône tout-terrain",
        text: "Le G-Wagon AMG, V8 bi-turbo de 585 ch. L'icône absolue, prête pour Niamey.",
      },
      {
        title: "Lexus RX F Sport",
        tag: "Luxe & fiabilité",
        text: "Le raffinement japonais, la fiabilité légendaire. Un choix d'exception au quotidien.",
      },
    ],
    note: "Vous cherchez un autre modèle ? Nous le trouvons pour vous.",
    cta: "Demander un véhicule",
  },
  servicesPage: {
    kicker: "Nos services",
    title: "De la recherche à la livraison",
    intro:
      "Bello Lux Cars vous accompagne de A à Z : nous trouvons, achetons, emballons et expédions votre véhicule jusqu'à Niamey.",
    items: [
      {
        title: "Recherche de véhicules de luxe",
        text: "Lamborghini, Mercedes-AMG, Range Rover, BMW, Lexus… Nous localisons aux États-Unis le véhicule de prestige exact que vous recherchez, dans la couleur et la finition désirées.",
      },
      {
        title: "Véhicules économiques",
        text: "Le luxe n'est pas une obligation : nous importons aussi des véhicules fiables et abordables — Toyota, Honda et autres valeurs sûres — au meilleur rapport qualité-prix.",
      },
      {
        title: "Inspection & vérification",
        text: "Historique complet du véhicule, état mécanique et carrosserie : chaque voiture est vérifiée avant l'achat pour éviter toute mauvaise surprise.",
      },
      {
        title: "Achat sécurisé",
        text: "Dépôt de vos fonds auprès de notre représentant à Niamey contre reçu signé. Vous gardez une preuve écrite à chaque étape.",
      },
      {
        title: "Expédition par conteneur",
        text: "Emballage professionnel et expédition en conteneur sécurisé via les ports de Cotonou (Bénin) ou de Lomé (Togo).",
      },
      {
        title: "Suivi jusqu'à Niamey",
        text: "Nous suivons votre véhicule du port jusqu'à Niamey et vous tenons informé à chaque étape du trajet.",
      },
    ],
    cta: "Discuter de votre projet",
  },
  processPage: {
    kicker: "Le processus",
    title: "Quatre étapes vers votre véhicule",
    intro:
      "Un parcours simple et transparent, pensé pour votre tranquillité d'esprit. Votre argent est sécurisé à Niamey, et vous êtes informé à chaque étape.",
    guarantee: {
      title: "Notre engagement",
      text: "Vos fonds sont déposés auprès de notre représentant à Niamey, contre un reçu signé. Nous n'achetons le véhicule qu'une fois votre accord confirmé — et vous suivez chaque étape sur WhatsApp.",
    },
    faqTitle: "Questions fréquentes",
    faq: [
      {
        q: "Combien de temps dure l'importation ?",
        a: "En général de 6 à 10 semaines entre l'achat aux États-Unis et l'arrivée à Niamey, selon les rotations maritimes vers Cotonou ou Lomé.",
      },
      {
        q: "Par quels ports passent les véhicules ?",
        a: "Nous expédions par conteneur via le port de Cotonou (Bénin) ou le port de Lomé (Togo), puis le véhicule est acheminé par voie terrestre jusqu'à Niamey.",
      },
      {
        q: "Comment mon argent est-il sécurisé ?",
        a: "Vous déposez vos fonds auprès de notre représentant à Niamey et recevez immédiatement un reçu signé. Aucun envoi d'argent à l'étranger n'est requis de votre part.",
      },
      {
        q: "Puis-je demander un modèle précis ?",
        a: "Absolument. Indiquez la marque, le modèle, l'année, la couleur et votre budget : nous recherchons le véhicule exact aux États-Unis.",
      },
      {
        q: "Importez-vous aussi des véhicules économiques ?",
        a: "Oui. En plus des véhicules de luxe, nous importons des véhicules fiables et abordables adaptés à tous les budgets.",
      },
    ],
    cta: "Lancer mon projet sur WhatsApp",
  },
  aboutPage: {
    kicker: "À propos",
    title: "Adam Bello, l'homme derrière la maison",
    p1: "Depuis plus de 10 ans, Adam Bello parcourt les ventes et les concessions américaines pour dénicher des véhicules d'exception. Ce qui a commencé par une passion est devenu une maison de confiance reliant les États-Unis à Niamey.",
    p2: "Sa méthode repose sur trois principes : la transparence — chaque dépôt donne lieu à un reçu signé à Niamey ; l'exigence — chaque véhicule est inspecté avant l'achat ; et l'accompagnement — chaque client est suivi personnellement sur WhatsApp, de la première conversation à la remise des clés.",
    p3: "Véhicule de luxe ou berline économique, chaque import reçoit le même soin. C'est cette constance qui fait la réputation de Bello Lux Cars auprès de sa clientèle au Niger et dans toute la sous-région.",
    quote: "« Une voiture importée doit être une fierté, jamais une inquiétude. »",
    values: [
      { title: "Transparence", text: "Reçu signé, communication continue, aucune surprise." },
      { title: "Exigence", text: "Inspection et vérification de l'historique avant chaque achat." },
      { title: "Accompagnement", text: "Un seul interlocuteur, du premier message à la livraison." },
    ],
    cta: "Contacter Adam",
  },
  contactPage: {
    kicker: "Contact",
    title: "Parlons de votre prochain véhicule",
    intro:
      "Le moyen le plus rapide de nous joindre est WhatsApp. Adam répond personnellement à chaque message.",
    whatsappTitle: "WhatsApp",
    whatsappText: "La voie la plus directe : écrivez à Adam et recevez une réponse rapide.",
    whatsappBtn: "Ouvrir WhatsApp",
    callTitle: "Téléphone",
    callText: "Vous préférez parler de vive voix ? Appelez-nous directement.",
    callBtn: "Appeler maintenant",
    emailTitle: "E-mail",
    emailText: "Pour les demandes détaillées et les documents.",
    fbTitle: "Facebook",
    fbText: "Suivez nos arrivages et nos livraisons récentes.",
    fbBtn: "Voir la page",
    locationTitle: "Représentant à Niamey",
    locationText:
      "Notre représentant vous reçoit à Niamey pour le dépôt sécurisé de vos fonds et la remise de votre reçu signé.",
  },
  footer: {
    tagline: "Véhicules de luxe et économiques, importés des États-Unis et livrés à Niamey via Cotonou et Lomé.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    followTitle: "Suivez-nous",
    rights: "Tous droits réservés.",
  },
  whatsappFloat: "Discuter sur WhatsApp",
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas ou a été déplacée.",
    cta: "Retour à l'accueil",
  },
};

const en: typeof fr = {
  langName: "English",
  switchLabel: "Français",
  nav: {
    home: "Home",
    vehicles: "Vehicles",
    services: "Services",
    process: "Process",
    about: "About",
    contact: "Contact",
    cta: "Talk to Adam",
  },
  hero: {
    kicker: "Prestige auto import · USA → Niamey",
    title: "Automotive excellence,",
    titleAccent: "delivered to Niamey.",
    subtitle:
      "For over 10 years, Bello Lux Cars has hand-picked luxury and economy vehicles in the United States and shipped them by container through the ports of Cotonou and Lomé, all the way to Niamey.",
    ctaPrimary: "Start on WhatsApp",
    ctaSecondary: "See how it works",
    stats: [
      { value: "10+", label: "Years of experience" },
      { value: "USA", label: "Sourced at origin" },
      { value: "2", label: "Partner ports: Cotonou · Lomé" },
      { value: "1", label: "Destination: Niamey" },
    ],
  },
  pillars: {
    kicker: "Why Bello Lux Cars",
    title: "A trusted house, from showroom to container",
    items: [
      {
        title: "Tailored sourcing",
        text: "From prestige SUVs to sensible sedans, we find the exact vehicle that matches your taste and your budget.",
      },
      {
        title: "Secure payment in Niamey",
        text: "You deposit your funds with our representative in Niamey and walk away with a signed receipt. No risky transfers.",
      },
      {
        title: "Mastered logistics",
        text: "Purchase, packing and container shipping through the ports of Cotonou or Lomé, tracked until arrival.",
      },
      {
        title: "10 years of experience",
        text: "For over a decade, Adam Bello has served a demanding clientele between the United States and Niger.",
      },
    ],
  },
  showcase: {
    kicker: "The collection",
    title: "Exceptional vehicles, chosen at the source",
    text: "Every vehicle is inspected and selected in the United States before purchase. Luxury, sport or economy: tell us what you're looking for.",
    cta: "View vehicles",
    cards: [
      { title: "Prestige SUVs", text: "Lamborghini Urus, Mercedes-AMG G63, Range Rover…" },
      { title: "Sedans & coupés", text: "Mercedes-Benz, BMW, Lexus, Audi…" },
      { title: "Economy vehicles", text: "Toyota, Honda and other reliable, durable favourites." },
    ],
  },
  processTeaser: {
    kicker: "The process",
    title: "Simple, transparent, secure",
    cta: "See the full process",
  },
  steps: [
    {
      title: "Contact Adam on WhatsApp",
      text: "Describe your dream vehicle — make, model, budget. Adam advises you and proposes the best options available in the United States.",
    },
    {
      title: "Deposit your funds in Niamey",
      text: "When you're ready, you deposit your funds with our representative in Niamey and immediately receive a signed receipt. Your money stays in the country until the purchase is committed.",
    },
    {
      title: "We purchase your vehicle",
      text: "We buy the vehicle in the United States, with a full history check and inspection before payment.",
    },
    {
      title: "Packing & container shipping",
      text: "The vehicle is carefully packed and shipped by container through the port of Cotonou or Lomé, then transported to Niamey.",
    },
  ],
  homeAbout: {
    kicker: "The founder",
    title: "Adam Bello",
    text: "For more than 10 years, Adam Bello has put his American network and his knowledge of West Africa at the service of clients who demand the best: impeccable vehicles, secure payment and delivery without surprises.",
    cta: "Learn more",
  },
  finalCta: {
    title: "Your next vehicle is waiting.",
    text: "Message Adam on WhatsApp and receive a personalised selection within 48 hours.",
    button: "Message on WhatsApp",
    call: "Or call",
  },
  vehiclesPage: {
    kicker: "The collection",
    title: "Our vehicles",
    intro:
      "A glimpse of the vehicles we source for our clients. Every import is unique: we hunt down the exact model, colour and trim you desire.",
    videoTitle: "In motion",
    videoText: "A glimpse of our vehicles on the road.",
    items: [
      {
        title: "Lamborghini Urus",
        tag: "Prestige SUV",
        text: "The ultimate super-SUV: twin-turbo V8, unmistakable presence. Sourced and inspected in the United States.",
      },
      {
        title: "Mercedes-AMG G63",
        tag: "Off-road icon",
        text: "The AMG G-Wagon, 585 hp twin-turbo V8. The absolute icon, ready for Niamey.",
      },
      {
        title: "Lexus RX F Sport",
        tag: "Luxury & reliability",
        text: "Japanese refinement, legendary reliability. An exceptional everyday choice.",
      },
    ],
    note: "Looking for a different model? We'll find it for you.",
    cta: "Request a vehicle",
  },
  servicesPage: {
    kicker: "Our services",
    title: "From the hunt to the handover",
    intro:
      "Bello Lux Cars takes care of everything: we find, purchase, pack and ship your vehicle all the way to Niamey.",
    items: [
      {
        title: "Luxury vehicle sourcing",
        text: "Lamborghini, Mercedes-AMG, Range Rover, BMW, Lexus… We locate the exact prestige vehicle you want in the United States, in your preferred colour and trim.",
      },
      {
        title: "Economy vehicles",
        text: "Luxury is optional: we also import reliable, affordable vehicles — Toyota, Honda and other trusted names — at the best value for money.",
      },
      {
        title: "Inspection & verification",
        text: "Full vehicle history, mechanical condition and bodywork: every car is checked before purchase to avoid any bad surprise.",
      },
      {
        title: "Secure purchase",
        text: "Deposit your funds with our representative in Niamey against a signed receipt. You keep written proof at every step.",
      },
      {
        title: "Container shipping",
        text: "Professional packing and shipping in a secure container through the ports of Cotonou (Benin) or Lomé (Togo).",
      },
      {
        title: "Tracked to Niamey",
        text: "We follow your vehicle from the port to Niamey and keep you informed at every stage of the journey.",
      },
    ],
    cta: "Discuss your project",
  },
  processPage: {
    kicker: "The process",
    title: "Four steps to your vehicle",
    intro:
      "A simple, transparent journey designed for your peace of mind. Your money is secured in Niamey, and you're informed at every step.",
    guarantee: {
      title: "Our commitment",
      text: "Your funds are deposited with our representative in Niamey against a signed receipt. We only purchase the vehicle once your agreement is confirmed — and you follow every step on WhatsApp.",
    },
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "How long does the import take?",
        a: "Generally 6 to 10 weeks between the purchase in the United States and arrival in Niamey, depending on sailings to Cotonou or Lomé.",
      },
      {
        q: "Which ports do the vehicles go through?",
        a: "We ship by container through the port of Cotonou (Benin) or the port of Lomé (Togo), then the vehicle travels overland to Niamey.",
      },
      {
        q: "How is my money secured?",
        a: "You deposit your funds with our representative in Niamey and immediately receive a signed receipt. You never need to send money abroad.",
      },
      {
        q: "Can I request a specific model?",
        a: "Absolutely. Tell us the make, model, year, colour and your budget: we'll track down the exact vehicle in the United States.",
      },
      {
        q: "Do you also import economy vehicles?",
        a: "Yes. Alongside luxury vehicles, we import reliable, affordable vehicles for every budget.",
      },
    ],
    cta: "Start my project on WhatsApp",
  },
  aboutPage: {
    kicker: "About",
    title: "Adam Bello, the man behind the house",
    p1: "For over 10 years, Adam Bello has combed American auctions and dealerships in search of exceptional vehicles. What began as a passion has become a trusted house connecting the United States to Niamey.",
    p2: "His method rests on three principles: transparency — every deposit comes with a signed receipt in Niamey; rigour — every vehicle is inspected before purchase; and care — every client is personally guided on WhatsApp, from the first conversation to the handover of the keys.",
    p3: "Luxury vehicle or economy sedan, every import receives the same attention. That consistency built Bello Lux Cars' reputation with clients in Niger and across the region.",
    quote: "“An imported car should be a source of pride, never of worry.”",
    values: [
      { title: "Transparency", text: "Signed receipt, continuous communication, no surprises." },
      { title: "Rigour", text: "Inspection and history check before every purchase." },
      { title: "Care", text: "One single point of contact, from first message to delivery." },
    ],
    cta: "Contact Adam",
  },
  contactPage: {
    kicker: "Contact",
    title: "Let's talk about your next vehicle",
    intro: "The fastest way to reach us is WhatsApp. Adam personally answers every message.",
    whatsappTitle: "WhatsApp",
    whatsappText: "The most direct route: message Adam and get a quick reply.",
    whatsappBtn: "Open WhatsApp",
    callTitle: "Phone",
    callText: "Prefer to talk? Call us directly.",
    callBtn: "Call now",
    emailTitle: "Email",
    emailText: "For detailed enquiries and documents.",
    fbTitle: "Facebook",
    fbText: "Follow our latest arrivals and deliveries.",
    fbBtn: "Visit the page",
    locationTitle: "Representative in Niamey",
    locationText:
      "Our representative welcomes you in Niamey for the secure deposit of your funds and your signed receipt.",
  },
  footer: {
    tagline: "Luxury and economy vehicles, imported from the United States and delivered to Niamey via Cotonou and Lomé.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    followTitle: "Follow us",
    rights: "All rights reserved.",
  },
  whatsappFloat: "Chat on WhatsApp",
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist or has been moved.",
    cta: "Back to home",
  },
};

export type Dictionary = typeof fr;

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
