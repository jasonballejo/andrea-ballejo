# Dra. Andrea Ballejo — Site Institucional

Site one-page institucional para a consultória **Dra. Andrea Ballejo — Cirurgiã-Dentista** (Maringá – PR).
Estética editorial, calma e _spa-like_. Construído para ser estático e publicado na Vercel.

## Stack

- **Next.js (App Router) + TypeScript**
- **Tailwind CSS v4** (tokens de design via `@theme` em `app/globals.css`)
- **Fontes** via `next/font/google` — Cormorant Garamond (serifada), Manrope (sans), Ephesis (script)
- Sem backend. Página única com rolagem suave e navegação por âncoras.

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
```

Outros comandos:

```bash
npm run build    # build de produção
npm run start    # serve o build de produção
```

---

## ✏️ Como editar o conteúdo

**Quase tudo é editado em um único arquivo:** [`lib/site-config.ts`](lib/site-config.ts).
Não é preciso mexer no JSX dos componentes. Procure pelas marcações `// [CONFIRMAR]`
para encontrar os dados que precisam ser trocados pelos reais.

### Número do WhatsApp (ação principal)

Em `lib/site-config.ts`, no objeto `whatsapp`:

```ts
whatsapp: {
  number: "5544999999999",        // formato internacional, só dígitos: 55 + DDD + número
  displayNumber: "(44) 99999-9999", // como aparece na tela
  message: "Olá! Gostaria de agendar uma consulta.",
}
```

O link gerado é um _deep link_ no formato
`https://wa.me/55XXXXXXXXXXX?text=...` e é usado por **todos** os botões de
agendamento do site (helper `whatsappUrl()`).

### Lista de tratamentos

Edite o array `services` (título + descrição de uma linha). Adicionar/remover
itens ajusta o grid automaticamente:

```ts
services: [
  { title: "Clareamento dental", description: "Conquiste dentes mais brancos com segurança." },
  // ...
]
```

### Diferenciais, horários, endereço, redes

Também em `lib/site-config.ts`: `differentials`, `hours`, `address`, `instagram`.
Os ícones dos diferenciais vêm do mapa em `components/icons.tsx` (`heart`,
`sparkle`, `leaf`, `clock`).

### Bio da "Sobre"

O texto da seção Sobre está em [`components/About.tsx`](components/About.tsx)
(3 parágrafos marcados como placeholder). Substitua pelo texto real da cliente.

---

## 🖼️ Como trocar as imagens

As fotos ficam em [`public/images/`](public/images). Para trocar, **substitua os
arquivos mantendo os mesmos nomes** (ou ajuste o `src` no componente indicado):

| Arquivo                      | Onde aparece            | Proporção sugerida | Componente            |
| ---------------------------- | ----------------------- | ------------------ | --------------------- |
| `hero.jpg`                   | Fundo do topo (hero)    | paisagem ~16:9     | `components/Hero.tsx` |
| `about-portrait.jpg`         | Seção Sobre             | retrato 4:5        | `components/About.tsx` |
| `detail-brush.jpg`           | Detalhe sobreposto      | retrato 3:4        | `components/About.tsx` |
| `cta-portrait.jpg`           | CTA final               | paisagem ~16:11    | `components/ClosingCTA.tsx` |
| `og-image.jpg`               | Compartilhamento (SEO)  | 1200×630           | `app/layout.tsx`      |

> As imagens atuais são **placeholders**. O fundo do hero (`hero.jpg`) é uma
> ilustração de escova gerada como placeholder — para usar a foto real, basta
> **substituir o arquivo `public/images/hero.jpg`** pela imagem da cliente
> (mesmo nome, formato paisagem; assim o site usa automaticamente). As demais
> são do Unsplash. Revise o texto `alt` (em pt-BR) de cada imagem no respectivo
> componente para manter a acessibilidade. (O retrato original está salvo em
> `public/images/hero-portrait-girl.jpg`, caso queira reutilizá-lo.)

Sobreposição de degradê slate: o efeito de "texto sobre foto" é feito com camadas
de gradiente nos componentes `Hero.tsx` e `ClosingCTA.tsx` — ajuste as opacidades
ali se a nova foto for muito clara ou escura.

---

## 🗺️ Mapa do Google

Por padrão o mapa usa uma busca pelo endereço (`address.mapsQuery`). Para um mapa
**garantido e preciso**:

1. Abra o Google Maps no endereço real → **Compartilhar** → **Incorporar um mapa**.
2. Copie o valor do atributo `src` (começa com `https://www.google.com/maps/embed?pb=...`).
3. Cole em `address.mapsEmbedSrc` no `lib/site-config.ts`.

Quando preenchido, ele tem prioridade. Há também um link "Abrir no Google Maps"
como alternativa.

---

## 🎨 Design tokens

Cores e fontes são tokens Tailwind definidos em
[`app/globals.css`](app/globals.css) (`@theme`):

```
slate-900  #3A444C   slate-300  #A7B3BB   cream  #E7DFD2
slate-700  #59666F   slate-100  #D8DEE2   ivory  #F6F3ED
slate-500  #7E8E99
```

Use como utilitários: `bg-slate-500`, `text-cream`, `border-slate-300`,
`font-serif`, `font-sans`, `font-script`.

---

## ♿ Acessibilidade & performance

- `lang="pt-BR"`, landmarks semânticos, foco visível, contraste AA para texto claro sobre slate.
- Suporte a `prefers-reduced-motion` (desliga animações e rolagem suave).
- `next/image` com lazy loading e AVIF/WebP; fontes com `display: swap`.
- SEO: `<title>`, meta description, Open Graph, Twitter Card e JSON-LD (`Dentist`).

---

## 🚀 Deploy na Vercel

1. Suba o projeto para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
3. A Vercel detecta o Next.js automaticamente — basta clicar em **Deploy**
   (sem variáveis de ambiente; não há backend).
4. Depois, configure o domínio próprio em **Settings → Domains** e atualize
   `siteConfig.url` em `lib/site-config.ts` para o domínio final (usado no SEO/OG).

Deploy por CLI (alternativa):

```bash
npm i -g vercel
vercel        # preview
vercel --prod # produção
```

---

## ✅ Checklist antes de publicar

- [x] Número do WhatsApp real (`whatsapp.number` / `displayNumber`)
- [x] Endereço, CEP e mapa (`address.*`)
- [ ] Horários de atendimento (`hours`)
- [ ] CRO real (`cro`)
- [ ] Texto da bio (`components/About.tsx`)
- [ ] Lista final de tratamentos (`services`)
- [ ] Fotos reais em `public/images/` + textos `alt`
- [ ] Domínio final em `siteConfig.url`
