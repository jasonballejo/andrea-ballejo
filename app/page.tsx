import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TaglineBand from "@/components/TaglineBand";
import About from "@/components/About";
import Services from "@/components/Services";
import Differentials from "@/components/Differentials";
import ClosingCTA from "@/components/ClosingCTA";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/og-image.jpg`,
    telephone: `+${siteConfig.whatsapp.number}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.state,
      postalCode: siteConfig.address.cep,
      addressCountry: "BR",
    },
    areaServed: siteConfig.location.region,
    sameAs: [siteConfig.instagram.url],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "12:00",
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TaglineBand />
        <About />
        <Services />
        <Differentials />
        <ClosingCTA />
      </main>
      <Footer />

      {/* Dados estruturados (SEO local) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
