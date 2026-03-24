"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "La Carte" },
  { href: "/reservation", label: "Réserver" },
  { href: "/about", label: "Notre Histoire" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("/");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Info Bar */}
      <div className="hidden lg:block bg-secondary text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+33235085842" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone className="w-4 h-4" />
              <span>+33 2 35 08 58 42</span>
            </a>
            <a href="https://maps.google.com/?q=24+Rue+Cauchoise+76000+Rouen" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
              <MapPin className="w-4 h-4" />
              <span>24 Rue Cauchoise, 76000 Rouen</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>Mar-Sam: 12h-14h | 19h-22h</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white/80 backdrop-blur-sm"
        )}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col"
              >
                <span className="font-playfair text-2xl md:text-3xl font-bold text-secondary group-hover:text-primary transition-colors">
                  Un Grain de...
                </span>
                <span className="text-xs text-muted-foreground tracking-wider uppercase">
                  Restaurant • Rouen
                </span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative font-medium transition-colors hover:text-primary",
                    activeSection === link.href
                      ? "text-primary"
                      : "text-secondary"
                  )}
                >
                  {link.label}
                  {activeSection === link.href && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary"
                      initial={false}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/reservation">
                <Button className="bg-primary hover:bg-primary/90 text-secondary font-semibold px-6">
                  Réserver une table
                </Button>
              </Link>
            </div>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-secondary">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px] bg-white">
                <div className="flex flex-col h-full">
                  {/* Mobile Logo */}
                  <div className="pb-6 border-b">
                    <span className="font-playfair text-2xl font-bold text-secondary">
                      Un Grain de...
                    </span>
                  </div>

                  {/* Mobile Nav Links */}
                  <nav className="flex flex-col gap-4 py-6">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Link
                          href={link.href}
                          className={cn(
                            "text-lg font-medium transition-colors hover:text-primary",
                            activeSection === link.href
                              ? "text-primary"
                              : "text-secondary"
                          )}
                        >
                          {link.label}
                        </Link>
                      </motion.div>
                    ))}
                  </nav>

                  {/* Mobile Info */}
                  <div className="mt-auto border-t pt-6 space-y-4">
                    <a href="tel:+33235085842" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors">
                      <Phone className="w-5 h-5 text-primary" />
                      <span>+33 2 35 08 58 42</span>
                    </a>
                    <a href="https://maps.google.com/?q=24+Rue+Cauchoise+76000+Rouen" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-secondary hover:text-primary transition-colors">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>24 Rue Cauchoise, Rouen</span>
                    </a>
                    <div className="flex items-center gap-3 text-secondary">
                      <Clock className="w-5 h-5 text-primary" />
                      <span>Mar-Sam: 12h-14h | 19h-22h</span>
                    </div>
                    <Link href="/reservation" className="block pt-4">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-secondary font-semibold">
                        Réserver une table
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </nav>
        </div>
      </header>
    </>
  );
}
