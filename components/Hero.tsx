import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton, Pill } from "./ui";
import Reveal from "./Reveal";
import { ArrowDownIcon, InstagramIcon } from "./icons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-ivory"
    >
      {/* Imagem de fundo (escova de dente) */}
      <Image
        src="/images/hero.jpg"
        alt="Escova de dente sobre fundo suave em tons de azul-acinzentado e areia"
        fill
        priority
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

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="max-w-xl pt-28 pb-24 md:max-w-2xl md:py-0">
          <Reveal delay={60}>
            <Pill className="border-slate-400/60 text-slate-700">
              {siteConfig.role}
            </Pill>
          </Reveal>

          <Reveal delay={160}>
            <h1 className="mt-6 font-serif font-light leading-[0.9] tracking-tight text-slate-900">
              <span className="block text-6xl italic sm:text-7xl md:text-8xl lg:text-[6.5rem]">
                Um sorriso
              </span>
              <span className="mt-1 block font-sans text-6xl font-extrabold not-italic tracking-[-0.03em] sm:text-7xl md:text-8xl lg:text-[6.5rem]">
                muda tudo.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={280}>
            <p className="mt-7 max-w-sm font-sans text-lg font-light leading-relaxed text-slate-700 text-pretty">
              Atendimento humanizado em {siteConfig.location.region}. Cuidado
              odontológico no seu ritmo, em um ambiente calmo e acolhedor.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <WhatsAppButton label="Agende sua consulta" size="lg" />
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-sans text-sm tracking-wide text-slate-700 transition-colors hover:text-slate-900"
              >
                <InstagramIcon className="h-[1.15em] w-[1.15em]" />
                <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-slate-400">
                  {siteConfig.instagram.handle}
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#sobre"
        aria-label="Rolar para a próxima seção"
        className="absolute bottom-8 left-6 z-30 hidden flex-col items-start gap-2 text-slate-500 transition-colors hover:text-slate-900 md:left-10 md:flex"
      >
        <span className="font-sans text-[0.7rem] uppercase tracking-[0.3em]">
          Conheça
        </span>
        <ArrowDownIcon className="h-5 w-5 animate-bounce [animation-duration:2.2s]" />
      </a>
    </section>
  );
}
