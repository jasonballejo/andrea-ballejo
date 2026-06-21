import Section from "./Section";
import Reveal from "./Reveal";
import ServiceCard from "./ServiceCard";
import { SectionLabel } from "./ui";
import { whatsappUrl, siteConfig } from "@/lib/site-config";
import { ArrowRightIcon } from "./icons";

export default function Services() {
  return (
    <Section id="tratamentos" bg="slate100">
      <Reveal className="max-w-2xl">
        <SectionLabel className="text-slate-500">Tratamentos</SectionLabel>
        <h2 className="mt-5 font-serif text-4xl font-light leading-[1.1] tracking-tight text-slate-900 text-balance md:text-5xl">
          Cuidado completo, do essencial à{" "}
          <span className="font-sans font-extrabold tracking-tight">
            estética.
          </span>
        </h2>
        <p className="mt-6 font-sans text-[1.02rem] font-light leading-relaxed text-slate-700 text-pretty">
          Tratamentos pensados para a saúde e a beleza do seu sorriso, sempre
          com explicação clara e um plano feito para você.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {siteConfig.services.map((service, i) => (
          <Reveal key={service.title} delay={(i % 3) * 90}>
            <ServiceCard service={service} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2 text-slate-700">
          <span className="font-sans text-[0.95rem] font-light">
            Não encontrou o que procura?
          </span>
          <a
            href={whatsappUrl(
              "Olá! Gostaria de tirar uma dúvida sobre os tratamentos.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 font-sans text-[0.95rem] font-semibold text-slate-900 transition-colors hover:text-slate-700"
          >
            <span className="border-b border-slate-400 pb-0.5 transition-colors group-hover:border-slate-700">
              Fale diretamente comigo
            </span>
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
