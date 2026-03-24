'use client';

import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { 
  RESTAURANT_INFO, 
  OPENING_HOURS_TEXT, 
  FORMULES, 
  ENTREES, 
  PLATS, 
  BURGERS, 
  DESSERTS, 
  TESTIMONIALS
} from '@/lib/restaurant-data';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Heart,
  Wine,
  Instagram,
  Facebook,
  ChefHat,
  Leaf,
  Users,
  Flame,
  Award,
  ZoomIn,
  Menu,
  Quote
} from 'lucide-react';

// Toutes les images organisées par catégorie - TOUTES les photos du restaurant
const ALL_GALLERY_IMAGES = {
  plats: [
    { src: 'az.png', alt: 'Plat du jour - cuisson parfaite', title: 'Plat du Jour' },
    { src: 'b.png', alt: 'Bavette grillée aux herbes', title: 'Bavette Grillée' },
    { src: 'c.png', alt: 'Faux filet grillé sauce moutarde', title: 'Faux Filet Grillé' },
    { src: 'd.png', alt: 'Burger gourmand normand', title: 'Burger Normand' },
    { src: 'df.png', alt: 'Duo de filets de poisson', title: 'Duo de Filets' },
    { src: 'f.png', alt: 'Filet de merlu grillé', title: 'Filet de Merlu' },
    { src: 'h.png', alt: 'Haché de bœuf grillé', title: 'Haché de Bœuf' },
    { src: 'i.png', alt: 'Magret de canard', title: 'Magret de Canard' },
    { src: 'k.png', alt: 'Cola Classic - burger cheddar', title: 'Cola Classic' },
    { src: 'kfd.png', alt: 'Poulet grillé aux herbes', title: 'Poulet Grillé' },
    { src: 'mk.png', alt: 'Steak frites maison', title: 'Steak Frites' },
    { src: 'mpd.png', alt: 'Plat du marché', title: 'Plat du Marché' },
    { src: 'nd.png', alt: 'Noix de Saint-Jacques', title: 'Saint-Jacques' },
    { src: 'odf.png', alt: 'Saumon grillé légumes', title: 'Saumon Grillé' },
    { src: 'ppm.png', alt: 'Pavé de porc moelleux', title: 'Pavé de Porc' },
    { src: 'qm.png', alt: 'Quiche maison du jour', title: 'Quiche Maison' },
    { src: 'r.png', alt: 'Rôti de porc normand', title: 'Rôti de Porc' },
    { src: 's.png', alt: 'Salade composée gourmande', title: 'Salade Gourmande' },
    { src: 'SD.png', alt: 'Spécial du chef', title: 'Spécial du Chef' },
    { src: 't.png', alt: 'Tartare de bœuf français', title: 'Tartare de Bœuf' },
    { src: 'v.png', alt: 'Viande grillée sauce au choix', title: 'Viande Grillée' },
    { src: 'x.png', alt: 'Assiette gourmande', title: 'Assiette Gourmande' },
  ],
  desserts: [
    { src: 'cv.png', alt: 'Crème brûlée maison', title: 'Crème Brûlée' },
    { src: 'ds.png', alt: 'Dessert spécial maison', title: 'Dessert Spécial' },
    { src: 'e.png', alt: 'Éclair au chocolat', title: 'Éclair Chocolat' },
    { src: 'hd.png', alt: 'Pavlova fruits rouges', title: 'Pavlova' },
    { src: 'l.png', alt: 'Gaufre chantilly maison', title: 'Gaufre Chantilly' },
    { src: 'm.png', alt: 'Mousse au chocolat noir', title: 'Mousse Chocolat' },
    { src: 'mmp.png', alt: 'Macaron maison pistache', title: 'Macaron Maison' },
    { src: 'mp.png', alt: 'Tarte aux pommes normande', title: 'Tarte Normande' },
    { src: 'pq.png', alt: 'Cheesecake vanille', title: 'Cheesecake' },
    { src: 'u.png', alt: 'Feuilleté aux fruits', title: 'Feuilleté Fruits' },
    { src: 'w.png', alt: 'Panna cotta caramel', title: 'Panna Cotta' },
    { src: 'xfs.png', alt: 'Café gourmand', title: 'Café Gourmand' },
    { src: 'xp.png', alt: 'Dessert du jour', title: 'Dessert du Jour' },
    { src: 'zs.png', alt: 'Sorbet maison', title: 'Sorbet Maison' },
  ],
  interieur: [
    { src: 'aa.png', alt: 'Salle principale du restaurant', title: 'Salle Principale' },
    { src: 'ih.png', alt: 'Intérieur chaleureux', title: 'Intérieur Chaleureux' },
    { src: 'mc.png', alt: 'Coin salon confortable', title: 'Coin Salon' },
    { src: 'n.png', alt: 'Espace bar et terrasse', title: 'Espace Bar' },
    { src: 'wq.png', alt: 'Ambiance du soir', title: 'Ambiance Soir' },
  ],
  exterieur: [
    { src: 'a.png', alt: 'Façade du restaurant', title: 'Façade' },
    { src: 'g.png', alt: 'Vue extérieure rue Cauchoise', title: 'Rue Cauchoise' },
    { src: 'j.png', alt: 'Entrée principale', title: 'Entrée Principale' },
    { src: 'o.png', alt: 'Terrasse ensoleillée', title: 'Terrasse' },
  ],
};

