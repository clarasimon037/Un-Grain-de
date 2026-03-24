// Restaurant Data - Un Grain de...
// All menu items, restaurant info, and configuration

export const RESTAURANT_INFO = {
  name: "Un Grain de...",
  tagline: "Cuisine maison traditionnelle au cœur de Rouen",
  description: "Restaurant chaleureux à l'ambiance détendue avec terrasse côté rue, servant une cuisine maison traditionnelle depuis des années.",
  address: "24 Rue Cauchoise, 76000 Rouen, France",
  phone: "+33 2 35 08 58 42",
  email: "contact@un-grain-de.fr",
  priceRange: "20-30 €",
  priceRangeDetailed: {
    lunch: "14,50 € - 16 € (formules)",
    dinner: "20 € - 30 € (à la carte)"
  },
  capacity: 30,
  rating: 4.5,
  reviewCount: 1047,
  googleMapsUrl: "https://www.google.com/maps/place/Un+Grain+de.../@49.4404,1.0940,17z",
  coordinates: {
    lat: 49.4404,
    lng: 1.0940
  }
};

export const HOURS = {
  dimanche: { open: null, close: null, closed: true },
  lundi: { open: null, close: null, closed: true },
  mardi: { open: "12:00", close: "14:00", closed: false, evening: { open: "19:00", close: "22:00" } },
  mercredi: { open: "12:00", close: "14:00", closed: false, evening: { open: "19:00", close: "22:00" } },
  jeudi: { open: "12:00", close: "14:00", closed: false, evening: { open: "19:00", close: "22:00" } },
  vendredi: { open: "12:00", close: "14:00", closed: false, evening: { open: "19:00", close: "22:00" } },
  samedi: { open: "12:00", close: "14:00", closed: false, evening: { open: "19:00", close: "22:00" } }
};

export const OPENING_HOURS_TEXT = [
  { day: "Dimanche", hours: "Fermé" },
  { day: "Lundi", hours: "Fermé" },
  { day: "Mardi", hours: "12:00 - 14:00 | 19:00 - 22:00" },
  { day: "Mercredi", hours: "12:00 - 14:00 | 19:00 - 22:00" },
  { day: "Jeudi", hours: "12:00 - 14:00 | 19:00 - 22:00" },
  { day: "Vendredi", hours: "12:00 - 14:00 | 19:00 - 22:00" },
  { day: "Samedi", hours: "12:00 - 14:00 | 19:00 - 22:00" }
];

export const FORMULES = [
  {
    id: "formule-1",
    name: "Formule Déjeuner",
    description: "Entrée + Plat ou Plat + Dessert",
    price: 14.50
  },
  {
    id: "formule-2",
    name: "Formule Complète",
    description: "Entrée + Plat + Dessert",
    price: 16.00
  }
];

export const MENU_CATEGORIES = [
  { id: "entrees", name: "Entrées", icon: "🥗" },
  { id: "plats", name: "Plats", icon: "🍽️" },
  { id: "desserts", name: "Desserts", icon: "🍰" },
  { id: "burgers", name: "Nos Burgers", icon: "🍔" }
];

export const ENTREES = [
  {
    id: "e1",
    name: "Salade de camembert",
    description: "Pomme et graines torréfiées",
    price: 6.00,
    image: "x.png",
    popular: true,
    vegetarian: true
  },
  {
    id: "e2",
    name: "Crème brûlée au chèvre et lardons",
    description: "Gingembre",
    price: 6.50,
    image: "m.png"
  },
  {
    id: "e3",
    name: "Tartine de chèvre frais",
    description: "Jambon sec et parmesan",
    price: 6.00,
    image: "nd.png"
  },
  {
    id: "e4",
    name: "Muffin au saumon fumé",
    description: "Fromage frais",
    price: 7.00,
    priceDetail: "x2 : 10 €",
    image: "b.png",
    popular: true
  },
  {
    id: "e5",
    name: "Brick au brie",
    description: "Miel et pignons de pin",
    price: 5.00,
    image: "df.png",
    vegetarian: true
  },
  {
    id: "e6",
    name: "Wrap crevettes",
    description: "Chou chinois et sauce thaï",
    price: 5.00,
    image: "SD.png"
  },
  {
    id: "e7",
    name: "Terrine de boudin aux pommes",
    description: "Spécialité maison",
    price: 5.00,
    image: "f.png"
  }
];

export const PLATS = [
  {
    id: "p1",
    name: "Bavette d'aloyau grillée race normande",
    description: "250g, sauce normande",
    price: 18.00,
    image: "c.png",
    popular: true,
    signature: true
  },
  {
    id: "p2",
    name: "Bavette d'aloyau grillée",
    description: "Sauce au poivre",
    price: 14.50,
    image: "cv.png",
    popular: true
  },
  {
    id: "p3",
    name: "Saumon rôti",
    description: "Crème citronnée, poireaux",
    price: 16.00,
    image: "odf.png"
  },
  {
    id: "p4",
    name: "Escalope de poulet au chorizo",
    description: "Sauce camembert",
    price: 12.00,
    image: "kfd.png",
    popular: true
  },
  {
    id: "p5",
    name: "Mafé de poulet",
    description: "Cuisine exotique",
    price: 12.00,
    image: "mk.png"
  },
  {
    id: "p6",
    name: "Filet de merlu",
    description: "Poisson frais",
    price: 14.00,
    image: "k.png"
  },
  {
    id: "p7",
    name: "Filet lieu noir",
    description: "Poisson de saison",
    price: 11.00,
    image: "qm.png"
  },
  {
    id: "p8",
    name: "Hampe de bœuf grillée",
    description: "Ou jambon grillé",
    price: 11.00,
    image: "r.png"
  },
  {
    id: "p9",
    name: "Thon grillé",
    description: "Frites de patate douce",
    price: 15.00,
    image: "r.png",
    signature: true
  }
];

