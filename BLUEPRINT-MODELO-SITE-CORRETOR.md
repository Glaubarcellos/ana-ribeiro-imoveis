# Blueprint Definitivo — Modelo de Site para Corretor & Imobiliária

> **Versão:** 1.0 · **Referência visual:** Ana Ribeiro Imóveis (Habitese)  
> **Uso:** Manual reutilizável para recriar este exato modelo de site imobiliário (editorial claro, responsivo, rápido, com tour em vídeo e SEO completo) para qualquer novo corretor ou imobiliária usando **Claude Code**, **Antigravity** ou **Cursor**.

---

## Sumário

1. [Como usar este arquivo (para o Marcos em 3 passos simples)](#1-como-usar-este-arquivo-para-o-marcos-em-3-passos-simples)
2. [Design System Completo (Tokens Exatos)](#2-design-system-completo-tokens-exatos)
3. [Anatomia Completa de Todas as Páginas e Componentes](#3-anatomia-completa-de-todas-as-páginas-e-componentes)
4. [Estrutura de Pastas e Arquitetura (Zero-Build HTML/CSS/JS ou Astro)](#4-estrutura-de-pastas-e-arquitetura-zero-build-htmlcssjs-ou-astro)
5. [Esquema Completo de Dados (`js/cliente-config.js`)](#5-esquema-completo-de-dados-jscliente-configjs)
6. [Padrão de Mídia, SEO e Compliance](#6-padrão-de-mídia-seo-e-compliance)
7. [Prompt Mestre pronto para copiar e colar no Claude Code](#7-prompt-mestre-pronto-para-copiar-e-colar-no-claude-code)

---

## 1. Como usar este arquivo (para o Marcos em 3 passos simples)

Este documento é a **planta baixa oficial** do nosso site-modelo de imobiliária. Você pode usá-lo de duas formas:
- **Jeito mais rápido (clonar a pasta pronta):** copie a pasta `modelo-site-corretor/`, substitua as fotos/vídeos em `assets/` e edite **apenas** `js/cliente-config.js`.
- **Jeito com IA (gerar do zero ou customizar no Claude Code / Antigravity / Cursor):** siga os 3 passos abaixo.

### Passo 1 — Separe os dados e arquivos da nova cliente
Crie uma pasta para o novo cliente (ex.: `site-imobiliaria-silva/`) e coloque dentro de `assets/`:
- Fotos dos imóveis (em `.jpg`, nomes minúsculos sem acento nem espaço, ex.: `casa-1-fachada.jpg`);
- Vídeos de tour e/ou apresentadora (em `.mp4`, até 8 MB cada);
- Tenha em mãos: **Nome da Imobiliária**, **CRECI**, **Cidade/Região**, **Bairros de atuação**, **WhatsApp**, **Instagram/E-mail**, **Domínio** e a lista dos imóveis (título, preço, condomínio, IPTU, m², quartos, suítes, vagas, diferenciais).

### Passo 2 — Cole este `.md` + o Prompt Mestre no Claude Code
1. Abra o **Claude Code** (ou Antigravity / Cursor) dentro da pasta do novo cliente.
2. Anexe ou referencie este arquivo `BLUEPRINT-MODELO-SITE-CORRETOR.md`.
3. Copie o **Prompt Mestre da Seção 7**, preencha apenas os campos entre colchetes `[PREENCHER: ...]` e envie.
4. A IA vai gerar todos os arquivos (`index.html`, `styles.css`, `js/cliente-config.js`, `js/app.js`, `robots.txt`, `sitemap.xml`, `.nojekyll`), rodar a checagem `node --check` e verificar se todas as fotos e vídeos batem exatamente com os nomes no disco.

### Passo 3 — Confira no navegador e publique de graça (R$ 0/mês)
1. **Conferência local:** abra `index.html` no navegador (ou rode `npx serve .` / `python -m http.server 8080`) e teste no celular e no computador: busca da Home, abertura da página do imóvel, troca de Fotos/Tour em vídeo/Apresentadora, simulador de financiamento e botão de WhatsApp.
2. **Publicação gratuita em 2 minutos:**
   - **Cloudflare Pages (recomendado para produção):** acesse `dash.cloudflare.com` → **Workers & Pages** → **Create** → **Pages** → conecte o repositório Git (ou arraste a pasta via *Direct Upload*). **Build command:** vazio (Zero-Build) ou `npm run build` (se Astro). **Output directory:** `/` (ou `dist`). Domínio personalizado com HTTPS automático e banda ilimitada grátis.
   - **GitHub Pages (ótimo para demonstrações rápidas):** suba a pasta em um repositório GitHub com o arquivo `.nojekyll` na raiz → **Settings → Pages → Branch `main` / `/ (root)` → Save**. Em ~60 segundos o link estará no ar.

---

## 2. Design System Completo (Tokens Exatos)

### 2.1 Regra Visual de Ouro
- **Site real em tela cheia, nunca protótipo:** ZERO barra escura de demonstração, ZERO moldura de navegador falso, ZERO tour guiado flutuante. Quem abre o link vê imediatamente o site oficial da corretora/imobiliária.
- **Estética editorial imobiliária de alto padrão:** fundo off-white quente (`#f7f6f2`), superfícies brancas limpas (`#ffffff`), azul-marinho arquitetônico (`#132238`) para confiança e terracota queimado (`#c85a17`) como acento quente para busca e chamadas de destaque.

### 2.2 Tipografia (Google Fonts)
Incluir no `<head>` de `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

| Papel | Família | Pesos | Uso |
| :--- | :--- | :--- | :--- |
| **Display / Títulos** | `"Bricolage Grotesque"` | `500, 600, 700, 800` | H1–H3, monograma (`AR`), preços em destaque, números de KPI (`letter-spacing: -0.02em`, `text-wrap: balance`) |
| **UI / Corpo** | `"Figtree"` | `400, 500, 600, 700` | Menu, parágrafos, cards, formulários, botões, filtros (`16px`, `line-height: 1.55`) |
| **Técnico / Dados** | `"JetBrains Mono"` | `400, 500, 600` | CRECI, código do imóvel, área em `m²`, badges técnicos, tags de vídeo (`font-variant-numeric: tabular-nums`) |

### 2.3 Paleta de Cores & Tokens CSS (`:root`)
Declare exatamente estes tokens em `styles.css`. Se o cliente definir `SITE_CONFIG.agency.theme`, o `app.js` sobrescreve dinamicamente `--primary`, `--accent`, `--accent-hover`, `--bg` e `--surface` em `document.documentElement.style`.

```css
:root {
  /* Paleta Principal */
  --bg: #f7f6f2;                      /* Fundo off-white quente editorial */
  --surface: #ffffff;                 /* Cards, header, inputs, barra de busca */
  --surface-soft: #efede6;            /* Fichas técnicas, toggle inativo, badges neutros */
  --surface-tint: #f3f1ea;            /* Faixas sutis e hover de botões neutros */
  --primary: #132238;                 /* Azul-marinho profundo: marca, títulos, rodapé */
  --primary-soft: #1d3252;            /* Hover de botões azul-marinho */
  --accent: #c85a17;                  /* Terracota queimado: botão Buscar, badges, ativo */
  --accent-hover: #a94910;            /* Hover terracota */
  --accent-bg: rgba(200, 90, 23, 0.10);

  /* Conversão & WhatsApp */
  --wa: #15803d;                      /* Botão principal WhatsApp */
  --wa-hover: #16a34a;                /* Hover WhatsApp */
  --wa-bg: rgba(21, 128, 61, 0.10);

  /* Tipografia & Ink */
  --ink: #132238;                     /* Títulos e texto principal */
  --ink-body: #334155;                /* Parágrafos e descrições */
  --muted: #5f6b7a;                   /* Metadados, breadcrumbs, rótulos */
  --faint: #8b95a3;                   /* Placeholders e notas discretas */

  /* Bordas & Overlays */
  --border: rgba(19, 34, 56, 0.09);
  --border-strong: rgba(19, 34, 56, 0.18);
  --hero-gradient: linear-gradient(
    100deg,
    rgba(19, 34, 56, 0.90) 0%,
    rgba(19, 34, 56, 0.64) 48%,
    rgba(19, 34, 56, 0.18) 100%
  );
  --glass-dark: rgba(10, 14, 22, 0.68);

  /* Tipografia */
  --font-display: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
  --font-body: "Figtree", "Segoe UI", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Bordas Arredondadas */
  --r-sm: 10px;                       /* Inputs, botões compactos, thumbs */
  --r-md: 14px;                       /* Cards de imóvel, busca flutuante, aside */
  --r-lg: 20px;                       /* Palco de mídia, cards de vídeo, seções */
  --r-xl: 24px;                       /* Modais, blocos de destaque, banners */
  --r-pill: 999px;                    /* Pílula WhatsApp, chips de filtro */

  /* Sombras Suaves */
  --shadow-sm: 0 2px 10px rgba(19, 34, 56, 0.05);
  --shadow-md: 0 12px 32px rgba(19, 34, 56, 0.08);
  --shadow-lg: 0 22px 54px rgba(19, 34, 56, 0.16);

  /* Layout & Movimento */
  --container: 1200px;
  --header-h: 72px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 2.4 Espaçamento, Container, Grid e Breakpoints Responsivos
- **Ritmo de espaçamento:** múltiplos de `4px` (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `72px`), com respiro vertical de `56px–72px` entre seções no desktop e `36px–48px` no mobile.
- **Raios de borda:** componentes internos `10px–12px`, cards/busca/aside `14px–16px`, palco de mídia e blocos principais `20px–24px`, pílulas e chips `999px`.
- **Container central:** `max-width: 1200px; margin: 0 auto; padding-inline: clamp(16px, 3vw, 32px);`
- **Breakpoints oficiais:**
  - **Desktop (`> 1024px`):** grid de imóveis em **3 colunas**, grid de bairros em **4 colunas**, página do imóvel em **2 colunas** (`minmax(0, 1fr) 360px`) com card lateral `position: sticky; top: calc(var(--header-h) + 20px)`.
  - **Tablet (`<= 1024px`):** grid de imóveis em **2 colunas**, grid de bairros em **2 colunas**, vitrine de vídeos em **2 colunas**, página do imóvel empilha em **1 coluna** (com preço/CTA acessíveis logo abaixo do palco de mídia).
  - **Mobile (`<= 768px`):** navegação desktop e pílula de telefone entram no **menu mobile (hambúrguer)**, barra de busca do Hero empilha verticalmente, miniaturas da galeria viram faixa com scroll horizontal (`overflow-x: auto; scroll-snap-type: x mandatory`).
  - **Mobile compacto (`<= 480px`):** grid de imóveis e bairros em **1 coluna**, grade de ficha técnica em **2 colunas**, títulos escalados via `clamp()`, toque mínimo de `44px` em todos os botões.
- **Acessibilidade obrigatória:** `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }`, suporte a `@media (prefers-reduced-motion: reduce)` desligando animações e `font-variant-numeric: tabular-nums` em todos os preços e medidas.

---

## 3. Anatomia Completa de Todas as Páginas e Componentes

O roteamento implementa **8 rotas** via hash (`#/`, `#/comprar`, `#/alugar`, `#/favoritos`, `#/bairros`, `#/bairros/<slug>`, `#/imovel/<slug>`, `#/sobre`) no modo Zero-Build — permitindo abrir direto de arquivo estático, GitHub Pages ou Cloudflare Pages sem servidor — e pode ser convertido 1:1 para URLs limpas no Astro (Seção 4.2).

### 3.1 Header Sticky (Todas as Páginas)
- **Altura:** `72px`, `position: sticky; top: 0; z-index: 50`, fundo `rgba(255, 255, 255, 0.94)` com `backdrop-filter: blur(12px)` e `border-bottom: 1px solid var(--border)`.
- **Esquerda (Marca clicável → `#/`):**
  - Monograma quadrado arredondado (`38px × 38px`, `border-radius: 10px`, fundo `#132238`, texto branco `Bricolage Grotesque 800`) com as iniciais (`AR`);
  - Bloco de texto: Nome (`Ana Ribeiro Imóveis`, `15.5px`, `700`, `#132238`) + sublinha (`CRECI-RJ 00000-F`, `11px`, `JetBrains Mono`, `#5c6676`).
- **Centro (Navegação):** links limpos `Comprar` (`#/comprar`), `Alugar` (`#/alugar`), `Bairros` (`#/bairros`), `Sobre` (`#/sobre`). Link ativo recebe cor `#c85a17` e indicador sutil inferior.
- **Direita:**
  - Botão contador de **Favoritos** (`#header-fav-btn`, ícone `♡` + contador ao vivo, navega para `#/favoritos`);
  - Botão pílula branco com borda `1.5px solid var(--border-strong)`, ícone WhatsApp verde (`#15803d`) e telefone `(21) 90000-0000` (abre modal de contato/WhatsApp);
  - Botão hambúrguer (`aria-expanded`, `aria-controls`) visível em `<= 768px`, abrindo menu gaveta limpo com todos os links (`Comprar`, `Alugar`, `Bairros`, `Sobre`, `Favoritos`) + botão WhatsApp.

### 3.2 Home (`#/`)
1. **Hero Full-Bleed Cinematográfico:**
   - Altura mínima `clamp(420px, 56vh, 540px)`, imagem arquitetônica em tela inteira (`object-fit: cover`, `fetchpriority="high"`) com `--hero-gradient` por cima;
   - **Eyebrow:** `RIO DE JANEIRO · ZONA NORTE` (`11.5px`, uppercase, `letter-spacing: 0.14em`, cor `#f0c9a8`);
   - **Headline H1:** `Seu próximo endereço na Tijuca e arredores` (`clamp(2rem, 4.4vw, 3.25rem)`, `Bricolage Grotesque 800`, branco, `max-width: 18ch`);
   - **Subtítulo:** `Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.` (`1.05rem`, `#dbe2ec`, `max-width: 44ch`);
   - **Barra de Busca Branca Arredondada** (`background: #fff`, `border-radius: 16px`, `padding: 8px`, `max-width: 640px`, `--shadow-lg`):
     - Toggle segmentado (`Comprar` / `Alugar`) com fundo `--surface-soft` e aba ativa branca com sombra;
     - Input de busca com ícone lupa (`placeholder="Bairro ou tipo de imóvel"`);
     - Botão terracota `#c85a17` (`hover: #a94910`) escrito **`Buscar`** — ao enviar, aplica o filtro e navega para `#/comprar` ou `#/alugar` com o termo preenchido (ou filtra a vitrine).
2. **Seção `Imóveis em destaque`:**
   - Cabeçalho com título H2 + contador à direita (`6 imóveis`, atualizado ao vivo) + chips de filtro rápido por tipo (`Todos`, `Casa`, `Apartamento`, `Loteamento`, `Studio`);
   - **Grid 3 colunas** com **6 cards** clicáveis (levam para `#/imovel/<slug>`):
     - Foto `aspect-ratio: 4/3` com zoom suave `scale(1.04)` no hover;
     - Badge superior esquerdo terracota (`Novo` ou `Lançamento` quando existir `property.badge`);
     - Botão superior direito de favoritar (`♡` / `♥`, persistido em `localStorage` sob chave `ana_ribeiro_favoritos_v1`, sincronizado com o contador `#header-fav-btn`);
     - Selo inferior esquerdo escuro translúcido (`--glass-dark` + `backdrop-filter: blur(6px)`): `▶ Tour em vídeo`;
     - Corpo do card: preço em destaque (`Bricolage Grotesque 800`, `#132238`), título (clamp 2 linhas), linha de localização + ficha resumida (`Tijuca · 240 m² · 3 quartos · 2 vagas`).
3. **Vitrine de Vídeos Reais (`Conheça os imóveis em vídeo antes de visitar`):**
   - Grid de **3 cards de vídeo** com players HTML5 reais `<video controls playsinline preload="metadata" poster="...">`:
     1. **Tour da Casa** (`assets/casa-tour-flow.mp4`);
     2. **Time-lapse do Loteamento** (`assets/loteamento-flow.mp4`);
     3. **Apresentadora em PT-BR (com áudio)** (`assets/apresentadora-habitese-flow.mp4`);
   - Cada card tem badge técnico (`Tour 16:9`, `Time-lapse`, `Áudio PT-BR`), título, descrição curta e link direto para o imóvel correspondente.
4. **Grid Programático de Bairros (`Bairros onde atuamos`):**
   - 4 cards (`Tijuca`, `Grajaú`, `Vila Isabel`, `Maracanã`) com foto de capa + degradê suave, nome do bairro, quantidade de imóveis, preço médio do `m²` (`JetBrains Mono`) e tagline. Clicar abre `#/bairros/<slug>`.
5. **Bloco Sobre / Confiança da Corretora:**
   - Layout 2 colunas: foto editorial da corretora/apresentadora (`assets/avatar-apresentadora.jpg`) com borda arredondada `20px` + texto de posicionamento + grade de **4 estatísticas** (`100% Imóveis com vídeo tour`, `12 anos na região`, `48h média para visita`, `4,9 ★ avaliação`) + 2 botões: **Falar no WhatsApp** (verde) e **Ver vídeo de apresentação** (secundário).
6. **Rodapé Institucional:**
   - Fundo `#132238`, texto `#cbd5e1`, títulos brancos;
   - 4 colunas: **Marca & CRECI**, **Navegação**, **Bairros**, **Atendimento** (endereço, horário, WhatsApp, e-mail, Instagram);
   - Barra inferior com copyright + nota discreta quando em modo demonstração (*"Site modelo funcional em modo demonstração · dados de exemplo"*).

### 3.3 Página Completa do Imóvel (`#/imovel/<slug>`)
1. **Breadcrumb clicável:** `Imóveis › Rio de Janeiro › Tijuca` (clicar em `Imóveis` vai para `#/comprar` ou `#/alugar`; clicar no bairro vai para `#/bairros/<neighborhoodSlug>`).
2. **Palco Principal de Mídia (`border-radius: 20px`, largura total do container):**
   - **Barra alternadora limpa** no topo/base do palco:
     - `Fotos (6)` (ativo por padrão)
     - `Tour em vídeo`
     - `Apresentadora (áudio)` *(e quaisquer outros vídeos declarados em `property.videos`)*
   - **Modo Fotos:**
     - Foto principal `aspect-ratio: 16/9` (`3/2` em telas `< 480px`), legenda discreta no canto inferior esquerdo, contador `1 de 6` no canto inferior direito e botão **Ampliar** (abre **Lightbox tela cheia** com setas, clique fora e atalhos de teclado `Esc`, `ArrowLeft`, `ArrowRight`);
     - **Faixa horizontal de miniaturas clicáveis** logo abaixo (`6 colunas` no desktop, scroll horizontal no mobile), miniatura ativa destacada com anel `2px solid #132238`.
   - **Modo Vídeo:**
     - Player `<video controls playsinline preload="metadata">` tocando o `.mp4` real do item escolhido; quando `hasAudio: true`, garante `muted = false` após clique do usuário e exibe selo `Com áudio PT-BR`.
3. **Layout de 2 Colunas abaixo do palco (`minmax(0, 1fr) 360px`, gap `32px`):**
   - **Coluna Esquerda (Conteúdo Técnico):**
     - Cabeçalho: badge de destaque + código do imóvel (`JetBrains Mono`, ex.: `AR-101`), H1 com título, linha de localização com pino;
     - **Grade de Ficha Técnica** (blocos com fundo `--surface-soft`, `border-radius: 12px`): Área (`m²`), Quartos, Suítes, Banheiros, Vagas, Condomínio e IPTU;
     - **Sobre o imóvel:** parágrafos descritivos claros;
     - **Diferenciais:** lista em 2 colunas com ícone check circular verde;
     - **Pontos próximos (`nearby`):** chips limpos (ex.: `Metrô Saens Peña — 300 m`, `Parque da Tijuca — 8 min`);
     - **Simulador de Financiamento Interativo:** inputs/sliders para **Entrada (%)** (padrão `20%`), **Prazo (anos)** (padrão `30 anos`) e **Taxa anual (%)** (padrão `10,5% a.a.`), exibindo em tempo real valor financiado e **parcela mensal estimada** pela tabela Price:
       $$P = V_f \cdot \frac{i \cdot (1+i)^n}{(1+i)^n - 1}$$
       com aviso discreto de que é uma simulação estimativa.
   - **Coluna Direita (Card Sticky de Conversão):**
     - `position: sticky; top: 92px; background: #fff; border: 1px solid var(--border); border-radius: 16px; padding: 24px; box-shadow: var(--shadow-md)`;
     - Rótulo de transação (`VENDA` ou `ALUGUEL` em `#c85a17`), **Preço em destaque** (`Bricolage Grotesque 800`, `2rem`), linha `Condomínio R$ X · IPTU R$ Y`;
     - **CTA Principal Verde (`#15803d`):** `Agendar visita pelo WhatsApp` (abre modal com mensagem pré-preenchida citando título + código do imóvel + link real `https://wa.me/<whatsappNumber>?text=...`);
     - **Formulário rápido (`Receber ficha e vídeo no WhatsApp`):** campos Nome, WhatsApp e Melhor horário (`Manhã`, `Tarde`, `Fim de semana`), validação leve, feedback visual inline + toast;
     - **Botão secundário:** `Copiar link do imóvel` (usa `navigator.clipboard.writeText` com fallback e toast);
     - **Mini-card da Corretora:** avatar/iniciais, nome, CRECI e botão rápido para assistir ao vídeo da apresentadora.
4. **Imóveis Similares na Região:** 3 cards clicáveis filtrados por bairro/transação (excluindo o imóvel atual).

### 3.4 Páginas de Listagem (`#/comprar`, `#/alugar`) e Favoritos (`#/favoritos`)
- **`#/comprar` e `#/alugar`:**
  - Cabeçalho dinâmico (`Imóveis à venda` / `Imóveis para alugar`) com contador de resultados;
  - **Barra de filtros ao vivo:** busca textual, transação (`Comprar`/`Alugar`), bairro, tipo (`Casa`, `Apartamento`, `Loteamento`, `Studio`), preço máximo, mínimo de quartos e ordenação (`Destaques`, `Menor preço`, `Maior preço`, `Maior área`);
  - Grid de cards idêntico ao da Home + estado vazio amigável com botão `Limpar filtros`.
- **`#/favoritos`:**
  - Acessada pelo botão contador `#header-fav-btn` no Header ou pelo link `Favoritos` no menu mobile;
  - Renderiza os imóveis salvos pelo visitante em `localStorage` (`ana_ribeiro_favoritos_v1`), com atalho para comparar/abrir cada ficha ou explorar o catálogo caso a lista esteja vazia.

### 3.5 Páginas Programáticas de Bairros (`#/bairros` e `#/bairros/<slug>`)
- **`#/bairros`:** índice com todos os bairros de `SITE_CONFIG.neighborhoods` em cards ricos.
- **`#/bairros/<slug>`:** página focada em SEO local contendo:
  - Breadcrumb (`Início › Bairros › Tijuca`), foto de capa, título H1 (`Imóveis na Tijuca, Rio de Janeiro`), tagline, texto editorial completo sobre o bairro, KPI de preço médio do `m²`, lista de destaques locais (`highlights`) e o grid de imóveis filtrados por `neighborhoodSlug`.

### 3.6 Página Sobre (`#/sobre`)
- História e posicionamento da imobiliária, player real do vídeo institucional/apresentadora (`agency.presenterVideo`), 3–4 diferenciais do método com vídeo tour, dados oficiais de atendimento (CRECI, endereço, horário) e **formulário de captação de imóveis** (*"Quer anunciar seu imóvel com tour em vídeo?"*).

---

## 4. Estrutura de Pastas e Arquitetura (Zero-Build HTML/CSS/JS ou Astro)

### 4.1 Arquitetura Padrão Zero-Build (Pronta para GitHub Pages / Cloudflare Pages)
Não exige `npm install`, bundler ou servidor. Basta editar `js/cliente-config.js` e trocar os arquivos de `assets/`.

```text
modelo-site-corretor/
├── index.html                        # Casca HTML5 semântica, Google Fonts, OG tags e scripts
├── styles.css                        # Design system completo (tokens, layout, responsivo, lightbox)
├── robots.txt                        # Diretivas de indexação + URL do sitemap
├── sitemap.xml                       # Mapa de URLs para o Google Search Console
├── .nojekyll                         # Obrigatório no GitHub Pages para servir arquivos estáticos direto
├── BLUEPRINT-MODELO-SITE-CORRETOR.md # Este manual reutilizável
├── js/
│   ├── cliente-config.js             # ÚNICO arquivo de dados/marca/imóveis a editar por cliente
│   └── app.js                        # Roteador SPA (#/), renderização, filtros, simulador, JSON-LD
└── assets/                           # SEMPRE nomes em minúsculas, sem espaços nem acentos (Linux!)
    ├── casa-tour-flow.mp4            # Vídeo 16:9 tour principal (< 8 MB)
    ├── loteamento-flow.mp4           # Vídeo 16:9 time-lapse loteamento (< 8 MB)
    ├── apresentadora-habitese-flow.mp4 # Vídeo 16:9 apresentadora com áudio PT-BR (< 8 MB)
    ├── tour-fotos-kenburns.mp4       # Vídeo 16:9 econômico a partir das fotos (< 8 MB)
    ├── habitese-explicativo.mp4      # Vídeo explicativo/institucional com áudio (< 8 MB)
    ├── casa-1-fachada.jpg            # Foto principal / Hero
    ├── casa-2-living.jpg
    ├── loteamento-1-terreno.jpg
    ├── loteamento-2-obra.jpg
    ├── loteamento-3-pronto.jpg
    ├── avatar-apresentadora.jpg
    ├── foto-cozinha.jpg
    ├── foto-quarto.jpg
    ├── foto-banheiro.jpg
    ├── foto-varanda.jpg
    ├── tour-wide-poster.jpg          # Poster dos vídeos (16:9)
    ├── loteamento-poster.jpg
    ├── apresentadora-poster.jpg
    ├── thumb-fachada.jpg             # Miniaturas leves (480x320)
    ├── thumb-sala.jpg
    ├── thumb-cozinha.jpg
    ├── thumb-quarto.jpg
    ├── thumb-banheiro.jpg
    └── thumb-varanda.jpg
```

> **Atenção crítica (Case-Sensitivity):** GitHub Pages e Cloudflare Pages rodam em Linux. `Foto-Sala.JPG` e `foto-sala.jpg` são arquivos diferentes. Mantenha **100% dos nomes em minúsculas**, apenas letras `a-z`, números `0-9` e hífen `-`.

### 4.2 Como Migrar para Astro Static + Cloudflare Pages (R$ 0/mês) na Escala
Quando uma imobiliária crescer acima de **15–20 imóveis** ou precisar de **SEO programático máximo** (URLs reais sem `#/`, HTML pré-renderizado por imóvel e por bairro para o Google indexar instantaneamente), migre o mesmo design system para **Astro Static**:

1. **Crie o projeto:**
   ```bash
   npm create astro@latest site-cliente -- --template minimal
   cd site-cliente
   npx astro add sitemap
   ```
2. **Mapeie a estrutura 1:1:**
   ```text
   src/
   ├── data/
   │   └── cliente-config.ts       # Mesmo objeto SITE_CONFIG (export const SITE_CONFIG = ...)
   ├── styles/
   │   └── global.css              # O mesmo styles.css sem alterar tokens
   ├── layouts/
   │   └── BaseLayout.astro        # <head> com Google Fonts, OG tags, JSON-LD, Header e Footer
   ├── components/
   │   ├── PropertyCard.astro      # Card de imóvel
   │   ├── MediaStage.astro        # Palco Fotos/Vídeo/Apresentadora + Lightbox (ilha JS mínima)
   │   └── MortgageSim.astro       # Simulador de financiamento (ilha JS mínima)
   └── pages/
       ├── index.astro             # Home (/)
       ├── comprar.astro           # Listagem venda (/comprar/)
       ├── alugar.astro            # Listagem aluguel (/alugar/)
       ├── sobre.astro             # Institucional (/sobre/)
       ├── bairros/
       │   ├── index.astro         # Índice de bairros (/bairros/)
       │   └── [slug].astro        # getStaticPaths() a partir de SITE_CONFIG.neighborhoods
       └── imovel/
           └── [slug].astro        # getStaticPaths() a partir de SITE_CONFIG.properties
   public/
   ├── assets/                     # Mesmos JPGs e MP4s padronizados
   └── robots.txt
   ```
3. **Configure `astro.config.mjs`:**
   ```js
   import { defineConfig } from 'astro/config';
   import sitemap from '@astrojs/sitemap';

   export default defineConfig({
     site: 'https://seudominio.com.br',
     output: 'static',
     integrations: [sitemap()]
   });
   ```
4. **Deploy no Cloudflare Pages (R$ 0/mês):** conecte o repositório Git, defina `Build command: npm run build` e `Build output directory: dist`. O plano gratuito do Cloudflare Pages oferece **requisições ilimitadas, banda ilimitada, SSL automático e 500 builds/mês** — custo fixo de **R$ 0/mês** (apenas o registro do domínio `.com.br` no Registro.br, ~R$ 40/ano).

---

## 5. Esquema Completo de Dados (`js/cliente-config.js`)

Este é o **contrato oficial** (`window.SITE_CONFIG`). Escrito em JavaScript puro sem módulos ES (`<script src="js/cliente-config.js"></script>`), funciona tanto abrindo localmente (`file://`) quanto em qualquer hospedagem estática. Para criar o site de um novo cliente, basta trocar os valores abaixo mantendo todas as chaves.

```javascript
/**
 * CONFIGURAÇÃO CENTRAL DO CLIENTE — MODELO SITE DO CORRETOR
 * ---------------------------------------------------------
 * Troque apenas este arquivo + a pasta assets/ para lançar um novo cliente
 * sem precisar alterar styles.css nem js/app.js.
 */
window.SITE_CONFIG = {
  /* 1. IDENTIDADE DA IMOBILIÁRIA / CORRETOR */
  agency: {
    initials: "AR",                                      // 2 letras do monograma quadrado no header
    name: "Ana Ribeiro Imóveis",                         // Nome comercial da corretora/imobiliária
    brokerName: "Ana Ribeiro",                           // Nome da corretora/responsável técnica
    creci: "CRECI-RJ 00000-F",                           // Registro CRECI obrigatório (PF ou PJ)
    city: "Rio de Janeiro",                              // Cidade principal
    state: "RJ",                                         // Sigla da UF (usada em endereço e JSON-LD)
    region: "Zona Norte",                                // Região de atuação
    regionTag: "RIO DE JANEIRO · ZONA NORTE",            // Eyebrow exibido no topo do Hero
    phoneDisplay: "(21) 90000-0000",                     // Telefone formatado para exibição
    whatsappNumber: "5521900000000",                     // Somente dígitos com DDI 55 (para link wa.me)
    email: "contato@anaribeiroimoveis.com.br",
    instagram: "@anaribeiroimoveis",
    domain: "anaribeiroimoveis.com.br",                  // Domínio sem https:// (usado em SEO/canonical)
    address: "Rua Conde de Bonfim, 420 · Tijuca, Rio de Janeiro - RJ",
    hours: "Seg a Sáb · 09h às 19h",
    bioHeadline: "Atendimento consultivo com vídeo tour real em cada imóvel",
    bio: "Há 12 anos ajudando famílias e investidores a encontrar o endereço certo na Tijuca, Grajaú, Vila Isabel e Maracanã. Cada imóvel do nosso portfólio passa por verificação documental e ganha um vídeo tour real para você conhecer plantas, iluminação e entorno antes mesmo da primeira visita presencial.",
    stats: [
      { value: "100%", label: "Imóveis com vídeo tour" },
      { value: "12 anos", label: "Atuação na Tijuca e Zona Norte" },
      { value: "48h", label: "Média para primeira visita" },
      { value: "4,9 ★", label: "Avaliação dos clientes" }
    ],
    presenterPhoto: "assets/avatar-apresentadora.jpg",
    presenterVideo: "assets/apresentadora-habitese-flow.mp4",
    presenterPoster: "assets/apresentadora-poster.jpg",
    theme: {
      primary: "#132238",                                // Azul-marinho principal
      accent: "#c85a17",                                 // Terracota acento
      accentHover: "#a94910",                            // Terracota hover
      bg: "#f7f6f2",                                     // Fundo off-white quente
      surface: "#ffffff"                                 // Cards e superfícies
    },
    /* [OPCIONAL / EXTENSÃO] Não lidos no modelo estático atual (onde o aviso de
       demonstração fica nos templates de js/app.js), mas recomendados para novos
       projetos gerados do zero ou em migração para produção/Astro: */
    // demoMode: false,                                  // true = modo demonstração; false = produção real
    // consentId: "CONSENT-HAB-2026-001"                 // ID do termo de consentimento de imagem/voz ou avatar sintético
  },

  /* 2. HERO DA PÁGINA INICIAL */
  hero: {
    eyebrow: "RIO DE JANEIRO · ZONA NORTE",
    title: "Seu próximo endereço na Tijuca e arredores",
    subtitle: "Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.",
    image: "assets/casa-1-fachada.jpg",
    videoPreview: "assets/casa-tour-flow.mp4"
  },

  /* 3. BAIRROS PROGRAMÁTICOS (GERAM PÁGINAS DE SEO #/bairros/<slug>) */
  neighborhoods: [
    {
      slug: "tijuca",
      name: "Tijuca",
      tagline: "Metrô na porta, comércio completo e ruas arborizadas aos pés da floresta",
      description: "Um dos bairros mais tradicionais e valorizados da Zona Norte carioca, com três estações de metrô, escolas de referência, gastronomia forte e acesso rápido ao Centro e à Barra.",
      avgPriceM2: "R$ 8.450/m²",
      highlights: [
        "Estações de metrô Saens Peña, Uruguai e São Francisco Xavier",
        "Proximidade ao Parque Nacional da Tijuca",
        "Comércio, hospitais e colégios a poucos passos"
      ],
      coverImage: "assets/casa-1-fachada.jpg"
    },
    {
      slug: "grajau",
      name: "Grajaú",
      tagline: "Clima de vila, praças tranquilas e apartamentos amplos para famílias",
      description: "Conhecido pelo traçado planejado e ruas silenciosas, o Grajaú entrega qualidade de vida rara na cidade, com plantas generosas e fácil acesso ao Parque Estadual do Grajaú.",
      avgPriceM2: "R$ 7.200/m²",
      highlights: [
        "Ruas planas e arborizadas",
        "Praça Edmundo Rego e polo gastronômico local",
        "Prédios familiares com varandas amplas"
      ],
      coverImage: "assets/foto-varanda.jpg"
    },
    {
      slug: "vila-isabel",
      name: "Vila Isabel",
      tagline: "Tradição cultural, mobilidade e excelente custo-benefício por m²",
      description: "Berço do samba e de arquitetura charmosa, Vila Isabel combina serviços completos no Boulevard 28 de Setembro com apartamentos reformados e ótimo potencial de valorização.",
      avgPriceM2: "R$ 6.850/m²",
      highlights: [
        "Boulevard 28 de Setembro e Shopping Iguatemi",
        "Fácil conexão com Tijuca, Maracanã e Centro",
        "Alta liquidez para moradia e locação"
      ],
      coverImage: "assets/foto-cozinha.jpg"
    },
    {
      slug: "maracana",
      name: "Maracanã",
      tagline: "Mobilidade total com metrô, trem, UERJ e alta demanda de locação",
      description: "Região estratégica para quem busca praticidade diária e investimento seguro. Oferece acesso imediato a transporte sobre trilhos, universidades e áreas de lazer ao ar livre.",
      avgPriceM2: "R$ 7.600/m²",
      highlights: [
        "Integração metrô + trem Estação Maracanã",
        "Entorno universitário com forte liquidez de aluguel",
        "Ciclovias e área de lazer no entorno do estádio"
      ],
      coverImage: "assets/foto-quarto.jpg"
    }
  ],

  /* 4. CATÁLOGO DE IMÓVEIS (EXEMPLO DO IMÓVEL #1 DO MODELO — 6 IMÓVEIS NO TOTAL) */
  properties: [
    {
      id: "imovel-01",
      slug: "casa-alto-padrao-3-suites-tijuca",
      code: "AR-101",
      badge: "Novo",                                     // Opcional: "Novo" | "Lançamento" | "Tour 4K" | "Aluguel" | null
      title: "Casa de alto padrão com 3 suítes e living integrado na Tijuca",
      transaction: "comprar",                            // "comprar" | "alugar"
      type: "Casa",                                      // "Casa" | "Apartamento" | "Cobertura" | "Loteamento" | "Studio"
      city: "Rio de Janeiro",
      neighborhood: "Tijuca",
      neighborhoodSlug: "tijuca",                        // Deve bater exatamente com neighborhoods[].slug
      street: "Rua Professor Gabizo · Próximo ao Metrô Afonso Pena",
      price: 1680000,                                    // Valor numérico puro (usado em filtros, ordenação, simulador e JSON-LD)
      priceLabel: "R$ 1.680.000",                        // Valor formatado para exibição
      condoFee: 520,                                     // Condomínio mensal em R$ (0 se isento)
      iptu: 380,                                         // IPTU mensal em R$
      areaM2: 240,
      bedrooms: 3,
      suites: 3,
      bathrooms: 4,
      parking: 2,
      cover: "assets/casa-1-fachada.jpg",
      gallery: [
        { src: "assets/casa-1-fachada.jpg", thumb: "assets/casa-1-fachada.jpg", caption: "Fachada contemporânea em linhas retas com iluminação arquitetônica e jardim frontal" },
        { src: "assets/casa-2-living.jpg", thumb: "assets/casa-2-living.jpg", caption: "Living integrado em dois ambientes com pé-direito amplo e entrada de luz natural" },
        { src: "assets/loteamento-3-pronto.jpg", thumb: "assets/loteamento-3-pronto.jpg", caption: "Vila residencial arborizada com acesso controlado e tranquilidade no coração da Tijuca" },
        { src: "assets/foto-cozinha.jpg", thumb: "assets/thumb-cozinha.jpg", caption: "Cozinha gourmet com ilha central, marcenaria sob medida e bancada em pedra clara" },
        { src: "assets/foto-quarto.jpg", thumb: "assets/thumb-quarto.jpg", caption: "Suíte master espaçosa com armários planejados e excelente ventilação cruzada" },
        { src: "assets/foto-varanda.jpg", thumb: "assets/thumb-varanda.jpg", caption: "Varanda acolhedora com vista livre e espaço ideal para receber amigos e família" }
      ],
      videos: [
        {
          id: "tour-casa",
          label: "Tour em vídeo",
          src: "assets/casa-tour-flow.mp4",
          poster: "assets/tour-wide-poster.jpg",
          hasAudio: false,
          badge: "Tour real · HD 16:9"
        },
        {
          id: "apresentadora-casa",
          label: "Apresentadora (com áudio)",
          src: "assets/apresentadora-habitese-flow.mp4",
          poster: "assets/apresentadora-poster.jpg",
          hasAudio: true,
          badge: "Áudio PT-BR · Apresentação"
        },
        {
          id: "tour-fotos-casa",
          label: "Tour das fotos",
          src: "assets/tour-fotos-kenburns.mp4",
          poster: "assets/casa-2-living.jpg",
          hasAudio: false,
          badge: "Galeria em movimento · HD"
        }
      ],
      description: [
        "Residência contemporânea recém-modernizada em condomínio fechado de casas na Tijuca, reunindo a segurança de guarita 24 horas com o conforto de 240 m² muito bem distribuídos em dois pavimentos.",
        "No pavimento térreo, o living amplo se integra à cozinha com ilha e à varanda com vista livre, criando um fluxo natural e iluminado pelo sol da manhã.",
        "No pavimento superior, são 3 suítes silenciosas e arejadas — sendo a suíte principal com closet — além de 2 vagas cobertas e documentação pronta para financiamento bancário e uso de FGTS."
      ],
      features: [
        "3 suítes amplas (suíte master com closet)",
        "Living integrado com iluminação natural abundante",
        "Cozinha planejada com ilha central",
        "Varanda espaçosa com vista livre",
        "Condomínio fechado com controle de acesso 24h",
        "2 vagas de garagem livres e cobertas",
        "Documentação pronta para financiamento e FGTS"
      ],
      seoTitle: "Casa de alto padrão com 3 suítes na Tijuca | 240 m² com vídeo tour",
      seoDescription: "Conheça pelo tour em vídeo esta casa de 240 m² com 3 suítes, living integrado, cozinha com ilha e 2 vagas na Tijuca, Rio de Janeiro. Agende com Ana Ribeiro Imóveis.",
      nearby: [
        "Metrô Afonso Pena — 6 min a pé (450 m)",
        "Praça Afonso Pena — 5 min a pé",
        "Shopping Tijuca — 7 min de carro"
      ]
    }
    // Repita a estrutura acima para os demais imóveis do catálogo (ex.: 6 imóveis no total).
  ]
};
```

---

## 6. Padrão de Mídia, SEO e Compliance

### 6.1 Padronização de Vídeos e Fotos com `ffmpeg`
Para garantir reprodução instantânea em iOS (Safari), Android (Chrome) e Desktop — além de arquivos leves no GitHub Pages / Cloudflare Pages — padronize toda a mídia antes de subir:

#### Vídeo horizontal `16:9` para o site (`1280x720`, H.264 `yuv420p`, `faststart`, AAC `48 kHz`, meta `< 8 MB`)
```bash
ffmpeg -y -i entrada.mp4 \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=24" \
  -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -crf 24 -preset slow \
  -movflags +faststart \
  -c:a aac -ar 48000 -b:a 128k \
  assets/nome-do-video.mp4
```
> **Dica:** Se o arquivo final ficar acima de `8 MB`, aumente `-crf 24` para `-crf 26` ou `-crf 27`. Se o vídeo for puramente visual (sem narração/áudio), substitua `-c:a aac -ar 48000 -b:a 128k` por `-an` para economizar mais ~15% de peso.

#### Extrair poster `.jpg` (`1280x720`) a partir do vídeo
```bash
ffmpeg -y -ss 00:00:01 -i assets/nome-do-video.mp4 -vframes 1 -q:v 3 assets/nome-do-video-poster.jpg
```

#### Padronizar fotos principais (`1600x1067`, 3:2) e miniaturas (`480x320`)
```bash
# Foto principal (1600x1067, crop central limpo, ~150-260 KB)
ffmpeg -y -i foto-original.jpg \
  -vf "scale=1600:1067:force_original_aspect_ratio=increase,crop=1600:1067" \
  -q:v 4 assets/foto-ambiente.jpg

# Miniatura / thumbnail (480x320, ~25-50 KB)
ffmpeg -y -i assets/foto-ambiente.jpg \
  -vf "scale=480:320:force_original_aspect_ratio=increase,crop=480:320" \
  -q:v 5 assets/thumb-ambiente.jpg
```

### 6.2 Templates Exatos de SEO (JSON-LD, Open Graph, `robots.txt` e `sitemap.xml`)

#### 1) Open Graph e Canonical no `<head>` (`index.html`)
```html
<title>Ana Ribeiro Imóveis | Imóveis com Tour em Vídeo na Tijuca, RJ</title>
<meta name="description" content="Encontre casas, apartamentos e lançamentos na Tijuca e Zona Norte do Rio de Janeiro. Todo imóvel com tour em vídeo real antes da visita.">
<link rel="canonical" href="https://anaribeiroimoveis.com.br/">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Ana Ribeiro Imóveis">
<meta property="og:title" content="Ana Ribeiro Imóveis | Seu próximo endereço na Tijuca">
<meta property="og:description" content="Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.">
<meta property="og:url" content="https://anaribeiroimoveis.com.br/">
<meta property="og:image" content="https://anaribeiroimoveis.com.br/assets/casa-1-fachada.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
```

#### 2) JSON-LD `RealEstateAgent` (Home e Página Sobre)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "name": "Ana Ribeiro Imóveis",
  "url": "https://anaribeiroimoveis.com.br/",
  "image": "https://anaribeiroimoveis.com.br/assets/avatar-apresentadora.jpg",
  "telephone": "+55-21-90000-0000",
  "email": "contato@anaribeiroimoveis.com.br",
  "identifier": "CRECI-RJ 00000-F",
  "areaServed": ["Tijuca", "Grajaú", "Vila Isabel", "Maracanã"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rua Conde de Bonfim, 420",
    "addressLocality": "Rio de Janeiro",
    "addressRegion": "RJ",
    "addressCountry": "BR"
  },
  "openingHours": "Mo-Sa 09:00-19:00"
}
</script>
```

#### 3) JSON-LD `RealEstateListing` + `VideoObject` (Página do Imóvel)
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  "name": "Casa de alto padrão com 3 suítes e living integrado na Tijuca",
  "url": "https://anaribeiroimoveis.com.br/#/imovel/casa-alto-padrao-3-suites-tijuca",
  "description": "Residência contemporânea com 240 m², 3 suítes e 2 vagas na Tijuca, Rio de Janeiro.",
  "image": [
    "https://anaribeiroimoveis.com.br/assets/casa-1-fachada.jpg",
    "https://anaribeiroimoveis.com.br/assets/casa-2-living.jpg"
  ],
  "offers": {
    "@type": "Offer",
    "price": 1680000,
    "priceCurrency": "BRL",
    "availability": "https://schema.org/InStock"
  },
  "mainEntity": {
    "@type": "Residence",
    "numberOfBedrooms": 3,
    "numberOfBathroomsTotal": 4,
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": 240,
      "unitCode": "MTK"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Professor Gabizo · Próximo ao Metrô Afonso Pena",
      "addressLocality": "Rio de Janeiro",
      "addressRegion": "RJ",
      "addressCountry": "BR"
    },
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "3 suítes amplas", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "2 vagas cobertas", "value": true }
    ]
  },
  "video": {
    "@type": "VideoObject",
    "name": "Tour em vídeo: Casa contemporânea com 3 suítes na Tijuca",
    "description": "Tour real pelos ambientes da casa na Tijuca, Rio de Janeiro.",
    "thumbnailUrl": "https://anaribeiroimoveis.com.br/assets/tour-wide-poster.jpg",
    "contentUrl": "https://anaribeiroimoveis.com.br/assets/casa-tour-flow.mp4",
    "uploadDate": "2026-12-01"
  },
  "provider": {
    "@type": "RealEstateAgent",
    "name": "Ana Ribeiro Imóveis",
    "identifier": "CRECI-RJ 00000-F",
    "telephone": "+55-21-90000-0000"
  }
}
</script>
```

#### 4) `robots.txt`
```txt
User-agent: *
Allow: /

Sitemap: https://seudominio.com.br/sitemap.xml
```

#### 5) `sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://seudominio.com.br/</loc><priority>1.0</priority></url>
  <url><loc>https://seudominio.com.br/#/comprar</loc><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/#/alugar</loc><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/#/bairros/tijuca</loc><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/#/imovel/casa-alto-padrao-3-suites-tijuca</loc><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/#/sobre</loc><priority>0.6</priority></url>
</urlset>
```
> No modo **Astro Static** (Seção 4.2), remova `#/` das URLs e deixe `@astrojs/sitemap` gerar `sitemap-index.xml` automaticamente a cada build.

### 6.3 Checklist de Core Web Vitals no Verde (Meta Lighthouse 90+ Mobile)
- [ ] **LCP (`< 2.5s`):** foto do Hero com `fetchpriority="high"` e sem `loading="lazy"`; peso `< 250 KB`.
- [ ] **Sem download de vídeo no carregamento inicial:** todos os `<video>` usam `preload="metadata"` e atributo `poster="assets/...jpg"` (nenhum vídeo baixa megabytes antes de o visitante apertar play).
- [ ] **Imagens abaixo da dobra:** todas as fotos dos cards, miniaturas e bairros usam `loading="lazy"` e `decoding="async"`.
- [ ] **CLS (`< 0.1`):** todos os contêineres de imagem e vídeo têm `aspect-ratio` definido no CSS (`4/3` nos cards, `16/9` no palco e vídeos, `3/2` nas thumbs).
- [ ] **Fontes otimizadas:** `preconnect` para `fonts.googleapis.com` e `fonts.gstatic.com` + `display=swap`.
- [ ] **Zero frameworks pesados:** Zero-Build com ~30 KB de CSS+JS puro (ou Astro estático com zero JS nas seções estáticas).

### 6.4 Checklist de Compliance Imobiliário, Imagem e IA
- [ ] **CRECI obrigatório:** número do CRECI (PF ou PJ) visível no Header, no Rodapé, no card da corretora na página do imóvel e no JSON-LD (`identifier`).
- [ ] **Autorização de rosto e voz (Regra de Consentimento):** toda apresentadora humana real exige termo assinado vinculado a um `consentId` (ex.: `CONSENT-HAB-2026-001`). Sem termo assinado, usar **exclusivamente avatar 100% sintético**.
- [ ] **Fidelidade arquitetônica:** vídeos gerados a partir das fotos do imóvel nunca podem inventar cômodos, remover defeitos estruturais ou distorcer medidas reais. Loteamentos em obra/simulação devem ser identificados claramente como visualização do empreendimento.
- [ ] **Selo de IA nas redes sociais (quando os vídeos forem distribuídos em Reels/TikTok/Shorts):** manter sempre ativas as flags oficiais de cada plataforma (`is_ai_generated=true` na Meta, `is_aigc: true` no TikTok, `containsSyntheticMedia: true` no YouTube) e categoria especial `HOUSING` nos anúncios Meta Ads.
- [ ] **Transparência em modo demonstração:** quando o site for enviado como amostra comercial com dados fictícios, manter aviso discreto no rodapé e nos modais de envio (no modelo estático atual esse aviso fica nos templates de `js/app.js`; em projetos novos ou Astro, pode ser controlado pela chave opcional `agency.demoMode`). Ao colocar no ar para cliente real, remover o aviso de demonstração e conferir número real de WhatsApp, CRECI e domínio.

---

## 7. Prompt Mestre pronto para copiar e colar no Claude Code

> **Como usar:** copie todo o bloco abaixo, substitua os trechos `[PREENCHER: ...]` pelos dados do novo cliente, anexe este arquivo `BLUEPRINT-MODELO-SITE-CORRETOR.md` no **Claude Code** (ou Antigravity / Cursor) e aperte Enter.

```markdown
Você vai construir um site completo, responsivo e pronto para publicação de uma imobiliária/corretor seguindo 100% do manual anexo `BLUEPRINT-MODELO-SITE-CORRETOR.md`.

### DADOS DO NOVO CLIENTE
- **Nome da Imobiliária / Corretor:** [PREENCHER: ex. Oliveira & Costa Imóveis]
- **Iniciais do Monograma (2 letras):** [PREENCHER: ex. OC]
- **CRECI:** [PREENCHER: ex. CRECI-SP 12345-J]
- **Cidade e Região:** [PREENCHER: ex. São Paulo · Zona Sul]
- **Bairros de Atuação (3 a 6 bairros):** [PREENCHER: ex. Moema, Vila Mariana, Brooklin, Campo Belo]
- **WhatsApp (exibição e número com DDI 55):** [PREENCHER: ex. (11) 99999-9999 / 5511999999999]
- **E-mail, Instagram e Domínio:** [PREENCHER: ex. contato@dominio.com.br | @perfil | dominio.com.br]
- **Endereço e Horário de Atendimento:** [PREENCHER: ex. Av. Ibirapuera, 1500 · Seg a Sáb 09h às 19h]
- **Paleta de Cores:** [PREENCHER: "Manter padrão do blueprint (#132238 marinho + #c85a17 terracota + #f7f6f2 off-white)" OU informe hexadecimais exatos]
- **Modo de Entrega:** [PREENCHER: "Produção real (sem aviso de demonstração, WhatsApp real)" OU "Demonstração comercial (com aviso discreto de demonstração)"]
- **Arquitetura desejada:** [PREENCHER: "Zero-Build HTML/CSS/JS (padrão rápido)" OU "Astro Static + Cloudflare Pages"]
- **Pasta com Fotos e Vídeos do Cliente:** [PREENCHER: ex. ./assets/ ou caminho da pasta local]
- **Lista de Imóveis (título, comprar/alugar, tipo, bairro, preço, condomínio, IPTU, m², quartos, suítes, vagas, diferenciais, fotos e vídeos):**
  [PREENCHER: cole aqui a lista de imóveis ou peça para estruturar a partir dos arquivos da pasta assets/]

### REGRAS OBRIGATÓRIAS DE EXECUÇÃO
1. **Fidelidade total ao Design System (Seção 2 do Blueprint):**
   - Use Google Fonts `Bricolage Grotesque` (500–800), `Figtree` (400–700) e `JetBrains Mono` (400–600).
   - Respeite exatamente a paleta, espaçamentos, raios de borda (`10px`–`24px`), container `1200px` e breakpoints (`1024px`, `768px`, `480px`).
   - Site final em tela cheia — ZERO moldura de protótipo, ZERO barra de demonstração no topo.
2. **Construa todas as 8 rotas, páginas e componentes (Seção 3 do Blueprint):**
   - Header sticky com monograma + nome + CRECI + links (`Comprar`, `Alugar`, `Bairros`, `Sobre`) + botão contador de Favoritos (`#header-fav-btn` → `#/favoritos`) + pílula WhatsApp + menu mobile (incluindo link `Favoritos`);
   - Home (`#/`) com Hero full-bleed + barra de busca branca funcional (`Comprar`/`Alugar` + texto + botão terracota `Buscar`), Grid `Imóveis em destaque` com filtros rápidos, badge `Novo`/`Lançamento`, selo `▶ Tour em vídeo` e favoritos salvos em `localStorage`, Vitrine de Vídeos Reais (`<video controls playsinline preload="metadata">`), Grid Programático de Bairros, Bloco Sobre/Confiança e Rodapé institucional;
   - Página do Imóvel (`#/imovel/<slug>` ou `/imovel/<slug>`) com breadcrumb, Palco de Mídia grande com alternador `Fotos` / `Tour em vídeo` / `Apresentadora (áudio)`, miniaturas horizontais clicáveis, Lightbox tela cheia com teclado, 2 colunas (ficha técnica + descrição + diferenciais + pontos próximos + Simulador de Financiamento Price à esquerda; card sticky de preço + condomínio/IPTU + CTA WhatsApp + formulário de visita + copiar link à direita) e imóveis similares;
   - Páginas de Listagem (`#/comprar` e `#/alugar` com filtros ao vivo e ordenação), Página de Favoritos (`#/favoritos`), Páginas Programáticas de Bairros (`#/bairros` e `#/bairros/<slug>`) e Página `Sobre` (`#/sobre`) com formulário de captação.
3. **Separação limpa de dados (Seção 5):**
   - Centralize 100% dos dados do cliente em `js/cliente-config.js` (`window.SITE_CONFIG`, JS puro sem ESM no modo Zero-Build) e aplique `agency.theme` nas CSS custom properties.
4. **Mídia, SEO e Compliance (Seção 6):**
   - Se houver vídeos > 8 MB ou fotos sem otimização na pasta indicada, ofereça/execute o comando `ffmpeg` do blueprint para padronizar (`1280x720`, H.264 `yuv420p`, `faststart`, AAC 48 kHz; fotos `1600x1067` e thumbs `480x320`).
   - Garanta nomes 100% em minúsculas sem espaços/acentos e confira case-sensitivity entre `js/cliente-config.js` e a pasta `assets/`.
   - Gere `robots.txt`, `sitemap.xml`, `.nojekyll`, meta tags Open Graph e injeção de JSON-LD (`RealEstateAgent`, `RealEstateListing` e `VideoObject`).
   - Respeite CRECI visível e regras de consentimento/avatar.
5. **Validação obrigatória antes de concluir:**
   - Rode `node --check js/cliente-config.js` e `node --check js/app.js` (0 erros de sintaxe);
   - Verifique que 100% dos arquivos referenciados em `assets/` existem no disco com grafia exata;
   - Entregue um resumo curto com a lista de arquivos criados, tamanho dos vídeos e os comandos prontos para publicar no Cloudflare Pages ou GitHub Pages.
```
