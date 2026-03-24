import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Un Grain de... | Restaurant Traditionnel à Rouen",
  description: "Restaurant chaleureux à Rouen servant une cuisine maison traditionnelle. Découvrez nos spécialités normandes dans une ambiance détendue avec terrasse.",
  keywords: ["restaurant", "Rouen", "cuisine française", "traditionnel", "fait maison", "Normandie", "terrasse", "gastronomie"],
  authors: [{ name: "Un Grain de..." }],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Un Grain de... | Restaurant Traditionnel à Rouen",
    description: "Cuisine maison traditionnelle dans une ambiance chaleureuse. 24 Rue Cauchoise, Rouen.",
    url: "https://un-grain-de.fr",
    siteName: "Un Grain de...",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Un Grain de... | Restaurant à Rouen",
    description: "Cuisine maison traditionnelle dans une ambiance chaleureuse",
  },
  other: {
    "geo.region": "FR-NOR",
    "geo.placename": "Rouen",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Un Grain de...",
              "image": "https://un-grain-de.fr/og-image.jpg",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "24 Rue Cauchoise",
                "addressLocality": "Rouen",
                "postalCode": "76000",
                "addressCountry": "FR"
              },
              "telephone": "+33235085842",
              "priceRange": "€€",
              "servesCuisine": "French",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.5",
                "reviewCount": "1047"
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  "opens": "12:00",
                  "closes": "14:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  "opens": "19:00",
                  "closes": "22:00"
                }
              ]
            })
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}
      >
        <main className="min-h-screen">
          {children}
        </main>
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
