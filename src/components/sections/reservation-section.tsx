"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Clock, Users, User, Mail, Phone, MessageSquare, Check, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const reservationSchema = z.object({
  date: z.date({ required_error: "Veuillez sélectionner une date" }),
  time: z.string({ required_error: "Veuillez sélectionner une heure" }),
  guests: z.number().min(1).max(12),
  firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
  lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Email invalide"),
  phone: z.string().min(10, "Numéro de téléphone invalide"),
  occasion: z.string().optional(),
  requests: z.string().optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

const timeSlots = [
  "12:00", "12:30", "13:00", "13:30",
  "19:00", "19:30", "20:00", "20:30", "21:00"
];

const guestOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const occasions = ["Anniversaire", "Repas d'affaires", "Entre amis", "En couple", "Autre"];

export function ReservationSection() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [bookingNumber, setBookingNumber] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      guests: 2,
    },
  });

  const selectedDate = watch("date");
  const selectedTime = watch("time");
  const selectedGuests = watch("guests");

  const formatDate = (date: Date | undefined) => {
    if (!date) return "Sélectionner une date";
    return format(date, "EEEE d MMMM yyyy", { locale: fr });
  };

  // Disable Sundays and Mondays (restaurant closed)
  const isDateDisabled = (date: Date) => {
    const day = date.getDay();
    const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));
    return day === 0 || day === 1 || isPast;
  };

  const nextStep = async () => {
    let fieldsToValidate: (keyof ReservationFormData)[] = [];
    
    if (step === 1) {
      fieldsToValidate = ["date", "time", "guests"];
    } else if (step === 2) {
      fieldsToValidate = ["firstName", "lastName", "email", "phone"];
    }

    const isValid = await trigger(fieldsToValidate);
    if (isValid) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

  const onSubmit = async (data: ReservationFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        const result = await response.json();
        setBookingNumber(result.bookingNumber);
        setIsSuccess(true);
        toast.success("Réservation confirmée !");
      } else {
        throw new Error("Erreur lors de la réservation");
      }
    } catch {
      toast.error("Une erreur est survenue. Veuillez nous appeler directement.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { number: 1, title: "Date & Heure", icon: CalendarIcon },
    { number: 2, title: "Coordonnées", icon: User },
    { number: 3, title: "Préférences", icon: MessageSquare },
  ];

  if (isSuccess) {
    return (
      <section id="reservation" className="py-20 bg-muted/30 scroll-mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto"
          >
            <Card className="border-2 border-primary/20 overflow-hidden">
              <div className="bg-primary/10 p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Check className="w-10 h-10 text-secondary" />
                </motion.div>
                <h3 className="font-playfair text-2xl font-bold text-secondary mb-2">
                  Réservation Confirmée !
                </h3>
                <p className="text-muted-foreground">
                  Nous avons hâte de vous accueillir
                </p>
              </div>
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <p className="text-sm text-muted-foreground mb-1">Numéro de réservation</p>
                  <p className="text-2xl font-bold text-primary font-mono">{bookingNumber}</p>
                </div>
                <div className="space-y-3 border-t pt-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium">{selectedDate && formatDate(selectedDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Heure</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Nombre de personnes</span>
                    <span className="font-medium">{selectedGuests} personne{selectedGuests && selectedGuests > 1 ? "s" : ""}</span>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground text-center mt-6">
                  Un email de confirmation vous a été envoyé.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Réservation
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-4">
            Réservez Votre Table
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Réservez votre table en quelques clics ou appelez-nous au +33 2 35 08 58 42
          </p>
          <div className="mt-4 flex gap-2 justify-center">
            <div className="w-12 h-1 bg-primary rounded-full" />
            <div className="w-3 h-1 bg-primary/50 rounded-full" />
          </div>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="flex justify-between mb-8">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-colors",
                    step >= s.number
                      ? "bg-primary text-secondary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  <s.icon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm font-medium">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={cn(
                    "w-8 sm:w-16 h-0.5 mx-2",
                    step > s.number ? "bg-primary" : "bg-muted"
                  )} />
                )}
              </div>
            ))}
          </div>

          <Card className="border-0 shadow-xl">
            <CardContent className="p-6 md:p-8">
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  {/* Step 1: Date & Time */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <Label className="text-base font-medium mb-3 block">Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal h-12",
                                !selectedDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {formatDate(selectedDate)}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={selectedDate}
                              onSelect={(date) => date && setValue("date", date)}
                              disabled={isDateDisabled}
                              initialFocus
                              locale={fr}
                            />
                          </PopoverContent>
                        </Popover>
                        {errors.date && (
                          <p className="text-sm text-destructive mt-1">{errors.date.message}</p>
                        )}
                      </div>

                      <div>
                        <Label className="text-base font-medium mb-3 block">Heure</Label>
                        <div className="grid grid-cols-5 gap-2">
                          {timeSlots.map((time) => (
                            <Button
                              key={time}
                              type="button"
                              variant={selectedTime === time ? "default" : "outline"}
                              onClick={() => setValue("time", time)}
                              className={cn(
                                "h-12",
                                selectedTime === time
                                  ? "bg-primary text-secondary hover:bg-primary/90"
                                  : "hover:border-primary hover:text-primary"
                              )}
                            >
                              {time}
                            </Button>
                          ))}
                        </div>
                        {errors.time && (
                          <p className="text-sm text-destructive mt-1">{errors.time.message}</p>
                        )}
                      </div>

                      <div>
                        <Label className="text-base font-medium mb-3 block">Nombre de personnes</Label>
                        <div className="flex items-center gap-4">
                          <Users className="w-5 h-5 text-muted-foreground" />
                          <div className="flex gap-2 flex-wrap">
                            {guestOptions.map((num) => (
                              <Button
                                key={num}
                                type="button"
                                variant={selectedGuests === num ? "default" : "outline"}
                                onClick={() => setValue("guests", num)}
                                className={cn(
                                  "w-12 h-12",
                                  selectedGuests === num
                                    ? "bg-primary text-secondary hover:bg-primary/90"
                                    : "hover:border-primary hover:text-primary"
                                )}
                              >
                                {num}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Contact Info */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">Prénom</Label>
                          <Input
                            id="firstName"
                            {...register("firstName")}
                            placeholder="Jean"
                            className="h-12"
                          />
                          {errors.firstName && (
                            <p className="text-sm text-destructive mt-1">{errors.firstName.message}</p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="lastName">Nom</Label>
                          <Input
                            id="lastName"
                            {...register("lastName")}
                            placeholder="Dupont"
                            className="h-12"
                          />
                          {errors.lastName && (
                            <p className="text-sm text-destructive mt-1">{errors.lastName.message}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            {...register("email")}
                            placeholder="jean.dupont@email.com"
                            className="pl-10 h-12"
                          />
                        </div>
                        {errors.email && (
                          <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone">Téléphone</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                          <Input
                            id="phone"
                            type="tel"
                            {...register("phone")}
                            placeholder="06 12 34 56 78"
                            className="pl-10 h-12"
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Preferences */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <Label className="text-base font-medium mb-3 block">Occasion (optionnel)</Label>
                        <RadioGroup
                          onValueChange={(value) => setValue("occasion", value)}
                          className="grid grid-cols-2 md:grid-cols-3 gap-3"
                        >
                          {occasions.map((occasion) => (
                            <div key={occasion}>
                              <RadioGroupItem
                                value={occasion}
                                id={occasion}
                                className="peer sr-only"
                              />
                              <Label
                                htmlFor={occasion}
                                className="flex items-center justify-center px-4 py-3 rounded-lg border cursor-pointer transition-colors peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 hover:bg-muted"
                              >
                                {occasion}
                              </Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>

                      <div>
                        <Label htmlFor="requests">Demandes spéciales (optionnel)</Label>
                        <Textarea
                          id="requests"
                          {...register("requests")}
                          placeholder="Allergies, préférences, demandes particulières..."
                          rows={4}
                        />
                      </div>

                      {/* Summary */}
                      <div className="bg-muted/50 rounded-lg p-4">
                        <h4 className="font-medium mb-3">Récapitulatif</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-primary" />
                            <span>{selectedDate && formatDate(selectedDate)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-primary" />
                            <span>{selectedTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-primary" />
                            <span>{selectedGuests} personne{selectedGuests && selectedGuests > 1 ? "s" : ""}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {step > 1 ? (
                    <Button type="button" variant="outline" onClick={prevStep}>
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Retour
                    </Button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <Button type="button" onClick={nextStep} className="bg-primary text-secondary hover:bg-primary/90">
                      Continuer
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-primary text-secondary hover:bg-primary/90 min-w-32"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <>
                          Confirmer
                          <Check className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
