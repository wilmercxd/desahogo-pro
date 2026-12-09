import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { guides } from "@/lib/guides";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";

const description =
  "Guías gratuitas sobre ansiedad, sobrepensar, soledad, rupturas, estrés laboral y líneas de ayuda de salud mental en Colombia.";

export const metadata: Metadata = {
  title: "Guías de apoyo emocional y salud mental en Colombia",
  description,
  alternates: { canonical: `${SITE_URL}/guias` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/guias`,
    title: "Guías de apoyo emocional y salud mental en Colombia",
    description,
    siteName: SITE_NAME,
    locale: "es_CO",
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function GuiasPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Guías de apoyo emocional y salud mental en Colombia",
    url: `${SITE_URL}/guias`,
    inLanguage: "es-CO",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    hasPart: guides.map((g) => ({
      "@type": "Article",
      headline: g.title,
      url: `${SITE_URL}/guias/${g.slug}`,
    })),
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="max-w-4xl mx-auto px-6 pt-36 pb-24 text-zinc-300">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al inicio</span>
        </Link>
        <h1 className="font-serif text-3xl sm:text-5xl text-white font-normal tracking-tight mb-4">
          Guías de apoyo emocional en Colombia
        </h1>
        <p className="text-zinc-300 mb-10 max-w-2xl leading-relaxed">
          Información práctica y gratuita para momentos difíciles. No sustituye
          la atención de un profesional; si estás en peligro llama al 123 o a la
          Línea 106.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guias/${g.slug}`}
              className="p-6 rounded-3xl glass-panel border border-white/[0.08] hover:border-teal-400/40 transition-colors space-y-2"
            >
              <h2 className="text-lg font-semibold text-white">{g.title}</h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{g.description}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
