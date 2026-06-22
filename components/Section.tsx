import type { ReactNode } from "react";

type Background = "ivory" | "slate100" | "slate500" | "slate900";

const backgrounds: Record<Background, string> = {
  ivory: "bg-ivory text-slate-900",
  slate100: "bg-slate-100 text-slate-900",
  slate500: "bg-slate-500 text-ivory",
  slate900: "bg-slate-900 text-ivory",
};

type SectionProps = {
  id?: string;
  bg?: Background;
  children: ReactNode;
  className?: string;
  /** Classe extra para o container interno (largura/alinhamento). */
  containerClassName?: string;
  /** Espaçamento vertical reduzido quando necessário. */
  compact?: boolean;
  as?: "section" | "footer";
};

/**
 * Wrapper padrão de seção: controla fundo, ritmo vertical e container.
 * Mantém a alternância ivory / slate-100 / slate-500 do design system.
 */
export default function Section({
  id,
  bg = "ivory",
  children,
  className = "",
  containerClassName = "",
  compact = false,
  as: Tag = "section",
}: SectionProps) {
  const padding = compact
    ? "py-16 md:py-20"
    : "py-24 md:py-32 lg:py-40";

  return (
    <Tag
      className={`relative ${backgrounds[bg]} ${padding} ${className}`}
    >
      <div
        id={id}
        className={`mx-auto w-full max-w-6xl px-6 md:px-10 scroll-mt-24 ${containerClassName}`}
      >
        {children}
      </div>
    </Tag>
  );
}
