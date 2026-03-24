"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

const signatureDishes = [
  {
    name: "Crème Brûlée",
    description: "Crème brûlée au chèvre et lardons, gingembre",
    price: "6,50€",
    image: "/dessert-creme-brulee.png",
    type: "Entrée",
    mentions: "Cité 24 fois dans les avis",
    popular: true,
  },
  {
    name: "Bavette d'Aloyau",
    description: "Bavette d'aloyau grillée, sauce au poivre",
    price: "14,50€",
    image: "/plat-bavette.png",
    type: "Plat",
    mentions: "Plat signature",
    popular: true,
  },
  {
    name: "Le Normand",
    description: "Burger avec confit d'oignons et camembert",
    price: "14€",
    image: "/plat-burger.png",
    type: "Plat",
    mentions: "Spécialité normande",
    popular: false,
  },
  {
    name: "Pavlova",
    description: "Pavlova, crème et fruits rouges",
    price: "6€",
    image: "/dessert-pavlova.png",
    type: "Dessert",
    mentions: "Cité 7 fois dans les avis",
    popular: true,
  },
];

export function SignatureDishesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Nos Spécialités
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Plats Signature
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez nos créations les plus appréciées, préparées avec passion et produits locaux de Normandie.
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {signatureDishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white h-full">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <Badge className="absolute top-3 left-3 bg-primary text-secondary">
                    {dish.type}
                  </Badge>
                  {dish.popular && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Star className="w-3 h-3 text-primary fill-primary" />
                      <span className="text-xs font-medium">Populaire</span>
                    </div>
                  )}
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-playfair text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                      {dish.name}
                    </h3>
                    <span className="font-bold text-primary text-lg">{dish.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                    {dish.description}
                  </p>
                  <p className="text-xs text-primary font-medium">
                    {dish.mentions}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
