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
 *   - Mantém nomes de arquivos em `assets/` exatamente em minúsculas (case-sensitive
 *     para publicação no GitHub Pages e Cloudflare Pages).
 *   - Dados abaixo são demonstrativos para o modelo "Ana Ribeiro Imóveis".
 * ========================================================================== */

(function () {
  'use strict';

  window.SITE_CONFIG = {
    /* ------------------------------------------------------------------------
     * 1. IDENTIDADE DA IMOBILIÁRIA / CORRETORA
     * ---------------------------------------------------------------------- */
    agency: {
      initials: 'AR',
      name: 'Ana Ribeiro Imóveis',
      brokerName: 'Ana Ribeiro',
      creci: 'CRECI-RJ 00000-F',
      city: 'Rio de Janeiro',
      state: 'RJ',
      region: 'Zona Norte',
      regionTag: 'RIO DE JANEIRO · ZONA NORTE',
      phoneDisplay: '(21) 90000-0000',
      whatsappNumber: '5521900000000',
      email: 'contato@anaribeiroimoveis.com.br',
      instagram: '@anaribeiroimoveis',
      domain: 'anaribeiroimoveis.com.br',
      address: 'Rua Conde de Bonfim, 420 · Tijuca, Rio de Janeiro - RJ',
      hours: 'Seg a Sáb · 09h às 19h',
      bioHeadline: 'Atendimento consultivo com vídeo tour real em cada imóvel',
      bio: 'Há 12 anos ajudando famílias e investidores a encontrar o endereço certo na Tijuca, Grajaú, Vila Isabel e Maracanã. Cada imóvel do nosso portfólio passa por verificação documental e ganha um vídeo tour real para você conhecer plantas, iluminação e entorno antes mesmo da primeira visita presencial.',
      stats: [
        { value: '100%', label: 'Imóveis com vídeo tour' },
        { value: '12 anos', label: 'Atuação na Tijuca e Zona Norte' },
        { value: '48h', label: 'Média para primeira visita' },
        { value: '4,9 ★', label: 'Avaliação dos clientes' }
      ],
      presenterPhoto: 'assets/avatar-apresentadora.jpg',
      presenterVideo: 'assets/apresentadora-habitese-flow.mp4',
      presenterPoster: 'assets/apresentadora-poster.jpg',
      /* Paleta editorial de alto padrão (aplicada como CSS custom properties) */
      theme: {
        primary: '#132238',
        accent: '#c85a17',
        accentHover: '#a94910',
        bg: '#f7f6f2',
        surface: '#ffffff'
      }
    },

    /* ------------------------------------------------------------------------
     * 2. HERO DA PÁGINA INICIAL
     * ---------------------------------------------------------------------- */
    hero: {
      eyebrow: 'RIO DE JANEIRO · ZONA NORTE',
      title: 'Seu próximo endereço na Tijuca e arredores',
      subtitle: 'Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.',
      image: 'assets/casa-1-fachada.jpg',
      videoPreview: 'assets/casa-tour-flow.mp4'
    },

    /* ------------------------------------------------------------------------
     * 3. BAIRROS PROGRAMÁTICOS DE SEO LOCAL (#/bairros/<slug>)
     * Cada item gera uma página dedicada com texto editorial e filtro próprio.
     * ---------------------------------------------------------------------- */
    neighborhoods: [
      {
        slug: 'tijuca',
        name: 'Tijuca',
        tagline: 'Metrô na porta, ruas arborizadas e infraestrutura completa',
        description: 'Um dos bairros mais tradicionais e completos do Rio de Janeiro, a Tijuca combina fácil acesso ao Centro e à Zona Sul via Linha 1 do Metrô (estações Uruguai, Saens Peña, São Francisco Xavier e Afonso Pena) com comércio forte, escolas renomadas, gastronomia e a proximidade da Floresta da Tijuca.',
        avgPriceM2: 'R$ 8.900 / m²',
        highlights: [
          '4 estações de metrô no bairro',
          'Shopping Tijuca e Polo Gastronômico da Praça Varnhagen',
          'Ruas residenciais arborizadas próximas ao Parque Nacional da Tijuca',
          'Alta liquidez para venda e locação familiar'
        ],
        coverImage: 'assets/casa-1-fachada.jpg'
      },
      {
        slug: 'grajau',
        name: 'Grajaú',
        tagline: 'Clima de bairro-jardim, praças tranquilas e apartamentos amplos',
        description: 'Projetado como bairro-jardim, o Grajaú preserva o charme das ruas silenciosas e sombreadas ao redor da Praça Edmundo Rego e da Reserva Florestal do Grajaú. Muito procurado por famílias que valorizam plantas generosas, varandas arejadas e segurança no dia a dia.',
        avgPriceM2: 'R$ 7.600 / m²',
        highlights: [
          'Praça Edmundo Rego e Parque Estadual do Grajaú',
          'Prédios baixos com plantas amplas e ventilação natural',
          'Comércio de vizinhança, padarias artesanais e bares tradicionais',
          'Acesso rápido à Tijuca, Méier e Linha Amarela'
        ],
        coverImage: 'assets/foto-varanda.jpg'
      },
      {
        slug: 'vila-isabel',
        name: 'Vila Isabel',
        tagline: 'Tradição cultural, Boulevard 28 de Setembro e excelente custo-benefício',
        description: 'Berço do samba e da vida boêmia carioca, Vila Isabel une praticidade urbana e imóveis bem distribuídos ao longo do Boulevard 28 de Setembro. Próxima ao Shopping Iguatemi/Boulevard, hospitais universitários e universidades, oferece ótima relação entre metragem e preço.',
        avgPriceM2: 'R$ 7.100 / m²',
        highlights: [
          'Boulevard 28 de Setembro com comércio completo a pé',
          'Shopping Boulevard e Praça Barão de Drummond',
          'Forte demanda de famílias e profissionais da área da saúde',
          'Fácil conexão para a Tijuca, Maracanã e Centro'
        ],
        coverImage: 'assets/foto-cozinha.jpg'
      },
      {
        slug: 'maracana',
        name: 'Maracanã',
        tagline: 'Mobilidade total com metrô, trem, UERJ e parques esportivos',
        description: 'Localizado no encontro entre Tijuca, Vila Isabel e São Cristóvão, o Maracanã se destaca pela mobilidade incomparável — integração de metrô e trem, ciclovias planas e acesso imediato à UERJ, CEFET e Parque da Quinta da Boa Vista. Excelente para quem busca praticidade e rentabilidade em locação.',
        avgPriceM2: 'R$ 7.800 / m²',
        highlights: [
          'Integração Metrô + SuperVia na estação Maracanã',
          'Ao lado da UERJ, CEFET-RJ e Complexo Esportivo do Maracanã',
          'Perfil plano ideal para caminhadas e ciclovias',
          'Alta procura de estudantes, médicos e executivos'
        ],
        coverImage: 'assets/foto-quarto.jpg'
      }
    ],

    /* ------------------------------------------------------------------------
     * 4. PORTFÓLIO DE IMÓVEIS (EXATAMENTE 6 IMÓVEIS COMPLETOS)
     * Campos usados na Home, Listagens (#/comprar, #/alugar), Bairros,
     * Página do Imóvel (#/imovel/<slug>) e JSON-LD RealEstateListing/VideoObject.
     * ---------------------------------------------------------------------- */
    properties: [
      /* ----------------------------------------------------------------------
       * IMÓVEL #1 — Destaque principal da Home (Badge "Novo")
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-01',
        slug: 'casa-alto-padrao-3-suites-tijuca',
        code: 'AR-101',
        badge: 'Novo',
        title: 'Casa de alto padrão com 3 suítes e living integrado na Tijuca',
        transaction: 'comprar',
        type: 'Casa',
        city: 'Rio de Janeiro',
        neighborhood: 'Tijuca',
        neighborhoodSlug: 'tijuca',
        street: 'Rua Professor Gabizo · Próximo ao Metrô Afonso Pena',
        price: 1680000,
        priceLabel: 'R$ 1.680.000',
        condoFee: 520,
        iptu: 380,
        areaM2: 240,
        bedrooms: 3,
        suites: 3,
        bathrooms: 4,
        parking: 2,
        cover: 'assets/casa-1-fachada.jpg',
        gallery: [
          {
            src: 'assets/casa-1-fachada.jpg',
            thumb: 'assets/casa-1-fachada.jpg',
            caption: 'Fachada contemporânea em linhas retas com iluminação arquitetônica e jardim frontal'
          },
          {
            src: 'assets/casa-2-living.jpg',
            thumb: 'assets/casa-2-living.jpg',
            caption: 'Living integrado em dois ambientes com pé-direito amplo e entrada de luz natural'
          },
          {
            src: 'assets/loteamento-3-pronto.jpg',
            thumb: 'assets/loteamento-3-pronto.jpg',
            caption: 'Vila residencial arborizada com acesso controlado e tranquilidade no coração da Tijuca'
          },
          {
            src: 'assets/foto-cozinha.jpg',
            thumb: 'assets/thumb-cozinha.jpg',
            caption: 'Cozinha gourmet com ilha central, marcenaria sob medida e bancada em pedra clara'
          },
          {
            src: 'assets/foto-quarto.jpg',
            thumb: 'assets/thumb-quarto.jpg',
            caption: 'Suíte master espaçosa com armários planejados e excelente ventilação cruzada'
          },
          {
            src: 'assets/foto-varanda.jpg',
            thumb: 'assets/thumb-varanda.jpg',
            caption: 'Varanda acolhedora com vista livre e espaço ideal para receber amigos e família'
          }
        ],
        videos: [
          {
            id: 'tour-casa',
            label: 'Tour em vídeo',
            src: 'assets/casa-tour-flow.mp4',
            poster: 'assets/tour-wide-poster.jpg',
            hasAudio: false,
            badge: 'Tour real · HD 16:9'
          },
          {
            id: 'apresentadora-casa',
            label: 'Apresentadora (com áudio)',
            src: 'assets/apresentadora-habitese-flow.mp4',
            poster: 'assets/apresentadora-poster.jpg',
            hasAudio: true,
            badge: 'Áudio PT-BR · Apresentação'
          },
          {
            id: 'tour-fotos-casa',
            label: 'Tour das fotos',
            src: 'assets/tour-fotos-kenburns.mp4',
            poster: 'assets/casa-2-living.jpg',
            hasAudio: false,
            badge: 'Galeria em movimento · HD'
          }
        ],
        description: [
          'Residência contemporânea recém-modernizada em condomínio fechado de casas na Tijuca, reunindo a segurança de guarita 24 horas com o conforto de 240 m² muito bem distribuídos em dois pavimentos.',
          'No pavimento térreo, o living amplo se integra à cozinha com ilha e à varanda com vista livre, criando um fluxo natural e iluminado pelo sol da manhã. O projeto prioriza acabamentos atemporais em porcelanato de grande formato, marcenaria planejada e preparação completa para ar-condicionado split.',
          'No pavimento superior, são 3 suítes silenciosas e arejadas — sendo a suíte principal com closet — além de 2 vagas cobertas na garagem e documentação cristalina pronta para financiamento bancário e uso de FGTS.'
        ],
        features: [
          '3 suítes amplas (suíte master com closet)',
          'Living integrado com iluminação natural abundante',
          'Cozinha planejada com ilha central',
          'Varanda espaçosa com vista livre',
          'Condomínio fechado com controle de acesso 24h',
          '2 vagas de garagem livres e cobertas',
          'Sol da manhã em todos os quartos',
          'Documentação pronta para financiamento e FGTS'
        ],
        seoTitle: 'Casa de alto padrão com 3 suítes na Tijuca | 240 m² com vídeo tour',
        seoDescription: 'Conheça pelo tour em vídeo esta casa de 240 m² com 3 suítes, living integrado, cozinha com ilha e 2 vagas na Tijuca, Rio de Janeiro. Agende com Ana Ribeiro Imóveis.',
        nearby: [
          'Metrô Afonso Pena — 6 min a pé (450 m)',
          'Praça Afonso Pena — 5 min a pé',
          'Shopping Tijuca — 7 min de carro',
          'Colégio Militar e escolas tradicionais — 600 m',
          'Supermercados, farmácias e hortifrúti — 250 m'
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #2 — Apartamento referência na Tijuca (R$ 780 mil / 92 m²)
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-02',
        slug: 'apartamento-living-integrado-tijuca',
        code: 'AR-102',
        badge: 'Tour 4K',
        title: 'Apartamento 3 quartos com living integrado a 300 m do Metrô Tijuca',
        transaction: 'comprar',
        type: 'Apartamento',
        city: 'Rio de Janeiro',
        neighborhood: 'Tijuca',
        neighborhoodSlug: 'tijuca',
        street: 'Rua Uruguai · A 300 m do Metrô Uruguai',
        price: 780000,
        priceLabel: 'R$ 780.000',
        condoFee: 980,
        iptu: 210,
        areaM2: 92,
        bedrooms: 3,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: 'assets/casa-2-living.jpg',
        gallery: [
          {
            src: 'assets/casa-2-living.jpg',
            thumb: 'assets/casa-2-living.jpg',
            caption: 'Living integrado com sala de estar e jantar e excelente entrada de luz natural'
          },
          {
            src: 'assets/foto-varanda.jpg',
            thumb: 'assets/thumb-varanda.jpg',
            caption: 'Varanda com vista livre voltada para copa das árvores e sol da manhã'
          },
          {
            src: 'assets/foto-cozinha.jpg',
            thumb: 'assets/thumb-cozinha.jpg',
            caption: 'Cozinha planejada com ilha, despensa e área de serviço bem ventilada'
          },
          {
            src: 'assets/foto-quarto.jpg',
            thumb: 'assets/thumb-quarto.jpg',
            caption: 'Suíte com armários embutidos e isolamento acústico de rua arborizada'
          },
          {
            src: 'assets/foto-banheiro.jpg',
            thumb: 'assets/thumb-banheiro.jpg',
            caption: 'Banheiro completo com box em vidro temperado e revestimento claro'
          }
        ],
        videos: [
          {
            id: 'tour-apto-tijuca',
            label: 'Tour em vídeo',
            src: 'assets/casa-tour-flow.mp4',
            poster: 'assets/casa-2-living.jpg',
            hasAudio: false,
            badge: 'Tour real · HD 16:9'
          },
          {
            id: 'apresentadora-apto-tijuca',
            label: 'Apresentadora (com áudio)',
            src: 'assets/apresentadora-habitese-flow.mp4',
            poster: 'assets/apresentadora-poster.jpg',
            hasAudio: true,
            badge: 'Áudio PT-BR · Apresentação'
          }
        ],
        description: [
          'Apartamento de 92 m² na região mais valorizada da Rua Uruguai, a apenas 300 metros do metrô. A planta inteligente integra sala de estar, jantar e varanda com vista livre e sol da manhã, garantindo ambientes claros e arejados o ano inteiro.',
          'Conta com cozinha funcional equipada com ilha, 3 quartos confortáveis — sendo 1 suíte com armários sob medida — banheiro social moderno e área de serviço independente.',
          'Edifício com portaria 24 horas, elevadores modernizados, salão de festas e 1 vaga escriturada na garagem. Ideal para quem busca mobilidade total na Tijuca sem abrir mão de silêncio e conforto.'
        ],
        features: [
          'A 300 m da Estação de Metrô Uruguai',
          'Sol da manhã e vista livre definitiva',
          'Sala integrada à varanda',
          'Cozinha planejada com ilha',
          'Suíte com armários sob medida',
          'Portaria 24 horas e monitoramento',
          '1 vaga de garagem escriturada',
          'Aceita financiamento bancário e FGTS'
        ],
        seoTitle: 'Apartamento 3 quartos com living integrado na Tijuca | 92 m² · R$ 780 mil',
        seoDescription: 'Apartamento de 92 m² com 3 quartos, 1 suíte, varanda com vista livre e 1 vaga a 300 m do Metrô Uruguai na Tijuca. Assista ao tour em vídeo e agende sua visita.',
        nearby: [
          'Metrô Uruguai — 4 min a pé (300 m)',
          'Supermercado Mundial e Zona Sul — 350 m',
          'Tijuca Tênis Clube — 8 min a pé',
          'Shopping Tijuca — 6 min de carro',
          'Polo gastronômico da Rua Uruguai — 200 m'
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #3 — Loteamento com evolução real em 3 etapas (Badge "Lançamento")
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-03',
        slug: 'condominio-reserva-tijuca-lotes',
        code: 'AR-103',
        badge: 'Lançamento',
        title: 'Condomínio Reserva Tijuca — Lotes residenciais de 360 m² prontos para construir',
        transaction: 'comprar',
        type: 'Loteamento',
        city: 'Rio de Janeiro',
        neighborhood: 'Tijuca',
        neighborhoodSlug: 'tijuca',
        street: 'Estrada das Furnas · Alto da Tijuca',
        price: 420000,
        priceLabel: 'R$ 420.000',
        condoFee: 460,
        iptu: 120,
        areaM2: 360,
        bedrooms: 0,
        suites: 0,
        bathrooms: 0,
        parking: 0,
        cover: 'assets/loteamento-3-pronto.jpg',
        gallery: [
          {
            src: 'assets/loteamento-3-pronto.jpg',
            thumb: 'assets/loteamento-3-pronto.jpg',
            caption: 'Etapa 3 (Pronto) · Ruas pavimentadas, lotes demarcados, iluminação e áreas verdes entregues'
          },
          {
            src: 'assets/loteamento-2-obra.jpg',
            thumb: 'assets/loteamento-2-obra.jpg',
            caption: 'Etapa 2 (Obra) · Execução de drenagem pluvial, guias, sarjetas e infraestrutura subterrânea'
          },
          {
            src: 'assets/loteamento-1-terreno.jpg',
            thumb: 'assets/loteamento-1-terreno.jpg',
            caption: 'Etapa 1 (Terreno) · Área original cercada e regularizada cercada pela Mata Atlântica'
          }
        ],
        videos: [
          {
            id: 'timelapse-loteamento',
            label: 'Time-lapse do loteamento',
            src: 'assets/loteamento-flow.mp4',
            poster: 'assets/loteamento-poster.jpg',
            hasAudio: false,
            badge: 'Time-lapse · 3 etapas reais'
          },
          {
            id: 'apresentadora-loteamento',
            label: 'Apresentadora (com áudio)',
            src: 'assets/apresentadora-habitese-flow.mp4',
            poster: 'assets/apresentadora-poster.jpg',
            hasAudio: true,
            badge: 'Áudio PT-BR · Apresentação'
          }
        ],
        description: [
          'Oportunidade exclusiva no Alto da Tijuca para construir sua casa sob medida em meio ao verde da Floresta da Tijuca, a poucos minutos da Barra da Tijuca e do coração comercial da Tijuca.',
          'O Condomínio Reserva Tijuca oferece lotes planos de 360 m² com matrícula individualizada, pavimentação intertravada, drenagem completa, rede elétrica e portaria 24 horas com controle de acesso.',
          'Assista ao vídeo em time-lapse e navegue pelas 3 etapas de evolução na galeria para acompanhar a transformação real do terreno até o empreendimento pronto.'
        ],
        features: [
          'Lotes planos de 360 m² prontos para construir',
          'Matrícula individualizada e RGI regularizado',
          'Infraestrutura completa de água, drenagem e energia',
          'Ruas pavimentadas com paisagismo entregue',
          'Portaria 24h com controle de visitantes',
          'Microclima agradável junto à Floresta da Tijuca',
          'Financiamento direto ou via banco',
          'Acesso rápido à Tijuca e à Barra da Tijuca'
        ],
        seoTitle: 'Condomínio Reserva Tijuca | Lotes de 360 m² prontos para construir',
        seoDescription: 'Lotes residenciais de 360 m² em condomínio fechado no Alto da Tijuca com infraestrutura entregue e vídeo time-lapse das 3 etapas. Fale com Ana Ribeiro Imóveis.',
        nearby: [
          'Parque Nacional da Tijuca — 4 min de carro',
          'Praça Afonso Viseu (Alto da Boa Vista) — 5 min',
          'Metrô Uruguai — 12 min de carro',
          'Acesso Barra da Tijuca (Estrada das Furnas) — 10 min',
          'Trilhas ecológicas e mirantes — 1,5 km'
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #4 — Locação no Grajaú (Apartamento 3 quartos com varanda)
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-04',
        slug: 'apartamento-3-quartos-varanda-grajau',
        code: 'AR-104',
        badge: 'Aluguel',
        title: 'Apartamento 3 quartos com varanda ampla no Grajaú',
        transaction: 'alugar',
        type: 'Apartamento',
        city: 'Rio de Janeiro',
        neighborhood: 'Grajaú',
        neighborhoodSlug: 'grajau',
        street: 'Rua Borda do Mato · Próximo à Praça Edmundo Rego',
        price: 3850,
        priceLabel: 'R$ 3.850/mês',
        condoFee: 840,
        iptu: 175,
        areaM2: 104,
        bedrooms: 3,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: 'assets/foto-varanda.jpg',
        gallery: [
          {
            src: 'assets/foto-varanda.jpg',
            thumb: 'assets/thumb-varanda.jpg',
            caption: 'Varanda ampla cercada pelo verde, perfeita para café da manhã e descanso'
          },
          {
            src: 'assets/casa-2-living.jpg',
            thumb: 'assets/casa-2-living.jpg',
            caption: 'Sala espaçosa para dois ambientes com ótima circulação de ar'
          },
          {
            src: 'assets/foto-cozinha.jpg',
            thumb: 'assets/thumb-cozinha.jpg',
            caption: 'Cozinha planejada com armários em excelente estado e bancada ampla'
          },
          {
            src: 'assets/foto-quarto.jpg',
            thumb: 'assets/thumb-quarto.jpg',
            caption: 'Suíte principal silenciosa com guarda-roupas planejado'
          },
          {
            src: 'assets/foto-banheiro.jpg',
            thumb: 'assets/thumb-banheiro.jpg',
            caption: 'Banheiro social modernizado com box de vidro e ventilação direta'
          }
        ],
        videos: [
          {
            id: 'tour-fotos-grajau',
            label: 'Tour das fotos',
            src: 'assets/tour-fotos-kenburns.mp4',
            poster: 'assets/foto-varanda.jpg',
            hasAudio: false,
            badge: 'Tour das fotos · HD'
          },
          {
            id: 'tour-video-grajau',
            label: 'Tour em vídeo',
            src: 'assets/casa-tour-flow.mp4',
            poster: 'assets/tour-wide-poster.jpg',
            hasAudio: false,
            badge: 'Tour real · HD 16:9'
          }
        ],
        description: [
          'Apartamento amplo de 104 m² para locação em uma das ruas mais arborizadas e desejadas do Grajaú, a poucos passos da Praça Edmundo Rego. Ideal para famílias que procuram tranquilidade sem abrir mão de comércio completo a pé.',
          'A varanda generosa traz o clima de bairro-jardim para dentro da sala em dois ambientes. São 3 quartos espaçosos (1 suíte), cozinha planejada com área de serviço separada e 1 vaga de garagem coberta.',
          'Locação descomplicada com opções de seguro-fiança, título de capitalização ou fiador, e entrega imediata com vistoria fotográfica e em vídeo.'
        ],
        features: [
          '104 m² de planta generosa em prédio familiar',
          'Varanda ampla com vista arborizada',
          '3 quartos amplos sendo 1 suíte',
          'Cozinha com armários planejados',
          '1 vaga coberta na garagem',
          'Prédio silencioso com elevador e interfone',
          'Aceita pets de pequeno e médio porte',
          'Locação ágil com seguro-fiança ou depósito'
        ],
        seoTitle: 'Apartamento 3 quartos com varanda para alugar no Grajaú | 104 m²',
        seoDescription: 'Alugue apartamento de 104 m² com 3 quartos, suíte, varanda arborizada e 1 vaga próximo à Praça Edmundo Rego no Grajaú. Veja o vídeo tour com Ana Ribeiro Imóveis.',
        nearby: [
          'Praça Edmundo Rego — 3 min a pé (220 m)',
          'Reserva Florestal do Grajaú — 6 min a pé',
          'Grajaú Tênis Clube — 4 min a pé',
          'Supermercados, padarias e farmácias — 250 m',
          'Acesso à Tijuca e Autoestrada Grajaú-Jacarepaguá — 5 min'
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #5 — Apartamento Garden em Vila Isabel (Compra)
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-05',
        slug: 'apartamento-garden-vila-isabel',
        code: 'AR-105',
        badge: 'Exclusivo',
        title: 'Apartamento garden 2 quartos com cozinha planejada em Vila Isabel',
        transaction: 'comprar',
        type: 'Apartamento',
        city: 'Rio de Janeiro',
        neighborhood: 'Vila Isabel',
        neighborhoodSlug: 'vila-isabel',
        street: 'Boulevard 28 de Setembro · Vila Isabel',
        price: 620000,
        priceLabel: 'R$ 620.000',
        condoFee: 760,
        iptu: 155,
        areaM2: 88,
        bedrooms: 2,
        suites: 1,
        bathrooms: 2,
        parking: 1,
        cover: 'assets/foto-cozinha.jpg',
        gallery: [
          {
            src: 'assets/foto-cozinha.jpg',
            thumb: 'assets/thumb-cozinha.jpg',
            caption: 'Cozinha planejada com ilha central e acabamento contemporâneo'
          },
          {
            src: 'assets/foto-varanda.jpg',
            thumb: 'assets/thumb-varanda.jpg',
            caption: 'Espaço garden privativo perfeito para área gourmet, plantas ou pets'
          },
          {
            src: 'assets/casa-2-living.jpg',
            thumb: 'assets/casa-2-living.jpg',
            caption: 'Sala clara integrada à cozinha e à área externa privativa'
          },
          {
            src: 'assets/foto-quarto.jpg',
            thumb: 'assets/thumb-quarto.jpg',
            caption: 'Suíte principal com marcenaria sob medida e ótima privacidade'
          },
          {
            src: 'assets/foto-banheiro.jpg',
            thumb: 'assets/thumb-banheiro.jpg',
            caption: 'Banheiro reformado com box blindex e iluminação embutida'
          }
        ],
        videos: [
          {
            id: 'tour-video-vila-isabel',
            label: 'Tour em vídeo',
            src: 'assets/casa-tour-flow.mp4',
            poster: 'assets/foto-cozinha.jpg',
            hasAudio: false,
            badge: 'Tour real · HD 16:9'
          },
          {
            id: 'tour-fotos-vila-isabel',
            label: 'Tour das fotos',
            src: 'assets/tour-fotos-kenburns.mp4',
            poster: 'assets/casa-2-living.jpg',
            hasAudio: false,
            badge: 'Tour das fotos · HD'
          }
        ],
        description: [
          'O charme de uma casa com a praticidade de um prédio completo em Vila Isabel. Este apartamento garden de 88 m² foi reformado com foco em integração, unindo cozinha americana com ilha, sala aconchegante e uma deliciosa área externa privativa.',
          'São 2 quartos bem distribuídos — sendo 1 suíte — banheiro social atualizado, projeto de iluminação em LED e excelente ventilação. A área externa privativa é um convite para montar seu espaço gourmet ou dar mais liberdade aos pets.',
          'Localização estratégica junto ao Boulevard 28 de Setembro, perto do Shopping Boulevard, escolas, academias e linhas diretas para o Centro, Tijuca e Maracanã.'
        ],
        features: [
          'Área externa garden privativa de 22 m²',
          'Cozinha americana com ilha e armários planejados',
          '2 quartos sendo 1 suíte confortável',
          'Elétrica e hidráulica modernizadas',
          'Condomínio com portaria e salão de festas',
          '1 vaga de garagem na escritura',
          'Ideal para famílias com pets',
          'Documentação ok para financiamento'
        ],
        seoTitle: 'Apartamento Garden 2 quartos em Vila Isabel | 88 m² com vídeo tour',
        seoDescription: 'Apartamento garden reformado de 88 m² com 2 quartos (1 suíte), cozinha com ilha e vaga em Vila Isabel, RJ. Assista ao tour em vídeo e agende com Ana Ribeiro Imóveis.',
        nearby: [
          'Shopping Boulevard — 5 min a pé (400 m)',
          'Praça Barão de Drummond — 6 min a pé',
          'Hospital Universitário Pedro Ernesto — 7 min a pé',
          'Comércio completo do Boulevard 28 de Setembro — 100 m',
          'Metrô Saens Peña / Maracanã — 8 min de carro'
        ]
      },

      /* ----------------------------------------------------------------------
       * IMÓVEL #6 — Studio moderno para locação junto ao Metrô Maracanã
       * -------------------------------------------------------------------- */
      {
        id: 'imovel-06',
        slug: 'studio-metro-maracana',
        code: 'AR-106',
        badge: 'Aluguel',
        title: 'Studio moderno mobiliado a 250 m do Metrô Maracanã',
        transaction: 'alugar',
        type: 'Studio',
        city: 'Rio de Janeiro',
        neighborhood: 'Maracanã',
        neighborhoodSlug: 'maracana',
        street: 'Rua São Francisco Xavier · Maracanã',
        price: 2350,
        priceLabel: 'R$ 2.350/mês',
        condoFee: 580,
        iptu: 95,
        areaM2: 42,
        bedrooms: 1,
        suites: 1,
        bathrooms: 1,
        parking: 0,
        cover: 'assets/foto-quarto.jpg',
        gallery: [
          {
            src: 'assets/foto-quarto.jpg',
            thumb: 'assets/thumb-quarto.jpg',
            caption: 'Studio funcional mobiliado com marcenaria inteligente e estação home office'
          },
          {
            src: 'assets/foto-cozinha.jpg',
            thumb: 'assets/thumb-cozinha.jpg',
            caption: 'Cozinha integrada com armários planejados, bancada e cooktop'
          },
          {
            src: 'assets/foto-banheiro.jpg',
            thumb: 'assets/thumb-banheiro.jpg',
            caption: 'Banheiro moderno com box em vidro temperado e espelho amplo'
          },
          {
            src: 'assets/foto-varanda.jpg',
            thumb: 'assets/thumb-varanda.jpg',
            caption: 'Sacada ventilada com vista aberta para o bairro do Maracanã'
          }
        ],
        videos: [
          {
            id: 'video-completo-maracana',
            label: 'Vídeo completo (com áudio)',
            src: 'assets/habitese-explicativo.mp4',
            poster: 'assets/foto-quarto.jpg',
            hasAudio: true,
            badge: 'Áudio PT-BR · Vídeo completo'
          },
          {
            id: 'tour-fotos-maracana',
            label: 'Tour das fotos',
            src: 'assets/tour-fotos-kenburns.mp4',
            poster: 'assets/casa-2-living.jpg',
            hasAudio: false,
            badge: 'Tour das fotos · HD'
          }
        ],
        description: [
          'Studio de 42 m² pronto para morar, a apenas 250 metros da Estação Maracanã (integração Metrô + SuperVia) e da UERJ. Projetado para quem busca praticidade diária, baixo custo de manutenção e mobiliário contemporâneo.',
          'O ambiente integrado conta com cama box, armário planejado de parede inteira, bancada dedicada para home office, ar-condicionado split, cozinha equipada e sacada ventilada.',
          'Edifício moderno com portaria digital, lavanderia compartilhada, bicicletário e fácil acesso ao Centro, Tijuca e Zona Sul em poucos minutos de metrô.'
        ],
        features: [
          'A 250 m da Estação Metrô/Trem Maracanã',
          'Mobiliado e pronto para entrar',
          'Estação de trabalho para home office',
          'Ar-condicionado split instalado',
          'Cozinha equipada com cooktop e armários',
          'Prédio com portaria 24h e bicicletário',
          'Sacada com excelente luminosidade',
          'Locação rápida sem burocracia'
        ],
        seoTitle: 'Studio mobiliado para alugar no Maracanã | A 250 m do Metrô',
        seoDescription: 'Studio mobiliado de 42 m² a 250 m do Metrô Maracanã e da UERJ, com ar-condicionado, cozinha planejada e sacada. Assista ao vídeo completo com Ana Ribeiro Imóveis.',
        nearby: [
          'Metrô e Trem Maracanã — 3 min a pé (250 m)',
          'UERJ (Universidade do Estado do Rio de Janeiro) — 4 min a pé',
          'Estádio do Maracanã e ciclovia do entorno — 5 min a pé',
          'Parque da Quinta da Boa Vista — 8 min de bicicleta',
          'CEFET-RJ e comércio da Rua São Francisco Xavier — 400 m'
        ]
      }
    ]
  };
})();
