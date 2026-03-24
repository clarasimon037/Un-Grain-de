"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Award, Heart, Users, Clock } from "lucide-react";

const stats = [
  { icon: Clock, value: "10+", label: "Années d'expérience" },
  { icon: Users, value: "50K+", label: "Clients satisfaits" },
  { icon: Award, value: "4.5/5", label: "Note moyenne" },
  { icon: Heart, value: "100%", label: "Fait maison" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/restaurant-interior.png"
                alt="Intérieur du restaurant Un Grain de..."
                fill
                className="object-cover"
              />
            </div>
            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <p className="font-playfair text-2xl font-bold text-secondary">100%</p>
                  <p className="text-muted-foreground text-sm">Fait Maison</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Notre Histoire
            </span>
            <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6">
              Une Passion pour la Gastronomie Normande
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-lg">
                Niché au cœur de Rouen, <strong className="text-secondary">Un Grain de...</strong> est un restaurant 
                chaleureux où tradition et convivialité se rencontrent depuis plus d&apos;une décennie.
              </p>
              <p>
                Notre philosophie est simple : des plats faits maison avec des produits frais et locaux 
                de Normandie. Chaque recette est travaillée avec passion pour vous offrir une expérience 
                gustative authentique.
              </p>
              <p>
                Avec notre terrasse côté rue et notre ambiance détendue, nous vous accueillons dans un 
                cadre idéal pour partager un moment gourmand entre amis, en famille ou pour un repas 
                d&apos;affaires.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-playfair text-2xl font-bold text-secondary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