export const BURGERS = [
  {
    id: "b1",
    name: "Le Classic",
    description: "Cheddar, oignons, bacon",
    price: 14.00,
    image: "d.png",
    popular: true,
    details: "Steak haché 180g, viande normande"
  },
  {
    id: "b2",
    name: "Le Normand",
    description: "Confit d'oignons, camembert",
    price: 14.00,
    image: "t.png",
    signature: true,
    details: "Steak haché 180g, viande normande"
  }
];

export const DESSERTS = [
  {
    id: "d1",
    name: "Moelleux au chocolat",
    description: "Glace vanille",
    price: 5.50,
    image: "w.png",
    popular: true
  },
  {
    id: "d2",
    name: "Pavlova",
    description: "Crème et fruits rouges",
    price: 6.00,
    image: "hd.png",
    signature: true
  },
  {
    id: "d3",
    name: "Crème brûlée",
    description: "La signature de la maison",
    price: 6.00,
    image: "m.png",
    popular: true,
    signature: true
  },
  {
    id: "d4",
    name: "Cheesecake à la vanille",
    description: "Fraises et pistaches",
    price: 5.00,
    image: "pq.png"
  },
  {
    id: "d5",
    name: "Tarte chocolat noir",
    description: "Noix de coco",
    price: 5.00,
    image: "ds.png",
    vegetarian: true
  },
  {
    id: "d6",
    name: "Panna cotta caramel",
    description: "Onctueuse et légère",
    price: 5.00,
    image: "xfs.png",
    vegetarian: true
  },
  {
    id: "d7",
    name: "Tarte aux figues",
    description: "Fruits de saison",
    price: 6.00,
    image: "l.png",
    seasonal: true
  },
  {
    id: "d8",
    name: "Fondant au chocolat",
    description: "Cœur coulant, glace vanille",
    price: 5.50,
    image: "e.png",
    popular: true
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "ga elle (GaEl)",
    role: "Local Guide",
    rating: 5,
    text: "De nouveau je suis retournée dans ce petit resto ; toujours aussi accueillant et bon. Bonne variété d'entrées et de plats ainsi chacun peut s'y régaler, la cuisine est maison.",
    date: "il y a un mois",
    image: "mc.png",
    isLocalGuide: true
  },
  {
    id: 2,
    name: "Robin",
    role: "Local Guide",
    rating: 5,
    text: "Un repas chaleureux et original dans une ambiance conviviale ! De retour après plusieurs années, cette adresse ne déçoit jamais. Le menu déjeuner très abordable avec de bons produits est parfait.",
    date: "il y a 2 semaines",
    image: "ih.png",
    isLocalGuide: true
  },
  {
    id: 3,
    name: "Anissa Barré",
    role: "Local Guide",
    rating: 5,
    text: "Excellent resto ! Tout est fait maison avec des produits locaux, un vrai régal du début à la fin. Terrasse agréable, service au top. Je recommande à 100 % !",
    date: "il y a 5 mois",
    image: "o.png",
    isLocalGuide: true
  }
];

export const FEATURES = [
  {
    icon: "🍳",
    title: "Cuisine Maison",
    description: "Tous nos plats sont préparés sur place avec amour et savoir-faire"
  },
  {
    icon: "🌾",
    title: "Produits Locaux",
    description: "Nous privilégions les produits frais et de saison de notre région"
  },
  {
    icon: " terrace",
    title: "Terrasse",
    description: "Profitez de notre terrasse ensoleillée rue Cauchoise"
  },
  {
    icon: "🍷",
    title: "Vins & Cocktails",
    description: "Large sélection de vins et excellents cocktails"
  }
];

export const GALLERY_IMAGES = {
  interior: [
    { src: "ih.png", alt: "Intérieur chaleureux du restaurant" },
    { src: "mc.png", alt: "Salle de restaurant avec guirlandes" },
    { src: "n.png", alt: "Espace intérieur avec escalier" },
    { src: "wq.png", alt: "Coin salon du restaurant" }
  ],
  exterior: [
    { src: "a.png", alt: "Façade du restaurant" },
    { src: "g.png", alt: "Vue d'ensemble terrasse" },
    { src: "j.png", alt: "Entrée du restaurant" },
    { src: "o.png", alt: "Terrasse en service" }
  ],
  dishes: [
    { src: "c.png", alt: "Steak grillé" },
    { src: "d.png", alt: "Burger gourmand" },
    { src: "odf.png", alt: "Pavé de saumon" },
    { src: "m.png", alt: "Crème brûlée signature" },
    { src: "hd.png", alt: "Pavlova aux fruits" },
    { src: "b.png", alt: "Salade de saumon fumé" }
  ]
};

export const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#apropos", label: "À Propos" },
  { href: "#contact", label: "Contact" }
];

export const TIME_SLOTS = [
  "12:00", "12:15", "12:30", "12:45",
  "13:00", "13:15", "13:30",
  "19:00", "19:15", "19:30", "19:45",
  "20:00", "20:15", "20:30", "20:45",
  "21:00", "21:15", "21:30"
];

export const OCCASIONS = [
  "Anniversaire",
  "Repas d'affaires",
  "Dîner romantique",
  "Repas en famille",
  "Entre amis",
  "Autre"
];
