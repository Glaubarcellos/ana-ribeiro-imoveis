/* ============================================================================
 * MODELO DE SITE DO CORRETOR — ARQUIVO CENTRAL DE CONFIGURAÇÃO E DADOS
 * ============================================================================
 * Como clonar este site para um novo cliente imobiliário (3 passos):
 *   1. Atualize o bloco `agency` com marca, CRECI, WhatsApp, endereço e cores.
 *   2. Ajuste o `hero` e os bairros atendidos em `neighborhoods` (SEO local).
 *   3. Cadastre os imóveis em `properties` apontando para os arquivos em `assets/`.
 *
 * IMPORTANTE:
 *   - JavaScript puro (sem ES Modules) carregado via <script src="js/cliente-config.js">.
 *   - Mantém aspas duplas nas chaves editadas por `scripts/criar-site-cliente.ps1`.
 *   - Mantém nomes de arquivos em `assets/` exatamente em minúsculas (case-sensitive
 *     para publicação no GitHub Pages e Cloudflare Pages).
 *   - Dados abaixo são demonstrativos para o modelo "Ana Ribeiro Imóveis".
 * ========================================================================== */

(function () {
  "use strict";

  window.SITE_CONFIG = {
    /* ------------------------------------------------------------------------
     * 1. IDENTIDADE DA IMOBILIÁRIA / CORRETORA
     * ---------------------------------------------------------------------- */
    agency: {
      initials: "AR",
      name: "Ana Ribeiro Imóveis",
      brokerName: "Ana Ribeiro",
      brokerRole: "Corretora de imóveis",
      creci: "CRECI-RJ 00000-F",
      city: "Rio de Janeiro",
      state: "RJ",
      region: "Zona Norte",
      regionTag: "RIO DE JANEIRO · ZONA NORTE",
      phoneDisplay: "(21) 90000-0000",
      whatsappNumber: "5521900000000",
      email: "contato@anaribeiroimoveis.com.br",
      instagram: "@anaribeiroimoveis",
      domain: "anaribeiroimoveis.com.br",
      address: "Rua Conde de Bonfim, 420 · Tijuca, Rio de Janeiro - RJ",
      hours: "Seg a Sáb · 09h às 19h",
      visitDays: [
        "Sábado de manhã",
        "Sábado à tarde",
        "Domingo de manhã",
        "Dia útil à tarde"
      ],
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
      /* Paleta editorial de alto padrão (aplicada como CSS custom properties) */
      theme: {
        primary: "#132238",
        accent: "#c85a17",
        accentHover: "#a94910",
        bg: "#f7f6f2",
        surface: "#ffffff"
      }
    },

    /* ------------------------------------------------------------------------
     * 2. HERO DA PÁGINA INICIAL
     * ---------------------------------------------------------------------- */
    hero: {
      eyebrow: "RIO DE JANEIRO · ZONA NORTE",
      title: "Seu próximo endereço na Tijuca e arredores",
      subtitle: "Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.",
      image: "assets/casa-1-fachada.jpg",
      videoPreview: "assets/casa-tour-flow.mp4"
    },

    /* ------------------------------------------------------------------------
     * 3. BAIRROS PROGRAMÁTICOS DE SEO LOCAL (#/bairros/<slug>)
     * Cada item gera uma página dedicada com texto editorial e filtro próprio.
     * ---------------------------------------------------------------------- */
    neighborhoods: [
      {
        slug: "tijuca",
        name: "Tijuca",
        tagline: "Metrô na porta, ruas arborizadas e infraestrutura completa",
        description: "Um dos bairros mais tradicionais e completos do Rio de Janeiro, a Tijuca combina fácil acesso ao Centro e à Zona Sul via Linha 1 do Metrô (estações Uruguai, Saens Peña, São Francisco Xavier e Afonso Pena) com comércio forte, escolas renomadas, gastronomia e a proximidade da Floresta da Tijuca.",
        avgPriceM2: "R$ 8.900 / m²",
        highlights: [
          "4 estações de metrô no bairro",
          "Shopping Tijuca e Polo Gastronômico da Praça Varnhagen",
          "Ruas residenciais arborizadas próximas ao Parque Nacional da Tijuca",
          "Alta liquidez para venda e locação familiar"
        ],
        coverImage: "assets/casa-1-fachada.jpg"
      },
      {
        slug: "grajau",
        name: "Grajaú",
        tagline: "Clima de bairro-jardim, praças tranquilas e apartamentos amplos",
        description: "Projetado como bairro-jardim, o Grajaú preserva o charme das ruas silenciosas e sombreadas ao redor da Praça Edmundo Rego e da Reserva Florestal do Grajaú. Muito procurado por famílias que valorizam plantas generosas, varandas arejadas e segurança no dia a dia.",
        avgPriceM2: "R$ 7.600 / m²",
        highlights: [
          "Praça Edmundo Rego e Parque Estadual do Grajaú",
          "Prédios baixos com plantas amplas e ventilação natural",
          "Comércio de vizinhança, padarias artesanais e bares tradicionais",
          "Acesso rápido à Tijuca, Méier e Linha Amarela"
        ],
        coverImage: "assets/foto-varanda.jpg"
      },
      {
        slug: "vila-isabel",
        name: "Vila Isabel",
        tagline: "Tradição cultural, Boulevard 28 de Setembro e excelente custo-benefício",
        description: "Berço do samba e da vida boêmia carioca, Vila Isabel une praticidade urbana e imóveis bem distribuídos ao longo do Boulevard 28 de Setembro. Próxima ao Shopping Iguatemi/Boulevard, hospitais universitários e universidades, oferece ótima relação entre metragem e preço.",
        avgPriceM2: "R$ 7.100 / m²",
        highlights: [
          "Boulevard 28 de Setembro com comércio completo a pé",
          "Shopping Boulevard e Praça Barão de Drummond",
          "Forte demanda de famílias e profissionais da área da saúde",
          "Fácil conexão para a Tijuca, Maracanã e Centro"
        ],
        coverImage: "assets/foto-cozinha.jpg"
      },
      {
        slug: "maracana",
        name: "Maracanã",
        tagline: "Mobilidade total com metrô, trem, UERJ e parques esportivos",
        description: "Localizado no encontro entre Tijuca, Vila Isabel e São Cristóvão, o Maracanã se destaca pela mobilidade incomparável — integração de metrô e trem, ciclovias planas e acesso imediato à UERJ, CEFET e Parque da Quinta da Boa Vista. Excelente para quem busca praticidade e rentabilidade em locação.",
        avgPriceM2: "R$ 7.800 / m²",
        highlights: [
          "Integração Metrô + SuperVia na estação Maracanã",
          "Ao lado da UERJ, CEFET-RJ e Complexo Esportivo do Maracanã",
          "Perfil plano ideal para caminhadas e ciclovias",
          "Alta procura de estudantes, médicos e executivos"
        ],
        coverImage: "assets/foto-quarto.jpg"
      }
    ],

    /* ------------------------------------------------------------------------
     * 4. PORTFÓLIO DE IMÓVEIS (EXATAMENTE 6 IMÓVEIS COMPLETOS)
     * Cada imóvel traz: 6 fotos reais, 3 vídeos seletáveis, summary, features
     * curtas, state e dados dinâmicos do mapa SVG (`map`).
     * ---------------------------------------------------------------------- */
    properties: [
      /* ----------------------------------------------------------------------
       * IMÓVEL #1 — Destaque principal da Home (Badge "Novo")
       * Espelho exato do imóvel-modelo da Ana Ribeiro Imóveis (Tijuca · 92 m²)
       * -------------------------------------------------------------------- */
      {
        id: "imovel-01",
        slug: "apartamento-3-quartos-tijuca",
        code: "AR-101",
        badge: "Novo",
        title: "Apartamento 3 quartos com varanda na Tijuca",
        transaction: "comprar",
        type: "Apartamento",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Tijuca",
        neighborhoodSlug: "tijuca",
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
        gallery: [
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Fachada",
            caption: "Fachada arquitetônica contemporânea · Foto real"
          },
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Living",
            caption: "Living integrado e cozinha gourmet · Foto real"
          },
          {
            src: "assets/loteamento-3-pronto.jpg",
            thumb: "assets/loteamento-3-pronto.jpg",
            label: "Entorno",
            caption: "Vista aérea e entorno arborizado · Foto real"
          },
          {
            src: "assets/foto-cozinha.jpg",
            thumb: "assets/thumb-cozinha.jpg",
            label: "Cozinha",
            caption: "Cozinha planejada com ilha central e armários"
          },
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Varanda",
            caption: "Varanda com vista livre e sol da manhã"
          },
          {
            src: "assets/foto-quarto.jpg",
            thumb: "assets/thumb-quarto.jpg",
            label: "Suíte",
            caption: "Suíte principal espaçosa com armários planejados"
          }
        ],
        videos: [
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Tour real · Flow 16:9",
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
            hasAudio: true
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
          "A planta bem resolvida privilegia iluminação natural e ventilação cruzada, com sol da manhã na varanda de vista livre e acabamentos prontos para entrar.",
          "Edifício com portaria 24 horas, elevadores modernizados e 1 vaga de garagem na escritura. Documentação pronta para financiamento bancário e uso de FGTS."
        ],
        features: [
          "Varanda com vista livre",
          "Sol da manhã",
          "A 300 m do metrô",
          "Portaria 24 h"
        ],
        map: {
          areaLabel: "TIJUCA",
          transitLabel: "Metrô",
          transitCode: "M",
          distanceLabel: "300 m",
          note: "Localização aproximada"
        },
        seoTitle: "Apartamento 3 quartos com varanda na Tijuca, a 300 m do metrô",
        seoDescription: "Apartamento de 92 m² com sala integrada à varanda, cozinha com ilha, suíte e 1 vaga a 300 m do metrô na Tijuca. Veja o tour em vídeo com Ana Ribeiro Imóveis.",
        nearby: [
          "Metrô Uruguai — 4 min a pé (300 m)",
          "Supermercado Mundial e Zona Sul — 350 m",
          "Tijuca Tênis Clube — 8 min a pé",
          "Shopping Tijuca — 6 min de carro",
          "Polo gastronômico da Rua Uruguai — 200 m"
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #2 — Casa contemporânea de alto padrão na Tijuca (240 m²)
       * -------------------------------------------------------------------- */
      {
        id: "imovel-02",
        slug: "casa-alto-padrao-3-suites-tijuca",
        code: "AR-102",
        badge: "Tour 4K",
        title: "Casa de alto padrão com 3 suítes e living integrado na Tijuca",
        transaction: "comprar",
        type: "Casa",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Tijuca",
        neighborhoodSlug: "tijuca",
        street: "Rua Professor Gabizo · Próximo ao Metrô Afonso Pena",
        price: 1680000,
        priceLabel: "R$ 1.680.000",
        condoFee: 520,
        iptu: 380,
        areaM2: 240,
        bedrooms: 3,
        suites: 3,
        bathrooms: 4,
        parking: 2,
        cover: "assets/casa-2-living.jpg",
        gallery: [
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Living",
            caption: "Living integrado em dois ambientes com luz natural · Foto real"
          },
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Fachada",
            caption: "Fachada contemporânea em linhas retas · Foto real"
          },
          {
            src: "assets/foto-cozinha.jpg",
            thumb: "assets/thumb-cozinha.jpg",
            label: "Cozinha",
            caption: "Cozinha gourmet com ilha central e bancada clara"
          },
          {
            src: "assets/foto-quarto.jpg",
            thumb: "assets/thumb-quarto.jpg",
            label: "Suíte",
            caption: "Suíte master com closet e ventilação cruzada"
          },
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Varanda",
            caption: "Varanda acolhedora com vista livre e área externa"
          },
          {
            src: "assets/foto-banheiro.jpg",
            thumb: "assets/thumb-banheiro.jpg",
            label: "Banheiro",
            caption: "Banheiro da suíte com box em vidro temperado"
          }
        ],
        videos: [
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Tour real · Flow 16:9",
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
            hasAudio: true
          },
          {
            id: "galeria",
            label: "Tour das fotos",
            pillIcon: "play",
            src: "assets/tour-fotos-kenburns.mp4",
            poster: "assets/casa-2-living.jpg",
            badgeLeft: "Galeria em movimento · HD",
            badge: "Galeria em movimento · HD",
            hasAudio: false
          }
        ],
        summary: "Casa contemporânea de 240 m² em condomínio fechado na Tijuca, com living integrado, cozinha gourmet com ilha, 3 suítes e 2 vagas cobertas a 450 m do metrô.",
        description: [
          "Casa contemporânea de 240 m² em condomínio fechado na Tijuca, com living integrado, cozinha gourmet com ilha, 3 suítes e 2 vagas cobertas a 450 m do metrô.",
          "No térreo, a sala ampla se conecta à cozinha planejada e à varanda com vista livre sob sol da manhã. O projeto reúne porcelanato de grande formato e marcenaria sob medida.",
          "No pavimento superior, são 3 suítes silenciosas — sendo a principal com closet — com documentação pronta para financiamento bancário e uso de FGTS."
        ],
        features: [
          "3 suítes (master com closet)",
          "Living integrado com sol da manhã",
          "Condomínio fechado 24 h",
          "2 vagas livres e cobertas"
        ],
        map: {
          areaLabel: "TIJUCA",
          transitLabel: "Metrô",
          transitCode: "M",
          distanceLabel: "450 m",
          note: "Localização aproximada"
        },
        seoTitle: "Casa de alto padrão com 3 suítes na Tijuca | 240 m² com vídeo tour",
        seoDescription: "Conheça pelo tour em vídeo esta casa de 240 m² com 3 suítes, living integrado, cozinha com ilha e 2 vagas na Tijuca, Rio de Janeiro.",
        nearby: [
          "Metrô Afonso Pena — 6 min a pé (450 m)",
          "Praça Afonso Pena — 5 min a pé",
          "Shopping Tijuca — 7 min de carro",
          "Colégio Militar e escolas tradicionais — 600 m",
          "Supermercados, farmácias e hortifrúti — 250 m"
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #3 — Loteamento com evolução real em 3 etapas (Badge "Lançamento")
       * -------------------------------------------------------------------- */
      {
        id: "imovel-03",
        slug: "condominio-reserva-tijuca-lotes",
        code: "AR-103",
        badge: "Lançamento",
        title: "Condomínio Reserva Tijuca — Lotes residenciais de 360 m²",
        transaction: "comprar",
        type: "Loteamento",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Tijuca",
        neighborhoodSlug: "tijuca",
        street: "Estrada das Furnas · Alto da Tijuca",
        price: 420000,
        priceLabel: "R$ 420.000",
        condoFee: 460,
        iptu: 120,
        areaM2: 360,
        bedrooms: 0,
        suites: 0,
        bathrooms: 0,
        parking: 0,
        cover: "assets/loteamento-3-pronto.jpg",
        gallery: [
          {
            src: "assets/loteamento-3-pronto.jpg",
            thumb: "assets/loteamento-3-pronto.jpg",
            label: "Pronto",
            caption: "Etapa 3 (Pronto) · Ruas pavimentadas, lotes demarcados e áreas verdes · Foto real"
          },
          {
            src: "assets/loteamento-2-obra.jpg",
            thumb: "assets/loteamento-2-obra.jpg",
            label: "Obra",
            caption: "Etapa 2 (Obra) · Drenagem pluvial, guias e infraestrutura subterrânea · Foto real"
          },
          {
            src: "assets/loteamento-1-terreno.jpg",
            thumb: "assets/loteamento-1-terreno.jpg",
            label: "Terreno",
            caption: "Etapa 1 (Terreno) · Área original regularizada junto à Mata Atlântica · Foto real"
          },
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Projeto",
            caption: "Referência arquitetônica contemporânea para construção no lote"
          },
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Living",
            caption: "Sugestão de living integrado com iluminação natural"
          },
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Verde",
            caption: "Integração com o verde e clima ameno do Alto da Tijuca"
          }
        ],
        videos: [
          {
            id: "loteamento",
            label: "Loteamento time-lapse",
            pillIcon: "play",
            src: "assets/loteamento-flow.mp4",
            poster: "assets/loteamento-poster.jpg",
            badgeLeft: "Loteamento · Flow 16:9",
            badge: "Loteamento · Flow 16:9",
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
            hasAudio: true
          },
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Tour real · Flow 16:9",
            badge: "Tour real · Flow 16:9",
            hasAudio: false
          }
        ],
        summary: "Lotes residenciais planos de 360 m² no Alto da Tijuca, prontos para construir com matrícula individualizada, ruas pavimentadas e portaria 24 horas junto ao verde.",
        description: [
          "Lotes residenciais planos de 360 m² no Alto da Tijuca, prontos para construir com matrícula individualizada, ruas pavimentadas e portaria 24 horas junto ao verde.",
          "O Condomínio Reserva Tijuca oferece infraestrutura entregue com drenagem completa, rede elétrica, paisagismo e acesso rápido tanto para a Tijuca quanto para a Barra.",
          "Assista ao vídeo time-lapse das 3 etapas reais e acompanhe a transformação completa do terreno até o loteamento urbanizado."
        ],
        features: [
          "Lotes planos de 360 m²",
          "Matrícula e RGI regularizados",
          "Infraestrutura 100% entregue",
          "Portaria 24 h junto ao verde"
        ],
        map: {
          areaLabel: "ALTO DA TIJUCA",
          transitLabel: "Parque",
          transitCode: "P",
          distanceLabel: "4 min",
          note: "Localização aproximada"
        },
        seoTitle: "Condomínio Reserva Tijuca | Lotes de 360 m² prontos para construir",
        seoDescription: "Lotes residenciais de 360 m² em condomínio fechado no Alto da Tijuca com infraestrutura entregue e vídeo time-lapse das 3 etapas.",
        nearby: [
          "Parque Nacional da Tijuca — 4 min de carro",
          "Praça Afonso Viseu (Alto da Boa Vista) — 5 min",
          "Metrô Uruguai — 12 min de carro",
          "Acesso Barra da Tijuca (Estrada das Furnas) — 10 min",
          "Trilhas ecológicas e mirantes — 1,5 km"
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #4 — Locação no Grajaú (Apartamento 3 quartos com varanda)
       * -------------------------------------------------------------------- */
      {
        id: "imovel-04",
        slug: "apartamento-3-quartos-varanda-grajau",
        code: "AR-104",
        badge: "Aluguel",
        title: "Apartamento 3 quartos com varanda ampla no Grajaú",
        transaction: "alugar",
        type: "Apartamento",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Grajaú",
        neighborhoodSlug: "grajau",
        street: "Rua Borda do Mato · Próximo à Praça Edmundo Rego",
        price: 3850,
        priceLabel: "R$ 3.850/mês",
        condoFee: 840,
        iptu: 175,
        areaM2: 104,
        bedrooms: 3,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: "assets/foto-varanda.jpg",
        gallery: [
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Varanda",
            caption: "Varanda ampla cercada pelo verde com ventilação natural"
          },
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Living",
            caption: "Sala espaçosa para dois ambientes com ótima iluminação · Foto real"
          },
          {
            src: "assets/foto-cozinha.jpg",
            thumb: "assets/thumb-cozinha.jpg",
            label: "Cozinha",
            caption: "Cozinha planejada com armários e bancada funcional"
          },
          {
            src: "assets/foto-quarto.jpg",
            thumb: "assets/thumb-quarto.jpg",
            label: "Suíte",
            caption: "Suíte principal silenciosa com guarda-roupas sob medida"
          },
          {
            src: "assets/foto-banheiro.jpg",
            thumb: "assets/thumb-banheiro.jpg",
            label: "Banheiro",
            caption: "Banheiro social modernizado com box em vidro"
          },
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Fachada",
            caption: "Fachada em rua residencial arborizada do Grajaú · Foto real"
          }
        ],
        videos: [
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Tour real · Flow 16:9",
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
            hasAudio: true
          },
          {
            id: "galeria",
            label: "Tour das fotos",
            pillIcon: "play",
            src: "assets/tour-fotos-kenburns.mp4",
            poster: "assets/foto-varanda.jpg",
            badgeLeft: "Galeria em movimento · HD",
            badge: "Galeria em movimento · HD",
            hasAudio: false
          }
        ],
        summary: "Apartamento amplo de 104 m² para locação em rua silenciosa do Grajaú, a 220 metros da Praça Edmundo Rego. Varanda generosa, 3 quartos sendo 1 suíte e 1 vaga coberta.",
        description: [
          "Apartamento amplo de 104 m² para locação em rua silenciosa do Grajaú, a 220 metros da Praça Edmundo Rego. Varanda generosa, 3 quartos sendo 1 suíte e 1 vaga coberta.",
          "A varanda voltada para a copa das árvores traz o clima de bairro-jardim para a sala em dois ambientes, acompanhada de cozinha planejada e área de serviço separada.",
          "Locação ágil com seguro-fiança, título de capitalização ou fiador, entrega imediata e vistoria completa em foto e vídeo."
        ],
        features: [
          "Varanda com vista arborizada",
          "A 220 m da Praça Edmundo Rego",
          "Cozinha com armários planejados",
          "Aceita pets e seguro-fiança"
        ],
        map: {
          areaLabel: "GRAJAÚ",
          transitLabel: "Praça",
          transitCode: "P",
          distanceLabel: "220 m",
          note: "Localização aproximada"
        },
        seoTitle: "Apartamento 3 quartos com varanda para alugar no Grajaú | 104 m²",
        seoDescription: "Alugue apartamento de 104 m² com 3 quartos, suíte, varanda arborizada e 1 vaga próximo à Praça Edmundo Rego no Grajaú.",
        nearby: [
          "Praça Edmundo Rego — 3 min a pé (220 m)",
          "Reserva Florestal do Grajaú — 6 min a pé",
          "Grajaú Tênis Clube — 4 min a pé",
          "Supermercados, padarias e farmácias — 250 m",
          "Acesso à Tijuca e Autoestrada Grajaú-Jacarepaguá — 5 min"
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #5 — Apartamento Garden em Vila Isabel (Compra)
       * -------------------------------------------------------------------- */
      {
        id: "imovel-05",
        slug: "apartamento-garden-vila-isabel",
        code: "AR-105",
        badge: "Exclusivo",
        title: "Apartamento garden 2 quartos com cozinha planejada em Vila Isabel",
        transaction: "comprar",
        type: "Apartamento",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Vila Isabel",
        neighborhoodSlug: "vila-isabel",
        street: "Boulevard 28 de Setembro · Vila Isabel",
        price: 620000,
        priceLabel: "R$ 620.000",
        condoFee: 760,
        iptu: 155,
        areaM2: 88,
        bedrooms: 2,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: "assets/foto-cozinha.jpg",
        gallery: [
          {
            src: "assets/foto-cozinha.jpg",
            thumb: "assets/thumb-cozinha.jpg",
            label: "Cozinha",
            caption: "Cozinha planejada com ilha central e acabamento contemporâneo"
          },
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Garden",
            caption: "Área externa garden privativa ideal para espaço gourmet ou pets"
          },
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Living",
            caption: "Sala clara integrada à cozinha e à área externa · Foto real"
          },
          {
            src: "assets/foto-quarto.jpg",
            thumb: "assets/thumb-quarto.jpg",
            label: "Suíte",
            caption: "Suíte principal com marcenaria sob medida e privacidade"
          },
          {
            src: "assets/foto-banheiro.jpg",
            thumb: "assets/thumb-banheiro.jpg",
            label: "Banheiro",
            caption: "Banheiro reformado com box blindex e iluminação embutida"
          },
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Fachada",
            caption: "Fachada contemporânea próxima ao Boulevard 28 de Setembro · Foto real"
          }
        ],
        videos: [
          {
            id: "tour",
            label: "Tour real da casa",
            pillIcon: "play",
            src: "assets/casa-tour-flow.mp4",
            poster: "assets/foto-cozinha.jpg",
            badgeLeft: "Tour real · Flow 16:9",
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
            hasAudio: true
          },
          {
            id: "galeria",
            label: "Tour das fotos",
            pillIcon: "play",
            src: "assets/tour-fotos-kenburns.mp4",
            poster: "assets/casa-2-living.jpg",
            badgeLeft: "Galeria em movimento · HD",
            badge: "Galeria em movimento · HD",
            hasAudio: false
          }
        ],
        summary: "Apartamento garden reformado de 88 m² em Vila Isabel, unindo cozinha americana com ilha, sala integrada e área externa privativa junto ao Boulevard 28 de Setembro.",
        description: [
          "Apartamento garden reformado de 88 m² em Vila Isabel, unindo cozinha americana com ilha, sala integrada e área externa privativa junto ao Boulevard 28 de Setembro.",
          "São 2 quartos bem distribuídos sendo 1 suíte, banheiro social atualizado, elétrica e hidráulica modernizadas e excelente ventilação natural.",
          "Localização prática a 400 metros do Shopping Boulevard, com comércio completo a pé e 1 vaga de garagem na escritura."
        ],
        features: [
          "Área externa garden privativa",
          "Cozinha americana com ilha",
          "A 400 m do Shopping Boulevard",
          "1 vaga escriturada"
        ],
        map: {
          areaLabel: "VILA ISABEL",
          transitLabel: "Boulevard",
          transitCode: "B",
          distanceLabel: "100 m",
          note: "Localização aproximada"
        },
        seoTitle: "Apartamento Garden 2 quartos em Vila Isabel | 88 m² com vídeo tour",
        seoDescription: "Apartamento garden reformado de 88 m² com 2 quartos (1 suíte), cozinha com ilha e vaga em Vila Isabel, RJ.",
        nearby: [
          "Shopping Boulevard — 5 min a pé (400 m)",
          "Praça Barão de Drummond — 6 min a pé",
          "Hospital Universitário Pedro Ernesto — 7 min a pé",
          "Comércio completo do Boulevard 28 de Setembro — 100 m",
          "Metrô Saens Peña / Maracanã — 8 min de carro"
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #6 — Studio moderno para locação junto ao Metrô Maracanã
       * -------------------------------------------------------------------- */
      {
        id: "imovel-06",
        slug: "studio-metro-maracana",
        code: "AR-106",
        badge: "Aluguel",
        title: "Studio moderno mobiliado a 250 m do Metrô Maracanã",
        transaction: "alugar",
        type: "Studio",
        city: "Rio de Janeiro",
        state: "RJ",
        neighborhood: "Maracanã",
        neighborhoodSlug: "maracana",
        street: "Rua São Francisco Xavier · Maracanã",
        price: 2350,
        priceLabel: "R$ 2.350/mês",
        condoFee: 580,
        iptu: 95,
        areaM2: 42,
        bedrooms: 1,
        suites: 1,
        bathrooms: 1,
        parking: 0,
        cover: "assets/foto-quarto.jpg",
        gallery: [
          {
            src: "assets/foto-quarto.jpg",
            thumb: "assets/thumb-quarto.jpg",
            label: "Studio",
            caption: "Studio mobiliado com marcenaria inteligente e home office"
          },
          {
            src: "assets/foto-cozinha.jpg",
            thumb: "assets/thumb-cozinha.jpg",
            label: "Cozinha",
            caption: "Cozinha integrada com armários planejados e cooktop"
          },
          {
            src: "assets/foto-banheiro.jpg",
            thumb: "assets/thumb-banheiro.jpg",
            label: "Banheiro",
            caption: "Banheiro moderno com box em vidro temperado"
          },
          {
            src: "assets/foto-varanda.jpg",
            thumb: "assets/thumb-varanda.jpg",
            label: "Sacada",
            caption: "Sacada ventilada com vista aberta para o Maracanã"
          },
          {
            src: "assets/casa-2-living.jpg",
            thumb: "assets/casa-2-living.jpg",
            label: "Convivência",
            caption: "Área de convivência clara e integrada · Foto real"
          },
          {
            src: "assets/casa-1-fachada.jpg",
            thumb: "assets/casa-1-fachada.jpg",
            label: "Fachada",
            caption: "Fachada contemporânea junto à Rua São Francisco Xavier · Foto real"
          }
        ],
        videos: [
          {
            id: "galeria",
            label: "Tour das fotos",
            pillIcon: "play",
            src: "assets/tour-fotos-kenburns.mp4",
            poster: "assets/foto-quarto.jpg",
            badgeLeft: "Tour em movimento · HD",
            badge: "Tour em movimento · HD",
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
            hasAudio: true
          },
          {
            id: "completo",
            label: "Apresentação completa",
            pillIcon: "audio",
            src: "assets/habitese-explicativo.mp4",
            poster: "assets/tour-wide-poster.jpg",
            badgeLeft: "Vídeo completo · Áudio PT-BR",
            badge: "Vídeo completo · Áudio PT-BR",
            hasAudio: true
          }
        ],
        summary: "Studio mobiliado de 42 m² pronto para morar, a 250 metros da Estação Metrô Maracanã e da UERJ. Conta com bancada home office, cozinha equipada e ar-condicionado split.",
        description: [
          "Studio mobiliado de 42 m² pronto para morar, a 250 metros da Estação Metrô Maracanã e da UERJ. Conta com bancada home office, cozinha equipada e ar-condicionado split.",
          "O ambiente integrado reúne cama box, armário planejado de parede inteira, estação dedicada de trabalho, cooktop e sacada ventilada.",
          "Edifício com portaria 24 horas, lavanderia compartilhada, bicicletário e conexão rápida para o Centro, Tijuca e Zona Sul."
        ],
        features: [
          "A 250 m do Metrô Maracanã",
          "Mobiliado com home office",
          "Ar-condicionado split instalado",
          "Portaria 24 h e bicicletário"
        ],
        map: {
          areaLabel: "MARACANÃ",
          transitLabel: "Metrô",
          transitCode: "M",
          distanceLabel: "250 m",
          note: "Localização aproximada"
        },
        seoTitle: "Studio mobiliado para alugar no Maracanã | A 250 m do Metrô",
        seoDescription: "Studio mobiliado de 42 m² a 250 m do Metrô Maracanã e da UERJ, com ar-condicionado, cozinha planejada e sacada.",
        nearby: [
          "Metrô e Trem Maracanã — 3 min a pé (250 m)",
          "UERJ (Universidade do Estado do Rio de Janeiro) — 4 min a pé",
          "Estádio do Maracanã e ciclovia do entorno — 5 min a pé",
          "Parque da Quinta da Boa Vista — 8 min de bicicleta",
          "CEFET-RJ e comércio da Rua São Francisco Xavier — 400 m"
        ]
      }
    ]
  };
})();
