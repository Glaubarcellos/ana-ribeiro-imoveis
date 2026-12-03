/* ==========================================================================
   Ana Ribeiro Imóveis — Aplicação SPA (Zero-Build, Vanilla JS)
   Lê 100% dos dados de window.SITE_CONFIG (js/cliente-config.js).
   Rotas:
     #/                 -> Home
     #/comprar          -> Listagem de compra (suporta ?q=&bairro=&tipo=)
     #/alugar           -> Listagem de aluguel
     #/favoritos        -> Imóveis salvos pelo visitante (localStorage)
     #/bairros          -> Guia de bairros atendidos
     #/bairros/<slug>   -> Página programática SEO do bairro
     #/imovel/<slug>    -> Página completa do imóvel
     #/sobre            -> Sobre a imobiliária + captação com vídeo tour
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
    if (AGENCY.theme.bg) rootStyle.setProperty('--bg', AGENCY.theme.bg);
    if (AGENCY.theme.surface) rootStyle.setProperty('--surface', AGENCY.theme.surface);
  }

  /* ------------------------------------------------------------------------
     Estado da aplicação
     ------------------------------------------------------------------------ */
  var FAV_KEY = 'ana_ribeiro_favoritos_v1';
  var state = {
    favorites: loadFavorites(),
    homeTypeFilter: 'Todos',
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
      mode: 'photos', // 'photos' | video.id
      photoIdx: 0,
      downPct: 20,
      years: 30,
      rateYear: 10.5
    },
    lightbox: {
      open: false,
      items: [],
      idx: 0
    },
    mobileMenuOpen: false
  };

  /* ------------------------------------------------------------------------
     Ícones SVG limpos
     ------------------------------------------------------------------------ */
  var ICONS = {
    whatsapp: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/>',
    pin: '<path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2"/>',
    play: '<polygon points="7 5 19 12 7 19 7 5" fill="currentColor" stroke="none"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9.5 9.5 0 0 1 0 14"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 15l-5-5L5 19"/>',
    heart: '<path d="M12 20.4l-1.3-1.2C5.6 14.7 2.5 11.9 2.5 8.4 2.5 5.6 4.7 3.5 7.5 3.5c1.6 0 3.2.8 4.5 2 1.3-1.2 2.9-2 4.5-2 2.8 0 5 2.1 5 4.9 0 3.5-3.1 6.3-8.2 10.8L12 20.4z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    chevLeft: '<path d="M15 18l-6-6 6-6"/>',
    chevRight: '<path d="M9 18l6-6-6-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    sparkles: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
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

  function loadFavorites() {
    try {
      var raw = window.localStorage.getItem(FAV_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      window.localStorage.setItem(FAV_KEY, JSON.stringify(state.favorites));
    } catch (e) {
      /* ambiente sem localStorage */
    }
  }

  function isFavorite(slug) {
    return state.favorites.indexOf(slug) !== -1;
  }

  function toggleFavorite(slug) {
    var idx = state.favorites.indexOf(slug);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('Imóvel removido dos favoritos.');
    } else {
      state.favorites.push(slug);
      showToast('Imóvel salvo nos seus favoritos.');
    }
    saveFavorites();
    updateFavBadges();
  }

  function updateFavBadges() {
    var count = state.favorites.length;
    var headerBtn = document.getElementById('header-fav-btn');
    if (headerBtn) {
      headerBtn.classList.toggle('has-favs', count > 0);
      var badge = headerBtn.querySelector('[data-fav-count]');
      if (badge) badge.textContent = String(count);
    }
    var btns = document.querySelectorAll('[data-fav-slug]');
    for (var i = 0; i < btns.length; i++) {
      var btn = btns[i];
      var active = isFavorite(btn.getAttribute('data-fav-slug'));
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (btn.hasAttribute('data-fav-text')) {
        btn.innerHTML = icon('heart', 'ic-sm') + '<span>' + (active ? 'Salvo' : 'Favoritar') + '</span>';
      }
    }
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
          caption: g.caption || p.title
        };
      });
    }
    return [{ src: p.cover, thumb: p.cover, caption: p.title }];
  }

  function getPropertyVideos(p) {
    return Array.isArray(p.videos) ? p.videos : [];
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
    var title = opts.title || (AGENCY.name + ' — Imóveis com tour em vídeo');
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
      areaServed: NEIGHBORHOODS.map(function (n) { return n.name + ', ' + (AGENCY.city || 'Rio de Janeiro'); }),
      address: {
        '@type': 'PostalAddress',
        streetAddress: AGENCY.address || '',
        addressLocality: AGENCY.city || 'Rio de Janeiro',
        addressRegion: 'RJ',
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
      description: p.seoDescription || (Array.isArray(p.description) ? p.description[0] : p.description) || p.title,
      url: url,
      image: getPropertyGallery(p).map(function (g) { return 'https://' + domain + '/' + g.src; }),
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
          addressRegion: 'RJ',
          addressCountry: 'BR'
        }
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
        description: p.seoDescription || p.title,
        thumbnailUrl: 'https://' + domain + '/' + (firstVideo.poster || p.cover),
        contentUrl: 'https://' + domain + '/' + firstVideo.src,
        uploadDate: '2026-03-01'
      };
    }

    return schema;
  }

  /* ------------------------------------------------------------------------
     Header, Menu Mobile e Rodapé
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

    var favCount = state.favorites.length;

    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand-link" href="#/" aria-label="' + esc(AGENCY.name) + ' — Página inicial">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(AGENCY.initials || 'AR') + '</span>' +
          '<span class="brand-text">' +
            '<span class="brand-name">' + esc(AGENCY.name || 'Ana Ribeiro Imóveis') + '</span>' +
            '<span class="brand-creci">' + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
          '</span>' +
        '</a>' +
        '<nav class="header-nav" aria-label="Navegação principal">' + navHtml + '</nav>' +
        '<div class="header-actions">' +
          '<button type="button" id="header-fav-btn" class="fav-counter-btn' + (favCount > 0 ? ' has-favs' : '') + '" data-nav="/favoritos" aria-label="Ver imóveis favoritos">' +
            icon('heart', 'ic-sm') +
            '<strong data-fav-count>' + favCount + '</strong>' +
            '<span>Favoritos</span>' +
          '</button>' +
          '<button type="button" class="header-wa-pill" data-open-wa="Olá Ana! Vim pelo site e gostaria de falar sobre um imóvel.">' +
            icon('whatsapp', 'ic-sm') +
            '<span>' + esc(AGENCY.phoneDisplay || '(21) 90000-0000') + '</span>' +
          '</button>' +
          '<button type="button" class="menu-toggle" id="menu-toggle-btn" aria-label="Abrir menu" aria-expanded="' + (state.mobileMenuOpen ? 'true' : 'false') + '">' +
            icon(state.mobileMenuOpen ? 'close' : 'menu') +
          '</button>' +
        '</div>' +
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
        '<a class="' + (activePath === '/favoritos' ? 'is-active' : '') + '" href="#/favoritos">Favoritos (' + state.favorites.length + ')</a>' +
        '<button type="button" class="mobile-drawer-wa" data-open-wa="Olá Ana! Vim pelo site e gostaria de atendimento.">' +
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

  function renderFooter() {
    var footer = document.getElementById('site-footer');
    if (!footer) return;

    var nbLinks = NEIGHBORHOODS.map(function (nb) {
      return '<li><a href="#/bairros/' + esc(nb.slug) + '">Imóveis em ' + esc(nb.name) + '</a></li>';
    }).join('');

    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-col">' +
            '<div class="footer-brand-row">' +
              '<span class="footer-mark">' + esc(AGENCY.initials || 'AR') + '</span>' +
              '<div>' +
                '<strong style="color:#fff;font-family:var(--font-display);font-size:17px;display:block">' + esc(AGENCY.name) + '</strong>' +
                '<span class="mono" style="font-size:11.5px;color:#f3c8a5">' + esc(AGENCY.creci) + '</span>' +
              '</div>' +
            '</div>' +
            '<p style="font-size:14px;line-height:1.6;max-width:34ch">' +
              'Curadoria de casas, apartamentos e lançamentos na Tijuca e Zona Norte do Rio — todo imóvel com tour em vídeo antes da visita.' +
            '</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Navegação</h4>' +
            '<ul class="footer-links">' +
              '<li><a href="#/">Início</a></li>' +
              '<li><a href="#/comprar">Imóveis para comprar</a></li>' +
              '<li><a href="#/alugar">Imóveis para alugar</a></li>' +
              '<li><a href="#/bairros">Guia de bairros</a></li>' +
              '<li><a href="#/sobre">Sobre a imobiliária</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Bairros atendidos</h4>' +
            '<ul class="footer-links">' + nbLinks + '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4>Atendimento</h4>' +
            '<div class="footer-meta-list">' +
              '<span>' + esc(AGENCY.phoneDisplay) + ' (WhatsApp)</span>' +
              '<span>' + esc(AGENCY.email) + '</span>' +
              '<span>' + esc(AGENCY.address) + '</span>' +
              '<span>' + esc(AGENCY.hours) + '</span>' +
              '<span>Instagram: ' + esc(AGENCY.instagram) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 ' + esc(AGENCY.name) + ' · ' + esc(AGENCY.creci) + ' · Todos os direitos reservados.</span>' +
          '<span class="footer-demo-note">Site modelo funcional em modo demonstração · dados de exemplo</span>' +
        '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     Card de Imóvel Reutilizável
     ------------------------------------------------------------------------ */
  function renderPropertyCard(p) {
    var fav = isFavorite(p.slug);
    var specs = [];
    if (p.areaM2) specs.push(p.areaM2 + ' m²');
    if (p.bedrooms > 0) {
      specs.push(p.bedrooms + (p.bedrooms === 1 ? ' quarto' : ' quartos'));
    } else if (p.type === 'Loteamento') {
      specs.push('Lote pronto');
    }
    if (p.suites > 0) specs.push(p.suites + (p.suites === 1 ? ' suíte' : ' suítes'));
    if (p.parking > 0) specs.push(p.parking + (p.parking === 1 ? ' vaga' : ' vagas'));

    var badgeText = p.badge || (p.transaction === 'alugar' ? 'Aluguel' : '');
    var badgeHtml = badgeText
      ? '<span class="prop-badge' + (p.transaction === 'alugar' ? ' is-rent' : '') + '">' + esc(badgeText) + '</span>'
      : '';

    var videos = getPropertyVideos(p);
    var hasVideo = videos.length > 0;

    return (
      '<article class="prop-card">' +
        '<div class="prop-media">' +
          '<a href="#/imovel/' + esc(p.slug) + '" aria-label="Ver detalhes de ' + esc(p.title) + '">' +
            '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '" loading="lazy">' +
          '</a>' +
          badgeHtml +
          (hasVideo
            ? '<span class="prop-video-pill">' + icon('play', 'ic-sm') + 'Tour em vídeo</span>'
            : '') +
          '<button type="button" class="prop-fav-btn" data-fav-slug="' + esc(p.slug) + '" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="Salvar nos favoritos">' +
            icon('heart', 'ic-sm') +
          '</button>' +
        '</div>' +
        '<a class="prop-body" href="#/imovel/' + esc(p.slug) + '">' +
          '<div class="prop-price-row">' +
            '<span class="prop-price">' + esc(propertyPriceText(p)) + '</span>' +
            '<span class="prop-type-tag">' + esc(p.type || 'Imóvel') + '</span>' +
          '</div>' +
          '<h3 class="prop-title">' + esc(p.title) + '</h3>' +
          '<div class="prop-loc">' +
            icon('pin', 'ic-sm') +
            '<span>' + esc(p.neighborhood) + ', ' + esc(p.city || AGENCY.city || 'Rio de Janeiro') + '</span>' +
          '</div>' +
          '<div class="prop-specs">' +
            specs.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') +
          '</div>' +
        '</a>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     VIEW 1: HOME (#/)
     ------------------------------------------------------------------------ */
  function renderHome() {
    updateSEO({
      title: (AGENCY.name || 'Ana Ribeiro Imóveis') + ' — Seu próximo endereço na Tijuca e arredores',
      description: HERO.subtitle || 'Todo imóvel com tour em vídeo, para você visitar antes de sair de casa.',
      image: HERO.image || 'assets/casa-1-fachada.jpg',
      canonicalPath: '/',
      jsonLd: agentJsonLd()
    });

    var quickTypes = ['Todos', 'Casa', 'Apartamento', 'Loteamento', 'Studio'];
    var filteredHome = PROPERTIES.filter(function (p) {
      if (state.homeTypeFilter === 'Todos') return true;
      return norm(p.type) === norm(state.homeTypeFilter);
    });

    var chipsHtml = quickTypes.map(function (t) {
      var active = state.homeTypeFilter === t;
      return '<button type="button" class="chip" data-home-type="' + esc(t) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + esc(t) + '</button>';
    }).join('');

    var homeCardsHtml = filteredHome.length
      ? '<div class="property-grid">' + filteredHome.map(renderPropertyCard).join('') + '</div>'
      : '<div class="empty-state"><h3>Nenhum imóvel nessa categoria no momento</h3><p>Explore todas as opções disponíveis na Tijuca e arredores.</p><button type="button" class="btn btn-primary btn-sm" data-home-type="Todos">Ver todos os imóveis</button></div>';

    var countText = filteredHome.length + (filteredHome.length === 1 ? ' imóvel' : ' imóveis');

    // Links seguros para vitrine de vídeos
    var houseProp = PROPERTIES[0] || {};
    var lotProp = PROPERTIES.filter(function (p) { return p.type === 'Loteamento'; })[0] || PROPERTIES[2] || PROPERTIES[0] || {};

    var nbCardsHtml = NEIGHBORHOODS.map(function (nb) {
      var qty = PROPERTIES.filter(function (p) { return p.neighborhoodSlug === nb.slug; }).length;
      return (
        '<a class="nb-card" href="#/bairros/' + esc(nb.slug) + '">' +
          '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '" loading="lazy">' +
          '<div class="nb-card-body">' +
            '<span class="nb-card-count">' + qty + (qty === 1 ? ' imóvel disponível' : ' imóveis disponíveis') + '</span>' +
            '<h3>' + esc(nb.name) + '</h3>' +
            '<p>' + esc(nb.tagline || '') + '</p>' +
            (nb.avgPriceM2 ? '<span class="nb-card-price">Média ' + esc(nb.avgPriceM2) + '</span>' : '') +
          '</div>' +
        '</a>'
      );
    }).join('');

    var statsHtml = (AGENCY.stats || []).map(function (st) {
      return '<div class="stat-box"><b>' + esc(st.value) + '</b><span>' + esc(st.label) + '</span></div>';
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      /* HERO FULL-BLEED */
      '<section class="hero">' +
        '<img class="hero-bg" src="' + esc(HERO.image || 'assets/casa-1-fachada.jpg') + '" alt="' + esc(HERO.title || 'Imóvel em destaque') + '">' +
        '<div class="container hero-inner">' +
          '<span class="hero-eyebrow">' + esc(HERO.eyebrow || AGENCY.regionTag || 'RIO DE JANEIRO · ZONA NORTE') + '</span>' +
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
          '<div class="hero-trust-strip">' +
            '<span>' + icon('play', 'ic-sm') + '100% dos imóveis com vídeo tour real</span>' +
            '<span>' + icon('shield', 'ic-sm') + esc(AGENCY.creci || 'CRECI-RJ 00000-F') + '</span>' +
            '<span>' + icon('clock', 'ic-sm') + 'Atendimento direto no WhatsApp</span>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SEÇÃO IMÓVEIS EM DESTAQUE */
      '<section class="section" id="destaques">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<h2>Imóveis em destaque</h2>' +
              '<p class="section-sub">Seleção atualizada com tour em vídeo, ficha completa e agendamento direto.</p>' +
            '</div>' +
            '<span class="count-label" id="home-count-label">' + esc(countText) + '</span>' +
          '</div>' +
          '<div class="filter-chips" role="group" aria-label="Filtrar por tipo de imóvel">' + chipsHtml + '</div>' +
          '<div id="home-properties-wrap">' + homeCardsHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* SEÇÃO VITRINE DE VÍDEOS REAIS */
      '<section class="section section-surface">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<span class="eyebrow">VISITA ANTES DE SAIR DE CASA</span>' +
              '<h2>Conheça os imóveis em vídeo antes de visitar</h2>' +
              '<p class="section-sub">Assista aos tours reais em alta definição, acompanhe obras em time-lapse e ouça a apresentação completa com áudio em português.</p>' +
            '</div>' +
          '</div>' +
          '<div class="video-showcase-grid">' +
            '<article class="video-card">' +
              '<div class="video-frame">' +
                '<video controls playsinline preload="metadata" poster="assets/tour-wide-poster.jpg" src="assets/casa-tour-flow.mp4"></video>' +
              '</div>' +
              '<div class="video-card-body">' +
                '<div class="video-card-top"><span class="video-pill">' + icon('video', 'ic-sm') + 'Tour da Casa</span></div>' +
                '<h3>Fachada, piscina e living integrado</h3>' +
                '<p>Veja a iluminação natural, a circulação entre sala e cozinha gourmet e o acabamento real de cada ambiente.</p>' +
                (houseProp.slug ? '<a class="video-card-link" href="#/imovel/' + esc(houseProp.slug) + '">Ver página completa do imóvel ' + icon('arrowRight', 'ic-sm') + '</a>' : '') +
              '</div>' +
            '</article>' +

            '<article class="video-card">' +
              '<div class="video-frame">' +
                '<video controls playsinline preload="metadata" poster="assets/loteamento-poster.jpg" src="assets/loteamento-flow.mp4"></video>' +
              '</div>' +
              '<div class="video-card-body">' +
                '<div class="video-card-top"><span class="video-pill">' + icon('sparkles', 'ic-sm') + 'Time-lapse Loteamento</span></div>' +
                '<h3>Do terreno à infraestrutura pronta</h3>' +
                '<p>Acompanhe a evolução do condomínio arborizado com vias pavimentadas, áreas verdes e lotes prontos para construir.</p>' +
                (lotProp.slug ? '<a class="video-card-link" href="#/imovel/' + esc(lotProp.slug) + '">Conhecer o lançamento ' + icon('arrowRight', 'ic-sm') + '</a>' : '') +
              '</div>' +
            '</article>' +

            '<article class="video-card">' +
              '<div class="video-frame">' +
                '<video controls playsinline preload="metadata" poster="assets/apresentadora-poster.jpg" src="assets/apresentadora-habitese-flow.mp4"></video>' +
              '</div>' +
              '<div class="video-card-body">' +
                '<div class="video-card-top"><span class="video-pill is-audio">' + icon('volume', 'ic-sm') + 'Apresentadora · PT-BR com som</span></div>' +
                '<h3>Apresentação guiada em português</h3>' +
                '<p>Ligue o som para conhecer como conduzimos cada visita, da seleção inicial ao fechamento em cartório.</p>' +
                '<a class="video-card-link" href="#/sobre">Conhecer a imobiliária ' + icon('arrowRight', 'ic-sm') + '</a>' +
              '</div>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* SEÇÃO BAIRROS ONDE ATUAMOS */
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<span class="eyebrow">GUIA LOCAL · ZONA NORTE RJ</span>' +
              '<h2>Bairros onde atuamos</h2>' +
              '<p class="section-sub">Escolha um bairro para ver preço médio do m², estrutura local e todos os imóveis disponíveis.</p>' +
            '</div>' +
            '<a class="btn btn-outline btn-sm" href="#/bairros">Ver todos os bairros ' + icon('arrowRight', 'ic-sm') + '</a>' +
          '</div>' +
          '<div class="neighborhood-grid">' + nbCardsHtml + '</div>' +
        '</div>' +
      '</section>' +

      /* BLOCO DE CONFIANÇA DA CORRETORA */
      '<section class="section section-tight">' +
        '<div class="container">' +
          '<div class="trust-block">' +
            '<div class="trust-portrait">' +
              '<img src="' + esc(AGENCY.presenterPhoto || 'assets/avatar-apresentadora.jpg') + '" alt="' + esc(AGENCY.name) + '" loading="lazy">' +
              '<div class="trust-portrait-badge">' +
                '<b>' + esc(AGENCY.name) + '</b>' +
                '<span>' + esc(AGENCY.creci) + ' · ' + esc(AGENCY.city) + '</span>' +
              '</div>' +
            '</div>' +
            '<div class="trust-content">' +
              '<span class="eyebrow">ATENDIMENTO CONSULTIVO</span>' +
              '<h2>' + esc(AGENCY.bioHeadline || 'Atendimento consultivo com vídeo tour real em cada imóvel') + '</h2>' +
              '<p>' + esc(AGENCY.bio || '') + '</p>' +
              '<div class="stats-row">' + statsHtml + '</div>' +
              '<div class="trust-actions">' +
                '<button type="button" class="btn btn-wa" data-open-wa="Olá Ana! Vi o site da Ana Ribeiro Imóveis e gostaria de ajuda para encontrar meu próximo imóvel.">' +
                  icon('whatsapp', 'ic-sm') + 'Falar no WhatsApp' +
                '</button>' +
                '<a class="btn btn-outline" href="#/sobre">' +
                  icon('play', 'ic-sm') + 'Ver vídeo de apresentação' +
                '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     VIEW 2: LISTAGEM (#/comprar, #/alugar, #/favoritos)
     ------------------------------------------------------------------------ */
  function filterListingProperties(onlyFavorites) {
    var f = state.listFilters;
    var qNorm = norm(f.q);

    var list = PROPERTIES.filter(function (p) {
      if (onlyFavorites && !isFavorite(p.slug)) return false;
      if (!onlyFavorites && f.transaction && f.transaction !== 'todos' && p.transaction !== f.transaction) return false;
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
    var onlyFavs = mode === 'favoritos';
    if (!onlyFavs) {
      state.listFilters.transaction = mode;
    }
    if (params && typeof params.q === 'string') {
      state.listFilters.q = params.q;
    }
    if (params && typeof params.bairro === 'string') {
      state.listFilters.neighborhood = params.bairro;
    }
    if (params && typeof params.tipo === 'string') {
      state.listFilters.type = params.tipo;
    }

    var heading = onlyFavs
      ? 'Seus imóveis favoritos'
      : mode === 'alugar'
        ? 'Imóveis para alugar'
        : 'Imóveis à venda';

    var subheading = onlyFavs
      ? 'Imóveis salvos neste navegador para comparar preços, áreas e tours em vídeo.'
      : mode === 'alugar'
        ? 'Apartamentos e studios prontos para morar na Tijuca, Grajaú e Maracanã, todos com tour em vídeo.'
        : 'Casas, apartamentos e lotes selecionados na Tijuca e Zona Norte com atendimento direto.';

    updateSEO({
      title: heading + ' — ' + AGENCY.name,
      description: subheading,
      canonicalPath: '/' + mode,
      jsonLd: agentJsonLd()
    });

    var f = state.listFilters;
    var types = ['Casa', 'Apartamento', 'Loteamento', 'Studio', 'Cobertura'];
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
      '<section class="page-hero-band">' +
        '<div class="container">' +
          '<span class="eyebrow">' + esc(AGENCY.regionTag || 'RIO DE JANEIRO · ZONA NORTE') + '</span>' +
          '<h1>' + esc(heading) + '</h1>' +
          '<p>' + esc(subheading) + '</p>' +
        '</div>' +
      '</section>' +
      '<section class="section-tight">' +
        '<div class="container">' +
          (onlyFavs ? '' : (
            '<div class="filters-bar" id="listing-filters">' +
              '<div class="form-field">' +
                '<label for="f-tx">Transação</label>' +
                '<select id="f-tx" class="select" data-filter="transaction">' +
                  '<option value="comprar"' + (f.transaction === 'comprar' ? ' selected' : '') + '>Comprar</option>' +
                  '<option value="alugar"' + (f.transaction === 'alugar' ? ' selected' : '') + '>Alugar</option>' +
                  '<option value="todos"' + (f.transaction === 'todos' ? ' selected' : '') + '>Todos</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="f-nb">Bairro</label>' +
                '<select id="f-nb" class="select" data-filter="neighborhood">' +
                  '<option value="">Todos os bairros</option>' +
                  NEIGHBORHOODS.map(function (n) {
                    return '<option value="' + esc(n.slug) + '"' + (f.neighborhood === n.slug ? ' selected' : '') + '>' + esc(n.name) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="f-type">Tipo</label>' +
                '<select id="f-type" class="select" data-filter="type">' +
                  '<option value="">Todos os tipos</option>' +
                  types.map(function (t) {
                    return '<option value="' + esc(t) + '"' + (norm(f.type) === norm(t) ? ' selected' : '') + '>' + esc(t) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="f-price">Faixa de preço</label>' +
                '<select id="f-price" class="select" data-filter="priceRange">' +
                  priceOptions.map(function (o) {
                    return '<option value="' + esc(o.val) + '"' + (f.priceRange === o.val ? ' selected' : '') + '>' + esc(o.label) + '</option>';
                  }).join('') +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="f-beds">Quartos</label>' +
                '<select id="f-beds" class="select" data-filter="minBedrooms">' +
                  '<option value=""' + (f.minBedrooms === '' ? ' selected' : '') + '>Qualquer</option>' +
                  '<option value="1"' + (f.minBedrooms === '1' ? ' selected' : '') + '>1+ quarto</option>' +
                  '<option value="2"' + (f.minBedrooms === '2' ? ' selected' : '') + '>2+ quartos</option>' +
                  '<option value="3"' + (f.minBedrooms === '3' ? ' selected' : '') + '>3+ quartos</option>' +
                  '<option value="4"' + (f.minBedrooms === '4' ? ' selected' : '') + '>4+ quartos</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="f-q">Buscar</label>' +
                '<input id="f-q" class="input" type="text" data-filter="q" value="' + esc(f.q) + '" placeholder="Rua, diferencial, código...">' +
              '</div>' +
            '</div>'
          )) +

          '<div class="results-toolbar">' +
            '<span class="count-label" id="listing-count"></span>' +
            '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
              (onlyFavs ? '' : '<button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">Limpar filtros</button>') +
              '<label class="sort-wrap">Ordenar:' +
                '<select class="select" data-filter="sort">' +
                  '<option value="featured"' + (f.sort === 'featured' ? ' selected' : '') + '>Destaques</option>' +
                  '<option value="price-asc"' + (f.sort === 'price-asc' ? ' selected' : '') + '>Menor preço</option>' +
                  '<option value="price-desc"' + (f.sort === 'price-desc' ? ' selected' : '') + '>Maior preço</option>' +
                  '<option value="area-desc"' + (f.sort === 'area-desc' ? ' selected' : '') + '>Maior área</option>' +
                '</select>' +
              '</label>' +
            '</div>' +
          '</div>' +

          '<div id="listing-results" data-only-favs="' + (onlyFavs ? '1' : '0') + '"></div>' +
        '</div>' +
      '</section>';

    updateListingResults(onlyFavs);
  }

  function updateListingResults(onlyFavs) {
    var wrap = document.getElementById('listing-results');
    var countEl = document.getElementById('listing-count');
    if (!wrap) return;

    var items = filterListingProperties(onlyFavs);
    if (countEl) {
      countEl.textContent = items.length + (items.length === 1 ? ' imóvel encontrado' : ' imóveis encontrados');
    }

    if (items.length) {
      wrap.innerHTML = '<div class="property-grid">' + items.map(renderPropertyCard).join('') + '</div>';
    } else if (onlyFavs) {
      wrap.innerHTML =
        '<div class="empty-state">' +
          '<h3>Você ainda não salvou nenhum imóvel</h3>' +
          '<p>Clique no coração em qualquer card para montar sua lista de comparação.</p>' +
          '<a class="btn btn-accent" href="#/comprar">Explorar imóveis disponíveis</a>' +
        '</div>';
    } else {
      wrap.innerHTML =
        '<div class="empty-state">' +
          '<h3>Nenhum imóvel corresponde a esses filtros</h3>' +
          '<p>Experimente limpar os filtros ou ampliar a faixa de preço para ver mais opções com tour em vídeo.</p>' +
          '<button type="button" class="btn btn-primary" id="empty-reset-btn">Ver todos os imóveis</button>' +
        '</div>';
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 3: BAIRROS PROGRAMÁTICOS (#/bairros e #/bairros/<slug>)
     ------------------------------------------------------------------------ */
  function renderNeighborhoodIndex() {
    updateSEO({
      title: 'Bairros onde atuamos na Zona Norte do Rio — ' + AGENCY.name,
      description: 'Conheça os imóveis com vídeo tour em Tijuca, Grajaú, Vila Isabel e Maracanã, com preço médio do m² e guia local.',
      canonicalPath: '/bairros',
      jsonLd: agentJsonLd()
    });

    var cards = NEIGHBORHOODS.map(function (nb) {
      var props = PROPERTIES.filter(function (p) { return p.neighborhoodSlug === nb.slug; });
      var highlights = (nb.highlights || []).slice(0, 3).map(function (h) {
        return '<span class="nearby-pill">' + icon('check', 'ic-sm') + esc(h) + '</span>';
      }).join('');

      return (
        '<article class="detail-card" style="padding:0;overflow:hidden">' +
          '<a href="#/bairros/' + esc(nb.slug) + '" style="display:block;aspect-ratio:16/9;overflow:hidden">' +
            '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '" style="width:100%;height:100%;object-fit:cover">' +
          '</a>' +
          '<div style="padding:22px;display:flex;flex-direction:column;gap:12px;flex:1">' +
            '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap">' +
              '<h2 style="font-size:24px">' + esc(nb.name) + '</h2>' +
              '<span class="code-badge">' + esc(nb.avgPriceM2 || '') + '</span>' +
            '</div>' +
            '<p style="color:var(--muted);font-size:15px">' + esc(nb.description || nb.tagline) + '</p>' +
            '<div class="nearby-pills">' + highlights + '</div>' +
            '<div style="margin-top:auto;padding-top:10px;display:flex;align-items:center;justify-content:space-between">' +
              '<span class="count-label">' + props.length + (props.length === 1 ? ' imóvel disponível' : ' imóveis disponíveis') + '</span>' +
              '<a class="btn btn-primary btn-sm" href="#/bairros/' + esc(nb.slug) + '">Explorar bairro ' + icon('arrowRight', 'ic-sm') + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="page-hero-band">' +
        '<div class="container">' +
          '<span class="eyebrow">GUIA DE BAIRROS · SEO LOCAL</span>' +
          '<h1>Bairros onde atuamos</h1>' +
          '<p>Cada bairro tem sua própria página dedicada com preço médio do metro quadrado, mobilidade, comércio e seleção de imóveis com tour em vídeo.</p>' +
        '</div>' +
      '</section>' +
      '<section class="section">' +
        '<div class="container">' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:24px">' +
            cards +
          '</div>' +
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
      title: 'Imóveis em ' + nb.name + ', ' + (AGENCY.city || 'Rio de Janeiro') + ' — ' + AGENCY.name,
      description: nb.description || ('Casas e apartamentos com tour em vídeo em ' + nb.name + '.'),
      image: nb.coverImage,
      canonicalPath: '/bairros/' + nb.slug,
      jsonLd: agentJsonLd()
    });

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="nb-hero">' +
        '<img src="' + esc(nb.coverImage) + '" alt="' + esc(nb.name) + '">' +
        '<div class="container nb-hero-inner">' +
          '<nav class="breadcrumb" style="color:rgba(255,255,255,0.75);margin-bottom:4px" aria-label="Caminho">' +
            '<a href="#/">Início</a><span class="sep">›</span>' +
            '<a href="#/bairros">Bairros</a><span class="sep">›</span>' +
            '<span style="color:#fff;font-weight:700">' + esc(nb.name) + '</span>' +
          '</nav>' +
          '<h1>Imóveis em ' + esc(nb.name) + '</h1>' +
          '<p>' + esc(nb.tagline || '') + '</p>' +
        '</div>' +
      '</section>' +

      '<section class="section-tight">' +
        '<div class="container">' +
          '<div class="nb-editorial-grid">' +
            '<div class="detail-card">' +
              '<span class="eyebrow">POR QUE MORAR EM ' + esc(nb.name.toUpperCase()) + '</span>' +
              '<h2>Panorama local e qualidade de vida</h2>' +
              '<p class="detail-desc">' + esc(nb.description) + '</p>' +
              '<div class="nearby-pills">' +
                (nb.highlights || []).map(function (h) {
                  return '<span class="nearby-pill">' + icon('pin', 'ic-sm') + esc(h) + '</span>';
                }).join('') +
              '</div>' +
            '</div>' +
            '<div class="nb-price-card">' +
              '<span>Valor médio de referência</span>' +
              '<b>' + esc(nb.avgPriceM2 || 'Sob consulta') + '</b>' +
              '<p>Referência de imóveis selecionados em ' + esc(nb.name) + ', variando conforme padrão construtivo, vaga e proximidade do metrô.</p>' +
              '<button type="button" class="btn btn-wa" style="margin-top:auto" data-open-wa="Olá Ana! Estou procurando um imóvel em ' + esc(nb.name) + '. Pode me enviar opções?">' +
                icon('whatsapp', 'ic-sm') + 'Receber alertas de ' + esc(nb.name) +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="section-head">' +
            '<div>' +
              '<h2>Imóveis disponíveis em ' + esc(nb.name) + '</h2>' +
              '<p class="section-sub">Todos com galeria completa e vídeo tour disponível agora.</p>' +
            '</div>' +
            '<span class="count-label">' + nbProps.length + (nbProps.length === 1 ? ' imóvel' : ' imóveis') + '</span>' +
          '</div>' +

          (nbProps.length
            ? '<div class="property-grid">' + nbProps.map(renderPropertyCard).join('') + '</div>'
            : '<div class="empty-state"><h3>Novas captações em ' + esc(nb.name) + ' em breve</h3><p>Fale no WhatsApp para receber imóveis off-market antes de entrarem no site.</p></div>') +

          '<div style="margin-top:48px;padding-top:32px;border-top:1px solid var(--border)">' +
            '<h3 style="margin-bottom:14px">Explore outros bairros atendidos</h3>' +
            '<div class="filter-chips">' +
              otherNbs.map(function (o) {
                return '<a class="chip" href="#/bairros/' + esc(o.slug) + '">' + esc(o.name) + ' · ' + esc(o.avgPriceM2 || '') + '</a>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     VIEW 4: PÁGINA COMPLETA DO IMÓVEL (#/imovel/<slug> — fiel à Imagem 1!)
     ------------------------------------------------------------------------ */
  function calcMonthlyInstallment(price, downPct, years, rateYear) {
    var downValue = price * (downPct / 100);
    var loan = Math.max(0, price - downValue);
    var n = Math.max(1, years * 12);
    var r = (rateYear / 100) / 12;
    var pmt = r === 0 ? (loan / n) : (loan * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
    return {
      downValue: downValue,
      loan: loan,
      pmt: pmt
    };
  }

  function renderDetail(slug) {
    var p = getPropertyBySlug(slug) || PROPERTIES[0];
    if (!p) return;

    if (state.detail.slug !== p.slug) {
      state.detail.slug = p.slug;
      state.detail.mode = 'photos';
      state.detail.photoIdx = 0;
    }

    var gallery = getPropertyGallery(p);
    var videos = getPropertyVideos(p);
    var fav = isFavorite(p.slug);

    updateSEO({
      title: p.seoTitle || (p.title + ' — ' + AGENCY.name),
      description: p.seoDescription || (Array.isArray(p.description) ? p.description[0] : p.description) || p.title,
      image: p.cover,
      canonicalPath: '/imovel/' + p.slug,
      jsonLd: propertyJsonLd(p)
    });

    var specs = [];
    if (p.areaM2) specs.push({ val: p.areaM2 + ' m²', label: 'Área útil' });
    if (p.bedrooms > 0) specs.push({ val: String(p.bedrooms), label: p.bedrooms === 1 ? 'Quarto' : 'Quartos' });
    if (p.suites > 0) specs.push({ val: String(p.suites), label: p.suites === 1 ? 'Suíte' : 'Suítes' });
    if (p.bathrooms > 0) specs.push({ val: String(p.bathrooms), label: p.bathrooms === 1 ? 'Banheiro' : 'Banheiros' });
    if (p.parking > 0) specs.push({ val: String(p.parking), label: p.parking === 1 ? 'Vaga' : 'Vagas' });
    if (specs.length < 3 && p.type === 'Loteamento') {
      specs.push({ val: 'Pronto', label: 'Infraestrutura' });
      specs.push({ val: '24h', label: 'Portaria' });
    }

    var descParagraphs = Array.isArray(p.description)
      ? p.description
      : (p.description ? [p.description] : []);

    var similar = PROPERTIES.filter(function (x) { return x.slug !== p.slug; })
      .sort(function (a, b) {
        var scoreA = (a.neighborhoodSlug === p.neighborhoodSlug ? 2 : 0) + (a.transaction === p.transaction ? 1 : 0);
        var scoreB = (b.neighborhoodSlug === p.neighborhoodSlug ? 2 : 0) + (b.transaction === p.transaction ? 1 : 0);
        return scoreB - scoreA;
      })
      .slice(0, 3);

    var feesParts = [];
    if (p.condoFee) feesParts.push('Condomínio ' + formatBRL(p.condoFee));
    if (p.iptu) feesParts.push('IPTU ' + formatBRL(p.iptu));
    var feesLine = feesParts.length ? feesParts.join(' · ') : 'Documentação 100% regularizada';

    var finSection = '';
    if (p.transaction === 'comprar') {
      var fin = calcMonthlyInstallment(p.price, state.detail.downPct, state.detail.years, state.detail.rateYear);
      finSection =
        '<div class="detail-card" id="fin-sim-card">' +
          '<span class="eyebrow">PLANEJAMENTO FINANCEIRO</span>' +
          '<h2>Simulador rápido de financiamento</h2>' +
          '<div class="fin-sim-grid">' +
            '<div class="fin-field">' +
              '<label for="sim-down"><span>Entrada</span><strong class="mono" id="sim-down-val">' + state.detail.downPct + '%</strong></label>' +
              '<input id="sim-down" type="range" min="10" max="60" step="5" value="' + state.detail.downPct + '">' +
            '</div>' +
            '<div class="fin-field">' +
              '<label for="sim-years"><span>Prazo</span><strong class="mono" id="sim-years-val">' + state.detail.years + ' anos</strong></label>' +
              '<input id="sim-years" type="range" min="5" max="35" step="5" value="' + state.detail.years + '">' +
            '</div>' +
            '<div class="fin-field">' +
              '<label for="sim-rate"><span>Taxa anual estimada</span><strong class="mono" id="sim-rate-val">' + state.detail.rateYear.toFixed(1).replace('.', ',') + '% a.a.</strong></label>' +
              '<input id="sim-rate" type="range" min="8.5" max="13.5" step="0.5" value="' + state.detail.rateYear + '">' +
            '</div>' +
          '</div>' +
          '<div class="fin-result">' +
            '<div class="fin-result-main">' +
              '<span>Parcela mensal estimada (Tabela Price)</span>' +
              '<b id="sim-pmt">' + formatBRL(fin.pmt) + '/mês</b>' +
            '</div>' +
            '<div class="fin-result-meta">' +
              '<div>Entrada<strong id="sim-entry">' + formatBRL(fin.downValue) + '</strong></div>' +
              '<div>Financiado<strong id="sim-loan">' + formatBRL(fin.loan) + '</strong></div>' +
            '</div>' +
          '</div>' +
          '<p class="fin-disclaimer">Simulação ilustrativa sem seguros obrigatórios (MIP/DFI) ou TR. Nossa equipe aprova seu crédito nos principais bancos.</p>' +
        '</div>';
    } else {
      var totalMonth = (p.price || 0) + (p.condoFee || 0) + (p.iptu || 0);
      finSection =
        '<div class="detail-card">' +
          '<span class="eyebrow">RESUMO MENSAL</span>' +
          '<h2>Pacote de locação transparente</h2>' +
          '<div class="fin-result">' +
            '<div class="fin-result-main">' +
              '<span>Total mensal estimado (aluguel + taxas)</span>' +
              '<b>' + formatBRL(totalMonth) + '/mês</b>' +
            '</div>' +
            '<div class="fin-result-meta">' +
              '<div>Aluguel<strong>' + formatBRL(p.price) + '</strong></div>' +
              (p.condoFee ? '<div>Condomínio<strong>' + formatBRL(p.condoFee) + '</strong></div>' : '') +
              (p.iptu ? '<div>IPTU mensal<strong>' + formatBRL(p.iptu) + '</strong></div>' : '') +
            '</div>' +
          '</div>' +
        '</div>';
    }

    var presenterVid = videos.filter(function (v) { return v.hasAudio; })[0] || videos[0];

    var waMessage = 'Olá Ana! Tenho interesse no imóvel "' + p.title + '" (Cód. ' + (p.code || p.id) + ', ' + propertyPriceText(p) + ') em ' + p.neighborhood + '. Podemos agendar uma visita?';

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<div class="container detail-wrap">' +
        /* Breadcrumb clicável igual à Imagem 1 */
        '<nav class="breadcrumb" aria-label="Localização da página">' +
          '<a href="#/' + esc(p.transaction || 'comprar') + '">Imóveis</a>' +
          '<span class="sep">›</span>' +
          '<a href="#/' + esc(p.transaction || 'comprar') + '">' + esc(p.city || AGENCY.city || 'Rio de Janeiro') + '</a>' +
          '<span class="sep">›</span>' +
          '<a href="#/bairros/' + esc(p.neighborhoodSlug) + '" class="current">' + esc(p.neighborhood) + '</a>' +
        '</nav>' +

        /* Palco Principal de Mídia (Fotos + Vídeos + Miniaturas) */
        '<section class="media-stage-card" id="property-media-stage" aria-label="Fotos e vídeos do imóvel">' +
          renderMediaStageInner(p, gallery, videos) +
        '</section>' +

        /* 2 Colunas: Ficha à esquerda + Card Sticky à direita */
        '<div class="detail-grid">' +
          '<div class="detail-main">' +
            '<header class="detail-header">' +
              '<div class="detail-meta-row">' +
                '<span class="code-badge">Cód. ' + esc(p.code || p.id) + '</span>' +
                '<span class="prop-type-tag">' + esc(p.type || 'Imóvel') + ' · ' + (p.transaction === 'alugar' ? 'Aluguel' : 'Venda') + '</span>' +
                (p.badge ? '<span class="code-badge" style="color:var(--accent);border-color:rgba(200,90,23,0.3);background:var(--accent-bg)">' + esc(p.badge) + '</span>' : '') +
              '</div>' +
              '<h1>' + esc(p.title) + '</h1>' +
              '<p class="detail-address">' +
                icon('pin', 'ic-sm') +
                '<span>' + esc(p.street ? (p.street + ' · ') : '') + esc(p.neighborhood) + ', ' + esc(p.city || AGENCY.city || 'Rio de Janeiro') + '</span>' +
              '</p>' +
            '</header>' +

            '<div class="specs-grid">' +
              specs.map(function (s) {
                return '<div class="spec-tile"><b>' + esc(s.val) + '</b><span>' + esc(s.label) + '</span></div>';
              }).join('') +
            '</div>' +

            '<div class="detail-card">' +
              '<h2>Sobre o imóvel</h2>' +
              '<div class="detail-desc">' +
                descParagraphs.map(function (par) { return '<p>' + esc(par) + '</p>'; }).join('') +
              '</div>' +
            '</div>' +

            ((p.features && p.features.length)
              ? '<div class="detail-card">' +
                  '<h2>Diferenciais do imóvel</h2>' +
                  '<ul class="features-list">' +
                    p.features.map(function (feat) {
                      return '<li><span class="feature-check">' + icon('check', 'ic-sm') + '</span><span>' + esc(feat) + '</span></li>';
                    }).join('') +
                  '</ul>' +
                '</div>'
              : '') +

            ((p.nearby && p.nearby.length)
              ? '<div class="detail-card">' +
                  '<h2>O que tem por perto</h2>' +
                  '<div class="nearby-pills">' +
                    p.nearby.map(function (near) {
                      return '<span class="nearby-pill">' + icon('pin', 'ic-sm') + esc(near) + '</span>';
                    }).join('') +
                  '</div>' +
                '</div>'
              : '') +

            finSection +
          '</div>' +

          /* Card Fixo Sticky à Direita */
          '<aside class="detail-aside">' +
            '<div class="conversion-card">' +
              '<div class="price-block">' +
                '<span class="price-tag-top">' + (p.transaction === 'alugar' ? 'Locação mensal' : 'Valor de venda') + '</span>' +
                '<div class="price-main">' + esc(propertyPriceText(p)) + '</div>' +
                '<div class="price-fees">' + esc(feesLine) + '</div>' +
              '</div>' +

              '<button type="button" class="btn btn-wa btn-block" data-open-wa="' + esc(waMessage) + '">' +
                icon('whatsapp', 'ic-sm') + 'Agendar visita pelo WhatsApp' +
              '</button>' +

              '<div class="aside-quick-actions">' +
                '<button type="button" class="btn btn-outline btn-sm" id="copy-link-btn">' +
                  icon('copy', 'ic-sm') + 'Copiar link' +
                '</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-fav-slug="' + esc(p.slug) + '" data-fav-text="1" aria-pressed="' + (fav ? 'true' : 'false') + '">' +
                  icon('heart', 'ic-sm') + '<span>' + (fav ? 'Salvo' : 'Favoritar') + '</span>' +
                '</button>' +
              '</div>' +

              '<form class="lead-form" id="property-lead-form" novalidate>' +
                '<h3>Receber ficha e vídeo no WhatsApp</h3>' +
                '<div class="form-field">' +
                  '<label for="lead-name">Seu nome</label>' +
                  '<input id="lead-name" name="name" class="input" type="text" placeholder="Ex.: Mariana Souza" required>' +
                '</div>' +
                '<div class="form-field">' +
                  '<label for="lead-phone">Seu WhatsApp</label>' +
                  '<input id="lead-phone" name="phone" class="input" type="tel" inputmode="tel" placeholder="(21) 99999-0000" required>' +
                '</div>' +
                '<div class="form-field">' +
                  '<label for="lead-day">Melhor horário para visita</label>' +
                  '<select id="lead-day" name="day" class="select">' +
                    '<option>Manhã (09h às 12h)</option>' +
                    '<option>Tarde (14h às 18h)</option>' +
                    '<option>Sábado de manhã</option>' +
                    '<option>Primeiro quero só a ficha e o vídeo</option>' +
                  '</select>' +
                '</div>' +
                '<p class="form-error" id="lead-error" hidden></p>' +
                '<button type="submit" class="btn btn-primary btn-block">Quero receber agora</button>' +
                '<div class="form-feedback" id="lead-ok" hidden>' +
                  icon('check', 'ic-sm') +
                  '<span>Solicitação registrada! Em modo simulação nenhuma mensagem real foi disparada — no site publicado você recebe a ficha e o vídeo em segundos.</span>' +
                '</div>' +
              '</form>' +

              '<div class="agent-mini-card">' +
                '<img class="agent-mini-avatar" src="' + esc(AGENCY.presenterPhoto || 'assets/avatar-apresentadora.jpg') + '" alt="' + esc(AGENCY.name) + '">' +
                '<div class="agent-mini-info">' +
                  '<b>' + esc(AGENCY.name) + '</b>' +
                  '<small>' + esc(AGENCY.creci) + '</small>' +
                  (presenterVid
                    ? '<button type="button" class="agent-video-link" data-jump-video="' + esc(presenterVid.id) + '">' +
                        icon('play', 'ic-sm') + 'Assistir ' + esc(presenterVid.label) +
                      '</button>'
                    : '') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</aside>' +
        '</div>' +

        /* Imóveis parecidos na região */
        (similar.length
          ? '<section style="margin-top:64px;padding-top:40px;border-top:1px solid var(--border)">' +
              '<div class="section-head">' +
                '<div>' +
                  '<h2>Imóveis parecidos na região</h2>' +
                  '<p class="section-sub">Outras oportunidades com tour em vídeo selecionadas pela nossa equipe.</p>' +
                '</div>' +
                '<a class="btn btn-outline btn-sm" href="#/' + esc(p.transaction || 'comprar') + '">Ver catálogo completo</a>' +
              '</div>' +
              '<div class="property-grid">' + similar.map(renderPropertyCard).join('') + '</div>' +
            '</section>'
          : '') +
      '</div>';
  }

  function renderMediaStageInner(p, gallery, videos) {
    var mode = state.detail.mode;
    var photoIdx = Math.min(state.detail.photoIdx, gallery.length - 1);
    var activePhoto = gallery[photoIdx] || gallery[0];

    var tabsHtml =
      '<button type="button" class="media-tab" data-stage-mode="photos" aria-pressed="' + (mode === 'photos' ? 'true' : 'false') + '">' +
        icon('photo', 'ic-sm') + 'Fotos (' + gallery.length + ')' +
      '</button>' +
      videos.map(function (v) {
        var pressed = mode === v.id;
        return (
          '<button type="button" class="media-tab' + (v.hasAudio ? ' is-audio-tab' : '') + '" data-stage-mode="' + esc(v.id) + '" aria-pressed="' + (pressed ? 'true' : 'false') + '">' +
            icon(v.hasAudio ? 'volume' : 'play', 'ic-sm') + esc(v.label) +
          '</button>'
        );
      }).join('');

    var viewportHtml = '';
    if (mode === 'photos') {
      viewportHtml =
        '<div class="stage-viewport">' +
          '<img src="' + esc(activePhoto.src) + '" alt="' + esc(activePhoto.caption) + '" data-open-lightbox="' + photoIdx + '">' +
          '<button type="button" class="stage-expand-btn" data-open-lightbox="' + photoIdx + '">' +
            icon('expand', 'ic-sm') + 'Ampliar' +
          '</button>' +
          (gallery.length > 1
            ? '<button type="button" class="stage-nav-arrow stage-nav-prev" data-stage-step="-1" aria-label="Foto anterior">' + icon('chevLeft') + '</button>' +
              '<button type="button" class="stage-nav-arrow stage-nav-next" data-stage-step="1" aria-label="Próxima foto">' + icon('chevRight') + '</button>'
            : '') +
          '<span class="stage-caption">' + esc(activePhoto.caption) + '</span>' +
          '<span class="stage-counter">' + (photoIdx + 1) + ' / ' + gallery.length + '</span>' +
        '</div>' +
        '<div class="thumb-strip">' +
          gallery.map(function (g, i) {
            return (
              '<button type="button" class="thumb-btn" data-thumb-idx="' + i + '" aria-pressed="' + (i === photoIdx ? 'true' : 'false') + '" aria-label="Ver foto ' + (i + 1) + ': ' + esc(g.caption) + '">' +
                '<img src="' + esc(g.thumb) + '" alt="" loading="lazy">' +
              '</button>'
            );
          }).join('') +
        '</div>';
    } else {
      var activeVid = videos.filter(function (v) { return v.id === mode; })[0] || videos[0];
      viewportHtml =
        '<div class="stage-viewport">' +
          '<video id="stage-video-player" controls playsinline preload="metadata"' +
            (activeVid.poster ? ' poster="' + esc(activeVid.poster) + '"' : '') +
            ' src="' + esc(activeVid.src) + '"></video>' +
          (activeVid.badge
            ? '<span class="stage-video-badge">' + icon(activeVid.hasAudio ? 'volume' : 'play', 'ic-sm') + esc(activeVid.badge) + '</span>'
            : '') +
        '</div>';
    }

    return (
      '<div class="media-mode-bar">' +
        '<div class="media-tabs" role="group" aria-label="Alternar entre fotos e vídeos">' + tabsHtml + '</div>' +
        '<span class="mono" style="font-size:12px;color:var(--muted)">' +
          (mode === 'photos' ? 'Clique na foto para abrir em tela cheia' : 'Player em alta definição com áudio e tela cheia') +
        '</span>' +
      '</div>' +
      viewportHtml
    );
  }

  function refreshDetailStage(autoplayVideo) {
    var stage = document.getElementById('property-media-stage');
    if (!stage || !state.detail.slug) return;
    var p = getPropertyBySlug(state.detail.slug);
    if (!p) return;
    var gallery = getPropertyGallery(p);
    var videos = getPropertyVideos(p);
    stage.innerHTML = renderMediaStageInner(p, gallery, videos);

    if (autoplayVideo && state.detail.mode !== 'photos') {
      var vid = document.getElementById('stage-video-player');
      if (vid) {
        vid.muted = false;
        vid.volume = 1;
        try {
          var pr = vid.play();
          if (pr && pr.catch) pr.catch(function () {});
        } catch (e) {}
      }
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 5: SOBRE (#/sobre)
     ------------------------------------------------------------------------ */
  function renderAbout() {
    updateSEO({
      title: 'Sobre a ' + AGENCY.name + ' — Atendimento com vídeo tour no Rio de Janeiro',
      description: AGENCY.bio || 'Conheça a Ana Ribeiro Imóveis e anuncie seu imóvel com vídeo tour profissional.',
      image: AGENCY.presenterPhoto || 'assets/avatar-apresentadora.jpg',
      canonicalPath: '/sobre',
      jsonLd: agentJsonLd()
    });

    var statsHtml = (AGENCY.stats || []).map(function (st) {
      return '<div class="stat-box"><b>' + esc(st.value) + '</b><span>' + esc(st.label) + '</span></div>';
    }).join('');

    var main = document.getElementById('app-main');
    main.innerHTML =
      '<section class="page-hero-band">' +
        '<div class="container about-hero-grid">' +
          '<div style="display:flex;flex-direction:column;gap:14px">' +
            '<span class="eyebrow">SOBRE A IMOBILIÁRIA · ' + esc(AGENCY.creci) + '</span>' +
            '<h1>' + esc(AGENCY.bioHeadline || 'Atendimento consultivo com vídeo tour real em cada imóvel') + '</h1>' +
            '<p style="color:var(--ink-body);font-size:16px;line-height:1.65">' + esc(AGENCY.bio || '') + '</p>' +
            '<div class="stats-row">' + statsHtml + '</div>' +
          '</div>' +
          '<div>' +
            '<div class="about-video-box">' +
              '<video controls playsinline preload="metadata" poster="' + esc(AGENCY.presenterPoster || 'assets/apresentadora-poster.jpg') + '" src="' + esc(AGENCY.presenterVideo || 'assets/apresentadora-habitese-flow.mp4') + '"></video>' +
            '</div>' +
            '<p class="mono" style="margin-top:10px;font-size:12px;color:var(--muted);text-align:center">Vídeo de apresentação em PT-BR · ligue o som para ouvir</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head">' +
            '<div>' +
              '<span class="eyebrow">COMO TRABALHAMOS</span>' +
              '<h2>Por que vender ou comprar com vídeo tour funciona melhor</h2>' +
            '</div>' +
          '</div>' +
          '<div class="pillars-grid">' +
            '<div class="pillar-card">' +
              '<div class="pillar-icon">' + icon('video') + '</div>' +
              '<h3>Visitas presenciais muito mais qualificadas</h3>' +
              '<p style="color:var(--muted);font-size:14.5px">Quem agenda visita já percorreu o imóvel em vídeo, conhece a planta, a luz natural e o entorno — economizando tempo de compradores e proprietários.</p>' +
            '</div>' +
            '<div class="pillar-card">' +
              '<div class="pillar-icon">' + icon('search') + '</div>' +
              '<h3>Página própria otimizada para o Google</h3>' +
              '<p style="color:var(--muted);font-size:14.5px">Cada imóvel entra no ar com endereço próprio, ficha estruturada e vídeo indexável, atraindo compradores orgânicos que pesquisam pelo bairro.</p>' +
            '</div>' +
            '<div class="pillar-card">' +
              '<div class="pillar-icon">' + icon('shield') + '</div>' +
              '<h3>Segurança jurídica do início ao cartório</h3>' +
              '<p style="color:var(--muted);font-size:14.5px">Conferência documental, apoio na aprovação de financiamento bancário e acompanhamento próximo até a entrega das chaves.</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-tight">' +
        '<div class="container">' +
          '<div class="capture-card">' +
            '<div style="display:flex;flex-direction:column;gap:12px">' +
              '<span class="eyebrow">PARA PROPRIETÁRIOS</span>' +
              '<h2>Quer anunciar seu imóvel com vídeo tour?</h2>' +
              '<p style="color:var(--ink-body);line-height:1.65">Produzimos as fotos editoriais, o tour em vídeo e a página dedicada do seu imóvel na Tijuca, Grajaú, Vila Isabel, Maracanã e arredores.</p>' +
              '<div class="footer-meta-list" style="color:var(--muted);margin-top:6px">' +
                '<span>' + icon('pin', 'ic-sm') + ' ' + esc(AGENCY.address) + '</span>' +
                '<span>' + icon('clock', 'ic-sm') + ' ' + esc(AGENCY.hours) + '</span>' +
                '<span>' + icon('whatsapp', 'ic-sm') + ' ' + esc(AGENCY.phoneDisplay) + '</span>' +
              '</div>' +
            '</div>' +

            '<form class="capture-form" id="owner-capture-form" novalidate>' +
              '<div class="form-field">' +
                '<label for="cap-name">Seu nome</label>' +
                '<input id="cap-name" name="name" class="input" type="text" placeholder="Ex.: Carlos Eduardo" required>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="cap-phone">WhatsApp</label>' +
                '<input id="cap-phone" name="phone" class="input" type="tel" inputmode="tel" placeholder="(21) 99999-0000" required>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="cap-nb">Bairro do imóvel</label>' +
                '<select id="cap-nb" name="neighborhood" class="select">' +
                  NEIGHBORHOODS.map(function (n) {
                    return '<option value="' + esc(n.name) + '">' + esc(n.name) + '</option>';
                  }).join('') +
                  '<option value="Outro bairro do Rio">Outro bairro do Rio</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="cap-type">Objetivo</label>' +
                '<select id="cap-type" name="goal" class="select">' +
                  '<option>Vender imóvel</option>' +
                  '<option>Alugar imóvel</option>' +
                  '<option>Avaliação de mercado</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-field full">' +
                '<label for="cap-notes">Detalhes (tipo, metragem aproximada, diferenciais)</label>' +
                '<textarea id="cap-notes" name="notes" class="textarea" rows="3" placeholder="Ex.: Apartamento 3 quartos com varanda perto do metrô..."></textarea>' +
              '</div>' +
              '<p class="form-error full" id="cap-error" hidden></p>' +
              '<button type="submit" class="btn btn-accent full">Solicitar avaliação e vídeo tour</button>' +
              '<div class="form-feedback full" id="cap-ok" hidden>' +
                icon('check', 'ic-sm') +
                '<span>Cadastro recebido! Em modo demonstração nenhum dado foi enviado — no site oficial nossa equipe retorna pelo WhatsApp no mesmo dia.</span>' +
              '</div>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* ------------------------------------------------------------------------
     Modal WhatsApp (modo simulação + opção real wa.me)
     ------------------------------------------------------------------------ */
  function openWaModal(prefilledMessage) {
    var backdrop = document.getElementById('wa-modal');
    if (!backdrop) return;
    var msg = prefilledMessage || 'Olá Ana! Gostaria de falar sobre os imóveis do site.';
    var waUrl = buildWhatsAppUrl(msg);

    backdrop.innerHTML =
      '<div class="modal-box">' +
        '<div class="modal-head">' +
          '<div>' +
            '<span class="eyebrow" style="color:var(--wa)">ATENDIMENTO DIRETO</span>' +
            '<h3 id="wa-modal-title" style="font-size:21px;margin-top:4px">Falar pelo WhatsApp</h3>' +
          '</div>' +
          '<button type="button" class="modal-close" data-close-modal aria-label="Fechar janela">' + icon('close', 'ic-sm') + '</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:12px">' +
          '<img class="agent-mini-avatar" src="' + esc(AGENCY.presenterPhoto || 'assets/avatar-apresentadora.jpg') + '" alt="' + esc(AGENCY.name) + '">' +
          '<div>' +
            '<strong style="display:block;font-family:var(--font-display);color:var(--primary)">' + esc(AGENCY.name) + '</strong>' +
            '<span class="mono" style="font-size:12px;color:var(--muted)">' + esc(AGENCY.phoneDisplay) + ' · ' + esc(AGENCY.creci) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="wa-preview-bubble">' +
          '<strong style="display:block;font-size:12px;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.05em">Mensagem pronta:</strong>' +
          '<span id="wa-msg-preview">' + esc(msg) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
          '<button type="button" class="btn btn-wa btn-block" id="wa-sim-send-btn">' +
            icon('whatsapp', 'ic-sm') + 'Simular envio no WhatsApp' +
          '</button>' +
          '<a class="btn btn-outline btn-block" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">' +
            icon('external', 'ic-sm') + 'Abrir WhatsApp Web (link real)' +
          '</a>' +
        '</div>' +
        '<p style="font-size:12px;color:var(--faint);text-align:center">Modo demonstração: número de exemplo (' + esc(AGENCY.phoneDisplay) + '). No site final, abre direto o WhatsApp da corretora.</p>' +
      '</div>';

    backdrop.hidden = false;
  }

  function closeWaModal() {
    var backdrop = document.getElementById('wa-modal');
    if (backdrop) backdrop.hidden = true;
  }

  /* ------------------------------------------------------------------------
     Lightbox Tela Cheia de Fotos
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
          ? '<button type="button" class="stage-nav-arrow stage-nav-prev" data-lb-step="-1" aria-label="Foto anterior">' + icon('chevLeft') + '</button>'
          : '') +
        '<img src="' + esc(item.src) + '" alt="' + esc(item.caption) + '">' +
        (items.length > 1
          ? '<button type="button" class="stage-nav-arrow stage-nav-next" data-lb-step="1" aria-label="Próxima foto">' + icon('chevRight') + '</button>'
          : '') +
      '</div>' +
      '<p class="lightbox-caption">' + esc(item.caption) + ' · <span class="mono">' + (idx + 1) + ' / ' + items.length + '</span></p>';

    lb.hidden = false;
  }

  /* ------------------------------------------------------------------------
     Roteador Principal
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
    } else if (path === '/favoritos') {
      renderListing('favoritos', params);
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

    updateFavBadges();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ------------------------------------------------------------------------
     Delegação Global de Eventos
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var target = e.target;

    // Menu mobile toggle
    if (target.closest('#menu-toggle-btn')) {
      toggleMobileMenu();
      return;
    }

    // Fechar drawer ao clicar no fundo escuro
    if (target.id === 'mobile-drawer') {
      closeMobileMenu();
      return;
    }

    // Navegação programática por botão
    var navBtn = target.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.getAttribute('data-nav'));
      return;
    }

    // Favoritar imóvel
    var favBtn = target.closest('[data-fav-slug]');
    if (favBtn) {
      e.preventDefault();
      e.stopPropagation();
      toggleFavorite(favBtn.getAttribute('data-fav-slug'));
      var resultsWrap = document.getElementById('listing-results');
      if (resultsWrap && resultsWrap.getAttribute('data-only-favs') === '1') {
        updateListingResults(true);
      }
      return;
    }

    // Abrir modal WhatsApp
    var waBtn = target.closest('[data-open-wa]');
    if (waBtn) {
      e.preventDefault();
      closeMobileMenu();
      openWaModal(waBtn.getAttribute('data-open-wa'));
      return;
    }

    // Fechar modal WhatsApp
    if (target.closest('[data-close-modal]') || target.id === 'wa-modal') {
      closeWaModal();
      return;
    }

    // Simular envio dentro do modal WhatsApp
    if (target.closest('#wa-sim-send-btn')) {
      closeWaModal();
      showToast('Conversa simulada iniciada com ' + (AGENCY.name || 'a corretora') + '!');
      return;
    }

    // Toggle Comprar / Alugar na barra de busca do Hero
    var heroTxBtn = target.closest('[data-hero-tx]');
    if (heroTxBtn) {
      state.heroTx = heroTxBtn.getAttribute('data-hero-tx');
      var segBtns = document.querySelectorAll('[data-hero-tx]');
      for (var i = 0; i < segBtns.length; i++) {
        segBtns[i].setAttribute('aria-pressed', segBtns[i] === heroTxBtn ? 'true' : 'false');
      }
      return;
    }

    // Filtro rápido por tipo na Home
    var homeTypeBtn = target.closest('[data-home-type]');
    if (homeTypeBtn) {
      state.homeTypeFilter = homeTypeBtn.getAttribute('data-home-type');
      var typeBtns = document.querySelectorAll('[data-home-type]');
      for (var j = 0; j < typeBtns.length; j++) {
        typeBtns[j].setAttribute('aria-pressed', typeBtns[j].getAttribute('data-home-type') === state.homeTypeFilter ? 'true' : 'false');
      }
      var filtered = PROPERTIES.filter(function (p) {
        return state.homeTypeFilter === 'Todos' || norm(p.type) === norm(state.homeTypeFilter);
      });
      var wrap = document.getElementById('home-properties-wrap');
      var countLabel = document.getElementById('home-count-label');
      if (countLabel) countLabel.textContent = filtered.length + (filtered.length === 1 ? ' imóvel' : ' imóveis');
      if (wrap) {
        wrap.innerHTML = filtered.length
          ? '<div class="property-grid">' + filtered.map(renderPropertyCard).join('') + '</div>'
          : '<div class="empty-state"><h3>Nenhum imóvel nessa categoria no momento</h3><p>Explore todas as opções disponíveis na Tijuca e arredores.</p><button type="button" class="btn btn-primary btn-sm" data-home-type="Todos">Ver todos os imóveis</button></div>';
      }
      updateFavBadges();
      return;
    }

    // Reset de filtros na listagem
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

    // Palco de mídia do imóvel: alternar Fotos / Vídeos
    var modeBtn = target.closest('[data-stage-mode]');
    if (modeBtn) {
      state.detail.mode = modeBtn.getAttribute('data-stage-mode');
      refreshDetailStage(state.detail.mode !== 'photos');
      return;
    }

    // Atalho do card da corretora para abrir o vídeo no palco
    var jumpVidBtn = target.closest('[data-jump-video]');
    if (jumpVidBtn) {
      state.detail.mode = jumpVidBtn.getAttribute('data-jump-video');
      refreshDetailStage(true);
      var stageEl = document.getElementById('property-media-stage');
      if (stageEl) stageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    // Miniatura de foto clicada
    var thumbBtn = target.closest('[data-thumb-idx]');
    if (thumbBtn) {
      state.detail.mode = 'photos';
      state.detail.photoIdx = parseInt(thumbBtn.getAttribute('data-thumb-idx'), 10) || 0;
      refreshDetailStage(false);
      return;
    }

    // Setas anterior/próximo no palco de fotos
    var stepBtn = target.closest('[data-stage-step]');
    if (stepBtn && state.detail.slug) {
      var prop = getPropertyBySlug(state.detail.slug);
      if (prop) {
        var gal = getPropertyGallery(prop);
        var delta = parseInt(stepBtn.getAttribute('data-stage-step'), 10) || 1;
        state.detail.photoIdx = (state.detail.photoIdx + delta + gal.length) % gal.length;
        refreshDetailStage(false);
      }
      return;
    }

    // Abrir Lightbox tela cheia
    var lbTrigger = target.closest('[data-open-lightbox]');
    if (lbTrigger && state.detail.slug) {
      var pLb = getPropertyBySlug(state.detail.slug);
      if (pLb) {
        var idx = parseInt(lbTrigger.getAttribute('data-open-lightbox'), 10) || 0;
        openLightbox(getPropertyGallery(pLb), idx);
      }
      return;
    }

    // Controles do Lightbox
    if (target.closest('[data-close-lightbox]') || target.id === 'photo-lightbox') {
      closeLightbox();
      return;
    }
    var lbStep = target.closest('[data-lb-step]');
    if (lbStep) {
      stepLightbox(parseInt(lbStep.getAttribute('data-lb-step'), 10) || 1);
      return;
    }

    // Copiar link do imóvel
    if (target.closest('#copy-link-btn')) {
      var link = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(function () {
          showToast('Link do imóvel copiado!');
        }, function () {
          showToast('Link pronto para compartilhar: copie da barra de endereço.');
        });
      } else {
        showToast('Link pronto para compartilhar: copie da barra de endereço.');
      }
      return;
    }
  });

  // Submissão de formulários (Busca no Hero, Lead no Imóvel, Captação no Sobre)
  document.addEventListener('submit', function (e) {
    var form = e.target;

    if (form.id === 'hero-search-form') {
      e.preventDefault();
      var qInput = form.querySelector('input[name="q"]');
      var query = qInput ? qInput.value.trim() : '';
      state.listFilters.transaction = state.heroTx;
      state.listFilters.q = query;
      state.listFilters.neighborhood = '';
      state.listFilters.type = '';
      state.listFilters.priceRange = '';
      state.listFilters.minBedrooms = '';
      var targetHash = '/' + state.heroTx + (query ? '?q=' + encodeURIComponent(query) : '');
      navigate(targetHash);
      return;
    }

    if (form.id === 'property-lead-form') {
      e.preventDefault();
      var nameVal = (form.querySelector('[name="name"]').value || '').trim();
      var phoneVal = (form.querySelector('[name="phone"]').value || '').trim();
      var errEl = document.getElementById('lead-error');
      var okEl = document.getElementById('lead-ok');

      if (nameVal.length < 2 || phoneVal.replace(/\D/g, '').length < 8) {
        if (errEl) {
          errEl.textContent = 'Preencha seu nome e um WhatsApp com DDD para receber a ficha e o vídeo.';
          errEl.hidden = false;
        }
        return;
      }
      if (errEl) errEl.hidden = true;
      if (okEl) okEl.hidden = false;
      showToast('Ficha e vídeo solicitados com sucesso!');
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
          cErr.textContent = 'Informe seu nome e WhatsApp com DDD para retornarmos com a avaliação.';
          cErr.hidden = false;
        }
        return;
      }
      if (cErr) cErr.hidden = true;
      if (cOk) cOk.hidden = false;
      showToast('Pedido de avaliação registrado!');
      form.reset();
      return;
    }
  });

  // Filtros ao vivo da listagem + Simulador de Financiamento
  document.addEventListener('input', function (e) {
    var el = e.target;

    if (el.hasAttribute('data-filter')) {
      var key = el.getAttribute('data-filter');
      state.listFilters[key] = el.value;
      if (key === 'transaction') {
        state.listFilters.priceRange = '';
        renderListing(el.value === 'todos' ? 'comprar' : el.value, {});
        if (el.value === 'todos') {
          state.listFilters.transaction = 'todos';
          var txSel = document.getElementById('f-tx');
          if (txSel) txSel.value = 'todos';
          updateListingResults(false);
        }
        return;
      }
      var wrap = document.getElementById('listing-results');
      var onlyFavs = wrap && wrap.getAttribute('data-only-favs') === '1';
      updateListingResults(onlyFavs);
      return;
    }

    if (el.id === 'sim-down' || el.id === 'sim-years' || el.id === 'sim-rate') {
      if (el.id === 'sim-down') state.detail.downPct = Number(el.value);
      if (el.id === 'sim-years') state.detail.years = Number(el.value);
      if (el.id === 'sim-rate') state.detail.rateYear = Number(el.value);

      var prop = getPropertyBySlug(state.detail.slug);
      if (!prop) return;
      var fin = calcMonthlyInstallment(prop.price, state.detail.downPct, state.detail.years, state.detail.rateYear);

      var downValEl = document.getElementById('sim-down-val');
      var yearsValEl = document.getElementById('sim-years-val');
      var rateValEl = document.getElementById('sim-rate-val');
      var pmtEl = document.getElementById('sim-pmt');
      var entryEl = document.getElementById('sim-entry');
      var loanEl = document.getElementById('sim-loan');

      if (downValEl) downValEl.textContent = state.detail.downPct + '%';
      if (yearsValEl) yearsValEl.textContent = state.detail.years + ' anos';
      if (rateValEl) rateValEl.textContent = state.detail.rateYear.toFixed(1).replace('.', ',') + '% a.a.';
      if (pmtEl) pmtEl.textContent = formatBRL(fin.pmt) + '/mês';
      if (entryEl) entryEl.textContent = formatBRL(fin.downValue);
      if (loanEl) loanEl.textContent = formatBRL(fin.loan);
    }
  });

  // Teclado global (Lightbox & Modal & Menu)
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
  });

  /* ------------------------------------------------------------------------
     Inicialização
     ------------------------------------------------------------------------ */
  window.addEventListener('hashchange', renderCurrentRoute);
  renderFooter();
  renderCurrentRoute();
})();
