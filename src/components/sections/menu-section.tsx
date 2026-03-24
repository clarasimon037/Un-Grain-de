"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Star } from "lucide-react";

const menuData = {
  formules: {
    title: "Formules du Midi",
    items: [
      { name: "Entrée + Plat ou Plat + Dessert", price: "14,50€" },
      { name: "Entrée + Plat + Dessert", price: "16€" },
    ],
  },
  entrees: {
    title: "Entrées",
    items: [
      { name: "Salade de camembert, pomme et graines torréfiées", price: "6€", popular: false },
      { name: "Crème brûlée au chèvre et lardons, gingembre", price: "6,50€", popular: true },
      { name: "Tartine de chèvre frais, jambon sec et parmesan", price: "6€", popular: false },
      { name: "Muffin au saumon fumé et fromage frais", price: "7€", note: "x2: 10€", popular: false },
      { name: "Brick au brie, miel et pignons de pin", price: "5€", popular: false },
      { name: "Wrap crevettes, chou chinois et sauce thaï", price: "5€", popular: false },
      { name: "Terrine de boudin aux pommes", price: "5€", popular: false },
    ],
  },
  plats: {
    title: "Plats",
    items: [
      { name: "Faux filet grillé 250g, sauce normande", price: "18€", popular: false },
      { name: "Bavette d'aloyau grillée, sauce au poivre", price: "14,50€", popular: true },
      { name: "Saumon rôti, crème citronnée, poireaux", price: "16€", popular: false },
      { name: "Escalope de poulet au chorizo, sauce camembert", price: "12€", popular: true },
      { name: "Mafé de poulet", price: "12€", popular: false },
      { name: "Le Classic - Burger (cheddar, oignons, bacon)", price: "14€", note: "180g viande normande", popular: false },
      { name: "Le Normand - Burger (confit d'oignons, camembert)", price: "14€", note: "180g viande normande", popular: true },
      { name: "Filet de merlu", price: "14€", popular: false },
      { name: "Filet lieu noir", price: "11€", popular: false },
      { name: "Hampe de bœuf grillée ou jambon grillé", price: "11€", popular: false },
    ],
  },
  desserts: {
    title: "Desserts",
    items: [
      { name: "Moelleux au chocolat, glace vanille", price: "5,50€", popular: false },
      { name: "Pavlova, crème et fruits rouges", price: "6€", popular: true },
      { name: "Donuts Nutella et Kinder", price: "6€", popular: false },
      { name: "Feuilleté citron vert et framboise", price: "6€", popular: false },
      { name: "Coupe champêtre (fraise, chocolat, chantilly)", price: "5€", popular: false },
      { name: "Cheesecake à la vanille", price: "5€", popular: false },
      { name: "Tarte chocolat noir et noix de coco", price: "5€", popular: false },
      { name: "Panna cotta caramel", price: "5€", popular: false },
    ],
  },
};

const categoryImages: Record<string, string> = {
  entrees: "/entree-salade.png",
  plats: "/plat-bavette.png",
  desserts: "/dessert-creme-brulee.png",
};

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("formules");

  return (
    <section id="menu" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Notre Carte
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            La Carte
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez notre sélection de plats préparés avec des produits frais et locaux de Normandie.
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        <Tabs defaultValue="formules" className="w-full" onValueChange={setActiveCategory}>
          <div className="flex justify-center mb-10">
            <TabsList className="grid grid-cols-4 w-full max-w-xl bg-muted/50">
              <TabsTrigger value="formules" className="data-[state=active]:bg-primary data-[state=active]:text-secondary">
                Formules
              </TabsTrigger>
              <TabsTrigger value="entrees" className="data-[state=active]:bg-primary data-[state=active]:text-secondary">
                Entrées
              </TabsTrigger>
              <TabsTrigger value="plats" className="data-[state=active]:bg-primary data-[state=active]:text-secondary">
                Plats
              </TabsTrigger>
              <TabsTrigger value="desserts" className="data-[state=active]:bg-primary data-[state=active]:text-secondary">
                Desserts
              </TabsTrigger>
            </TabsList>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Formules Tab */}
              <TabsContent value="formules" className="mt-0">
                <div className="max-w-2xl mx-auto">
                  <Card className="border-2 border-primary/20 overflow-hidden">
                    <div className="bg-primary/10 p-6">
                      <h3 className="font-playfair text-2xl font-bold text-secondary text-center">
                        Formules du Midi
                      </h3>
                      <p className="text-muted-foreground text-center mt-2">
                        Du mardi au samedi, de 12h à 14h
                      </p>
                    </div>
                    <CardContent className="p-8 space-y-6">
                      {menuData.formules.items.map((item, index) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex justify-between items-center py-4 border-b last:border-0"
                        >
                          <span className="text-lg font-medium text-secondary">{item.name}</span>
                          <span className="text-2xl font-bold text-primary">{item.price}</span>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Other Tabs */}
              {["entrees", "plats", "desserts"].map((category) => (
                <TabsContent key={category} value={category} className="mt-0">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Category Image */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="hidden md:block"
                    >
                      <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden">
                        <Image
                          src={categoryImages[category]}
                          alt={menuData[category as keyof typeof menuData].title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                          <h3 className="font-playfair text-3xl font-bold text-white">
                            {menuData[category as keyof typeof menuData].title}
                          </h3>
                        </div>
                      </div>
                    </motion.div>

                    {/* Menu Items */}
                    <div className="space-y-3">
                      {menuData[category as keyof typeof menuData].items.map((item, index) => (
                        <motion.div
                          key={item.name}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Card className={`hover:shadow-md transition-shadow ${item.popular ? "border-primary/30 bg-primary/5" : ""}`}>
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start gap-4">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2">
                                    <h4 className="font-medium text-secondary">{item.name}</h4>
                                    {item.popular && (
                                      <Badge variant="secondary" className="bg-primary text-secondary text-xs">
                                        <Star className="w-3 h-3 mr-1 fill-current" />
                                        Populaire
                                      </Badge>
                                    )}
                                  </div>
                                  {item.note && (
                                    <p className="text-xs text-muted-foreground mt-1">{item.note}</p>
                                  )}
                                </div>
                                <span className="font-bold text-primary text-lg whitespace-nowrap">{item.price}</span>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </motion.div>
          </AnimatePresence>
        </Tabs>

        {/* Download Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-secondary">
            <Download className="w-4 h-4 mr-2" />
            Télécharger la carte (PDF)
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
