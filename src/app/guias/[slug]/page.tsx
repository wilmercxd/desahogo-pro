import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, AlertTriangle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { guides, getGuide } from "@/lib/guides";
import {
  CALENDAR_URL,
  LOGO_URL,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const url = `${SITE_URL}/guias/${guide.slug}`;
  return {
    title: guide.metaTitle,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: guide.metaTitle,
      description: guide.description,
      siteName: SITE_NAME,
      locale: "es_CO",
      publishedTime: guide.published,
      modifiedTime: guide.modified,
      images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.description,
      images: [OG_IMAGE],
    },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${SITE_URL}/guias/${guide.slug}`;
  const related = guide.related
    .map((s) => getGuide(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        inLanguage: "es-CO",
        datePublished: guide.published,
        dateModified: guide.modified,
        mainEntityOfPage: url,
        image: OG_IMAGE,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_NAME,
          logo: { "@type": "ImageObject", url: LOGO_URL },
        },
        isPartOf: { "@id": `${SITE_URL}/#website` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["[data-answer]"],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guías",
            item: `${SITE_URL}/guias`,
          },
          { "@type": "ListItem", position: 3, name: guide.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="max-w-3xl mx-auto px-6 pt-36 pb-24 text-zinc-300">
        <nav aria-label="Migas de pan" className="text-xs text-zinc-400 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-white inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            Inicio
          </Link>
          <span>/</span>
          <Link href="/guias" className="hover:text-white">
            Guías
          </Link>
        </nav>

        <article>
          <h1 className="font-serif text-3xl sm:text-5xl text-white font-normal tracking-tight mb-4">
            {guide.title}
          </h1>
          <p className="text-xs text-zinc-500 mb-8">
            Actualizado el{" "}
            <time dateTime={guide.modified}>9 de diciembre de 2026</time> · Por
            Desahogo Pro · Información general, no sustituye atención profesional
          </p>

          <div
            data-answer
            className="p-6 rounded-2xl bg-teal-950/20 border border-teal-500/30 mb-10 text-zinc-100 text-base leading-relaxed"
          >
            <p className="text-xs uppercase tracking-widest text-teal-300 font-semibold mb-2">
              Respuesta rápida
            </p>
            <p>{guide.answer}</p>
          </div>

          {guide.sections.map((s) => (
            <section key={s.h2} className="mb-10">
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-4">
                {s.h2}
              </h2>
              {s.paragraphs?.map((p, i) => (
                <p key={i} className="leading-relaxed mb-4">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="list-disc pl-5 space-y-2 leading-relaxed marker:text-teal-400">
                  {s.list.map((li, i) => (
                    <li key={i}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mb-10 p-7 rounded-3xl glass-panel border border-teal-500/20 text-center space-y-4">
            <h2 className="font-serif text-2xl text-white font-normal">
              ¿Necesitas hablar con alguien ahora?
            </h2>
            <p className="text-sm text-zinc-300">
              Reserva 30 minutos de escucha anónima y gratuita con Desahogo Pro.
            </p>
            <a
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-400 to-emerald-400 text-zinc-950 px-6 py-3 rounded-full text-sm font-semibold"
            >
              <span>Hablar con alguien gratis</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </section>

          <section className="mb-10">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-4">
              Preguntas frecuentes
            </h2>
            <div className="space-y-6">
              {guide.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-base font-semibold text-white mb-1.5">{f.q}</h3>
                  <p className="leading-relaxed text-sm sm:text-base">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {related.length > 0 && (
            <section className="mb-10">
              <h2 className="font-serif text-2xl text-white font-normal mb-4">
                Guías relacionadas
              </h2>
              <ul className="space-y-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/guias/${r.slug}`}
                      className="text-teal-300 hover:underline"
                    >
                      {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <aside className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 text-sm text-rose-200 space-y-2">
            <p className="flex items-center gap-2 font-semibold text-rose-300">
              <AlertTriangle className="w-4 h-4" /> Si estás en peligro inmediato
            </p>
            <p>
              Llama al <a href="tel:123" className="underline font-semibold">123</a> o
              a la <a href="tel:106" className="underline font-semibold">Línea 106</a>{" "}
              (gratuita, 24 horas). Esta guía es informativa y no reemplaza la
              atención de un profesional de la salud.
            </p>
          </aside>
        </article>
      </main>

      <Footer />
    </>
  );
}
