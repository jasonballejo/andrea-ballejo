import Image from "next/image";
import Section from "./Section";
import Reveal from "./Reveal";
import { SectionLabel, ScriptInitial } from "./ui";
import { siteConfig } from "@/lib/site-config";

/* [CONFIRMAR] Texto da biografia — substituir pelos dados reais da cliente. */

export default function About() {
  return (
    <Section id="sobre" bg="ivory">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16 lg:gap-20">
        {/* Coluna da imagem (colagem editorial) */}
        <Reveal className="order-1">
          <div className="relative mx-auto max-w-md md:mr-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[4px]">
              <Image
                src="/images/about-portrait.jpg"
                alt="Dra. Andrea Ballejo, cirurgiã-dentista, em retrato"
                fill
                sizes="(max-width: 768px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            {/* Detalhe sobreposto */}
            {/* <div className="absolute -bottom-7 -right-4 w-32 overflow-hidden rounded-[4px] border-4 border-ivory shadow-[0_20px_40px_-20px_rgba(58,68,76,0.5)] sm:w-40 md:-right-7 md:w-44">
              <div className="relative aspect-[3/4]">
                <Image
                  src="/images/detail-brush.jpg"
                  alt="Detalhe de escovas de dente de bambu sobre fundo claro"
                  fill
                  sizes="(max-width: 768px) 35vw, 12vw"
                  className="object-cover"
                />
              </div>
            </div> */}
          </div>
        </Reveal>

        {/* Coluna do texto */}
        <div className="order-2">
          <Reveal delay={120}>
            <SectionLabel className="text-slate-500">Sobre</SectionLabel>
            <h2 className="mt-5 font-serif text-4xl font-light leading-[1.1] tracking-tight text-slate-900 text-balance md:text-5xl">
              Cada sorriso conta uma história — e{" "}
              <em className="italic text-slate-700">merece atenção.</em>
            </h2>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 space-y-5 font-sans text-[1.02rem] font-light leading-relaxed text-slate-700 text-pretty">
              <p>
                A <strong className="font-semibold text-slate-900">Dra. Andrea
                Ballejo</strong> é cirurgiã-dentista e acredita em uma
                odontologia próxima e sem pressa, onde cada paciente é ouvido
                antes de qualquer procedimento.
              </p>
              <p>
                Com formação em Odontologia e atualização constante em estética
                e saúde bucal, une técnica e sensibilidade para entregar
                resultados naturais e duradouros — sempre respeitando as
                expectativas de quem está na cadeira.
              </p>
              <p>
                No consultório em {siteConfig.location.region}, o atendimento é
                pensado para ser tranquilo e acolhedor, do primeiro contato ao
                acompanhamento. Aqui, cuidar de você é cuidar de tudo: conforto,
                confiança e o seu sorriso.
              </p>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-9 flex items-end gap-4">
              <ScriptInitial className="text-5xl text-slate-500">
                Andrea
              </ScriptInitial>
              <span className="mb-1.5 font-sans text-xs uppercase tracking-[0.28em] text-slate-500">
                {siteConfig.role}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
