/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO CENTRAL DO SITE
 *  Edite o conteúdo do site aqui — sem precisar mexer no JSX dos componentes.
 *
 *  Itens marcados com  // [CONFIRMAR]  são placeholders: troque pelos dados
 *  reais da cliente antes de publicar.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  // —— Identidade ————————————————————————————————————————————————
  name: "Dra. Andrea Ballejo",
  shortName: "Andrea Ballejo",
  role: "Cirurgiã-Dentista",
  cro: "PR-CD-40803", // [CONFIRMAR] número de registro no Conselho
  tagline: "Um sorriso muda tudo.",
  description:
    "Odontologia com atendimento humanizado em Maringá – PR. Estética, prevenção e cuidado em um ambiente acolhedor, no ritmo de cada paciente.",

  // URL canônica usada no SEO / Open Graph
  url: "https://www.draandreaballejo.com.br", // [CONFIRMAR] domínio final

  // —— Localização ———————————————————————————————————————————————
  location: {
    city: "Maringá",
    state: "PR",
    country: "Brasil",
    region: "Maringá – PR",
  },

  // —— Redes sociais —————————————————————————————————————————————
  instagram: {
    handle: "@dra.andreaballejo",
    url: "https://instagram.com/dra.andreaballejo",
  },

  // —— WhatsApp (ação principal de agendamento) ——————————————————
  // Número no formato internacional, somente dígitos: 55 + DDD + número.
  whatsapp: {
    number: "5521998460940", // 55 + DDD 21 + número
    displayNumber: "(21) 99846-0940",
    message: "Olá! Gostaria de agendar uma consulta.",
  },

  // —— Endereço & mapa ———————————————————————————————————————————
  address: {
    line1: "Av. Curitiba, 226 — Zona 4",
    line2: "Maringá – PR",
    cep: "87014-130",
    // String de busca usada no Google Maps embutido.
    mapsQuery: "Av. Curitiba, 226 - Zona 4, Maringá - PR, 87014-130",
    // [OPCIONAL — RECOMENDADO] Para um mapa garantido, abra o Google Maps no
    // endereço real → Compartilhar → "Incorporar um mapa" → copie o valor do
    // atributo src (começa com https://www.google.com/maps/embed?pb=...) e
    // cole aqui. Se preenchido, ele tem prioridade sobre a busca acima.
    mapsEmbedSrc: "",
  },

  // —— Horário de atendimento ————————————————————————————————————
  hours: [
    { day: "Segunda à sexta", time: "09h – 18h" }, // [CONFIRMAR]
    { day: "Sábado", time: "09h – 12h" }, // [CONFIRMAR]
    { day: "Domingo", time: "Fechado" },
  ],

  // —— Navegação (âncoras da página) —————————————————————————————
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Sobre", href: "#sobre" },
    { label: "Tratamentos", href: "#tratamentos" },
    { label: "Contato", href: "#contato" },
  ],

  // —— Tratamentos / serviços ————————————————————————————————————
  // [CONFIRMAR] lista final de serviços com a cliente.
  services: [
    {
      title: "Clareamento dental",
      description: "Conquiste dentes mais brancos com segurança.",
    },
    {
      title: "Limpeza e profilaxia",
      description:
        "Uma boa escovação é a base de um sorriso saudável e equilibrado.",
    },
    {
      title: "Restaurações em resina",
      description: "Devolva forma e função aos dentes com resultado natural.",
    },
    {
      title: "Facetas e lentes de contato dental",
      description: "Harmonia e brilho para o seu sorriso, com naturalidade.",
    },
    {
      title: "Tratamento de canal",
      description: "Endodontia cuidadosa para aliviar a dor e preservar o dente.",
    },
    {
      title: "Avaliação e check-up",
      description: "Um diagnóstico atento é o primeiro passo do cuidado.",
    },
    {
      title: "Harmonização facial",
      description: "Procedimentos estéticos não cirúrgicos que equilibram os traços do rosto, realçando a beleza natural e suavizando sinais do envelhecimento.",
    },
  ],

  // —— Diferenciais ———————————————————————————————————————————————
  differentials: [
    {
      icon: "heart",
      title: "Atendimento humanizado",
      description:
        "Escuta, acolhimento e um plano de tratamento pensado para você.",
    },
    {
      icon: "sparkle",
      title: "Tecnologia moderna",
      description:
        "Equipamentos atuais para diagnósticos precisos e mais conforto.",
    },
    {
      icon: "leaf",
      title: "Ambiente acolhedor",
      description:
        "Um espaço calmo e tranquilo, do primeiro contato ao pós-consulta.",
    },
    {
      icon: "clock",
      title: "Agenda flexível",
      description: "Horários que se adaptam à sua rotina, sem correria.",
    },
  ],
} as const;

export type ServiceItem = (typeof siteConfig.services)[number];
export type DifferentialItem = (typeof siteConfig.differentials)[number];

/** Link de agendamento via WhatsApp (deep link com mensagem pré-preenchida). */
export function whatsappUrl(message: string = siteConfig.whatsapp.message): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    message,
  )}`;
}

/** URL do Google Maps embutido a partir da string de busca configurada.
 *  Usa o host maps.google.com (frameável, sem necessidade de API key).
 *  Para máxima precisão, troque pelo iframe "Incorporar um mapa" do Google. */
export function mapsEmbedUrl(): string {
  if (siteConfig.address.mapsEmbedSrc) return siteConfig.address.mapsEmbedSrc;
  const q = encodeURIComponent(siteConfig.address.mapsQuery);
  return `https://maps.google.com/maps?q=${q}&z=14&hl=pt-BR&output=embed`;
}

/** Link externo para abrir a localização no Google Maps (nova aba). */
export function mapsLinkUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.address.mapsQuery,
  )}`;
}
