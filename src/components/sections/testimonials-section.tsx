"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Gaëlle",
    role: "Local Guide",
    content: "De nouveau je suis retournée dans ce petit resto ; toujours aussi accueillant et bon. Bonne variété d'entrées et de plats ainsi chacun peut s'y régaler.",
    rating: 5,
  },
  {
    id: 2,
    name: "Robin",
    role: "Local Guide",
    content: "Un repas chaleureux et original dans une ambiance conviviale ! Le menu déjeuner très abordable avec de bons produits est parfait pour manger le midi.",
    rating: 5,
  },
  {
    id: 3,
    name: "Anissa Barré",
    role: "Local Guide",
    content: "Excellent resto ! Tout est fait maison avec des produits locaux, un vrai régal du début à la fin.",
    rating: 5,
  },
  {
    id: 4,
    name: "Maëlys Léonard",
    role: "Cliente régulière",
    content: "Super ! Serveurs très aimables, plats généreux et délicieux. Merci.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Témoignages
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Ce Que Disent Nos Clients
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Plus de 1000 avis clients authentiques avec une note moyenne de 4.5/5
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="relative h-[300px] md:h-[250px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Card className="h-full border-0 shadow-xl bg-white">
                  <CardContent className="p-8 md:p-12 h-full flex flex-col justify-between">
                    <div>
                      <Quote className="w-10 h-10 text-primary/20 mb-4" />
                      <p className="text-lg md:text-xl text-secondary leading-relaxed italic">
                        &quot;{testimonials[currentIndex].content}&quot;
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="font-playfair font-bold text-primary text-lg">
                            {testimonials[currentIndex].name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-semibold text-secondary">
                            {testimonials[currentIndex].name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {testimonials[currentIndex].role}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < testimonials[currentIndex].rating
                                ? "text-primary fill-primary"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPrevious}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-secondary"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-primary w-8"
                      : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={goToNext}
              className="rounded-full border-primary text-primary hover:bg-primary hover:text-secondary"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Google Reviews Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-md">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < 4 ? "text-primary fill-primary" : "text-primary fill-primary/50"
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold text-secondary">4.5/5</span>
            <span className="text-muted-foreground">sur Google (1,047 avis)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
