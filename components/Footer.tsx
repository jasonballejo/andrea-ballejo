import Section from "./Section";
import Reveal from "./Reveal";
import { siteConfig, whatsappUrl, mapsEmbedUrl, mapsLinkUrl } from "@/lib/site-config";
import {
  InstagramIcon,
  WhatsAppIcon,
  MapPinIcon,
  ClockIcon,
} from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <Section as="footer" id="contato" bg="slate900" compact>
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Identidade + contatos */}
          <div>
            <p className="font-serif text-2xl tracking-wide text-ivory">
              <span className="font-light">Dra.</span>{" "}
              <span className="font-medium">Andrea Ballejo</span>
            </p>
            <p className="mt-2 font-sans text-sm uppercase tracking-[0.24em] text-slate-300">
              {siteConfig.role} · {siteConfig.cro}
            </p>
            <p className="mt-6 max-w-sm font-sans text-[0.98rem] font-light leading-relaxed text-slate-300">
              Atendimento odontológico humanizado em {siteConfig.location.region}.
              Será um prazer cuidar do seu sorriso.
            </p>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {/* Contato */}
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  Contato
                </h3>
                <ul className="mt-5 space-y-4 font-sans text-sm font-light text-ivory/90">
                  <li className="flex items-start gap-3">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                    <span>
                      {siteConfig.address.line1}
                      <br />
                      {siteConfig.address.line2}
                      <br />
                      CEP {siteConfig.address.cep}
                    </span>
                  </li>
                  <li>
                    <a
                      href={whatsappUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-cream"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-cream" />
                      <span>{siteConfig.whatsapp.displayNumber}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 transition-colors hover:text-cream"
                    >
                      <InstagramIcon className="h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-cream" />
                      <span>{siteConfig.instagram.handle}</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* Horários */}
              {/* <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                  Horários
                </h3>
                <ul className="mt-5 space-y-3 font-sans text-sm font-light text-ivory/90">
                  {siteConfig.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between gap-4 border-b border-white/10 pb-3"
                    >
                      <span className="flex items-center gap-2">
                        <ClockIcon className="h-3.5 w-3.5 text-slate-300" />
                        {h.day}
                      </span>
                      <span className="text-slate-300">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div> */}
            </div>
          </div>

          {/* Mapa */}
          <div className="flex flex-col gap-3">
            <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-hidden rounded-[6px] border border-white/10 bg-white/[0.04]">
              {/* Fallback exibido caso o iframe não carregue */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-slate-300">
                <MapPinIcon className="h-7 w-7" />
                <span className="font-sans text-sm font-light">
                  {siteConfig.location.region}
                </span>
              </div>
              <iframe
                title={`Mapa — localização em ${siteConfig.location.region}`}
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative h-full min-h-[320px] w-full grayscale-[0.25]"
              />
            </div>
            <a
              href={mapsLinkUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="self-start font-sans text-xs uppercase tracking-[0.2em] text-slate-300 transition-colors hover:text-cream"
            >
              Abrir no Google Maps ↗
            </a>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <p className="font-sans text-xs font-light text-slate-300">
            © {year} {siteConfig.name}. Todos os direitos reservados. Desenvolvido por{" "}
            <a
              href="https://jasonballejo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline transition-colors hover:text-ivory"
            >
              Ballejo Services
            </a>
          </p>
          <a
            href="#inicio"
            className="font-sans text-xs uppercase tracking-[0.24em] text-slate-300 transition-colors hover:text-ivory"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
