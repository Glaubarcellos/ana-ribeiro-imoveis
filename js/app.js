/* ==========================================================================
   Ana Ribeiro Imóveis — Aplicação SPA (Zero-Build, Vanilla JS)
   Lê 100% dos dados de window.SITE_CONFIG (js/cliente-config.js).
   Rotas:
     #/                 -> Home (Hero full-bleed + Destaques + Bairros SEO)
     #/comprar          -> Listagem de compra (?q=&bairro=&tipo=)
     #/alugar           -> Listagem de aluguel
     #/bairros          -> Guia de bairros atendidos
     #/bairros/<slug>   -> Página programática SEO do bairro
     #/imovel/<slug>    -> Página do imóvel (Galeria + 3x2 Specs + Tour em vídeo + Mapa SVG + Card Sticky)
     #/sobre            -> Sobre a imobiliária + captação de imóveis
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.SITE_CONFIG;
  if (!CFG) {
    console.error('window.SITE_CONFIG não encontrado. Verifique js/cliente-config.js.');
    return;
  }

  var AGENCY = CFG.agency || {};
  var HERO = CFG.hero || {};
  var NEIGHBORHOODS = Array.isArray(CFG.neighborhoods) ? CFG.neighborhoods : [];
  var PROPERTIES = Array.isArray(CFG.properties) ? CFG.properties : [];

  /* ------------------------------------------------------------------------
     Tema dinâmico (permite trocar paleta apenas editando cliente-config.js)
     ------------------------------------------------------------------------ */
  if (AGENCY.theme && document.documentElement) {
    var rootStyle = document.documentElement.style;
    if (AGENCY.theme.primary) rootStyle.setProperty('--primary', AGENCY.theme.primary);
    if (AGENCY.theme.accent) rootStyle.setProperty('--accent', AGENCY.theme.accent);
    if (AGENCY.theme.accentHover) rootStyle.setProperty('--accent-hover', AGENCY.theme.accentHover);
    if (AGENCY.theme.surface) rootStyle.setProperty('--surface', AGENCY.theme.surface);
  }

  /* ------------------------------------------------------------------------
     Estado da aplicação
     ------------------------------------------------------------------------ */
  var state = {
    heroTx: 'comprar',
    listFilters: {
      transaction: 'comprar',
      neighborhood: '',
      type: '',
      priceRange: '',
      minBedrooms: '',
      q: '',
      sort: 'featured'
    },
    detail: {
      slug: null,
      photoIdx: 0,
      videoIdx: 0
    },
    lightbox: {
      open: false,
      items: [],
      idx: 0
    },
    mobileMenuOpen: false
  };

  /* ------------------------------------------------------------------------
     Ícones SVG limpos (mesma família visual do modelo corretor)
     ------------------------------------------------------------------------ */
  var ICONS = {
    whatsapp: '<path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    pin: '<path d="M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    vol: '<path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.5a9.5 9.5 0 0 1 0 13"/>',
    mute: '<path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M22 9l-6 6M16 9l6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chevLeft: '<path d="M15 18l-6-6 6-6"/>',
    chevRight: '<path d="M9 18l6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/>'
  };

  function icon(name, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ------------------------------------------------------------------------
     Utilitários
     ------------------------------------------------------------------------ */
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function formatBRL(value) {
    var num = Number(value) || 0;
    return 'R$ ' + Math.round(num).toLocaleString('pt-BR');
  }

  function propertyPriceText(p) {
    if (p.priceLabel) return p.priceLabel;
    return p.transaction === 'alugar' ? formatBRL(p.price) + '/mês' : formatBRL(p.price);
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('site-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-open');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-open');
    }, 3200);
  }

  function getPropertyBySlug(slug) {
    for (var i = 0; i < PROPERTIES.length; i++) {
      if (PROPERTIES[i].slug === slug) return PROPERTIES[i];
    }
    return null;
  }

  function getNeighborhoodBySlug(slug) {
    for (var i = 0; i < NEIGHBORHOODS.length; i++) {
      if (NEIGHBORHOODS[i].slug === slug) return NEIGHBORHOODS[i];
    }
    return null;
  }

  function getPropertyGallery(p) {
    if (Array.isArray(p.gallery) && p.gallery.length) {
      return p.gallery.map(function (g) {
        return {
          src: g.src || p.cover,
          thumb: g.thumb || g.src || p.cover,
          label: g.label || '',
          caption: g.caption || p.title
        };
      });
    }
    return [{ src: p.cover, thumb: p.cover, label: 'Foto', caption: p.title }];
  }

  function getPropertyVideos(p) {
    if (Array.isArray(p.videos) && p.videos.length) return p.videos;
    return [
      {
        id: 'tour',
        label: 'Tour real da casa',
        pillIcon: 'play',
        src: 'assets/casa-tour-flow.mp4',
        poster: 'assets/tour-wide-poster.jpg',
        badgeLeft: 'Tour real · Flow 16:9',
        hasAudio: false
      },
      {
        id: 'apresentadora',
        label: 'Apresentadora PT-BR',
        pillIcon: 'audio',
        src: 'assets/apresentadora-habitese-flow.mp4',
        poster: 'assets/apresentadora-poster.jpg',
        badgeLeft: 'Apresentadora · Áudio PT-BR',
        hasAudio: true
      },
      {
        id: 'loteamento',
        label: 'Loteamento time-lapse',
        pillIcon: 'play',
        src: 'assets/loteamento-flow.mp4',
        poster: 'assets/loteamento-poster.jpg',
        badgeLeft: 'Loteamento · Flow 16:9',
        hasAudio: false
      }
    ];
  }

  function getPropertySummary(p) {
    if (p.summary) return p.summary;
    if (Array.isArray(p.description) && p.description.length) return p.description[0];
    return typeof p.description === 'string' ? p.description : p.title;
  }

  function getVisitDays() {
    if (Array.isArray(AGENCY.visitDays) && AGENCY.visitDays.length) return AGENCY.visitDays;
    return [
      'Sábado de manhã',
      'Sábado à tarde',
      'Domingo de manhã',
      'Dia útil à tarde'
    ];
  }

  function parseRoute() {
    var raw = window.location.hash || '#/';
    if (raw.charAt(0) === '#') raw = raw.slice(1);
    if (!raw || raw.charAt(0) !== '/') raw = '/' + raw;

    var parts = raw.split('?');
    var path = parts[0].replace(/\/+$/, '') || '/';
    var params = {};
    if (parts[1]) {
      parts[1].split('&').forEach(function (kv) {
        if (!kv) return;
        var pair = kv.split('=');
        var k = decodeURIComponent(pair[0] || '');
        var v = decodeURIComponent((pair[1] || '').replace(/\+/g, ' '));
        if (k) params[k] = v;
      });
    }
    return { path: path, params: params };
  }

  function navigate(hashPath) {
    closeMobileMenu();
    if (window.location.hash === '#' + hashPath) {
      renderCurrentRoute();
    } else {
      window.location.hash = '#' + hashPath;
    }
  }

  function buildWhatsAppUrl(message) {
    var num = String(AGENCY.whatsappNumber || '5521900000000').replace(/\D/g, '');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(message);
  }

  /* ------------------------------------------------------------------------
     SEO Dinâmico: <title>, Meta OG, Canonical e JSON-LD
     ------------------------------------------------------------------------ */
  function setMeta(selector, attr, content) {
    var el = document.querySelector(selector);
    if (el && content) el.setAttribute(attr, content);
  }

  function updateSEO(opts) {
    var domain = AGENCY.domain || 'anaribeiroimoveis.com.br';
    var baseUrl = 'https://' + domain;
    var title = opts.title || ((AGENCY.name || 'Ana Ribeiro Imóveis') + ' — Imóveis com tour em vídeo');
    var description = opts.description || HERO.subtitle || '';
    var image = opts.image || HERO.image || 'assets/casa-1-fachada.jpg';
    var canonical = baseUrl + (opts.canonicalPath || '/');

    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('link[rel="canonical"]', 'href', canonical);

    var ldScript = document.getElementById('seo-jsonld');
    if (ldScript && opts.jsonLd) {
      ldScript.textContent = JSON.stringify(opts.jsonLd, null, 2);
    }
  }

  function agentJsonLd() {
    var domain = AGENCY.domain || 'anaribeiroimoveis.com.br';
    return {
      '@context': 'https://schema.org',
      '@type': 'RealEstateAgent',
      name: AGENCY.name || 'Ana Ribeiro Imóveis',
      url: 'https://' + domain + '/',
      telephone: AGENCY.phoneDisplay || '',
      email: AGENCY.email || '',
      identifier: AGENCY.creci || '',
      areaServed: NEIGHBORHOODS.map(function (n) {
        return n.name + ', ' + (AGENCY.city || 'Rio de Janeiro');
      }),
      address: {
        '@type': 'PostalAddress',
        streetAddress: AGENCY.address || '',
        addressLocality: AGENCY.city || 'Rio de Janeiro',
        addressRegion: AGENCY.state || 'RJ',
        addressCountry: 'BR'
      }
    };
  }

  function propertyJsonLd(p) {
    var domain = AGENCY.domain || 'anaribeiroimoveis.com.br';
    var url = 'https://' + domain + '/imovel/' + p.slug;
    var videos = getPropertyVideos(p);
    var firstVideo = videos[0];

    var schema = {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      name: p.seoTitle || p.title,
      description: p.seoDescription || getPropertySummary(p),
      url: url,
      image: getPropertyGallery(p).map(function (g) {
        return 'https://' + domain + '/' + g.src;
      }),
      offers: {
        '@type': 'Offer',
        price: p.price,
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
        businessFunction: p.transaction === 'alugar'
          ? 'https://schema.org/LeaseOut'
          : 'https://schema.org/Sell'
      },
      mainEntity: {
        '@type': p.type === 'Casa' ? 'House' : p.type === 'Apartamento' ? 'Apartment' : 'Residence',
        name: p.title,
        numberOfRooms: p.bedrooms || undefined,
        numberOfBedrooms: p.bedrooms || undefined,
        numberOfBathroomsTotal: p.bathrooms || undefined,
        floorSize: {
          '@type': 'QuantitativeValue',
          value: p.areaM2,
          unitCode: 'MTK'
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: p.street || p.neighborhood,
          addressLocality: p.city || AGENCY.city || 'Rio de Janeiro',
          addressRegion: p.state || AGENCY.state || 'RJ',
          addressCountry: 'BR'
        },
        amenityFeature: Array.isArray(p.features) ? p.features : undefined
      },
      provider: {
        '@type': 'RealEstateAgent',
        name: AGENCY.name || 'Ana Ribeiro Imóveis',
        identifier: AGENCY.creci || '',
        telephone: AGENCY.phoneDisplay || ''
      }
    };

    if (firstVideo) {
      schema.video = {
        '@type': 'VideoObject',
        name: firstVideo.label + ' — ' + p.title,
        description: p.seoDescription || getPropertySummary(p),
        thumbnailUrl: 'https://' + domain + '/' + (firstVideo.poster || p.cover),
        contentUrl: 'https://' + domain + '/' + firstVideo.src,
        uploadDate: '2026-03-01'
      };
    }

    return schema;
  }

  /* ------------------------------------------------------------------------
     1. HEADER SUPER LIMPO & MENU MOBILE
     ------------------------------------------------------------------------ */
  function renderHeader(activePath) {
    var header = document.getElementById('site-header');
    if (!header) return;

    var navItems = [
      { label: 'Comprar', href: '#/comprar', match: '/comprar' },
      { label: 'Alugar', href: '#/alugar', match: '/alugar' },
      { label: 'Bairros', href: '#/bairros', match: '/bairros' },
      { label: 'Sobre', href: '#/sobre', match: '/sobre' }
    ];

    var navHtml = navItems.map(function (item) {
      var active = activePath === item.match || activePath.indexOf(item.match + '/') === 0;
      return '<a class="nav-link' + (active ? ' is-active' : '') + '" href="' + item.href + '">' + esc(item.label) + '</a>';
    }).join('');

    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand-link" href="#/" aria-label="' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + ' — Página inicial">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(AGENCY.initials || 'AR') + '</span>' +
          '<span class="brand-text">' +
            '<span class="brand-name">' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + '</span>' +
            '<span class="brand-creci">' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
          '</span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="Navegação principal">' + navHtml + '</nav>' +
        '<button type="button" class="header-wa-pill" data-open-wa="Olá ' + esc(AGENCY.brokerName || 'Ana') + '! Vim pelo site e gostaria de falar sobre um imóvel.">' +
          icon('whatsapp', 'ic-sm') +
          '<span>' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + '</span>' +
        '</button>' +
        '<button type="button" class="menu-toggle" id="menu-toggle-btn" aria-label="Abrir menu" aria-expanded="' + (state.mobileMenuOpen ? 'true' : 'false') + '">' +
          icon(state.mobileMenuOpen ? 'close' : 'menu') +
        '</button>' +
      '</div>';

    renderMobileDrawer(activePath, navItems);
  }

  function renderMobileDrawer(activePath, navItems) {
    var drawer = document.getElementById('mobile-drawer');
    if (!drawer) return;

    var linksHtml = navItems.map(function (item) {
      var active = activePath === item.match || activePath.indexOf(item.match + '/') === 0;
      return '<a class="' + (active ? 'is-active' : '') + '" href="' + item.href + '">' + esc(item.label) + '</a>';
    }).join('');

    drawer.innerHTML =
      '<div class="mobile-drawer-panel">' +
        '<a class="' + (activePath === '/' ? 'is-active' : '') + '" href="#/">Início</a>' +
        linksHtml +
        '<button type="button" class="mobile-drawer-wa" data-open-wa="Olá ' + esc(AGENCY.brokerName || 'Ana') + '! Vim pelo site e gostaria de atendimento.">' +
          icon('whatsapp', 'ic-sm') +
          '<span>Falar no WhatsApp · ' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + '</span>' +
        '</button>' +
      '</div>';
  }

  function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    var drawer = document.getElementById('mobile-drawer');
    var btn = document.getElementById('menu-toggle-btn');
    if (drawer) {
      drawer.hidden = !state.mobileMenuOpen;
      drawer.setAttribute('aria-hidden', state.mobileMenuOpen ? 'false' : 'true');
    }
    if (btn) {
      btn.setAttribute('aria-expanded', state.mobileMenuOpen ? 'true' : 'false');
      btn.innerHTML = icon(state.mobileMenuOpen ? 'close' : 'menu');
    }
  }

  function closeMobileMenu() {
    if (!state.mobileMenuOpen) return;
    state.mobileMenuOpen = false;
    var drawer = document.getElementById('mobile-drawer');
    var btn = document.getElementById('menu-toggle-btn');
    if (drawer) {
      drawer.hidden = true;
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = icon('menu');
    }
  }

  /* ------------------------------------------------------------------------
     4. RODAPÉ COMPACTO AZUL-MARINHO #132238
     ------------------------------------------------------------------------ */
  function renderFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;

    var brokerName = AGENCY.brokerName || 'Ana Ribeiro';
    var brokerRole = (AGENCY.brokerRole || 'Corretora de imóveis').toLowerCase();

    footer.innerHTML =
      '<div class="container footer-bar">' +
        '<div class="footer-left">' +
          '<b>' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + '</b>' +
          '<span>' + esc(brokerName) + ', ' + esc(brokerRole) + ' · ' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
        '</div>' +
        '<div class="footer-right">' +
          '<span>' + esc(AGENCY.city || 'Rio de Janeiro') + ' · ' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + '</span>' +
          '<span class="footer-demo">· Demonstração</span>' +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     CARD DE IMÓVEL CLEAN (idêntico à vitrine da Imagem 2)
     ------------------------------------------------------------------------ */
  function renderPropertyCard(p, idx) {
    var parts = [p.neighborhood];
    if (p.areaM2) parts.push(p.areaM2 + ' m²');
    if (p.bedrooms > 0) {
      parts.push(p.bedrooms + (p.bedrooms === 1 ? ' quarto' : ' quartos'));
    } else if (p.type === 'Loteamento') {
      parts.push('lote pronto');
    }
    if (p.parking > 0) {
      parts.push(p.parking + (p.parking === 1 ? ' vaga' : ' vagas'));
    }

    var badgeText = p.badge || (idx === 0 ? 'Novo' : '');
    var badgeHtml = badgeText
      ? '<span class="prop-badge' + (p.transaction === 'alugar' ? ' is-rent' : '') + '">' + esc(badgeText) + '</span>'
      : '';

    return (
      '<a class="prop-card" href="#/imovel/' + esc(p.slug) + '">' +
        '<span class="prop-media">' +
          '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy">' +
          badgeHtml +
          '<span class="prop-video-pill">' + icon('play', 'ic-xs') + 'Tour em vídeo</span>' +
        '</span>' +
        '<span class="prop-body">' +
          '<b class="prop-price">' + esc(propertyPriceText(p)) + '</b>' +
          '<span class="prop-title">' + esc(p.title) + '</span>' +
          '<small class="prop-meta">' + icon('pin', 'ic-xs') + '<span>' + esc(parts.join(' · ')) + '</span></small>' +
        '</span>' +
      '</a>'
    );
  }

  /* ------------------------------------------------------------------------
     2. VIEW: HOME (#/)
     ------------------------------------------------------------------------ */
  function renderHome() {
    updateSEO({
      title: (AGENCY.name || 'Ana Ribeiro Imóveis') + ' — Seu próximo endereço na Tijuca e arredores',
      description: HERO.subtitle || 'Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.',
      image: HERO.image || 'assets/casa-1-fachada.jpg',
      canonicalPath: '/',
      jsonLd: agentJsonLd()
    });

    var cardsHtml = PROPERTIES.map(function (p, i) {
      return renderPropertyCard(p, i);
    }).join('');

    var countText = PROPERTIES.length + (PROPERTIES.length === 1 ? ' imóvel' : ' imóveis');

    var nbCardsHtml = NEIGHBORHOODS.map(function (nb) {
      var qty = PROPERTIES.filter(function (p) { return p.neighborhoodSlug === nb.slug; }).length;
      return (
        '<a class="nb-card" href="#/bairros/' + esc(nb.slug) + '">' +
          '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '" loading="lazy">' +
          '<span class="nb-card-body">' +
            '<span class="nb-card-count">' + qty + (qty === 1 ? ' imóvel' : ' imóveis') + '</span>' +
            '<h3>' + esc(nb.name) + '</h3>' +
            (nb.avgPriceM2 ? '<span class="nb-card-price">' + esc(nb.avgPriceM2) + '</span>' : '') +
          '</span>' +
        '</a>'
      );
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="hero">' +
        '<img class="hero-bg" src="' + esc(HERO.image || 'assets/casa-1-fachada.jpg') + '" alt="' + esc(HERO.title || 'Imóvel em destaque') + '">' +
        '<div class="container hero-inner">' +
          '<p class="hero-eyebrow">' + esc(HERO.eyebrow || AGENCY.regionTag || 'RIO DE JANEIRO · ZONA NORTE') + '</p>' +
          '<h1>' + esc(HERO.title || 'Seu próximo endereço na Tijuca e arredores') + '</h1>' +
          '<p class="hero-subtitle">' + esc(HERO.subtitle || 'Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.') + '</p>' +
          '<form class="hero-search" id="hero-search-form">' +
            '<div class="search-seg" role="group" aria-label="Tipo de transação">' +
              '<button type="button" data-hero-tx="comprar" aria-pressed="' + (state.heroTx === 'comprar' ? 'true' : 'false') + '">Comprar</button>' +
              '<button type="button" data-hero-tx="alugar" aria-pressed="' + (state.heroTx === 'alugar' ? 'true' : 'false') + '">Alugar</button>' +
            '</div>' +
            '<label class="search-input-wrap">' +
              icon('search', 'ic-sm') +
              '<input type="text" name="q" placeholder="Bairro ou tipo de imóvel" autocomplete="off" aria-label="Bairro ou tipo de imóvel">' +
            '</label>' +
            '<button type="submit" class="btn-search">Buscar</button>' +
          '</form>' +
        '</div>' +
      '</section>' +

      '<section class="section" id="destaques">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<h2>Imóveis em destaque</h2>' +
            '<span class="count-label">' + esc(countText) + '</span>' +
          '</div>' +
          '<div class="property-grid">' + cardsHtml + '</div>' +
        '</div>' +
      '</section>' +

      (NEIGHBORHOODS.length
        ? '<section class="home-nb-section">' +
            '<div class="container">' +
              '<div class="section-head">' +
                '<h2>Bairros atendidos</h2>' +
                '<a class="count-label" href="#/bairros">Ver guia de bairros ' + icon('arrowRight', 'ic-xs') + '</a>' +
              '</div>' +
              '<div class="neighborhood-grid">' + nbCardsHtml + '</div>' +
            '</div>' +
          '</section>'
        : '');
  }

  /* ------------------------------------------------------------------------
     3. VIEW: PÁGINA DO IMÓVEL (#/imovel/<slug> — PIXEL-PERFECT IGUAL AO PRINT!)
     ------------------------------------------------------------------------ */
  function renderLocationMap(p) {
    var mapData = p.map || {};
    var areaLabel = mapData.areaLabel || String(p.neighborhood || 'TIJUCA').toUpperCase();
    var transitLabel = mapData.transitLabel || 'Metrô';
    var transitCode = mapData.transitCode || 'M';
    var distanceLabel = mapData.distanceLabel || '300 m';
    var note = mapData.note || 'Localização aproximada';

    return (
      '<div class="map-wrap">' +
        '<svg class="map-svg" viewBox="0 0 640 280" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa ilustrativo de ' + esc(p.neighborhood) + ': referência a ' + esc(distanceLabel) + ' de ' + esc(transitLabel) + '">' +
          '<rect width="640" height="280" fill="#edeee6"/>' +
          '<path d="M150 -10 L262 -10 L236 86 L128 70z" fill="#d3e5cb"/>' +
          '<path d="M470 196 L560 180 L584 290 L486 290z" fill="#d3e5cb"/>' +
          '<path d="M-10 236 C120 214 210 250 330 226 S540 150 650 168" fill="none" stroke="#bcd9ea" stroke-width="9" stroke-linecap="round"/>' +
          '<g fill="none" stroke="#ffffff" stroke-linecap="round">' +
            '<path d="M-10 62 L650 132" stroke-width="7"/>' +
            '<path d="M-10 190 L650 248" stroke-width="7"/>' +
            '<path d="M96 -10 L60 290" stroke-width="7"/>' +
            '<path d="M262 -10 L214 290" stroke-width="7"/>' +
            '<path d="M446 -10 L404 290" stroke-width="7"/>' +
            '<path d="M566 -10 L536 290" stroke-width="7"/>' +
            '<path d="M-10 18 L650 60" stroke-width="5"/>' +
            '<path d="M178 -10 L140 290" stroke-width="5"/>' +
            '<path d="M346 -10 L306 290" stroke-width="5"/>' +
          '</g>' +
          '<path d="M-10 118 L650 186" fill="none" stroke="#f8e3a6" stroke-width="15" stroke-linecap="round"/>' +
          '<path d="M-10 118 L650 186" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10 10" opacity=".8"/>' +
          '<text x="318" y="46" class="map-area">' + esc(areaLabel) + '</text>' +
          '<path d="M372 101 L352 148 L262 139" fill="none" stroke="#132238" stroke-width="2.5" stroke-dasharray="2 6" stroke-linecap="round"/>' +
          '<g transform="translate(262 139)">' +
            '<circle r="13" fill="#ffffff" stroke="#132238" stroke-width="2"/>' +
            '<text y="4.5" text-anchor="middle" class="map-m">' + esc(transitCode) + '</text>' +
          '</g>' +
          '<text x="244" y="170" text-anchor="end" class="map-l">' + esc(transitLabel) + '</text>' +
          '<g transform="translate(330 151)">' +
            '<rect x="-28" y="-10" width="56" height="19" rx="9.5" fill="#132238"/>' +
            '<text y="4" text-anchor="middle" class="map-d">' + esc(distanceLabel) + '</text>' +
          '</g>' +
          '<g transform="translate(372 101)">' +
            '<circle r="26" fill="#c85a17" opacity=".16"/>' +
            '<path d="M0 4C-9 -8 -13 -14 -13 -21a13 13 0 0 1 26 0C13 -14 9 -8 0 4z" fill="#c85a17" stroke="#ffffff" stroke-width="2"/>' +
            '<circle cy="-21" r="4.5" fill="#ffffff"/>' +
          '</g>' +
        '</svg>' +
        '<span class="map-note">' + esc(note) + '</span>' +
      '</div>'
    );
  }

  function renderDetail(slug) {
    var p = getPropertyBySlug(slug) || PROPERTIES[0];
    if (!p) return;

    if (state.detail.slug !== p.slug) {
      state.detail.slug = p.slug;
      state.detail.photoIdx = 0;
      state.detail.videoIdx = 0;
    }

    var gallery = getPropertyGallery(p);
    var videos = getPropertyVideos(p);
    var photoIdx = Math.min(state.detail.photoIdx, gallery.length - 1);
    var activePhoto = gallery[photoIdx] || gallery[0];
    var videoIdx = Math.min(state.detail.videoIdx, videos.length - 1);
    var activeVideo = videos[videoIdx] || videos[0];

    var city = p.city || AGENCY.city || 'Rio de Janeiro';
    var uf = p.state || AGENCY.state || 'RJ';
    var txSlug = p.transaction === 'alugar' ? 'alugar' : 'comprar';
    var txEyebrow = p.transaction === 'alugar' ? 'ALUGUEL' : 'VENDA';

    updateSEO({
      title: p.seoTitle || (p.title + ' — ' + (AGENCY.name || 'Ana Ribeiro Imóveis')),
      description: p.seoDescription || getPropertySummary(p),
      image: p.cover,
      canonicalPath: '/imovel/' + p.slug,
      jsonLd: propertyJsonLd(p)
    });

    /* Grid 3x2 de 6 cards bege suave (ordem exata da imagem) */
    var specCards = [
      { val: (p.areaM2 || 0) + ' m²', label: 'Área' },
      { val: p.bedrooms > 0 ? String(p.bedrooms) : '—', label: p.bedrooms === 1 ? 'Quarto' : 'Quartos' },
      { val: p.suites > 0 ? String(p.suites) : '—', label: p.suites === 1 ? 'Suíte' : 'Suítes' },
      { val: p.parking > 0 ? String(p.parking) : '—', label: p.parking === 1 ? 'Vaga' : 'Vagas' },
      { val: p.condoFee ? formatBRL(p.condoFee) : 'Isento', label: 'Condomínio' },
      { val: p.iptu ? formatBRL(p.iptu) : 'Isento', label: 'IPTU' }
    ];

    var specsHtml = specCards.map(function (s) {
      return '<div class="spec-card"><b>' + esc(s.val) + '</b><span>' + esc(s.label) + '</span></div>';
    }).join('');

    var thumbsHtml = gallery.map(function (g, i) {
      return (
        '<button type="button" class="gal-thumb" data-thumb-idx="' + i + '" aria-pressed="' + (i === photoIdx ? 'true' : 'false') + '" aria-label="Ver foto ' + (i + 1) + ': ' + esc(g.label || g.caption) + '">' +
          '<img src="' + esc(g.thumb) + '" alt="" loading="lazy">' +
        '</button>'
      );
    }).join('');

    var vidPillsHtml = videos.map(function (v, i) {
      var icName = (v.pillIcon === 'audio' || v.hasAudio) ? 'vol' : 'play';
      return (
        '<button type="button" class="vid-pill" data-vid-idx="' + i + '" aria-pressed="' + (i === videoIdx ? 'true' : 'false') + '">' +
          icon(icName, 'ic-xs') +
          '<span>' + esc(v.label) + '</span>' +
        '</button>'
      );
    }).join('');

    var activeBadgeLeft = activeVideo.badgeLeft || activeVideo.badge || activeVideo.label;
    var activeBadgeIcon = (activeVideo.pillIcon === 'audio' || activeVideo.hasAudio) ? 'vol' : 'play';

    var features = Array.isArray(p.features) ? p.features : [];
    var difsHtml = features.map(function (feat) {
      return (
        '<li>' +
          '<span class="dif-check">' + icon('check', 'ic-xs') + '</span>' +
          '<span>' + esc(feat) + '</span>' +
        '</li>'
      );
    }).join('');

    var feesParts = [];
    if (p.condoFee) feesParts.push('Condomínio ' + formatBRL(p.condoFee));
    if (p.iptu) feesParts.push('IPTU ' + formatBRL(p.iptu));
    var feesLine = feesParts.length ? feesParts.join(' · ') : 'Consulte taxas';

    var visitOptionsHtml = getVisitDays().map(function (day) {
      return '<option value="' + esc(day) + '">' + esc(day) + '</option>';
    }).join('');

    var brokerName = AGENCY.brokerName || 'Ana Ribeiro';
    var brokerRole = AGENCY.brokerRole || 'Corretora de imóveis';
    var waMessage = 'Olá ' + brokerName + '! Tenho interesse no imóvel "' + p.title + '" (' + propertyPriceText(p) + ') em ' + p.neighborhood + '. Podemos conversar?';

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<div class="container-detail detail-wrap">' +
        /* Breadcrumb clicável */
        '<nav class="breadcrumb" aria-label="Caminho da página">' +
          '<a href="#/' + esc(txSlug) + '">Imóveis</a>' +
          '<span class="sep">›</span>' +
          '<a href="#/' + esc(txSlug) + '">' + esc(city) + '</a>' +
          '<span class="sep">›</span>' +
          '<a class="current" href="#/bairros/' + esc(p.neighborhoodSlug) + '">' + esc(p.neighborhood) + '</a>' +
        '</nav>' +

        /* Galeria Full-Width no topo (sempre fotos, sem abas escondendo o vídeo!) */
        '<div class="detail-gal">' +
          '<div class="detail-gal-main" data-open-lightbox="' + photoIdx + '" role="button" tabindex="0" aria-label="Ampliar foto atual em tela cheia">' +
            '<img data-gal-img src="' + esc(activePhoto.src) + '" alt="' + esc(activePhoto.caption) + '">' +
            '<span class="gal-cap" data-gal-cap>' + esc(activePhoto.caption) + '</span>' +
            '<span class="gal-count" data-gal-count>' + (photoIdx + 1) + ' de ' + gallery.length + '</span>' +
          '</div>' +
          '<div class="detail-gal-thumbs" role="group" aria-label="Miniaturas das fotos">' + thumbsHtml + '</div>' +
        '</div>' +

        /* Grid de 2 colunas logo abaixo das miniaturas */
        '<div class="detail-cols">' +
          /* Coluna Esquerda (ordem EXATA da imagem) */
          '<div class="detail-main">' +
            '<div>' +
              '<h1 class="detail-title">' + esc(p.title) + '</h1>' +
              '<p class="detail-loc">' + icon('pin', 'ic-sm') + '<span>' + esc(p.neighborhood) + ', ' + esc(city) + ' · ' + esc(uf) + '</span></p>' +
              '<p class="detail-price-mobile">' + esc(propertyPriceText(p)) + '</p>' +
            '</div>' +

            /* Grid 3x2 de 6 cards bege suave */
            '<div class="specs-grid">' + specsHtml + '</div>' +

            /* Seção dedicada Tour em vídeo (SEMPRE VISÍVEL!) */
            '<section class="detail-section" aria-label="Tour em vídeo">' +
              '<div class="vid-head">' +
                '<h2 class="detail-h2">Tour em vídeo</h2>' +
                '<button type="button" class="vid-sound-btn" data-vid-sound aria-pressed="false">' +
                  icon('vol', 'ic-xs') +
                  '<span>Ligar som</span>' +
                '</button>' +
              '</div>' +
              '<div class="vid-pills" role="group" aria-label="Escolher vídeo do imóvel">' + vidPillsHtml + '</div>' +
              '<div class="vid-player-box">' +
                '<video data-detail-player autoplay muted loop playsinline controls preload="metadata"' +
                  (activeVideo.poster ? ' poster="' + esc(activeVideo.poster) + '"' : '') +
                  ' src="' + esc(activeVideo.src) + '"></video>' +
                '<span class="vid-badge-left" data-vid-badge>' + icon(activeBadgeIcon, 'ic-xs') + '<span>' + esc(activeBadgeLeft) + '</span></span>' +
                '<span class="vid-badge-right"><b>' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + '</b> · ' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
              '</div>' +
            '</section>' +

            /* Seção Sobre o imóvel */
            '<section class="detail-section">' +
              '<h2 class="detail-h2">Sobre o imóvel</h2>' +
              '<p class="detail-summary">' + esc(getPropertySummary(p)) + '</p>' +
              (difsHtml ? '<ul class="detail-difs">' + difsHtml + '</ul>' : '') +
            '</section>' +

            /* Seção Localização (Mapa SVG editorial limpo) */
            '<section class="detail-section">' +
              '<h2 class="detail-h2">Localização</h2>' +
              renderLocationMap(p) +
            '</section>' +
          '</div>' +

          /* Coluna Direita — Card branco sticky clean */
          '<aside class="detail-aside">' +
            '<div class="aside-price">' +
              '<span class="aside-price-tag">' + esc(txEyebrow) + '</span>' +
              '<b class="aside-price-val">' + esc(propertyPriceText(p)) + '</b>' +
              '<small class="aside-price-fees">' + esc(feesLine) + '</small>' +
            '</div>' +

            '<button type="button" class="aside-wa-btn" data-open-wa="' + esc(waMessage) + '">' +
              icon('whatsapp', 'ic-sm') +
              '<span>Conversar no WhatsApp</span>' +
            '</button>' +

            '<form class="aside-form" id="visit-form" novalidate>' +
              '<b>Agende uma visita</b>' +
              '<label><span>Nome</span><input class="field-in" type="text" name="name" autocomplete="off" placeholder="Seu nome" required></label>' +
              '<label><span>WhatsApp</span><input class="field-in" type="tel" name="phone" inputmode="tel" autocomplete="off" placeholder="(21) 9 0000-0000" required></label>' +
              '<label><span>Melhor dia</span><select class="field-in" name="day">' + visitOptionsHtml + '</select></label>' +
              '<p class="form-err" id="visit-error" hidden></p>' +
              '<button type="submit" class="aside-submit-btn">Pedir visita</button>' +
              '<p class="form-ok" id="visit-ok" hidden>' +
                icon('check', 'ic-sm') +
                '<span>Visita solicitada com sucesso! Em modo demonstração nenhuma mensagem real é enviada.</span>' +
              '</p>' +
            '</form>' +

            '<div class="aside-agent">' +
              '<span class="aside-agent-mark" aria-hidden="true">' + esc(AGENCY.initials || 'AR') + '</span>' +
              '<div class="aside-agent-info">' +
                '<b>' + esc(brokerName) + '</b>' +
                '<small>' + esc(brokerRole) + '</small>' +
                '<small>' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</small>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +
      '</div>';

    bindDetailVideoSync();
  }

  function syncSoundButton() {
    var player = document.querySelector('[data-detail-player]');
    var btn = document.querySelector('[data-vid-sound]');
    if (!player || !btn) return;
    var soundOn = !player.muted;
    btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
    btn.innerHTML = icon(soundOn ? 'mute' : 'vol', 'ic-xs') + '<span>' + (soundOn ? 'Desligar som' : 'Ligar som') + '</span>';
  }

  function bindDetailVideoSync() {
    var player = document.querySelector('[data-detail-player]');
    if (!player) return;
    player.addEventListener('volumechange', syncSoundButton);
    try {
      var pr = player.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     5A. VIEW: LISTAGEM (#/comprar e #/alugar)
     ------------------------------------------------------------------------ */
  function filterListingProperties() {
    var f = state.listFilters;
    var qNorm = norm(f.q);

    var list = PROPERTIES.filter(function (p) {
      if (f.transaction && f.transaction !== 'todos' && p.transaction !== f.transaction) return false;
      if (f.neighborhood && p.neighborhoodSlug !== f.neighborhood) return false;
      if (f.type && norm(p.type) !== norm(f.type)) return false;
      if (f.minBedrooms) {
        var minB = parseInt(f.minBedrooms, 10);
        if ((p.bedrooms || 0) < minB) return false;
      }
      if (f.priceRange) {
        var bounds = f.priceRange.split('-');
        var minP = Number(bounds[0] || 0);
        var maxP = bounds[1] ? Number(bounds[1]) : Infinity;
        if (p.price < minP || p.price > maxP) return false;
      }
      if (qNorm) {
        var haystack = norm([
          p.title,
          p.neighborhood,
          p.type,
          p.street,
          p.code,
          (p.features || []).join(' ')
        ].join(' '));
        if (haystack.indexOf(qNorm) === -1) return false;
      }
      return true;
    });

    if (f.sort === 'price-asc') {
      list.sort(function (a, b) { return a.price - b.price; });
    } else if (f.sort === 'price-desc') {
      list.sort(function (a, b) { return b.price - a.price; });
    } else if (f.sort === 'area-desc') {
      list.sort(function (a, b) { return (b.areaM2 || 0) - (a.areaM2 || 0); });
    }

    return list;
  }

  function renderListing(mode, params) {
    state.listFilters.transaction = mode;
    if (params && typeof params.q === 'string') state.listFilters.q = params.q;
    if (params && typeof params.bairro === 'string') state.listFilters.neighborhood = params.bairro;
    if (params && typeof params.tipo === 'string') state.listFilters.type = params.tipo;

    var heading = mode === 'alugar' ? 'Imóveis para alugar' : 'Imóveis para comprar';
    var subheading = mode === 'alugar'
      ? 'Apartamentos e studios na Tijuca, Grajaú e Maracanã, todos com tour em vídeo.'
      : 'Casas, apartamentos e lotes selecionados na Tijuca e arredores com tour em vídeo.';

    updateSEO({
      title: heading + ' — ' + (AGENCY.name || 'Ana Ribeiro Imóveis'),
      description: subheading,
      canonicalPath: '/' + mode,
      jsonLd: agentJsonLd()
    });

    var f = state.listFilters;
    var types = ['Apartamento', 'Casa', 'Loteamento', 'Studio'];
    var priceOptions = f.transaction === 'alugar'
      ? [
          { val: '', label: 'Qualquer aluguel' },
          { val: '0-2500', label: 'Até R$ 2.500/mês' },
          { val: '2500-4500', label: 'R$ 2.500 a R$ 4.500/mês' },
          { val: '4500-999999', label: 'Acima de R$ 4.500/mês' }
        ]
      : [
          { val: '', label: 'Qualquer valor' },
          { val: '0-500000', label: 'Até R$ 500 mil' },
          { val: '500000-1000000', label: 'R$ 500 mil a R$ 1 milhão' },
          { val: '1000000-2000000', label: 'R$ 1 mi a R$ 2 milhões' },
          { val: '2000000-99999999', label: 'Acima de R$ 2 milhões' }
        ];

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="page-band">' +
        '<div class="container">' +
          '<span class="eyebrow">' + esc(AGENCY.regionTag || 'RIO DE JANEIRO · ZONA NORTE') + '</span>' +
          '<h1>' + esc(heading) + '</h1>' +
          '<p>' + esc(subheading) + '</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="filters-bar" id="listing-filters">' +
            '<div class="filter-field">' +
              '<label for="f-tx">Transação</label>' +
              '<select id="f-tx" class="field-in" data-filter="transaction">' +
                '<option value="comprar"' + (f.transaction === 'comprar' ? ' selected' : '') + '>Comprar</option>' +
                '<option value="alugar"' + (f.transaction === 'alugar' ? ' selected' : '') + '>Alugar</option>' +
                '<option value="todos"' + (f.transaction === 'todos' ? ' selected' : '') + '>Todos</option>' +
              '</select>' +
            '</div>' +
            '<div class="filter-field">' +
              '<label for="f-nb">Bairro</label>' +
              '<select id="f-nb" class="field-in" data-filter="neighborhood">' +
                '<option value="">Todos os bairros</option>' +
                NEIGHBORHOODS.map(function (n) {
                  return '<option value="' + esc(n.slug) + '"' + (f.neighborhood === n.slug ? ' selected' : '') + '>' + esc(n.name) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="filter-field">' +
              '<label for="f-type">Tipo</label>' +
              '<select id="f-type" class="field-in" data-filter="type">' +
                '<option value="">Todos os tipos</option>' +
                types.map(function (t) {
                  return '<option value="' + esc(t) + '"' + (norm(f.type) === norm(t) ? ' selected' : '') + '>' + esc(t) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="filter-field">' +
              '<label for="f-price">Faixa de preço</label>' +
              '<select id="f-price" class="field-in" data-filter="priceRange">' +
                priceOptions.map(function (o) {
                  return '<option value="' + esc(o.val) + '"' + (f.priceRange === o.val ? ' selected' : '') + '>' + esc(o.label) + '</option>';
                }).join('') +
              '</select>' +
            '</div>' +
            '<div class="filter-field">' +
              '<label for="f-beds">Quartos</label>' +
              '<select id="f-beds" class="field-in" data-filter="minBedrooms">' +
                '<option value=""' + (f.minBedrooms === '' ? ' selected' : '') + '>Qualquer</option>' +
                '<option value="1"' + (f.minBedrooms === '1' ? ' selected' : '') + '>1+ quarto</option>' +
                '<option value="2"' + (f.minBedrooms === '2' ? ' selected' : '') + '>2+ quartos</option>' +
                '<option value="3"' + (f.minBedrooms === '3' ? ' selected' : '') + '>3+ quartos</option>' +
              '</select>' +
            '</div>' +
            '<div class="filter-field">' +
              '<label for="f-q">Buscar</label>' +
              '<input id="f-q" class="field-in" type="text" data-filter="q" value="' + esc(f.q) + '" placeholder="Bairro, rua ou tipo...">' +
            '</div>' +
          '</div>' +

          '<div class="results-toolbar">' +
            '<span class="count-label" id="listing-count"></span>' +
            '<div class="toolbar-right">' +
              '<button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">Limpar filtros</button>' +
              '<label class="sort-wrap">Ordenar:' +
                '<select class="field-in" data-filter="sort">' +
                  '<option value="featured"' + (f.sort === 'featured' ? ' selected' : '') + '>Destaques</option>' +
                  '<option value="price-asc"' + (f.sort === 'price-asc' ? ' selected' : '') + '>Menor preço</option>' +
                  '<option value="price-desc"' + (f.sort === 'price-desc' ? ' selected' : '') + '>Maior preço</option>' +
                  '<option value="area-desc"' + (f.sort === 'area-desc' ? ' selected' : '') + '>Maior área</option>' +
                '</select>' +
              '</label>' +
            '</div>' +
          '</div>' +

          '<div id="listing-results"></div>' +
        '</div>' +
      '</section>';

    updateListingResults();
  }

  function updateListingResults() {
    var wrap = document.getElementById('listing-results');
    var countEl = document.getElementById('listing-count');
    if (!wrap) return;

    var items = filterListingProperties();
    if (countEl) {
      countEl.textContent = items.length + (items.length === 1 ? ' imóvel encontrado' : ' imóveis encontrados');
    }

    if (items.length) {
      wrap.innerHTML = '<div class="property-grid">' + items.map(function (p, i) { return renderPropertyCard(p, i); }).join('') + '</div>';
    } else {
      wrap.innerHTML =
        '<div class="empty-state">' +
          '<h3>Nenhum imóvel corresponde a esses filtros</h3>' +
          '<p>Limpe os filtros ou tente outro bairro para ver todas as opções com tour em vídeo.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Ver todos os imóveis</button>' +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------------
     5B. VIEW: BAIRROS (#/bairros e #/bairros/<slug>)
     ------------------------------------------------------------------------ */
  function renderNeighborhoodIndex() {
    updateSEO({
      title: 'Bairros atendidos — ' + (AGENCY.name || 'Ana Ribeiro Imóveis'),
      description: 'Guia de bairros com imóveis e tour em vídeo na Tijuca, Grajaú, Vila Isabel e Maracanã.',
      canonicalPath: '/bairros',
      jsonLd: agentJsonLd()
    });

    var cardsHtml = NEIGHBORHOODS.map(function (nb) {
      var qty = PROPERTIES.filter(function (p) { return p.neighborhoodSlug === nb.slug; }).length;
      return (
        '<article class="nb-index-card">' +
          '<a class="nb-index-img" href="#/bairros/' + esc(nb.slug) + '">' +
            '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '" loading="lazy">' +
          '</a>' +
          '<div class="nb-index-body">' +
            '<div class="nb-index-top">' +
              '<h2>' + esc(nb.name) + '</h2>' +
              (nb.avgPriceM2 ? '<span class="nb-m2-badge">' + esc(nb.avgPriceM2) + '</span>' : '') +
            '</div>' +
            '<p>' + esc(nb.description || nb.tagline || '') + '</p>' +
            '<div class="nb-index-foot">' +
              '<span class="count-label">' + qty + (qty === 1 ? ' imóvel disponível' : ' imóveis disponíveis') + '</span>' +
              '<a class="btn btn-primary btn-sm" href="#/bairros/' + esc(nb.slug) + '">Ver imóveis ' + icon('arrowRight', 'ic-xs') + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="page-band">' +
        '<div class="container">' +
          '<span class="eyebrow">GUIA DE BAIRROS · ' + esc(AGENCY.city || 'RIO DE JANEIRO') + '</span>' +
          '<h1>Bairros onde atuamos</h1>' +
          '<p>Explore cada bairro para ver preço médio do metro quadrado, mobilidade e os imóveis disponíveis com tour em vídeo.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="nb-index-grid">' + cardsHtml + '</div>' +
        '</div>' +
      '</section>';
  }

  function renderNeighborhoodDetail(slug) {
    var nb = getNeighborhoodBySlug(slug);
    if (!nb) {
      renderNeighborhoodIndex();
      return;
    }

    var nbProps = PROPERTIES.filter(function (p) { return p.neighborhoodSlug === nb.slug; });
    var otherNbs = NEIGHBORHOODS.filter(function (x) { return x.slug !== nb.slug; });

    updateSEO({
      title: 'Imóveis em ' + nb.name + ', ' + (AGENCY.city || 'Rio de Janeiro') + ' — ' + (AGENCY.name || 'Ana Ribeiro Imóveis'),
      description: nb.description || ('Imóveis com tour em vídeo em ' + nb.name + '.'),
      image: nb.coverImage,
      canonicalPath: '/bairros/' + nb.slug,
      jsonLd: agentJsonLd()
    });

    var highlightsHtml = (nb.highlights || []).map(function (h) {
      return '<li><span class="dif-check">' + icon('check', 'ic-xs') + '</span><span>' + esc(h) + '</span></li>';
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="nb-hero">' +
        '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '">' +
        '<div class="container nb-hero-inner">' +
          '<nav class="breadcrumb" aria-label="Caminho da página">' +
            '<a href="#/">Início</a><span class="sep">›</span>' +
            '<a href="#/bairros">Bairros</a><span class="sep">›</span>' +
            '<span class="current">' + esc(nb.name) + '</span>' +
          '</nav>' +
          '<h1>Imóveis em ' + esc(nb.name) + '</h1>' +
          '<p>' + esc(nb.tagline || '') + '</p>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="nb-editorial-grid">' +
            '<div class="surface-card">' +
              '<span class="eyebrow">SOBRE O BAIRRO</span>' +
              '<h2 class="detail-h2">Por que morar em ' + esc(nb.name) + '</h2>' +
              '<p class="detail-summary">' + esc(nb.description || '') + '</p>' +
              (highlightsHtml ? '<ul class="detail-difs">' + highlightsHtml + '</ul>' : '') +
            '</div>' +
            '<div class="nb-price-card">' +
              '<span>Valor médio de referência</span>' +
              '<b>' + esc(nb.avgPriceM2 || 'Sob consulta') + '</b>' +
              '<p>Referência de imóveis selecionados em ' + esc(nb.name) + ', variando conforme padrão, metragem e proximidade do transporte.</p>' +
              '<button type="button" class="btn btn-wa btn-block" data-open-wa="Olá ' + esc(AGENCY.brokerName || 'Ana') + '! Procuro imóvel em ' + esc(nb.name) + '. Pode me enviar opções?">' +
                icon('whatsapp', 'ic-sm') + 'Falar sobre ' + esc(nb.name) +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="section-head">' +
            '<h2>Imóveis disponíveis em ' + esc(nb.name) + '</h2>' +
            '<span class="count-label">' + nbProps.length + (nbProps.length === 1 ? ' imóvel' : ' imóveis') + '</span>' +
          '</div>' +

          (nbProps.length
            ? '<div class="property-grid">' + nbProps.map(function (p, i) { return renderPropertyCard(p, i); }).join('') + '</div>'
            : '<div class="empty-state"><h3>Novas captações em ' + esc(nb.name) + ' em breve</h3><p>Fale no WhatsApp para receber oportunidades antes da publicação.</p></div>') +

          (otherNbs.length
            ? '<div style="margin-top:36px;padding-top:24px;border-top:1px solid var(--line)">' +
                '<h3 class="detail-h2" style="margin-bottom:12px">Outros bairros atendidos</h3>' +
                '<div class="chip-row">' +
                  otherNbs.map(function (o) {
                    return '<a class="chip" href="#/bairros/' + esc(o.slug) + '">' + esc(o.name) + (o.avgPriceM2 ? ' · ' + esc(o.avgPriceM2) : '') + '</a>';
                  }).join('') +
                '</div>' +
              '</div>'
            : '') +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     5C. VIEW: SOBRE (#/sobre)
     ------------------------------------------------------------------------ */
  function renderAbout() {
    updateSEO({
      title: 'Sobre — ' + (AGENCY.name || 'Ana Ribeiro Imóveis'),
      description: AGENCY.bio || 'Atendimento consultivo com tour em vídeo em cada imóvel.',
      image: AGENCY.presenterPhoto || 'assets/avatar-apresentadora.jpg',
      canonicalPath: '/sobre',
      jsonLd: agentJsonLd()
    });

    var statsHtml = (AGENCY.stats || []).map(function (st) {
      return '<div class="stat-box"><b>' + esc(st.value) + '</b><span>' + esc(st.label) + '</span></div>';
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="page-band">' +
        '<div class="container about-grid">' +
          '<div class="detail-section">' +
            '<span class="eyebrow">' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
            '<h1>' + esc(AGENCY.bioHeadline || 'Atendimento consultivo com vídeo tour real em cada imóvel') + '</h1>' +
            '<p class="detail-summary">' + esc(AGENCY.bio || '') + '</p>' +
            (statsHtml ? '<div class="stats-row">' + statsHtml + '</div>' : '') +
          '</div>' +
          '<div>' +
            '<div class="about-video">' +
              '<video controls playsinline preload="metadata" poster="' + esc(AGENCY.presenterPoster || 'assets/apresentadora-poster.jpg') + '" src="' + esc(AGENCY.presenterVideo || 'assets/apresentadora-habitese-flow.mp4') + '"></video>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="capture-grid">' +
            '<div class="detail-section">' +
              '<span class="eyebrow">PARA PROPRIETÁRIOS</span>' +
              '<h2>Quer anunciar seu imóvel com tour em vídeo?</h2>' +
              '<p class="detail-summary">Produzimos fotos editoriais, tour em vídeo e página dedicada para o seu imóvel na Tijuca e região.</p>' +
              '<p class="detail-loc">' + icon('pin', 'ic-sm') + '<span>' + esc(AGENCY.address || '') + '</span></p>' +
              '<p class="detail-loc">' + icon('whatsapp', 'ic-sm') + '<span>' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + ' · ' + esc(AGENCY.hours || '') + '</span></p>' +
            '</div>' +

            '<form class="capture-form" id="owner-capture-form" novalidate>' +
              '<div class="filter-field">' +
                '<label for="cap-name">Nome</label>' +
                '<input id="cap-name" name="name" class="field-in" type="text" placeholder="Seu nome" required>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label for="cap-phone">WhatsApp</label>' +
                '<input id="cap-phone" name="phone" class="field-in" type="tel" inputmode="tel" placeholder="(21) 9 0000-0000" required>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label for="cap-nb">Bairro</label>' +
                '<select id="cap-nb" name="neighborhood" class="field-in">' +
                  NEIGHBORHOODS.map(function (n) {
                    return '<option value="' + esc(n.name) + '">' + esc(n.name) + '</option>';
                  }).join('') +
                  '<option value="Outro bairro">Outro bairro</option>' +
                '</select>' +
              '</div>' +
              '<div class="filter-field">' +
                '<label for="cap-goal">Objetivo</label>' +
                '<select id="cap-goal" name="goal" class="field-in">' +
                  '<option>Vender imóvel</option>' +
                  '<option>Alugar imóvel</option>' +
                  '<option>Avaliação</option>' +
                '</select>' +
              '</div>' +
              '<div class="filter-field full">' +
                '<label for="cap-notes">Detalhes do imóvel</label>' +
                '<textarea id="cap-notes" name="notes" class="field-in" rows="3" placeholder="Tipo, metragem aproximada, quartos..."></textarea>' +
              '</div>' +
              '<p class="form-err full" id="cap-error" hidden></p>' +
              '<button type="submit" class="btn btn-primary full">Solicitar avaliação e tour em vídeo</button>' +
              '<p class="form-ok full" id="cap-ok" hidden>' +
                icon('check', 'ic-sm') +
                '<span>Pedido registrado! Em modo demonstração nenhum dado é enviado.</span>' +
              '</p>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     MODAL WHATSAPP (modo simulação + opção link wa.me)
     ------------------------------------------------------------------------ */
  function openWaModal(prefilledMessage) {
    var backdrop = document.getElementById('wa-modal');
    if (!backdrop) return;

    var brokerName = AGENCY.brokerName || 'Ana Ribeiro';
    var msg = prefilledMessage || ('Olá ' + brokerName + '! Gostaria de falar sobre os imóveis do site.');
    var waUrl = buildWhatsAppUrl(msg);

    backdrop.innerHTML =
      '<div class="modal-box">' +
        '<div class="modal-head">' +
          '<div>' +
            '<span class="eyebrow" style="color:var(--wa)">WHATSAPP · DEMONSTRAÇÃO</span>' +
            '<h3 id="wa-modal-title" style="font-size:20px;margin-top:4px">Conversar no WhatsApp</h3>' +
          '</div>' +
          '<button type="button" class="modal-close" data-close-modal aria-label="Fechar janela">' + icon('close', 'ic-sm') + '</button>' +
        '</div>' +
        '<div class="aside-agent" style="border-top:0;padding-top:0">' +
          '<span class="aside-agent-mark" aria-hidden="true">' + esc(AGENCY.initials || 'AR') + '</span>' +
          '<div class="aside-agent-info">' +
            '<b>' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + '</b>' +
            '<small>' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + ' · ' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</small>' +
          '</div>' +
        '</div>' +
        '<div class="wa-bubble">' +
          '<strong style="display:block;font-size:11.5px;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em">Mensagem pronta:</strong>' +
          '<span>' + esc(msg) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' +
          '<button type="button" class="btn btn-wa btn-block" id="wa-sim-send-btn">' +
            icon('whatsapp', 'ic-sm') + 'Simular envio no WhatsApp' +
          '</button>' +
          '<a class="btn btn-outline btn-block" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">' +
            icon('external', 'ic-sm') + 'Abrir link wa.me' +
          '</a>' +
        '</div>' +
        '<p style="font-size:12px;color:var(--faint);text-align:center">Número demonstrativo (' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + '). No site publicado abre o WhatsApp da corretora.</p>' +
      '</div>';

    backdrop.hidden = false;
  }

  function closeWaModal() {
    var backdrop = document.getElementById('wa-modal');
    if (backdrop) backdrop.hidden = true;
  }

  /* ------------------------------------------------------------------------
     LIGHTBOX TELA CHEIA DE FOTOS
     ------------------------------------------------------------------------ */
  function openLightbox(items, idx) {
    state.lightbox.open = true;
    state.lightbox.items = items;
    state.lightbox.idx = idx || 0;
    renderLightbox();
  }

  function closeLightbox() {
    state.lightbox.open = false;
    var lb = document.getElementById('photo-lightbox');
    if (lb) lb.hidden = true;
  }

  function stepLightbox(delta) {
    var total = state.lightbox.items.length;
    if (!total) return;
    state.lightbox.idx = (state.lightbox.idx + delta + total) % total;
    renderLightbox();
  }

  function renderLightbox() {
    var lb = document.getElementById('photo-lightbox');
    if (!lb || !state.lightbox.open) return;

    var items = state.lightbox.items;
    var idx = state.lightbox.idx;
    var item = items[idx] || items[0];

    lb.innerHTML =
      '<button type="button" class="lightbox-close" data-close-lightbox aria-label="Fechar galeria">' + icon('close') + '</button>' +
      '<div class="lightbox-stage">' +
        (items.length > 1
          ? '<button type="button" class="lb-arrow lb-prev" data-lb-step="-1" aria-label="Foto anterior">' + icon('chevLeft') + '</button>'
          : '') +
        '<img src="' + esc(item.src) + '" alt="' + esc(item.caption) + '">' +
        (items.length > 1
          ? '<button type="button" class="lb-arrow lb-next" data-lb-step="1" aria-label="Próxima foto">' + icon('chevRight') + '</button>'
          : '') +
      '</div>' +
      '<p class="lightbox-caption">' + esc(item.caption) + ' · <span class="mono">' + (idx + 1) + ' de ' + items.length + '</span></p>';

    lb.hidden = false;
  }

  /* ------------------------------------------------------------------------
     ROTEADOR PRINCIPAL
     ------------------------------------------------------------------------ */
  function renderCurrentRoute() {
    var route = parseRoute();
    var path = route.path;
    var params = route.params;

    closeMobileMenu();
    closeLightbox();
    closeWaModal();

    renderHeader(path);

    if (path === '/' || path === '') {
      renderHome();
    } else if (path === '/comprar') {
      renderListing('comprar', params);
    } else if (path === '/alugar') {
      renderListing('alugar', params);
    } else if (path === '/bairros') {
      renderNeighborhoodIndex();
    } else if (path.indexOf('/bairros/') === 0) {
      renderNeighborhoodDetail(path.slice('/bairros/'.length));
    } else if (path.indexOf('/imovel/') === 0) {
      renderDetail(path.slice('/imovel/'.length));
    } else if (path === '/sobre') {
      renderAbout();
    } else {
      renderHome();
    }

    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     DELEGAÇÃO GLOBAL DE EVENTOS
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var target = e.target;

    /* Menu mobile */
    if (target.closest('#menu-toggle-btn')) {
      toggleMobileMenu();
      return;
    }
    if (target.id === 'mobile-drawer') {
      closeMobileMenu();
      return;
    }

    /* Modal WhatsApp */
    var waBtn = target.closest('[data-open-wa]');
    if (waBtn) {
      e.preventDefault();
      closeMobileMenu();
      openWaModal(waBtn.getAttribute('data-open-wa'));
      return;
    }
    if (target.closest('[data-close-modal]') || target.id === 'wa-modal') {
      closeWaModal();
      return;
    }
    if (target.closest('#wa-sim-send-btn')) {
      closeWaModal();
      showToast('Conversa simulada iniciada com ' + (AGENCY.brokerName || 'Ana Ribeiro') + '!');
      return;
    }

    /* Toggle Comprar / Alugar na barra de busca do Hero */
    var heroTxBtn = target.closest('[data-hero-tx]');
    if (heroTxBtn) {
      state.heroTx = heroTxBtn.getAttribute('data-hero-tx');
      var segBtns = document.querySelectorAll('[data-hero-tx]');
      for (var i = 0; i < segBtns.length; i++) {
        segBtns[i].setAttribute('aria-pressed', segBtns[i] === heroTxBtn ? 'true' : 'false');
      }
      return;
    }

    /* Miniaturas da galeria na Página do Imóvel */
    var thumbBtn = target.closest('[data-thumb-idx]');
    if (thumbBtn && state.detail.slug) {
      var prop = getPropertyBySlug(state.detail.slug);
      if (prop) {
        var gal = getPropertyGallery(prop);
        var idx = parseInt(thumbBtn.getAttribute('data-thumb-idx'), 10) || 0;
        var item = gal[idx] || gal[0];
        state.detail.photoIdx = idx;

        var thumbs = document.querySelectorAll('[data-thumb-idx]');
        for (var j = 0; j < thumbs.length; j++) {
          thumbs[j].setAttribute('aria-pressed', thumbs[j] === thumbBtn ? 'true' : 'false');
        }
        var mainImg = document.querySelector('[data-gal-img]');
        if (mainImg) {
          mainImg.src = item.src;
          mainImg.alt = item.caption;
          mainImg.classList.remove('is-swap');
          void mainImg.offsetWidth;
          mainImg.classList.add('is-swap');
        }
        var capEl = document.querySelector('[data-gal-cap]');
        if (capEl) capEl.textContent = item.caption;
        var countEl = document.querySelector('[data-gal-count]');
        if (countEl) countEl.textContent = (idx + 1) + ' de ' + gal.length;
        var mainBox = document.querySelector('.detail-gal-main');
        if (mainBox) mainBox.setAttribute('data-open-lightbox', String(idx));
      }
      return;
    }

    /* Abrir Lightbox clicando na foto principal */
    var lbTrigger = target.closest('[data-open-lightbox]');
    if (lbTrigger && state.detail.slug) {
      var pLb = getPropertyBySlug(state.detail.slug);
      if (pLb) {
        var lbIdx = parseInt(lbTrigger.getAttribute('data-open-lightbox'), 10) || 0;
        openLightbox(getPropertyGallery(pLb), lbIdx);
      }
      return;
    }

    /* Controles do Lightbox */
    if (target.closest('[data-close-lightbox]') || target.id === 'photo-lightbox') {
      closeLightbox();
      return;
    }
    var lbStep = target.closest('[data-lb-step]');
    if (lbStep) {
      stepLightbox(parseInt(lbStep.getAttribute('data-lb-step'), 10) || 1);
      return;
    }

    /* Seletor de vídeos (3 pílulas) na seção Tour em vídeo */
    var vidBtn = target.closest('[data-vid-idx]');
    if (vidBtn && state.detail.slug) {
      var pVid = getPropertyBySlug(state.detail.slug);
      var player = document.querySelector('[data-detail-player]');
      if (pVid && player) {
        var vids = getPropertyVideos(pVid);
        var vIdx = parseInt(vidBtn.getAttribute('data-vid-idx'), 10) || 0;
        var picked = vids[vIdx] || vids[0];
        state.detail.videoIdx = vIdx;

        var pills = document.querySelectorAll('[data-vid-idx]');
        for (var k = 0; k < pills.length; k++) {
          pills[k].setAttribute('aria-pressed', pills[k] === vidBtn ? 'true' : 'false');
        }

        player.src = picked.src;
        if (picked.poster) player.poster = picked.poster;
        player.load();

        if (picked.hasAudio) {
          player.muted = false;
          player.volume = 1;
        }
        syncSoundButton();

        var badgeEl = document.querySelector('[data-vid-badge]');
        if (badgeEl) {
          var bIcon = (picked.pillIcon === 'audio' || picked.hasAudio) ? 'vol' : 'play';
          var bText = picked.badgeLeft || picked.badge || picked.label;
          badgeEl.innerHTML = icon(bIcon, 'ic-xs') + '<span>' + esc(bText) + '</span>';
        }

        try {
          var pr = player.play();
          if (pr && pr.catch) pr.catch(function () {});
        } catch (err) {}

        showToast(picked.hasAudio ? picked.label + ' com áudio ligado' : 'Assistindo: ' + picked.label);
      }
      return;
    }

    /* Botão Ligar som / Desligar som na seção Tour em vídeo */
    if (target.closest('[data-vid-sound]')) {
      var vPlayer = document.querySelector('[data-detail-player]');
      if (vPlayer) {
        vPlayer.muted = !vPlayer.muted;
        if (!vPlayer.muted) {
          vPlayer.volume = 1;
          try {
            var p2 = vPlayer.play();
            if (p2 && p2.catch) p2.catch(function () {});
          } catch (err2) {}
        }
        syncSoundButton();
      }
      return;
    }

    /* Limpar filtros nas listagens */
    if (target.closest('#reset-filters-btn') || target.closest('#empty-reset-btn')) {
      var keepTx = state.listFilters.transaction === 'alugar' ? 'alugar' : 'comprar';
      state.listFilters = {
        transaction: keepTx,
        neighborhood: '',
        type: '',
        priceRange: '',
        minBedrooms: '',
        q: '',
        sort: 'featured'
      };
      renderListing(keepTx, {});
      return;
    }
  });

  /* Submissão de formulários */
  document.addEventListener('submit', function (e) {
    var form = e.target;

    if (form.id === 'hero-search-form') {
      e.preventDefault();
      var qInput = form.querySelector('input[name="q"]');
      var query = qInput ? qInput.value.trim() : '';
      state.listFilters = {
        transaction: state.heroTx,
        neighborhood: '',
        type: '',
        priceRange: '',
        minBedrooms: '',
        q: query,
        sort: 'featured'
      };
      navigate('/' + state.heroTx + (query ? '?q=' + encodeURIComponent(query) : ''));
      return;
    }

    if (form.id === 'visit-form') {
      e.preventDefault();
      var nameVal = (form.querySelector('[name="name"]').value || '').trim();
      var phoneVal = (form.querySelector('[name="phone"]').value || '').trim();
      var dayVal = (form.querySelector('[name="day"]').value || '').trim();
      var errEl = document.getElementById('visit-error');
      var okEl = document.getElementById('visit-ok');

      if (nameVal.length < 2 || phoneVal.replace(/\D/g, '').length < 8) {
        if (errEl) {
          errEl.textContent = 'Preencha seu nome e um WhatsApp com DDD para pedir a visita.';
          errEl.hidden = false;
        }
        if (okEl) okEl.hidden = true;
        return;
      }

      if (errEl) errEl.hidden = true;
      if (okEl) {
        okEl.innerHTML = icon('check', 'ic-sm') + '<span>Pedido de visita registrado para ' + esc(dayVal) + '. Nesta demonstração nada é enviado.</span>';
        okEl.hidden = false;
      }
      showToast('Pedido de visita registrado!');
      form.reset();
      return;
    }

    if (form.id === 'owner-capture-form') {
      e.preventDefault();
      var cName = (form.querySelector('[name="name"]').value || '').trim();
      var cPhone = (form.querySelector('[name="phone"]').value || '').trim();
      var cErr = document.getElementById('cap-error');
      var cOk = document.getElementById('cap-ok');

      if (cName.length < 2 || cPhone.replace(/\D/g, '').length < 8) {
        if (cErr) {
          cErr.textContent = 'Informe seu nome e WhatsApp com DDD para retornarmos.';
          cErr.hidden = false;
        }
        if (cOk) cOk.hidden = true;
        return;
      }

      if (cErr) cErr.hidden = true;
      if (cOk) cOk.hidden = false;
      showToast('Pedido de avaliação registrado!');
      form.reset();
      return;
    }
  });

  /* Filtros ao vivo da listagem */
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.hasAttribute('data-filter')) return;

    var key = el.getAttribute('data-filter');
    state.listFilters[key] = el.value;
    if (key === 'transaction') {
      state.listFilters.priceRange = '';
      var nextMode = el.value === 'alugar' ? 'alugar' : 'comprar';
      renderListing(nextMode, {});
      if (el.value === 'todos') {
        state.listFilters.transaction = 'todos';
        var txSel = document.getElementById('f-tx');
        if (txSel) txSel.value = 'todos';
        updateListingResults();
      }
      return;
    }
    updateListingResults();
  });

  /* Teclado global (Lightbox, Modal, Menu, Enter na foto principal) */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.lightbox.open) { closeLightbox(); return; }
      var modal = document.getElementById('wa-modal');
      if (modal && !modal.hidden) { closeWaModal(); return; }
      if (state.mobileMenuOpen) { closeMobileMenu(); return; }
    }
    if (state.lightbox.open) {
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList.contains('detail-gal-main')) {
      e.preventDefault();
      document.activeElement.click();
    }
  });

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */
  window.addEventListener('hashchange', renderCurrentRoute);
  renderFooter();
  renderCurrentRoute();
})();
