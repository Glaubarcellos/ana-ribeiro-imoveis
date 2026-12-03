# Blueprint Definitivo — Modelo de Site para Corretor & Imobiliária

> **Versão:** 2.0 (Layout Pixel-Perfect) · **Referência visual:** Ana Ribeiro Imóveis (`modelo-site-corretor/`)  
> **Compatibilidade:** Pronto para usar **tanto no Antigravity quanto no Claude Code** (100% sincronizado com `index.html`, `styles.css`, `js/cliente-config.js`, `js/app.js` e `scripts/criar-site-cliente.ps1`).

---

## Sumário

1. [Guia Rápido de Uso (Antigravity e Claude Code)](#1-guia-rápido-de-uso-antigravity-e-claude-code)
2. [Design System Exato (Lido do `styles.css` e `index.html`)](#2-design-system-exato-lido-do-stylescss-e-indexhtml)
3. [Anatomia Pixel-a-Pixel do Layout e Todas as Rotas](#3-anatomia-pixel-a-pixel-do-layout-e-todas-as-rotas)
4. [Estrutura de Pastas e Arquitetura (Zero-Build ou Astro Static)](#4-estrutura-de-pastas-e-arquitetura-zero-build-ou-astro-static)
5. [Schema Real de `js/cliente-config.js`](#5-schema-real-de-jscliente-configjs)
6. [Padrão de Mídia (`ffmpeg`), SEO e Compliance](#6-padrão-de-mídia-ffmpeg-seo-e-compliance)
7. [Prompt Mestre Universal (Antigravity + Claude Code)](#7-prompt-mestre-universal-antigravity--claude-code)

---

## 1. Guia Rápido de Uso (Antigravity e Claude Code)

Este arquivo é a **planta baixa oficial e completa** do nosso modelo de site imobiliário editorial com tour em vídeo. Ele foi escrito em linguagem direta para o Marcos conseguir gerar e publicar o site de qualquer nova corretora ou imobiliária em minutos, escolhendo **Antigravity** ou **Claude Code**.

### Antes de começar: o que separar da nova cliente
Crie uma pasta com as fotos e vídeos do cliente (ex.: `assets/`), sempre com **nomes em minúsculas, sem espaços e sem acentos** (ex.: `casa-1-fachada.jpg`, `casa-tour-flow.mp4`), e tenha em mãos:
- **Nome da Imobiliária / Corretora**, **Iniciais (2 letras)**, **Nome e cargo do corretor responsável** e **CRECI**;
- **Cidade, UF, Região**, **3 a 6 bairros de atuação**, **WhatsApp** (formato exibição e com DDI `55`), **E-mail**, **Instagram**, **Endereço**, **Horário** e **Domínio**;
- **Lista dos imóveis** (título, comprar/alugar, tipo, bairro, preço, condomínio, IPTU, área em m², quartos, suítes, vagas, resumo, diferenciais, distância de referência para o mapa, 6 fotos e até 3 vídeos por imóvel).

---

### Opção A — Como usar no Antigravity (mais rápido usando o modelo pronto)

**Passo 1 — Clone a base em 1 comando (opcional, mas recomendado):**
No terminal do projeto `fabrica-de-videos`, rode o script pronto `scripts/criar-site-cliente.ps1` passando os dados da nova cliente:

```powershell
.\scripts\criar-site-cliente.ps1 `
  -Slug "carlos-mendes-imoveis" `
  -Nome "Carlos Mendes Imóveis" `
  -Iniciais "CM" `
  -Creci "CRECI-SP 12345-F" `
  -Cidade "São Paulo" `
  -Regiao "Zona Sul" `
  -BairroDestaque "Moema e arredores" `
  -Telefone "(11) 99999-8888" `
  -Whatsapp "5511999998888"
```

Isso cria automaticamente `clientes/carlos-mendes-imoveis/` com todo o site clonado de `modelo-site-corretor/` e o cabeçalho/configuração principal já personalizados.

**Passo 2 — Envie a pasta do cliente + este `.md` no Antigravity:**
1. Coloque as fotos e vídeos do cliente dentro de `clientes/<slug>/assets/` (ou mande a pasta bruta de mídia para o Antigravity padronizar com `ffmpeg`).
2. Abra o **Antigravity** e mande: *"Use este `BLUEPRINT-MODELO-SITE-CORRETOR.md` + a pasta do cliente para atualizar `js/cliente-config.js`, `sitemap.xml` e `robots.txt` com os imóveis abaixo, valide os arquivos e publique o link."*
3. Se quiser montar do zero sem rodar o `.ps1`, basta colar o **Prompt Mestre da Seção 7** junto com este `.md`.

**Passo 3 — Conferência local e publicação grátis (R$ 0/mês):**
- **Testar no navegador:** abra `index.html` diretamente (funciona offline por ser Zero-Build) ou suba servidor local (`python -m http.server 8080` ou `npx serve .`) para testar no desktop e no celular.
- **Publicar no Cloudflare Pages (recomendado para produção):** acesse `dash.cloudflare.com` → **Workers & Pages → Create → Pages** → conecte o repositório Git (ou faça *Direct Upload* da pasta). **Build command:** vazio · **Output directory:** `/`. HTTPS automático, domínio próprio `.com.br` e banda ilimitada grátis.
- **Publicar no GitHub Pages (rápido para demonstrações):** suba a pasta em um repositório GitHub (garantindo o arquivo `.nojekyll` na raiz) → **Settings → Pages → Branch `main` / `/ (root)` → Save**. Em ~60 segundos o link estará no ar.

---

### Opção B — Como usar no Claude Code (recriar do zero pixel a pixel)

Se você estiver em uma máquina ou pasta vazia usando o **Claude Code** (sem a pasta `modelo-site-corretor/` por perto), este único arquivo `.md` contém tudo que a IA precisa para reconstruir o **mesmíssimo site pixel a pixel**:

1. Crie uma pasta vazia para a nova corretora (ex.: `site-silva-imoveis/`) e, se já tiver mídia, coloque as fotos/vídeos em `assets/`.
2. Copie este arquivo `BLUEPRINT-MODELO-SITE-CORRETOR.md` para dentro da pasta (ou aponte o caminho dele).
3. Abra o **Claude Code** na pasta (`claude`) e cole o **Prompt Mestre Universal da Seção 7**, preenchendo os campos `[PREENCHER: ...]`.
4. O Claude Code vai gerar todos os arquivos (`index.html`, `styles.css`, `js/cliente-config.js`, `js/app.js`, `robots.txt`, `sitemap.xml`, `.nojekyll`), padronizar a mídia com `ffmpeg` se necessário, validar sintaxe (`node --check`) e checar se 100% das fotos/vídeos existem em `assets/`.
5. Confira no navegador e publique no **Cloudflare Pages** ou **GitHub Pages** (mesmo Passo 3 acima).

---

## 2. Design System Exato (Lido do `styles.css` e `index.html`)

### 2.1 Princípio Visual Obrigatório
- **Site real em tela cheia, nunca protótipo:** ZERO barra escura de demonstração no topo, ZERO moldura de navegador falso, ZERO overlay bloqueando a tela. Quem abre o link vê imediatamente o site oficial da corretora.
- **Estética editorial imobiliária:** fundo off-white quente (`#f7f6f2` em `cliente-config.js` / `#fbfaf6` base do `styles.css`), superfícies brancas puras (`#ffffff`), cards de especificações em bege suave (`#f3f1ec`), azul-marinho arquitetônico (`#132238`) para confiança/autoridade, terracota queimado (`#c85a17`) como acento principal e verde WhatsApp (`#15803d`) exclusivo para conversão.

### 2.2 Tipografia (Google Fonts — exato do `index.html`)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
```

| Papel | Família | Pesos | Uso Exato no Site |
| :--- | :--- | :--- | :--- |
| **Display / Títulos** | `"Bricolage Grotesque"` | `500, 600, 700, 800` | H1–H4, monograma `AR`, preços (`18.5px` no card, `30px` no aside), valores dos 6 cards de specs (`19px`), letra `M` no mapa (`line-height: 1.12`, `letter-spacing: -0.015em` a `-0.02em`, `text-wrap: balance`) |
| **UI / Corpo** | `"Figtree"` | `400, 500, 600, 700` | Base do `body` (`15px / 1.55`), links do menu, busca flutuante, rótulos de specs, parágrafos, botões, formulários e legendas |
| **Técnico / Dados** | `"JetBrains Mono"` | `400, 500, 600` | Eyebrows técnicos (`.eyebrow`), contadores de bairros, selos de preço por `m²`, contador do Lightbox (`font-variant-numeric: tabular-nums`) |

### 2.3 Paleta de Cores e Tokens CSS (`:root` exato do `styles.css`)

> **Nota sobre o fundo claro:** O `styles.css` define `--bg: #fbfaf6` (marfim ultra-limpo) e `js/cliente-config.js` declara `agency.theme.bg: "#f7f6f2"` (off-white quente). O `js/app.js` aplica dinamicamente `--primary`, `--accent`, `--accent-hover` e `--surface` a partir de `SITE_CONFIG.agency.theme`. Para novos clientes, use `#f7f6f2` ou `#fbfaf6` conforme a paleta desejada.

```css
:root {
  /* Superfícies e Cores de Marca */
  --bg: #fbfaf6;                      /* Fundo claro editorial (ou #f7f6f2 em cliente-config.js) */
  --surface: #ffffff;                 /* Cards, header, barra de busca, sidebar sticky, inputs */
  --surface-soft: #f3f1ec;            /* Cards 3x2 de specs, toggle inativo, círculo AR na sidebar */
  --primary: #132238;                 /* Azul-marinho: monograma, títulos, pílula ativa, botão Pedir visita, rodapé */
  --primary-soft: #1d3354;            /* Hover de botões marinho */
  --accent: #c85a17;                  /* Terracota: botão Buscar, badge Novo, VENDA/ALUGUEL, pin do mapa, link ativo */
  --accent-hover: #a94910;            /* Hover terracota */
  --accent-bg: rgba(200, 90, 23, 0.1);

  /* Conversão WhatsApp & Diferenciais */
  --wa: #15803d;                      /* Botão principal Conversar no WhatsApp */
  --wa-hover: #136d34;                /* Hover WhatsApp */
  --wa-bg: rgba(21, 128, 61, 0.1);    /* Fundo de confirmação inline do formulário */
  --check-bg: #2f7d5b;                /* Círculo verde dos checks em "Sobre o imóvel" */

  /* Tipografia & Bordas */
  --ink: #1d2330;                     /* Texto principal e diferenciais */
  --ink-body: #3b4250;                /* Parágrafos descritivos */
  --muted: #5c6472;                   /* Breadcrumb, metadados, labels de formulário e specs */
  --faint: #8a92a0;                   /* Notas discretas */
  --line: #e4e1d9;                    /* Bordas padrão de cards, header e divisores */
  --line-strong: #cfccc2;             /* Bordas de inputs, selects e botões outline */

  /* Fontes */
  --font-display: "Bricolage Grotesque", system-ui, -apple-system, sans-serif;
  --font-body: "Figtree", "Segoe UI", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;

  /* Raios de Borda */
  --r-xs: 7px;                        /* Badges, toggle interno, selos de m² */
  --r-sm: 10px;                       /* Monograma, botões, cards de specs, inputs */
  --r-md: 12px;                       /* Cards de imóvel, cards de bairro */
  --r-lg: 16px;                       /* Galeria principal, sidebar sticky, modais */
  --r-pill: 999px;                    /* Pílula WhatsApp no header, botão Ligar som, chips */

  /* Sombras */
  --shadow-sm: 0 2px 10px rgba(19, 34, 56, 0.05);
  --shadow-card: 0 10px 30px rgba(19, 34, 56, 0.07);
  --shadow-lg: 0 18px 46px rgba(13, 24, 42, 0.24);

  /* Containers, Header e Easing */
  --container: 1120px;                /* Largura padrão (Header, Home, Listagens, Bairros, Sobre, Footer) */
  --detail-container: 1040px;         /* Largura focal da Página do Imóvel */
  --header-h: 64px;                   /* Altura fixa do Header sticky */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
}
```

### 2.4 Breakpoints Exatos e Regras de Acessibilidade
- **Desktop (`> 960px`):** `.property-grid` em **3 colunas** (`gap: 24px 18px`), `.neighborhood-grid` em **4 colunas**, `.detail-cols` em **2 colunas** (`minmax(0, 1fr) 330px`, `gap: 28px`) com `.detail-aside` em `position: sticky; top: calc(var(--header-h) + 20px)`, `.detail-gal-thumbs` em **6 colunas**.
- **Tablet (`<= 960px`):** `.detail-cols` empilha em **1 coluna**, `.detail-aside` vira `position: static`, `.detail-price-mobile` fica visível logo abaixo do endereço, `.property-grid` e `.neighborhood-grid` viram **2 colunas**, `.filters-bar` vira **3 colunas**, `.about-grid`, `.capture-grid` e `.nb-editorial-grid` viram **1 coluna**, `.stats-row` vira **2 colunas**.
- **Mobile (`<= 768px`):** padding lateral cai de `24px` para `16px`, `.header-nav` e `.header-wa-pill` somem e aparece o botão hambúrguer `.menu-toggle` (abrindo `.mobile-drawer`), `.hero` reduz para `min-height: 360px`, `.hero-search` empilha verticalmente com toggle `1fr 1fr` e botão `Buscar` 100%, `.detail-gal-thumbs` passa para **3 colunas** (2 linhas de 3), `.detail-difs`, `.nb-index-grid` e `.capture-form` viram **1 coluna**, `.filters-bar` vira **2 colunas**, `.vid-badge-right` é ocultado para não poluir o player.
- **Mobile compacto (`<= 520px`):** `.property-grid`, `.neighborhood-grid` e `.filters-bar` viram **1 coluna**, `.specs-grid` vira **2 colunas** (3 linhas de 2 cards), `.gal-cap` e `.gal-count` diminuem para `11px` e `.toast` ocupa toda a largura inferior.
- **Acessibilidade:** `.skip-link` para `#app-main`, `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; border-radius: 6px; }`, suporte a `@media (prefers-reduced-motion: reduce)` e `font-variant-numeric: tabular-nums` em preços, contadores e medidas.

---

## 3. Anatomia Pixel-a-Pixel do Layout e Todas as Rotas

O roteador em `js/app.js` implementa **7 rotas reais via hash**:
- `#/` — Home
- `#/comprar` — Listagem de imóveis à venda (aceita `?q=&bairro=&tipo=`)
- `#/alugar` — Listagem de imóveis para alugar
- `#/bairros` — Guia de bairros atendidos
- `#/bairros/<slug>` — Página programática SEO do bairro
- `#/imovel/<slug>` — Página completa do imóvel
- `#/sobre` — Página institucional + vídeo da apresentadora + captação de imóveis

*(Não existe página nem botão de Favoritos no header — o visual é intencionalmente limpo e focado em conversão direta.)*

---

### 3.1 Header Super Limpo (`height: 64px`)
- `position: sticky; top: 0; z-index: 100`, fundo `rgba(255, 255, 255, 0.96)`, `backdrop-filter: blur(12px)`, `border-bottom: 1px solid var(--line)`.
- **Esquerda (`.brand-link` → `#/`):**
  - Monograma quadrado `.brand-mark` (`38px × 38px`, `border-radius: 10px`, fundo `#132238`, texto branco `Bricolage Grotesque 700 13.5px`) com as iniciais (`AR`);
  - Bloco `.brand-text`: Nome (`Ana Ribeiro Imóveis`, `16px 700` display `#132238`) + sublinha (`CRECI-RJ 00000-F`, `11px 500` `#5c6472`).
- **Direita (sem nenhum botão extra!):**
  - **4 links limpos** (`.header-nav`, `gap: 22px`): `Comprar` (`#/comprar`), `Alugar` (`#/alugar`), `Bairros` (`#/bairros`), `Sobre` (`#/sobre`). O link ativo ganha cor `#132238` e traço inferior terracota (`height: 2px; background: #c85a17`);
  - **Pílula WhatsApp** (`.header-wa-pill`): fundo branco `#ffffff`, borda `1.5px solid #e4e1d9`, `border-radius: 999px`, `padding: 7px 14px`, ícone de balão WhatsApp + telefone `(21) 90000-0000` (abre o modal rápido de WhatsApp);
  - Em `<= 768px`, botão `.menu-toggle` (`40×40`, `border-radius: 10px`) abre `.mobile-drawer` com `Início`, `Comprar`, `Alugar`, `Bairros`, `Sobre` e botão verde largura total `Falar no WhatsApp`.

---

### 3.2 Home (`#/`)
Composta exatamente por **3 blocos** limpos (sem excesso de seções poluindo a vitrine):

1. **Hero Full-Bleed Cinematográfico (`.hero`):**
   - `min-height: 410px`, imagem full-bleed (`object-fit: cover; object-position: center 45%`) coberta pelo degradê lateral `linear-gradient(100deg, rgba(14, 21, 40, 0.9) 0%, rgba(14, 21, 40, 0.62) 48%, rgba(14, 21, 40, 0.15) 100%)`.
   - **Eyebrow:** `RIO DE JANEIRO · ZONA NORTE` (`12px 700 uppercase`, `letter-spacing: 0.12em`, cor `#f0c9a8`).
   - **Título H1:** `Seu próximo endereço na Tijuca e arredores` (`clamp(2rem, 4.2vw, 3rem)`, `Bricolage Grotesque 800`, branco, `max-width: 17ch`).
   - **Subtítulo:** `Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.` (`15.5px`, `#d6dbe6`, `max-width: 44ch`).
   - **Barra de Busca Branca Flutuante (`.hero-search`):** `max-width: 600px`, fundo `#ffffff`, `border-radius: 14px`, `padding: 7px`, sombra `0 14px 40px rgba(0, 0, 0, 0.25)`:
     - Toggle segmentado `.search-seg` (`#f3f1ec`, `border-radius: 9px`, `padding: 3px`) com `Comprar` e `Alugar` (ativo branco com sombra sutil);
     - Campo com ícone lupa + `<input placeholder="Bairro ou tipo de imóvel">`;
     - Botão terracota `.btn-search` (`#c85a17`, hover `#a94910`, `border-radius: 9px`) escrito **`Buscar`** → redireciona para `#/comprar?q=...` ou `#/alugar?q=...`.

2. **Seção `Imóveis em destaque` (`#destaques`):**
   - Cabeçalho `.section-head`: H2 **`Imóveis em destaque`** à esquerda + contador discreto **`6 imóveis`** à direita.
   - **Grid 3 colunas (`.property-grid`, `gap: 24px 18px`)** com os **6 cards clean** (`.prop-card` → `#/imovel/<slug>`):
     - Foto `aspect-ratio: 4 / 3`, `border-radius: 12px`, zoom suave `scale(1.04)` no hover;
     - Selo superior esquerdo (`.prop-badge`): terracota `#c85a17` para venda (`Novo`, `Tour 4K`, `Lançamento`, `Exclusivo`) ou azul-marinho `#132238` (`.is-rent`) para `Aluguel`;
     - Selo inferior esquerdo translúcido (`.prop-video-pill`): `rgba(10, 14, 22, 0.72)` + `backdrop-filter: blur(6px)`, ícone play + **`Tour em vídeo`**;
     - Corpo limpo sem caixa/borda extra: **Preço** (`Bricolage Grotesque 800 18.5px`, `#132238`), **Título** (`14px 600`, clamp em 2 linhas) e **Metadados com pin** (`Tijuca · 92 m² · 3 quartos · 1 vaga`).

3. **Seção `Bairros atendidos` (`.home-nb-section`):**
   - Cabeçalho com H2 **`Bairros atendidos`** à esquerda + link **`Ver guia de bairros →`** (`#/bairros`) à direita.
   - **Grid 4 colunas (`.neighborhood-grid`, `gap: 14px`)** com 4 cards `aspect-ratio: 16 / 11` (`border-radius: 12px`) com foto, degradê vertical escuro, contador mono `#f0c9a8` (`3 imóveis`), nome do bairro H3 branco e valor médio (`R$ 8.900 / m²`). Cada card abre `#/bairros/<slug>`.

---

### 3.3 Página do Imóvel (`#/imovel/<slug>`) — Ordem Exata Pixel-a-Pixel

Usa `.container-detail` (`max-width: 1040px`) e `.detail-wrap` (`padding: 20px 0 48px; gap: 16px`). **Mantenha rigorosamente a ordem abaixo:**

#### 1. Breadcrumb clicável (`.breadcrumb`)
`Imóveis › Rio de Janeiro › Tijuca`
- `Imóveis` e a cidade navegam para `#/comprar` (ou `#/alugar` se locação); o bairro navega para `#/bairros/<neighborhoodSlug>`.

#### 2. Galeria Full-Width `16:9` + Faixa de 6 Miniaturas (`.detail-gal`)
> **REGRA CRÍTICA:** A galeria no topo mostra **sempre fotos** — **NUNCA** coloque abas aqui escondendo o vídeo! O `Tour em vídeo` tem seção dedicada sempre visível logo abaixo das especificações.

- **Foto principal (`.detail-gal-main`):** `aspect-ratio: 16 / 9`, largura 100%, `border-radius: 16px`, `cursor: zoom-in`.
  - Canto inferior esquerdo (`.gal-cap`): legenda translúcida (`rgba(10, 14, 22, 0.68)` + `blur(6px)`) com o texto `gallery[i].caption`;
  - Canto inferior direito (`.gal-count`): contador translúcido `1 de 6`;
  - **Interação:** clicar na foto (ou pressionar `Enter`/`Espaço` com foco) abre o **Lightbox tela cheia** (`#photo-lightbox`) com setas anterior/próxima e atalhos `Esc`, `ArrowLeft` e `ArrowRight`.
- **Faixa horizontal de 6 miniaturas (`.detail-gal-thumbs`):** `grid-template-columns: repeat(6, minmax(0, 1fr))`, `gap: 10px` (`3` colunas em `<= 768px`). Cada miniatura tem `aspect-ratio: 3 / 2`, `border-radius: 9px`, `opacity: 0.72` (sobe para `1` no hover/ativo) e a ativa recebe anel duplo `box-shadow: 0 0 0 2px var(--bg), 0 0 0 4.5px var(--primary)`.

#### 3. Grid de 2 Colunas (`.detail-cols`: `minmax(0, 1fr) 330px`, `gap: 28px`)

##### Coluna Esquerda (`.detail-main`, `gap: 24px`) — Ordem Exata de Cima para Baixo:
1. **Cabeçalho do Imóvel:**
   - H1 `.detail-title` (`clamp(1.55rem, 2.5vw, 1.95rem)`, `Bricolage Grotesque 700`, `#132238`);
   - Endereço com pino `.detail-loc`: `Tijuca, Rio de Janeiro · RJ`;
   - `.detail-price-mobile`: oculto no desktop, exibido em `<= 960px` logo abaixo da localização.
2. **Grid 3×2 de 6 Cards Bege `#f3f1ec` (`.specs-grid`):**
   - `grid-template-columns: repeat(3, minmax(0, 1fr))`, `gap: 10px` (`2` colunas em `<= 520px`).
   - Cada `.spec-card` tem fundo `#f3f1ec`, borda `1px solid rgba(19, 34, 56, 0.06)`, `border-radius: 10px`, `padding: 12px 14px`, valor em destaque (`Bricolage Grotesque 700 19px`, `#132238`) e rótulo abaixo (`12px`, `#5c6472`), nesta ordem fixa:
     1. **`Área`** (`92 m²`)
     2. **`Quartos`** (`3` ou `—`)
     3. **`Suíte`** (`1` ou `—`)
     4. **`Vaga`** (`1` ou `—`)
     5. **`Condomínio`** (`R$ 980` ou `Isento`)
     6. **`IPTU`** (`R$ 210` ou `Isento`)
3. **Seção Dedicada `Tour em vídeo` — SEMPRE VISÍVEL:**
   - **Cabeçalho (`.vid-head`):** H2 **`Tour em vídeo`** à esquerda + botão pílula `.vid-sound-btn` à direita (**`Ligar som`** / **`Desligar som`**, alterna `player.muted` e fica azul-marinho `#132238` quando o som está ligado).
   - **3 Pílulas Seletoras (`.vid-pills`):** renderizadas a partir de `property.videos` (ex.: `▶ Tour real da casa`, `🔊 Apresentadora PT-BR`, `▶ Loteamento time-lapse`). A pílula ativa fica com fundo `#132238` e texto branco.
     - **Auto-unmute inteligente:** ao clicar em um vídeo com `hasAudio: true` (como `Apresentadora PT-BR`), o `app.js` liga o som automaticamente (`player.muted = false; player.volume = 1`), atualiza o botão para `Desligar som` e mostra um toast informativo.
   - **Player `16:9` (`.vid-player-box`):** `border-radius: 14px`, `<video data-detail-player autoplay muted loop playsinline controls preload="metadata" poster="..." src="...">` com **2 badges translúcidos no topo interno** (`top: 12px`, `rgba(10, 14, 22, 0.68)` + `blur(6px)`):
     - **Topo esquerdo (`.vid-badge-left`):** ícone + texto do vídeo ativo (ex.: `Tour real · Flow 16:9` ou `Apresentadora · Áudio PT-BR`);
     - **Topo direito (`.vid-badge-right`):** **`Ana Ribeiro Imóveis`** `· CRECI-RJ 00000-F` (ocultado em `<= 768px`).
4. **Seção `Sobre o imóvel`:**
   - H2 **`Sobre o imóvel`**;
   - Parágrafo editorial (`.detail-summary`, lido de `property.summary` ou `property.description[0]`, `15px`, `line-height: 1.6`);
   - Lista de diferenciais em **2 colunas** (`.detail-difs`, `1` coluna em `<= 768px`): cada item tem um círculo verde `#2f7d5b` (`19×19`) com check branco + texto em semibold (`Varanda com vista livre`, `Sol da manhã`, `A 300 m do metrô`, `Portaria 24 h`).
5. **Seção `Localização` (Mapa SVG Editorial Limpo):**
   - H2 **`Localização`**;
   - Caixa `.map-wrap` (`height: 240px`, `border-radius: 14px`, `border: 1px solid #e4e1d9`, fundo `#edeee6`) contendo um SVG editorial vetorial `viewBox="0 0 640 280"` (0 dependências externas, carregamento instantâneo):
     - Polígonos verdes de parques (`#d3e5cb`), curso d'água suave (`#bcd9ea`), malha de ruas brancas e avenida principal amarela tracejada (`#f8e3a6`);
     - Rótulo do bairro em caixa alta (`property.map.areaLabel`, ex.: `TIJUCA`);
     - Rota pontilhada marinho conectando o imóvel ao ponto de referência: círculo branco com borda `#132238` exibindo `transitCode` (`M`) + legenda `transitLabel` (`Metrô`) + cápsula marinho com `distanceLabel` (`300 m`);
     - Pin terracota `#c85a17` com halo translúcido;
     - Selo branco discreto no canto inferior direito (`.map-note`): `Localização aproximada`.

##### Coluna Direita — Card Branco Sticky (`.detail-aside`, largura `330px`)
- `position: sticky; top: calc(var(--header-h) + 20px)`, fundo `#ffffff`, `border: 1px solid #e4e1d9`, `border-radius: 16px`, `padding: 20px`, `box-shadow: var(--shadow-card)`, `gap: 14px`:
  1. **Bloco de Preço (`.aside-price`):**
     - Eyebrow terracota (`VENDA` ou `ALUGUEL`, `11.5px 700 uppercase`, `letter-spacing: 0.08em`);
     - Preço grande (`Bricolage Grotesque 800 30px`, `#132238`, ex.: `R$ 780.000`);
     - Taxas (`Condomínio R$ 980 · IPTU R$ 210`, `12.5px`, `#5c6472`).
  2. **Botão Principal WhatsApp (`.aside-wa-btn`):**
     - Verde `#15803d` (hover `#136d34`), largura 100%, `border-radius: 10px`, `padding: 12px 14px`, ícone + **`Conversar no WhatsApp`** (abre modal com mensagem pronta citando título, preço e bairro + link real `wa.me`).
  3. **Formulário `Agende uma visita` (`.aside-form`):**
     - Separado por `border-top: 1px solid #e4e1d9`, título **`Agende uma visita`**;
     - Campos: **`Nome`** (`placeholder="Seu nome"`), **`WhatsApp`** (`placeholder="(21) 9 0000-0000"`) e select **`Melhor dia`** (populado por `agency.visitDays`, ex.: `Sábado de manhã`, `Sábado à tarde`, `Domingo de manhã`, `Dia útil à tarde`);
     - Botão azul-marinho `#132238` (`.aside-submit-btn`) escrito **`Pedir visita`** + validação leve de nome/telefone + feedback inline verde (`.form-ok`) + toast.
  4. **Bloco da Corretora (`.aside-agent`):**
     - Separado por `border-top: 1px solid #e4e1d9`;
     - Círculo `40×40` (`.aside-agent-mark`) em bege suave `#f3f1ec` com iniciais `AR` em `#132238`;
     - À direita: **`Ana Ribeiro`** (`brokerName`), `Corretora de imóveis` (`brokerRole`) e `CRECI-RJ 00000-F` (`creci`).

---

### 3.4 Rodapé Compacto Azul-Marinho `#132238` (`.site-footer`)
- Barra única compacta (`background: #132238; padding: 16px 0; margin-top: 32px`), texto `#c9d0de` em `12.5px`:
  - **Esquerda (`.footer-left`):** **`Ana Ribeiro Imóveis`** (branco `13.5px 700` display) + `Ana Ribeiro, corretora de imóveis · CRECI-RJ 00000-F`.
  - **Direita (`.footer-right`):** `Rio de Janeiro · (21) 90000-0000` + `· Demonstração` (em modo demonstração; remover este `<span>` em produção real).

---

### 3.5 Demais Rotas Reais do `js/app.js` e Componentes Globais
- **Listagens (`#/comprar` e `#/alugar`):**
  - Faixa de cabeçalho `.page-band` (eyebrow da região, H1 dinâmico, subtítulo);
  - Barra `.filters-bar` com **6 filtros ao vivo**: `Transação` (`Comprar`/`Alugar`/`Todos`), `Bairro`, `Tipo` (`Apartamento`, `Casa`, `Loteamento`, `Studio`), `Faixa de preço` (dinâmica conforme compra/aluguel), `Quartos` (`1+`, `2+`, `3+`) e busca livre `Buscar`;
  - Barra `.results-toolbar` com contador (`X imóveis encontrados`), botão `Limpar filtros` e select `Ordenar` (`Destaques`, `Menor preço`, `Maior preço`, `Maior área`);
  - Grid `.property-grid` de 3 colunas (ou `.empty-state` com botão `Ver todos os imóveis`).
- **Guia de Bairros (`#/bairros`) e Página SEO do Bairro (`#/bairros/<slug>`):**
  - `#/bairros`: grid 2 colunas (`.nb-index-grid`) com foto `16:9`, nome, selo mono de preço/`m²`, descrição completa, quantidade disponível e botão `Ver imóveis →`.
  - `#/bairros/<slug>`: hero do bairro com breadcrumb (`Início › Bairros › Tijuca`), grid editorial 2 colunas (texto `Por que morar em...` + lista de `highlights` com checks verdes à esquerda; card azul-marinho com `Valor médio de referência` + botão verde WhatsApp à direita), grid dos imóveis filtrados por `neighborhoodSlug` e chips de links cruzados para os demais bairros.
- **Sobre (`#/sobre`):**
  - Faixa superior 2 colunas (`.about-grid`): CRECI, `bioHeadline`, `bio` e grade `.stats-row` (4 KPIs) à esquerda; player `<video controls>` com `agency.presenterVideo` e `agency.presenterPoster` à direita.
  - Faixa inferior (`.capture-grid`): bloco `PARA PROPRIETÁRIOS` com endereço/horário + formulário de captação (`Nome`, `WhatsApp`, `Bairro`, `Objetivo`, `Detalhes do imóvel`, botão marinho `Solicitar avaliação e tour em vídeo`).
- **Componentes Globais (`index.html`):**
  - **Modal WhatsApp (`#wa-modal`):** mostra resumo da corretora, bolha verde com a mensagem pré-preenchida, botão de simulação (em modo demo) e botão/link real `https://wa.me/<whatsappNumber>?text=...` (`target="_blank" rel="noopener noreferrer"`). Em sites de produção real, o clique pode ir direto para o `wa.me` ou abrir o modal sem o aviso de demonstração.
  - **Lightbox (`#photo-lightbox`):** fundo escuro `rgba(9, 15, 26, 0.94)`, imagem central `object-fit: contain`, setas laterais, legenda + contador mono e suporte completo a teclado (`Esc`, `ArrowLeft`, `ArrowRight`).
  - **Toast (`#site-toast`):** aviso flutuante marinho no canto inferior direito (`3.2s`).

---

## 4. Estrutura de Pastas e Arquitetura (Zero-Build ou Astro Static)

### 4.1 Arquitetura Padrão Zero-Build (`modelo-site-corretor/`)
Sem `npm install`, sem build, funciona abrindo direto no navegador e publica grátis em segundos no **Cloudflare Pages** ou **GitHub Pages**:

```text
modelo-site-corretor/
├── index.html                          # Casca HTML5, Google Fonts, OG tags, Favicon SVG AR, JSON-LD dinâmico
├── styles.css                          # Design system completo (2087 linhas, tokens, layout, breakpoints)
├── robots.txt                          # Diretivas de indexação + URL do sitemap.xml
├── sitemap.xml                         # Mapa com Home, rotas, 4 bairros e os 6 slugs exatos dos imóveis
├── .nojekyll                           # Obrigatório no GitHub Pages
├── BLUEPRINT-MODELO-SITE-CORRETOR.md   # Este blueprint (sincronizado com docs/modelo-site-corretor.md)
├── js/
│   ├── cliente-config.js               # ÚNICO arquivo de dados/marca/imóveis a editar por cliente
│   └── app.js                          # Roteador SPA (7 rotas), mapa SVG, player de vídeo, lightbox, JSON-LD
└── assets/                             # SEMPRE nomes 100% em minúsculas, sem espaços nem acentos (Linux!)
    ├── casa-tour-flow.mp4              # Vídeo 16:9 tour real da casa (< 8 MB)
    ├── loteamento-flow.mp4             # Vídeo 16:9 time-lapse do loteamento (< 8 MB)
    ├── apresentadora-habitese-flow.mp4 # Vídeo 16:9 apresentadora com áudio PT-BR (< 8 MB)
    ├── tour-fotos-kenburns.mp4         # Vídeo 16:9 galeria em movimento (< 8 MB)
    ├── habitese-explicativo.mp4        # Vídeo 16:9 apresentação completa com áudio (< 8 MB)
    ├── casa-1-fachada.jpg              # Capa principal / Hero
    ├── casa-2-living.jpg
    ├── loteamento-1-terreno.jpg
    ├── loteamento-2-obra.jpg
    ├── loteamento-3-pronto.jpg
    ├── avatar-apresentadora.jpg
    ├── foto-cozinha.jpg
    ├── foto-quarto.jpg
    ├── foto-banheiro.jpg
    ├── foto-varanda.jpg
    ├── tour-wide-poster.jpg            # Posters 16:9 dos vídeos
    ├── loteamento-poster.jpg
    ├── apresentadora-poster.jpg
    ├── thumb-fachada.jpg               # Miniaturas 480x320
    ├── thumb-sala.jpg
    ├── thumb-cozinha.jpg
    ├── thumb-quarto.jpg
    ├── thumb-banheiro.jpg
    └── thumb-varanda.jpg
```

> **Atenção crítica (Case-Sensitivity):** GitHub Pages e Cloudflare Pages rodam em Linux. `Foto-Sala.JPG` e `foto-sala.jpg` são arquivos diferentes. Mantenha **100% dos nomes em minúsculas**, apenas `a-z`, `0-9` e `-`.

### 4.2 Evolução Opcional para Astro Static + Cloudflare Pages (R$ 0/mês)
Quando a imobiliária superar **15–20 imóveis** ou precisar de URLs limpas sem `#/` com HTML pré-renderizado por imóvel e bairro:
1. Crie com `npm create astro@latest site-cliente -- --template minimal` + `npx astro add sitemap`;
2. Reaproveite 100% do mesmo `styles.css` e do objeto `SITE_CONFIG` (exportado em `src/data/cliente-config.ts`);
3. Gere páginas estáticas com `getStaticPaths()` para `src/pages/imovel/[slug].astro` e `src/pages/bairros/[slug].astro`, preservando exatamente a mesma anatomia da Seção 3;
4. Publique no **Cloudflare Pages** (`Build command: npm run build`, `Output directory: dist`) a **R$ 0/mês** (apenas domínio `.com.br`).

---

## 5. Schema Real de `js/cliente-config.js`

Contrato oficial `window.SITE_CONFIG` — **100% idêntico ao arquivo atual** `modelo-site-corretor/js/cliente-config.js`. Escrito em JavaScript puro sem ES Modules (IIFE `(function () { "use strict"; ... })();`) e mantendo **aspas duplas** nas chaves substituídas por `scripts/criar-site-cliente.ps1`.

```javascript
(function () {
  "use strict";

  window.SITE_CONFIG = {
    /* 1. IDENTIDADE DA IMOBILIÁRIA / CORRETORA */
    agency: {
      initials: "AR",                                   // Monograma quadrado (header) e circular (sidebar)
      name: "Ana Ribeiro Imóveis",                      // Nome comercial
      brokerName: "Ana Ribeiro",                        // Nome da corretora (sidebar + rodapé + mensagens WA)
      brokerRole: "Corretora de imóveis",               // Cargo exibido na sidebar e no rodapé
      creci: "CRECI-RJ 00000-F",                        // Obrigatório (header, vídeo, sidebar, rodapé, JSON-LD)
      city: "Rio de Janeiro",
      state: "RJ",
      region: "Zona Norte",
      regionTag: "RIO DE JANEIRO · ZONA NORTE",
      phoneDisplay: "(21) 90000-0000",
      whatsappNumber: "5521900000000",                  // Somente dígitos com DDI 55
      email: "contato@anaribeiroimoveis.com.br",
      instagram: "@anaribeiroimoveis",
      domain: "anaribeiroimoveis.com.br",               // Sem https:// (usado em canonical e JSON-LD)
      address: "Rua Conde de Bonfim, 420 · Tijuca, Rio de Janeiro - RJ",
      hours: "Seg a Sáb · 09h às 19h",
      visitDays: [                                      // Opções do <select> "Melhor dia" na sidebar
        "Sábado de manhã",
        "Sábado à tarde",
        "Domingo de manhã",
        "Dia útil à tarde"
      ],
      bioHeadline: "Atendimento consultivo com vídeo tour real em cada imóvel",
      bio: "Há 12 anos ajudando famílias e investidores a encontrar o endereço certo na Tijuca, Grajaú, Vila Isabel e Maracanã...",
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
        primary: "#132238",
        accent: "#c85a17",
        accentHover: "#a94910",
        bg: "#f7f6f2",
        surface: "#ffffff"
      }
    },

    /* 2. HERO DA PÁGINA INICIAL */
    hero: {
      eyebrow: "RIO DE JANEIRO · ZONA NORTE",
      title: "Seu próximo endereço na Tijuca e arredores",
      subtitle: "Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.",
      image: "assets/casa-1-fachada.jpg",
      videoPreview: "assets/casa-tour-flow.mp4"
    },

    /* 3. BAIRROS PROGRAMÁTICOS DE SEO LOCAL (#/bairros/<slug>) */
    neighborhoods: [
      {
        slug: "tijuca",                                 // Slugs atuais: tijuca, grajau, vila-isabel, maracana
        name: "Tijuca",
        tagline: "Metrô na porta, ruas arborizadas e infraestrutura completa",
        description: "Texto editorial completo do bairro para SEO local...",
        avgPriceM2: "R$ 8.900 / m²",
        highlights: [
          "4 estações de metrô no bairro",
          "Shopping Tijuca e Polo Gastronômico da Praça Varnhagen",
          "Ruas residenciais arborizadas próximas ao Parque Nacional da Tijuca",
          "Alta liquidez para venda e locação familiar"
        ],
        coverImage: "assets/casa-1-fachada.jpg"
      }
    ],

    /* 4. PORTFÓLIO DE IMÓVEIS (EXATAMENTE 6 IMÓVEIS NO MODELO) */
    properties: [
      {
        id: "imovel-01",
        slug: "apartamento-3-quartos-tijuca",
        code: "AR-101",
        badge: "Novo",                                  // "Novo" | "Tour 4K" | "Lançamento" | "Exclusivo" | "Aluguel"
        title: "Apartamento 3 quartos com varanda na Tijuca",
        transaction: "comprar",                         // "comprar" | "alugar"
        type: "Apartamento",                            // "Apartamento" | "Casa" | "Loteamento" | "Studio"
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Tijuca",
        neighborhoodSlug: "tijuca",                     // Deve bater com neighborhoods[].slug
        street: "Rua Uruguai · A 300 m do Metrô",
        price: 780000,
        priceLabel: "R$ 780.000",
        condoFee: 980,
        iptu: 210,
        areaM2: 92,
        bedrooms: 3,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: "assets/casa-1-fachada.jpg",
        /* Exatamente 6 fotos para preencher a faixa de 6 miniaturas */
        gallery: [
          { src: "assets/casa-1-fachada.jpg", thumb: "assets/casa-1-fachada.jpg", label: "Fachada", caption: "Fachada arquitetônica contemporânea · Foto real" },
          { src: "assets/casa-2-living.jpg", thumb: "assets/casa-2-living.jpg", label: "Living", caption: "Living integrado e cozinha gourmet · Foto real" },
          { src: "assets/loteamento-3-pronto.jpg", thumb: "assets/loteamento-3-pronto.jpg", label: "Entorno", caption: "Vista aérea e entorno arborizado · Foto real" },
          { src: "assets/foto-cozinha.jpg", thumb: "assets/thumb-cozinha.jpg", label: "Cozinha", caption: "Cozinha planejada com ilha central e armários" },
          { src: "assets/foto-varanda.jpg", thumb: "assets/thumb-varanda.jpg", label: "Varanda", caption: "Varanda com vista livre e sol da manhã" },
          { src: "assets/foto-quarto.jpg", thumb: "assets/thumb-quarto.jpg", label: "Suíte", caption: "Suíte principal espaçosa com armários planejados" }
        ],
        /* 3 pílulas seletoras da seção dedicada "Tour em vídeo" */
        videos: [
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",                           // "play" | "audio"
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Tour real · Flow 16:9",         // Badge translúcido superior esquerdo dentro do player
            badge: "Tour real · Flow 16:9",
            hasAudio: false
          },
          {
            id: "apresentadora",
            label: "Apresentadora PT-BR",
            pillIcon: "audio",
            src: "assets/apresentadora-habitese-flow.mp4",
            poster: "assets/apresentadora-poster.jpg",
            badgeLeft: "Apresentadora · Áudio PT-BR",
            badge: "Apresentadora · Áudio PT-BR",
            hasAudio: true                              // Ativa auto-unmute ao clicar na pílula
          },
          {
            id: "loteamento",
            label: "Loteamento time-lapse",
            pillIcon: "play",
            src: "assets/loteamento-flow.mp4",
            poster: "assets/loteamento-poster.jpg",
            badgeLeft: "Loteamento · Flow 16:9",
            badge: "Loteamento · Flow 16:9",
            hasAudio: false
          }
        ],
        summary: "Apartamento de 92 m² com sala integrada à varanda, cozinha com ilha, suíte e dois quartos. A 300 metros do metrô, em rua arborizada da Tijuca.",
        description: [
          "Apartamento de 92 m² com sala integrada à varanda, cozinha com ilha, suíte e dois quartos. A 300 metros do metrô, em rua arborizada da Tijuca.",
          "A planta bem resolvida privilegia iluminação natural e ventilação cruzada...",
          "Edifício com portaria 24 horas, elevadores modernizados e 1 vaga de garagem na escritura..."
        ],
        /* 4 diferenciais curtos exibidos em 2 colunas com checks verdes */
        features: [
          "Varanda com vista livre",
          "Sol da manhã",
          "A 300 m do metrô",
          "Portaria 24 h"
        ],
        /* Dados dinâmicos do Mapa SVG Editorial */
        map: {
          areaLabel: "TIJUCA",                          // Nome do bairro em maiúsculas sobre o mapa
          transitLabel: "Metrô",                        // Ex.: "Metrô", "Praça", "Parque", "Boulevard"
          transitCode: "M",                             // 1 letra dentro do círculo branco (M, P, B...)
          distanceLabel: "300 m",                       // Texto dentro da cápsula azul-marinho
          note: "Localização aproximada"                // Selo discreto no canto inferior direito
        },
        seoTitle: "Apartamento 3 quartos com varanda na Tijuca, a 300 m do metrô",
        seoDescription: "Apartamento de 92 m² com sala integrada à varanda, cozinha com ilha, suíte e 1 vaga a 300 m do metrô na Tijuca.",
        nearby: [
          "Metrô Uruguai — 4 min a pé (300 m)",
          "Supermercado Mundial e Zona Sul — 350 m"
        ]
      }
    ]
  };
})();
```

### Slugs Oficiais dos 6 Imóveis do Modelo (100% sincronizados com `sitemap.xml`)
| # | Slug | Transação | Tipo | Bairro | Preço |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `apartamento-3-quartos-tijuca` | `comprar` | Apartamento | Tijuca | R$ 780.000 |
| 2 | `casa-alto-padrao-3-suites-tijuca` | `comprar` | Casa | Tijuca | R$ 1.680.000 |
| 3 | `condominio-reserva-tijuca-lotes` | `comprar` | Loteamento | Tijuca | R$ 420.000 |
| 4 | `apartamento-3-quartos-varanda-grajau` | `alugar` | Apartamento | Grajaú | R$ 3.850/mês |
| 5 | `apartamento-garden-vila-isabel` | `comprar` | Apartamento | Vila Isabel | R$ 620.000 |
| 6 | `studio-metro-maracana` | `alugar` | Studio | Maracanã | R$ 2.350/mês |

---

## 6. Padrão de Mídia (`ffmpeg`), SEO e Compliance

### 6.1 Padronização de Vídeos e Fotos com `ffmpeg`

#### Vídeo `16:9` para web (`1280×720`, H.264 `yuv420p`, `faststart`, AAC `48 kHz`, meta `< 8 MB`)
```bash
ffmpeg -y -i entrada.mp4 \
  -vf "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,fps=24" \
  -c:v libx264 -profile:v high -level 4.0 -pix_fmt yuv420p -crf 24 -preset slow \
  -movflags +faststart \
  -c:a aac -ar 48000 -b:a 128k \
  assets/nome-do-video.mp4
```
> Se passar de `8 MB`, suba `-crf` para `26` ou `27`. Se o vídeo for puramente visual (sem fala), troque `-c:a aac -ar 48000 -b:a 128k` por `-an`.

#### Poster `.jpg` (`1280×720`) a partir do vídeo
```bash
ffmpeg -y -ss 00:00:01 -i assets/nome-do-video.mp4 -vframes 1 -q:v 3 assets/nome-do-video-poster.jpg
```

#### Fotos principais (`1600×1067`) e miniaturas (`480×320`)
```bash
# Foto principal (~150-260 KB)
ffmpeg -y -i foto-original.jpg \
  -vf "scale=1600:1067:force_original_aspect_ratio=increase,crop=1600:1067" \
  -q:v 4 assets/foto-ambiente.jpg

# Miniatura (~25-50 KB)
ffmpeg -y -i assets/foto-ambiente.jpg \
  -vf "scale=480:320:force_original_aspect_ratio=increase,crop=480:320" \
  -q:v 5 assets/thumb-ambiente.jpg
```

### 6.2 SEO Estruturado (JSON-LD Dinâmico, `sitemap.xml` e `robots.txt`)
O `js/app.js` atualiza automaticamente em cada rota o `<title>`, `meta[name="description"]`, tags `og:*`, `<link rel="canonical">` e o bloco `<script id="seo-jsonld" type="application/ld+json">`:
- **Home, Listagens, Bairros e Sobre:** injeta **`RealEstateAgent`** (`name`, `url`, `telephone`, `email`, `identifier` com CRECI, `areaServed` e `PostalAddress`).
- **Página do Imóvel (`#/imovel/<slug>`):** injeta **`RealEstateListing`** completo com `offers` (`price`, `priceCurrency: "BRL"`, `businessFunction`: `Sell` ou `LeaseOut`), `mainEntity` (`House` / `Apartment` / `Residence` com `floorSize` em `MTK`, `numberOfBedrooms`, `address`, `amenityFeature`), `provider` (`RealEstateAgent` + CRECI) e **`video` (`VideoObject`)** apontando para o vídeo principal do imóvel e seu `thumbnailUrl`.

#### `robots.txt`
```txt
User-agent: *
Allow: /

Sitemap: https://seudominio.com.br/sitemap.xml
```

#### `sitemap.xml` (com os 6 slugs sincronizados com `js/cliente-config.js`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://seudominio.com.br/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://seudominio.com.br/comprar/</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/alugar/</loc><changefreq>daily</changefreq><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/bairros/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/sobre/</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>
  <url><loc>https://seudominio.com.br/bairros/tijuca/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/bairros/grajau/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/bairros/vila-isabel/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/bairros/maracana/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/imovel/apartamento-3-quartos-tijuca/</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/imovel/casa-alto-padrao-3-suites-tijuca/</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/imovel/condominio-reserva-tijuca-lotes/</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://seudominio.com.br/imovel/apartamento-3-quartos-varanda-grajau/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/imovel/apartamento-garden-vila-isabel/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://seudominio.com.br/imovel/studio-metro-maracana/</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
</urlset>
```

### 6.3 Performance (Core Web Vitals) e Compliance Obrigatório
- [ ] **Performance:** `aspect-ratio` em todas as fotos/vídeos (`4/3` cards, `16/9` galeria e player, `3/2` miniaturas) para CLS `~0`; `loading="lazy"` nos cards e miniaturas; `<video preload="metadata" poster="...">`; zero frameworks pesados.
- [ ] **CRECI obrigatório:** visível no Header, no badge do vídeo, no bloco da corretora na sidebar, no Rodapé e no JSON-LD (`identifier`).
- [ ] **Regra #2 — Avatar sintético ou autorização expressa de rosto/voz:** toda apresentadora humana real exige **termo de consentimento assinado** vinculado a um `consentId` (ex.: `CONSENT-HAB-2026-001`). **Sem termo assinado, usar exclusivamente avatar 100% sintético** — jamais clonar rosto ou voz de terceiros sem autorização documental.
- [ ] **Fidelidade arquitetônica:** vídeos gerados a partir das fotos reais do imóvel não podem inventar cômodos, ocultar defeitos estruturais ou distorcer medidas; simulações de loteamento/obra devem deixar claro o estágio do empreendimento.
- [ ] **Selo de IA em redes sociais:** ao distribuir os vídeos em Reels/TikTok/Shorts, ativar as flags oficiais (`is_ai_generated=true` Meta, `is_aigc: true` TikTok, `containsSyntheticMedia: true` YouTube) e categoria especial `HOUSING` em Meta Ads.
- [ ] **Modo Demonstração vs. Produção Real:** em demonstrações comerciais manter os avisos discretos de demonstração no rodapé/modal/formulários; ao publicar para cliente real, remover o texto `· Demonstração` do rodapé e conectar o WhatsApp real (`wa.me`).

---

## 7. Prompt Mestre Universal (Antigravity + Claude Code)

> **Como usar:** copie todo o bloco abaixo, preencha os campos `[PREENCHER: ...]` e envie junto com este arquivo `BLUEPRINT-MODELO-SITE-CORRETOR.md` **no Antigravity OU no Claude Code**. Funciona tanto em pasta vazia quanto sobre uma cópia de `modelo-site-corretor/`.

```markdown
Você vai construir (ou personalizar) um site completo, pixel-perfect, responsivo e pronto para publicação de uma corretora/imobiliária seguindo 100% do manual anexo `BLUEPRINT-MODELO-SITE-CORRETOR.md`.

### DADOS DO NOVO CLIENTE
- **Nome da Imobiliária / Corretora:** [PREENCHER: ex. Oliveira & Costa Imóveis]
- **Iniciais do Monograma (2 letras):** [PREENCHER: ex. OC]
- **Corretor(a) Responsável e Cargo:** [PREENCHER: ex. Carla Oliveira · Corretora de imóveis]
- **CRECI:** [PREENCHER: ex. CRECI-SP 12345-F]
- **Cidade, UF e Região:** [PREENCHER: ex. São Paulo, SP · Zona Sul]
- **Bairros de Atuação (3 a 6 bairros):** [PREENCHER: ex. Moema, Vila Mariana, Brooklin, Campo Belo]
- **WhatsApp (exibição e número com DDI 55):** [PREENCHER: ex. (11) 99999-9999 / 5511999999999]
- **E-mail, Instagram e Domínio:** [PREENCHER: ex. contato@dominio.com.br | @perfil | dominio.com.br]
- **Endereço, Horário e Opções de "Melhor dia" para visita:** [PREENCHER: ex. Av. Ibirapuera, 1500 · Seg a Sáb 09h às 19h · Sábado de manhã / Sábado à tarde / Domingo de manhã / Dia útil à tarde]
- **Paleta de Cores:** [PREENCHER: "Manter padrão exato do blueprint (#fbfaf6/#f7f6f2 fundo, #ffffff cards, #f3f1ec specs, #132238 marinho, #c85a17 terracota, #15803d WhatsApp)" OU informar hexadecimais]
- **Modo de Entrega:** [PREENCHER: "Produção real (sem avisos de demonstração, WhatsApp real)" OU "Demonstração comercial (com avisos discretos de demonstração)"]
- **Arquitetura desejada:** [PREENCHER: "Zero-Build HTML/CSS/JS (padrão rápido)" OU "Astro Static + Cloudflare Pages"]
- **Pasta com Fotos e Vídeos do Cliente:** [PREENCHER: ex. ./assets/ ou caminho da pasta local]
- **Lista de Imóveis (6 imóveis recomendados — título, comprar/alugar, tipo, bairro, preço, condomínio, IPTU, m², quartos, suítes, vagas, resumo, 4 diferenciais curtos, referência/distância para o mapa SVG, 6 fotos e até 3 vídeos):**
  [PREENCHER: cole aqui os imóveis ou peça para estruturar a partir dos arquivos em assets/]

### CHECKLIST OBRIGATÓRIO DE FIDELIDADE PIXEL-PERFECT
1. **Design System exato (Seção 2):**
   - Fontes Google Fonts: `Bricolage Grotesque` (500–800), `Figtree` (400–700) e `JetBrains Mono` (400–600).
   - Tokens exatos (`#fbfaf6`/`#f7f6f2`, `#ffffff`, `#f3f1ec`, `#132238`, `#c85a17`, `#15803d`, `#2f7d5b`), containers `1120px` e `1040px`, header `64px` e breakpoints `960px`, `768px`, `520px`.
   - Site em tela cheia — ZERO moldura de navegador falso, ZERO barra escura de protótipo no topo.
2. **Header limpo e Rodapé compacto (Seções 3.1 e 3.4):**
   - Header: monograma quadrado `38×38` + Nome + CRECI à esquerda; **apenas** `Comprar`, `Alugar`, `Bairros`, `Sobre` + pílula branca WhatsApp à direita (sem botão de favoritos nem extras no header) + drawer mobile em `<= 768px`.
   - Rodapé compacto azul-marinho `#132238` em barra única (`.footer-bar`).
3. **Home (`#/`) fiel (Seção 3.2):**
   - Hero full-bleed (`min-height: 410px`) com barra de busca branca flutuante (`Comprar`/`Alugar` + campo texto + botão terracota `Buscar`);
   - Seção `Imóveis em destaque` com contador (`6 imóveis`), grid 3 colunas, selo `Novo`/categoria e badge translúcido `▶ Tour em vídeo`;
   - Seção `Bairros atendidos` com 4 cards SEO (`16:11`) linkando para `#/bairros/<slug>`.
4. **Página do Imóvel (`#/imovel/<slug>`) — ORDEM EXATA OBRIGATÓRIA (Seção 3.3):**
   - (1) Breadcrumb (`Imóveis › Cidade › Bairro`);
   - (2) Galeria full-width `16:9` arredondada **sempre fotos** (sem abas escondendo o vídeo!), com legenda inferior esquerda, contador `1 de 6` inferior direito, **Lightbox tela cheia** ao clicar/Enter e **faixa horizontal de 6 miniaturas** `3:2` logo abaixo;
   - (3) Grid de 2 colunas (`minmax(0, 1fr) 330px`):
     - **Coluna Esquerda:** Título + endereço/pin → **Grid 3×2 de 6 cards bege `#f3f1ec`** (`Área`, `Quartos`, `Suíte`, `Vaga`, `Condomínio`, `IPTU`) → **Seção dedicada `Tour em vídeo` SEMPRE VISÍVEL** (cabeçalho com botão `Ligar som`, **3 pílulas seletoras** com auto-unmute quando `hasAudio: true`, player `16:9` com **2 badges translúcidos no topo interno**: esquerda tipo do vídeo, direita Nome + CRECI) → **`Sobre o imóvel`** (parágrafo `summary` + grid 2 colunas com checks circulares verdes `#2f7d5b`) → **`Localização`** (mapa SVG editorial limpo alimentado por `property.map` com nome do bairro, círculo de transporte, distância, pin terracota `#c85a17` e `Localização aproximada`);
     - **Coluna Direita (sticky):** `VENDA`/`ALUGUEL` → Preço grande (`30px`) → `Condomínio` + `IPTU` → Botão verde `#15803d` **`Conversar no WhatsApp`** → Formulário **`Agende uma visita`** (`Nome`, `WhatsApp`, select `Melhor dia`, botão marinho **`Pedir visita`**) → Bloco circular bege `AR` + `brokerName` + `brokerRole` + `CRECI`.
5. **Demais Rotas Reais e Dados (Seções 3.5 e 5):**
   - Implementar todas as 7 rotas (`#/`, `#/comprar`, `#/alugar`, `#/bairros`, `#/bairros/<slug>`, `#/imovel/<slug>`, `#/sobre`) lendo 100% de `window.SITE_CONFIG` em `js/cliente-config.js` (JS puro sem ESM, compatível com `scripts/criar-site-cliente.ps1`).
6. **Mídia, SEO, Compliance e Validação Final (Seção 6):**
   - Padronizar vídeos (`1280×720`, H.264 `yuv420p`, `faststart`, `< 8 MB`) e fotos (`1600×1067` / thumbs `480×320`) com `ffmpeg` se necessário; garantir nomes 100% em minúsculas sem espaços/acentos;
   - Gerar `robots.txt`, `sitemap.xml` (com os slugs exatos de todos os imóveis e bairros), `.nojekyll`, Open Graph e JSON-LD (`RealEstateAgent`, `RealEstateListing` e `VideoObject`);
   - Respeitar CRECI visível e Regra #2 (avatar sintético ou apresentadora real somente com termo de consentimento assinado);
   - Antes de concluir: rodar `node --check js/cliente-config.js` e `node --check js/app.js`, validar que 100% dos caminhos de `assets/` existem no disco com grafia exata e entregar resumo com os passos prontos de publicação no GitHub Pages / Cloudflare Pages.
```
