import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton, SectionLabel } from "./ui";
import Reveal from "./Reveal";

export default function ClosingCTA() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ivory">
      <Image
        src="/images/cta-portrait.jpg"
        alt="Retrato de um dentista sorrindo, representando a confiança e a saúde bucal que oferecemos."
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Scrim claro para legibilidade do texto à esquerda */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/75 to-transparent md:via-ivory/45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ivory/40 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-28 md:px-10">
        <div className="max-w-2xl text-slate-900">
          <Reveal>
            <SectionLabel className="text-slate-500">Vamos começar</SectionLabel>
            <h2 className="mt-6 font-serif text-4xl font-light leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
              Agenda aberta para atendimento em{" "}
              <em className="italic text-slate-700">{siteConfig.location.region}.</em>
            </h2>
            <p className="mt-6 max-w-lg font-sans text-lg font-light leading-relaxed text-slate-700 text-pretty">
              Marque sua avaliação pelo WhatsApp e dê o primeiro passo para um
              sorriso mais saudável e confiante.
            </p>
            <div className="mt-9">
              <WhatsAppButton
                label="Falar no WhatsApp"
                size="lg"
                message="Olá! Vi o site e gostaria de agendar uma avaliação."
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
