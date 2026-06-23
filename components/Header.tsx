"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("inicio");

  /* Header transparente sobre o hero → sólido ao rolar */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Destaque da seção ativa no menu */
  useEffect(() => {
    const ids = siteConfig.nav.map((n) => n.href.replace("#", ""));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /* Trava o scroll do body com o menu mobile aberto */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const onLight = scrolled || menuOpen; // texto escuro sobre fundo claro

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
        onLight
          ? "border-b border-slate-300/60 bg-ivory/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-slate-900/35 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        {/* Wordmark */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="flex items-center"
        >
          <Image
            src="/images/logo.png"
            alt="Dra. Andrea Ballejo"
            width={280}
            height={84}
            className={`h-20 w-auto object-contain transition-all duration-300 brightness-0 ${
              onLight ? "" : "invert"
            }`}
            priority
          />
        </a>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-9 md:flex">
          {siteConfig.nav.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`group relative font-sans text-sm tracking-wide transition-colors duration-300 ${
                  onLight
                    ? "text-slate-700 hover:text-slate-900"
                    : "text-ivory/85 hover:text-ivory"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
          <WhatsAppButton label="Agende sua consulta" size="md" />
        </nav>

        {/* Botão do menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          className={`relative z-50 flex h-10 w-10 items-center justify-center md:hidden ${
            onLight ? "text-slate-900" : "text-ivory"
          }`}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-6 flex-col items-end gap-[5px]">
            <span
              className={`h-px bg-current transition-all duration-300 ${
                menuOpen ? "w-6 translate-y-[6px] rotate-45" : "w-6"
              }`}
            />
            <span
              className={`h-px bg-current transition-all duration-300 ${
                menuOpen ? "w-6 opacity-0" : "w-4"
              }`}
            />
            <span
              className={`h-px bg-current transition-all duration-300 ${
                menuOpen ? "w-6 -translate-y-[6px] -rotate-45" : "w-5"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Painel mobile */}
      <div
        className={`overflow-hidden bg-ivory transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] md:hidden ${
          menuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-slate-300/50 py-4 font-serif text-2xl text-slate-900"
            >
              {item.label}
            </a>
          ))}
          <WhatsAppButton
            label="Agende sua consulta"
            size="lg"
            className="mt-6 w-full"
          />
        </nav>
      </div>
    </header>
  );
}
