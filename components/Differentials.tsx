import Section from "./Section";
import Reveal from "./Reveal";
import { SectionLabel } from "./ui";
import { iconMap, type IconName } from "./icons";
import { siteConfig } from "@/lib/site-config";

export default function Differentials() {
  return (
    <Section bg="ivory" compact>
      <Reveal className="max-w-2xl">
        <SectionLabel className="text-slate-500">Diferenciais</SectionLabel>
        <h2 className="mt-5 font-serif text-3xl font-light leading-[1.12] tracking-tight text-slate-900 text-balance md:text-4xl">
          Uma experiência pensada nos mínimos detalhes.
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-slate-300/60 bg-slate-300/60 sm:grid-cols-2 lg:grid-cols-4">
        {siteConfig.differentials.map((item, i) => {
          const Icon = iconMap[item.icon as IconName];
          return (
            <Reveal key={item.title} delay={(i % 4) * 80} className="h-full">
              <div className="flex h-full flex-col bg-ivory p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 text-slate-700">
                  {Icon ? <Icon className="h-5 w-5" /> : null}
                </span>
                <h3 className="mt-6 font-serif text-xl font-medium leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 font-sans text-sm font-light leading-relaxed text-slate-700 text-pretty">
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
