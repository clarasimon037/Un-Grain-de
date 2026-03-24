"use client";

import { motion } from "framer-motion";
import { ChefHat, MapPin, Heart, Leaf, Award, Users } from "lucide-react";

const values = [
  {
    icon: ChefHat,
    title: "Cuisine Maison",
    description: "Tous nos plats sont préparés sur place, chaque jour, avec amour et savoir-faire traditionnel.",
  },
  {
    icon: MapPin,
    title: "Produits Locaux",
    description: "Nous privilégions les producteurs normands pour vous garantir fraîcheur et authenticité.",
  },
  {
    icon: Heart,
    title: "Accueil Chaleureux",
    description: "Une équipe passionnée qui vous accueille dans une ambiance conviviale et détendue.",
  },
  {
    icon: Leaf,
    title: "Saisonnalité",
    description: "Notre carte évolue au fil des saisons pour vous offrir le meilleur de chaque période.",
  },
  {
    icon: Award,
    title: "Qualité",
    description: "Une note de 4.5/5 basée sur plus de 1000 avis clients authentiques.",
  },
  {
    icon: Users,
    title: "Pour Tous",
    description: "Formules du midi accessibles à partir de 14,50€ dans un cadre élégant.",
  },
];

export function ValuePropsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Nos Valeurs
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            L&apos;Art de Bien Recevoir
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Depuis des années, nous perpétuons la tradition de l&apos;hospitalité française avec passion et authenticité.
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-muted/30 rounded-2xl p-8 h-full hover:bg-primary/5 transition-colors duration-300 border border-transparent hover:border-primary/20">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-secondary transition-colors duration-300">
                  <value.icon className="w-7 h-7 text-primary group-hover:text-secondary transition-colors" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
