import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import {
  CALENDAR_URL,
  LOGO_URL,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_MODIFIED,
  SITE_NAME,
  SITE_PUBLISHED,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090a0f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  generator: "Next.js",
  category: "health",
  formatDetection: { telephone: false },
  verification: {
    google: [
      "sKBM9diXkhrnE3-lZ7VAB6Ls9u_sL2Pqfw3QRQnbMys",
      "OZ75py7ICHIeppJUS2_hiQfGcqXMB8ihxWo8-QjN0ew",
    ],
  },
  keywords: [
    "apoyo emocional gratis colombia",
    "psicólogo gratis colombia",
    "con quién hablar si me siento solo",
    "no tengo con quién hablar",
    "qué hacer en un ataque de ansiedad",
    "cómo dejar de sobrepensar",
    "línea 106 salud mental",
    "escucha activa gratis",
    "primeros auxilios emocionales",
    "desahogo emocional anónimo",
  ],
  alternates: {
    canonical: SITE_URL,
    languages: {
      "es-CO": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_CO",
    type: "website",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Desahogo Pro: apoyo emocional gratis y escucha anónima en Colombia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "geo.region": "CO",
    "geo.placename": "Colombia",
    "content-language": "es-CO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "Desahogo Pro Colombia",
        description: SITE_DESCRIPTION,
        inLanguage: "es-CO",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "es-CO",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#service` },
        primaryImageOfPage: { "@type": "ImageObject", url: OG_IMAGE },
        datePublished: SITE_PUBLISHED,
        dateModified: SITE_MODIFIED,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#respuesta-rapida", "h1"],
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: LOGO_URL,
          width: 512,
          height: 512,
        },
        image: OG_IMAGE,
        description:
          "Iniciativa voluntaria y humanitaria de escucha activa, anónima y gratuita en Colombia. No es un servicio clínico.",
        areaServed: { "@type": "Country", name: "Colombia" },
        knowsLanguage: "es-CO",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: CALENDAR_URL,
          availableLanguage: "Spanish",
          areaServed: "CO",
        },
        sameAs: [CALENDAR_URL],
      },
      {
        "@type": "Service",
        "@id": `${SITE_URL}/#service`,
        name: "Escucha radical de 30 minutos: apoyo emocional gratuito",
        serviceType: "Escucha activa y primeros auxilios emocionales (voluntariado)",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: { "@type": "Country", name: "Colombia" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: CALENDAR_URL,
          name: "Reserva en línea (videollamada o audio)",
        },
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "COP",
          availability: "https://schema.org/InStock",
          url: CALENDAR_URL,
        },
        potentialAction: {
          "@type": "ReserveAction",
          target: CALENDAR_URL,
          name: "Reservar 30 minutos de escucha gratis",
        },
        description:
          "Sesión individual de 30 minutos de escucha atenta, empática y confidencial, sin costo, para desahogar ansiedad, sobrepensar, tristeza, soledad o estrés en Colombia. No reemplaza terapia psicológica ni atención médica.",
      },
      {
        "@type": "HowTo",
        "@id": `${SITE_URL}/#howto`,
        name: "Cómo reservar una sesión gratuita de escucha en Desahogo Pro",
        totalTime: "PT2M",
        estimatedCost: {
          "@type": "MonetaryAmount",
          currency: "COP",
          value: "0",
        },
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Reserva tu horario",
            text: "Haz clic en el botón de reserva y elige el horario que prefieras en Google Calendar.",
            url: `${SITE_URL}/#como-funciona`,
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Nos conectamos",
            text: "Recibes un enlace privado de videollamada o audio. Puedes mantener la cámara apagada.",
            url: `${SITE_URL}/#como-funciona`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Sueltas la carga",
            text: "Tienes 30 minutos de escucha honesta, sin juicios ni sermones.",
            url: `${SITE_URL}/#como-funciona`,
          },
        ],
      },
    ],
  };

  return (
    <html lang="es-CO" className={`${inter.variable} ${newsreader.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#090a0f] text-[#f4f4f7] selection:bg-purple-900/40">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
