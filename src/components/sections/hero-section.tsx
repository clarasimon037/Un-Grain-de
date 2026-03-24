"use client";

import { motion } from "framer-motion";
import { ChevronDown, Star, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-restaurant.png"
          alt="Un Grain de... - Restaurant à Rouen"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-1.5 bg-primary/20 text-white rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              Cuisine Traditionnelle Française
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Un Grain de...
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-xl md:text-2xl text-white/90 mb-8 font-light"
          >
            Restaurant chaleureux à l&apos;ambiance détendue avec terrasse côté rue, servant une cuisine maison traditionnelle.
          </motion.p>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-6 mb-10"
          >
            <div className="flex items-center gap-2 text-white">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < 4 ? "text-primary fill-primary" : "text-primary fill-primary/50"}`}
                  />
                ))}
              </div>
              <span className="font-semibold">4.5/5</span>
              <span className="text-white/70">(1,047 avis)</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Users className="w-5 h-5 text-primary" />
              <span>20-30€ par personne</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="#reservation">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-secondary font-semibold px-8 py-6 text-lg">
                Réserver une table
              </Button>
            </Link>
            <Link href="#menu">
              <Button size="lg" variant="outline" className="bg-white/10 border-white text-white hover:bg-white hover:text-secondary font-semibold px-8 py-6 text-lg backdrop-blur-sm">
                Voir la Carte
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Opening Hours Badge */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 hidden lg:block"
      >
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl max-w-xs">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-primary" />
            <h3 className="font-playfair text-xl font-bold text-secondary">Horaires</h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Dimanche - Lundi</span>
              <span className="text-destructive font-medium">Fermé</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mardi - Samedi</span>
              <span className="text-secondary font-medium">12h-14h</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground"></span>
              <span className="text-secondary font-medium">19h-22h</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t">
            <p className="text-xs text-muted-foreground">
              <span className="text-primary font-semibold">Formules du midi</span> à partir de 14,50€
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-white" />
        </motion.div>
      </motion.div>
    </section>
  );
}