export default function Home() {
  const [activeMenuCategory, setActiveMenuCategory] = useState('entrees');
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('plats');
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; title: string } | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const menuItems = {
    entrees: ENTREES,
    plats: [...PLATS, ...BURGERS],
    desserts: DESSERTS
  };

  // Flatten all images for "tout" filter
  const allImages = [
    ...Object.values(ALL_GALLERY_IMAGES).flat()
  ];

  const getFilteredImages = () => {
    return ALL_GALLERY_IMAGES[activeGalleryFilter as keyof typeof ALL_GALLERY_IMAGES] || [];
  };

  // Navigation functions for lightbox
  const navigateImage = (direction: 'prev' | 'next') => {
    const images = getFilteredImages();
    if (!selectedImage) return;
    
    const currentIndex = images.findIndex(img => img.src === selectedImage.src);
    if (currentIndex === -1) return;
    
    let newIndex;
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    }
    
    setSelectedImage(images[newIndex]);
  };

  const navLinks = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'notre-histoire', label: 'Notre Histoire' },
    { id: 'menu', label: 'Menu' },
    { id: 'galerie', label: 'Galerie' },
    { id: 'avis', label: 'Avis' },
    { id: 'contact', label: 'Contact' },
  ];

  const galleryFilters = [
    { id: 'plats', label: 'Plats' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'interieur', label: 'Intérieur' },
    { id: 'exterieur', label: 'Extérieur' },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Skip to content link for accessibility */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-burgundy focus:text-white focus:rounded-md">
        Aller au contenu principal
      </a>

      {/* Header / Navigation - p'tit gars style with scroll effect */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-md' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="#accueil" className="flex items-center gap-3 group">
              <h1 className={`text-xl font-serif font-bold transition-colors ${
                scrolled ? 'text-burgundy' : 'text-white'
              }`}>
                Un Grain de...
              </h1>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    scrolled ? 'text-burgundy' : 'text-white'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a 
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex items-center justify-center px-3 py-1.5 rounded-md text-xs font-medium bg-burgundy hover:bg-burgundy-dark text-white transition-all shadow-sm"
              >
                <Phone className="w-3 h-3 mr-1.5" />
                {RESTAURANT_INFO.phone}
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-all p-2 size-9 ${
                scrolled 
                  ? 'text-burgundy hover:bg-burgundy/10' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md shadow-lg border-t">
            <div className="max-w-7xl mx-auto px-4 py-6">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-burgundy font-medium hover:text-gold transition-colors text-lg"
                  >
                    {link.label}
                  </a>
                ))}
                <a 
                  href={`tel:${RESTAURANT_INFO.phone}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded bg-burgundy text-white mt-4"
                >
                  <Phone className="w-3.5 h-3.5 mr-1.5" />
                  {RESTAURANT_INFO.phone}
                </a>
              </nav>
            </div>
          </div>
        )}
      </header>

      <div id="main-content">
        {/* Hero Section - Exact inspiration site style */}
        <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img 
              src="/upload/o.png" 
              alt="Terrasse du restaurant Un Grain de... à Rouen"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
          </div>
          
          {/* Hero Content */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in-up">
              Un Grain de...
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-4 font-light animate-fade-in-up animation-delay-100">
              Les saveurs authentiques de France au cœur de Rouen
            </p>
            
            {/* Description */}
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-200">
              Un bistrot convivial où déguster des plats préparés avec des produits frais du marché.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-in-up animation-delay-300">
              <a 
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-[16px] font-medium bg-burgundy hover:bg-burgundy-dark text-white shadow-lg transition-all duration-300"
              >
                <Phone className="w-3.5 h-3.5 mr-2" />
                Réserver au {RESTAURANT_INFO.phone}
              </a>
              <button 
                onClick={() => scrollToSection('menu')}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm rounded-[16px] font-medium bg-white/10 backdrop-blur border border-white/30 text-white hover:bg-white/20 transition-all duration-300"
              >
                Voir le menu
              </button>
            </div>

            {/* Feature Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 animate-fade-in-up animation-delay-400">
              <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                <ChefHat className="w-6 h-6 mb-2 text-gold" />
                <span className="text-sm text-white/90">Cuisine du Marché</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                <Wine className="w-6 h-6 mb-2 text-gold" />
                <span className="text-sm text-white/90">Vins Sélectionnés</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                <Heart className="w-6 h-6 mb-2 text-gold" />
                <span className="text-sm text-white/90">Fait Maison</span>
              </div>
              <div className="flex flex-col items-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                <Users className="w-6 h-6 mb-2 text-gold" />
                <span className="text-sm text-white/90">Ambiance Conviviale</span>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <button 
              onClick={() => scrollToSection('notre-histoire')} 
              className="text-white/60 hover:text-white/80 transition-colors"
              aria-label="Défiler vers le bas"
            >
              <ChevronDown className="h-8 w-8" />
            </button>
          </div>
        </section>

        {/* Notre Histoire Section - p'tit gars style exact */}
        <section id="notre-histoire" className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-burgundy/10 text-burgundy border-0">Notre Histoire</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Un Bistrot Authentique à Rouen
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4" />
            </div>

            <div className="flex flex-col lg:flex-row gap-12 items-center">
              {/* Images - p'tit gars style */}
              <div className="w-full lg:w-1/2">
                <div className="flex flex-col gap-4">
                  {/* Grande image principale */}
                  <div className="relative h-[300px] lg:h-[320px] rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src="/upload/mc.png" 
                      alt="Intérieur chaleureux du restaurant"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  {/* Deux petites images côte à côte */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative h-[180px] lg:h-[200px] rounded-xl overflow-hidden shadow-lg">
                      <img 
                        src="/upload/hd.png" 
                        alt="Pavlova aux fruits rouges"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div className="relative h-[180px] lg:h-[200px] rounded-xl overflow-hidden shadow-lg">
                      <img 
                        src="/upload/b.png" 
                        alt="Bavette grillée aux herbes"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Texte - p'tit gars style */}
              <div className="w-full lg:w-1/2">
                <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                  Niché au cœur de Rouen, dans la charmante rue Cauchoise, <strong>Un Grain de...</strong> est bien plus qu'un simple restaurant. C'est une institution où se mêlent tradition normande et passion des produits du marché.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                  Depuis son ouverture, notre bistrot s'est fait une réputation grâce à sa cuisine sincère et généreuse. Ici, pas de fioritures inutiles, juste des produits de qualité sublimés par un savoir-faire artisanal.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4 text-lg">
                  Avec une note de <strong>4.5/5 sur Google</strong> et plus de <strong>1000 avis enthousiastes</strong>, Un Grain de... s'est imposé comme une adresse incontournable pour les amateurs de cuisine authentique.
                </p>

                {/* Features - p'tit gars style avec icônes */}
                <div className="grid sm:grid-cols-2 gap-6 mt-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                      <ChefHat className="w-5 h-5 text-burgundy" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Cuisine du Marché</h4>
                      <p className="text-sm text-muted-foreground">Produits frais chaque jour</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-5 h-5 text-burgundy" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Produits Frais</h4>
                      <p className="text-sm text-muted-foreground">Circuit court privilégié</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                      <Wine className="w-5 h-5 text-burgundy" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Cave à Vins</h4>
                      <p className="text-sm text-muted-foreground">Sélection française</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-5 h-5 text-burgundy" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">Fait Maison</h4>
                      <p className="text-sm text-muted-foreground">Tout est préparé sur place</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Dishes Section - After Notre Histoire like p'tit gars */}
        <section className="py-20 bg-burgundy text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-white/20 text-white border-0">Incontournables</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold">
                Nos Spécialités Signature
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Bavette d'Aloyau Grillée", desc: "Race normande, sauce moutarde, frites maison", price: 18, img: "c.png" },
                { name: "Crème Brûlée", desc: "La signature de la maison, vanille de Madagascar", price: 6, img: "m.png" },
                { name: "Burger Normand", desc: "Viande normande, camembert, confit d'oignons", price: 14, img: "d.png" },
                { name: "Pavlova aux Fruits", desc: "Meringue, crème légère, fruits rouges frais", price: 6, img: "hd.png" }
              ].map((dish, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur-sm border-0 overflow-hidden group hover:bg-white/20 transition-all duration-300">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={`/upload/${dish.img}`} 
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy/80 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-gold font-bold text-xl">{dish.price.toFixed(2)} €</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-bold mb-2">{dish.name}</h3>
                    <p className="text-white/80 text-sm leading-relaxed line-clamp-2">{dish.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <a 
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="inline-flex items-center justify-center px-4 py-2 text-sm rounded font-medium bg-gold text-burgundy-dark hover:bg-gold-light transition-all"
              >
                <Phone className="w-3.5 h-3.5 mr-1.5" />
                Réserver au {RESTAURANT_INFO.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section id="menu" className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-gold/20 text-burgundy border-0">Notre Carte</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Nos Spécialités
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
              <div className="bg-white rounded-xl px-6 py-4 inline-block shadow-sm">
                <p className="text-burgundy font-medium">
                  <span className="font-semibold">Ici tout est fait maison</span>
                  <span className="hidden sm:inline"> — </span>
                  <br className="sm:hidden" />
                  avec des produits <span className="font-semibold">normands & français</span>
                </p>
              </div>
            </div>

            {/* Formules */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {FORMULES.map((formule) => (
                <div key={formule.id} className="bg-white border border-burgundy/20 rounded-xl px-6 py-4 text-center shadow-sm">
                  <p className="font-semibold text-foreground">{formule.name}</p>
                  <p className="text-sm text-muted-foreground">{formule.description}</p>
                  <p className="text-lg font-bold text-burgundy mt-1">{formule.price.toFixed(2)} €</p>
                </div>
              ))}
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {[
                { id: 'entrees', label: 'Entrées' },
                { id: 'plats', label: 'Plats' },
                { id: 'desserts', label: 'Desserts' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveMenuCategory(cat.id)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeMenuCategory === cat.id
                      ? 'bg-burgundy text-white hover:bg-burgundy-dark'
                      : 'border border-burgundy/30 text-burgundy hover:bg-burgundy/10'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Menu items */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems[activeMenuCategory as keyof typeof menuItems].map((item, index) => (
                <Card 
                  key={item.id} 
                  className="overflow-hidden shadow-lg border-0 group transition-all duration-300 hover:shadow-xl animate-fade-in-up bg-white"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-serif text-lg font-semibold text-foreground">{item.name}</h3>
                      <span className="text-gold font-bold text-lg whitespace-nowrap">
                        {item.price.toFixed(2)} €
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    <div className="flex gap-2 mt-3">
                      {item.popular && (
                        <Badge className="bg-burgundy/10 text-burgundy border-0 text-xs">
                          <Flame className="w-3 h-3 mr-1" />
                          Populaire
                        </Badge>
                      )}
                      {item.signature && (
                        <Badge className="bg-burgundy text-white border-0 text-xs">
                          <Award className="w-3 h-3 mr-1" />
                          Signature
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section - After Menu like p'tit gars */}
        <section id="galerie" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-burgundy/10 text-burgundy border-0">En Images</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Galerie
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
              <p className="text-muted-foreground max-w-xl mx-auto">
                Découvrez l'ambiance de notre restaurant et nos créations culinaires.
              </p>
            </div>

            {/* Gallery filters - p'tit gars style */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {galleryFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveGalleryFilter(filter.id)}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    activeGalleryFilter === filter.id
                      ? 'bg-burgundy text-white hover:bg-burgundy-dark'
                      : 'border border-burgundy/30 text-burgundy hover:bg-burgundy/10'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {/* Gallery grid - Masonry style */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {getFilteredImages().map((image, index) => (
                <div 
                  key={`${image.src}-${index}`}
                  className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                >
                  <img 
                    src={`/upload/${image.src}`}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-burgundy/0 group-hover:bg-burgundy/60 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-8 h-8" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section - New card style with left border */}
        <section id="avis" className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-burgundy/10 text-burgundy border-0">Témoignages</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Ce Que Disent Nos Clients
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4 mb-6" />
              <p className="text-muted-foreground">
                <span className="text-2xl font-bold text-foreground">{RESTAURANT_INFO.rating}</span>
                <span className="text-lg">/5</span>
                <span className="mx-2">sur</span>
                <span className="font-semibold text-foreground">{RESTAURANT_INFO.reviewCount}</span>
                <span>avis Google</span>
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {TESTIMONIALS.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border-l-4 border-gold w-80 flex-shrink-0"
                >
                  <div className="p-6">
                    {/* Stars centered */}
                    <div className="flex items-center justify-center gap-0.5 mb-3">
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold fill-current" />
                      ))}
                    </div>

                    {/* Quote icon centered */}
                    <div className="flex justify-center mb-4">
                      <Quote className="w-8 h-8 text-gray-200" />
                    </div>

                    {/* Review text */}
                    <p className="text-gray-700 leading-relaxed text-base mb-6 text-left">
                      "{testimonial.text}"
                    </p>

                    {/* Footer: initials + name + date - all on one line */}
                    <div className="flex items-center gap-3">
                      {/* Initials in burgundy circle */}
                      <div className="w-10 h-10 rounded-full bg-burgundy flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-sm">
                          {testimonial.name.split(' ').map(n => n.charAt(0)).join('').substring(0, 2).toUpperCase()}
                        </span>
                      </div>
                      
                      <span className="font-semibold text-foreground text-sm">{testimonial.name}</span>
                      <span className="text-xs text-gray-400">• {testimonial.date}</span>

                      {/* Local Guide badge */}
                      {testimonial.isLocalGuide && (
                        <span className="ml-auto text-xs px-2 py-1 rounded-full bg-burgundy/10 text-burgundy">
                          Local Guide
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <a 
                href="https://www.google.com/maps/place/Un+Grain+de.../@49.4439812,1.0874389,17z/data=!4m17!1m8!3m7!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!2sUn+Grain+de...!8m2!3d49.4440127!4d1.0879045!10e9!16s%2Fg%2F1tglglw0!3m7!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!8m2!3d49.4440127!4d1.0879045!9m1!1b1!16s%2Fg%2F1tglglw0!17m2!4m1!1e3!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-burgundy hover:text-gold transition-colors font-medium"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Voir tous les avis sur Google
              </a>
            </div>
          </div>
        </section>

        {/* Contact Section - p'tit gars style exact */}
        <section id="contact" className="py-20 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-burgundy/10 text-burgundy border-0">Nous Trouver</Badge>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Contact & Horaires
              </h2>
              <div className="w-20 h-1 bg-gold mx-auto rounded-full mt-4" />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Horaires */}
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="font-serif text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-burgundy" />
                  Horaires
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Lundi", hours: "Fermé" },
                    { day: "Mardi", hours: "12h-14h  19h-22h" },
                    { day: "Mercredi", hours: "12h-14h  19h-22h" },
                    { day: "Jeudi", hours: "12h-14h  19h-22h" },
                    { day: "Vendredi", hours: "12h-14h  19h-22h" },
                    { day: "Samedi", hours: "12h-14h  19h-22h" },
                    { day: "Dimanche", hours: "Fermé" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="font-medium text-foreground">{item.day}</span>
                      <span className={`text-sm ${item.hours === "Fermé" ? "text-gray-400" : "text-foreground"}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-6 italic">
                  * Réservation recommandée
                </p>
              </div>

              {/* Map */}
              <div className="h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2560.0!2d1.0874389!3d49.4439812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e0ddd8e6b34207%3A0xab518612d7e0dc40!2sUn%20Grain%20de...!5e0!3m2!1sfr!2sfr!4v1711180800000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Localisation Un Grain de..."
                />
              </div>
            </div>

            {/* Contact Info Cards - style p'tit gars */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <a 
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="bg-burgundy p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/70 mb-1">Réservations</p>
                  <p className="text-xl font-bold text-white">
                    {RESTAURANT_INFO.phone}
                  </p>
                </div>
              </a>
              <a 
                href="https://www.google.com/maps/place/Un+Grain+de.../@49.4439812,1.0874389,17z/data=!4m15!1m8!3m7!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!2sUn+Grain+de...!8m2!3d49.4440127!4d1.0879045!10e9!16s%2Fg%2F1tglglw0!3m5!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!8m2!3d49.4440127!4d1.0879045!16s%2Fg%2F1tglglw0!17m2!4m1!1e3!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow group flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center group-hover:bg-burgundy/20 transition-colors">
                  <MapPin className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Adresse</p>
                  <p className="text-lg font-bold text-foreground group-hover:text-burgundy transition-colors">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
              </a>
            </div>

            {/* Feature Badges */}
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <div className="px-5 py-2.5 bg-burgundy/10 rounded-full">
                <span className="text-sm font-medium text-burgundy">Ambiance Conviviale</span>
              </div>
              <div className="px-5 py-2.5 bg-burgundy/10 rounded-full">
                <span className="text-sm font-medium text-burgundy">Bar</span>
              </div>
              <div className="px-5 py-2.5 bg-burgundy/10 rounded-full">
                <span className="text-sm font-medium text-burgundy">Produits Frais</span>
              </div>
              <div className="px-5 py-2.5 bg-burgundy/10 rounded-full">
                <span className="text-sm font-medium text-burgundy">Fait Maison</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer - p'tit gars style */}
      <footer className="bg-burgundy-dark text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Logo et Description */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/upload/logo.png" 
                  alt="Un Grain de..."
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <span className="font-serif text-2xl font-bold">Un Grain de...</span>
              </div>
              <p className="text-white/70 mb-6">
                Restaurant français authentique au cœur de Rouen. Cuisine traditionnelle et ambiance conviviale.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.facebook.com/UnGrainDe/?utm_source=gmb" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/ungrainde?igsh=MTk1enRpaHpmbjJ6ZQ==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-semibold mb-4 text-gold">Navigation</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => scrollToSection(link.id)}
                      className="text-white/70 hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Horaires */}
            <div>
              <h3 className="font-semibold mb-4 text-gold">Horaires</h3>
              <ul className="space-y-2 text-white/70 text-sm">
                <li className="flex justify-between">
                  <span>Lundi</span>
                  <span>Fermé</span>
                </li>
                <li className="flex justify-between">
                  <span>Mardi</span>
                  <span>12h-14h  19h-22h</span>
                </li>
                <li className="flex justify-between">
                  <span>Mercredi</span>
                  <span>12h-14h  19h-22h</span>
                </li>
                <li className="flex justify-between">
                  <span>Jeudi</span>
                  <span>12h-14h  19h-22h</span>
                </li>
                <li className="flex justify-between">
                  <span>Vendredi</span>
                  <span>12h-14h  19h-22h</span>
                </li>
                <li className="flex justify-between">
                  <span>Samedi</span>
                  <span>12h-14h  19h-22h</span>
                </li>
                <li className="flex justify-between">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold mb-4 text-gold">Contact</h3>
              <ul className="space-y-3 text-white/70 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-gold" />
                  <a 
                    href="https://www.google.com/maps/place/Un+Grain+de.../@49.4439812,1.0874389,17z/data=!4m15!1m8!3m7!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!2sUn+Grain+de...!8m2!3d49.4440127!4d1.0879045!10e9!16s%2Fg%2F1tglglw0!3m5!1s0x47e0ddd8e6b34207:0xab518612d7e0dc40!8m2!3d49.4440127!4d1.0879045!16s%2Fg%2F1tglglw0!17m2!4m1!1e3!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    128 Rue Cauchoise, 76000 Rouen
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-5 h-5 text-gold" />
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-white transition-colors">
                    {RESTAURANT_INFO.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50 text-sm">
            <p>© {new Date().getFullYear()} Un Grain de... Tous droits réservés.</p>
            <p className="mt-2">Restaurant français à Rouen • Cuisine authentique • 15-25€/pers</p>
          </div>
        </div>
      </footer>



      {/* Image Lightbox Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-6xl max-h-[95vh] p-0 overflow-hidden bg-transparent border-0 shadow-none">
          {selectedImage && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Close button */}
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              {/* Left arrow */}
              <button 
                onClick={() => navigateImage('prev')}
                className="absolute left-4 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              
              {/* Image */}
              <img 
                src={`/upload/${selectedImage.src}`}
                alt={selectedImage.alt}
                className="max-w-full max-h-[85vh] object-contain rounded-lg"
              />
              
              {/* Right arrow */}
              <button 
                onClick={() => navigateImage('next')}
                className="absolute right-4 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-center rounded-b-lg">
                <h3 className="text-white font-serif text-2xl font-bold mb-1">{selectedImage.title}</h3>
                <p className="text-white/80 text-sm">{selectedImage.alt}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
}
