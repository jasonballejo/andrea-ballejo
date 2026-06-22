import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

/* —— Pílula / tag arredondada ————————————————————————————————— */
export function Pill({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-[0.22em] ${className}`}
    >
      {children}
    </span>
  );
}

/* —— Eyebrow / rótulo de seção ————————————————————————————————— */
export function SectionLabel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block font-sans text-xs font-semibold uppercase tracking-[0.28em] ${className}`}
    >
      {children}
    </span>
  );
}

/* —— Inicial em script decorativo (Ephesis) ——————————————————————
   Usado com parcimônia para um toque de assinatura. */
export function ScriptInitial({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`font-script leading-none select-none ${className}`}
    >
      {children}
    </span>
  );
}

/* —— Hairline / divisor fino ——————————————————————————————————— */
export function Hairline({ className = "" }: { className?: string }) {
  return <span className={`block h-px w-full bg-slate-300 ${className}`} />;
}

/* —— Botão de agendamento via WhatsApp ————————————————————————— */
type WhatsAppButtonProps = {
  label?: string;
  message?: string;
  /** "cream" para fundos claros/escuros; "outline" para variação discreta; "slate" para azul temático. */
  variant?: "cream" | "outline" | "slate";
  size?: "md" | "lg";
  className?: string;
};

export function WhatsAppButton({
  label = "Agende sua consulta",
  message,
  variant = "cream",
  size = "md",
  className = "",
}: WhatsAppButtonProps) {
  const sizing =
    size === "lg" ? "px-9 py-4 text-base" : "px-7 py-3.5 text-sm";

  const variants: Record<string, string> = {
    cream:
      "bg-cream text-slate-900 hover:bg-[#dccdb8] shadow-[0_1px_30px_-12px_rgba(58,68,76,0.5)]",
    outline:
      "border border-slate-300/70 text-current hover:bg-white/10 hover:border-current",
    slate:
      "bg-slate-300 text-slate-900 hover:bg-slate-500 hover:text-ivory shadow-[0_1px_30px_-12px_rgba(58,68,76,0.5)]",
  };

  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} pelo WhatsApp`}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-0.5 ${sizing} ${variants[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-[1.15em] w-[1.15em] shrink-0" />
      <span>{label}</span>
    </a>
  );
}
