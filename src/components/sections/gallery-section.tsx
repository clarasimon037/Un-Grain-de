"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  { src: "/restaurant-interior.png", alt: "Intérieur du restaurant", category: "Intérieur" },
  { src: "/restaurant-terrasse.png", alt: "Terrasse", category: "Extérieur" },
  { src: "/dessert-creme-brulee.png", alt: "Crème brûlée", category: "Desserts" },
  { src: "/plat-bavette.png", alt: "Bavette grillée", category: "Plats" },
  { src: "/restaurant-exterior.png", alt: "Façade du restaurant", category: "Extérieur" },
  { src: "/dessert-pavlova.png", alt: "Pavlova", category: "Desserts" },
  { src: "/plat-burger.png", alt: "Burger normand", category: "Plats" },
  { src: "/entree-salade.png", alt: "Salade de camembert", category: "Plats" },
  { src: "/dessert-chocolat.png", alt: "Moelleux au chocolat", category: "Desserts" },
  { src: "/plat-saumon.png", alt: "Saumon rôti", category: "Plats" },
];

const categories = ["Tous", "Plats", "Desserts", "Intérieur", "Extérieur"];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredImages = selectedCategory === "Tous"
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setLightboxIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    } else {
      setLightboxIndex((prev) => (prev + 1) % filteredImages.length);
    }
  };

  return (
    <section id="galerie" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Photos
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Notre Galerie
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Découvrez l&apos;ambiance chaleureuse de notre restaurant et nos créations culinaires.
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category
                ? "bg-primary text-secondary hover:bg-primary/90"
                : "border-primary text-primary hover:bg-primary hover:text-secondary"
              }
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.src}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`relative cursor-pointer group overflow-hidden rounded-xl ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              onClick={() => openLightbox(index)}
            >
              <div className={`relative ${index === 0 ? "h-64 md:h-full md:min-h-[400px]" : "h-48 md:h-52"}`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full">
                    <Camera className="w-6 h-6 text-secondary" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-secondary">
                    {image.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox */}
        <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
          <DialogContent className="max-w-5xl w-full bg-black/95 border-none p-0">
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 z-50 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={() => navigateLightbox('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            <button
              onClick={() => navigateLightbox('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            <div className="relative h-[80vh]">
              <Image
                src={filteredImages[lightboxIndex]?.src || ""}
                alt={filteredImages[lightboxIndex]?.alt || ""}
                fill
                className="object-contain"
              />
            </div>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <p className="text-white text-center">{filteredImages[lightboxIndex]?.alt}</p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
