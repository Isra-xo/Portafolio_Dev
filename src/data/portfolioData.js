export const PROJECTS = [
  {
    id: 'explora',
    index: '01',
    areaLabel: 'SaaS & Producción',
    title: 'eXplora',
    logo: '/images/explora-logo-white-orange-x.png',
    subtitle: 'Plataforma turística 360° y gestión operativa',
    status: 'En Producción',
    liveUrl: 'https://explora.drobot.mx',
    summary:
      'Conecta a viajeros con alojamientos, restaurantes y recorridos 360° sobre mapas interactivos, integrando reservas, check-in QR y operación administrativa en una sola plataforma.',
    theme: {
      solidBg: '#B84408',
      panelBg: 'radial-gradient(circle at 65% 45%, #E86214 0%, #A93B06 62%, #6E2403 100%)',
      surface: 'rgba(20, 10, 5, 0.34)',
      border: 'rgba(255, 210, 175, 0.28)',
      accent: '#FFE2C6',
      accentSolid: '#FF7A1A',
      accentSoft: 'rgba(255, 255, 255, 0.14)',
      textMuted: 'rgba(255, 240, 228, 0.88)',
    },
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Vite'],
    desktopSlides: [
      {
        id: 'exp-1',
        label: 'Feed + Mapa',
        title: 'Descubrimiento sincronizado con mapa',
        caption: 'Filtros por destino, precios y tarjetas interactivas conectadas al mapa.',
        image: '/images/explora-1.png',
      },
      {
        id: 'exp-2',
        label: 'Propiedad',
        title: 'Ficha de alojamiento y reservas',
        caption: 'Galería de propiedad y flujo directo para consultar disponibilidad.',
        image: '/images/explora-2.png',
      },
      {
        id: 'exp-3',
        label: 'Tour 360°',
        title: 'Recorrido virtual interactivo 360°',
        caption: 'Navegación inmersiva multicena con puntos de desplazamiento.',
        image: '/images/explora-3.png',
      },
      {
        id: 'exp-4',
        label: 'Mapa',
        title: 'Exploración geoespacial en pantalla completa',
        caption: 'Pines dinámicos de tarifas y vista rápida por ubicación.',
        image: '/images/explora-4.png',
      },
    ],
    mobileSlides: [],
  },
  {
    id: 'amazonas-pos',
    index: '02',
    areaLabel: 'Tiempo Real · LAN',
    title: 'Las Amazonas POS',
    subtitle: 'Punto de venta y operación restaurantera en red local',
    status: 'Windows & Android',
    liveUrl: null,
    summary:
      'Sistema cliente-servidor en red local para gestionar el ciclo completo de un restaurante: comandas por rondas, monitor de cocina en vivo con SignalR, cortes de caja e inventario.',
    // Exact Las Amazonas visual palette: Warm Dark Crimson-Terracotta + Deep Charcoal + Gold/Amber
    theme: {
      solidBg: '#6B1C14',
      panelBg: 'radial-gradient(circle at 35% 45%, #8F261A 0%, #3E120E 54%, #150C0B 100%)',
      surface: 'rgba(20, 11, 10, 0.48)',
      border: 'rgba(245, 183, 59, 0.30)',
      accent: '#F5B73B',
      accentSolid: '#D99B26',
      accentSoft: 'rgba(245, 183, 59, 0.16)',
      textMuted: 'rgba(248, 232, 224, 0.88)',
    },
    stack: ['C#', '.NET 10', 'PostgreSQL', 'SignalR', 'Flutter'],
    // Login FIRST as the presentation screen!
    desktopSlides: [
      {
        id: 'pos-pc-1',
        label: 'Inicio de Sesión',
        title: 'Presentación y acceso por rol operativo',
        caption: 'Control de acceso para Administrador, Mesero, Cocina y Caja.',
        image: '/images/pos-pc-1.jpg',
      },
      {
        id: 'pos-pc-2',
        label: 'Dashboard',
        title: 'Panel operativo en tiempo real',
        caption: 'Ventas del día, órdenes activas, estado de mesas y actividad reciente.',
        image: '/images/pos-pc-2.jpg',
      },
      {
        id: 'pos-pc-inv',
        label: 'Inventario',
        title: 'Control de inventario, insumos y existencias',
        caption: 'Seguimiento de entradas, salidas, mermas y niveles mínimos por insumo.',
        image: '/images/pos-pc-inventario.jpg',
      },
      {
        id: 'pos-pc-ticket',
        label: 'Ticket de Venta',
        title: 'Ticket de venta con identidad del restaurante',
        caption: 'Generación e impresión térmica ESC/POS con folio, mesa, mesero y desglose.',
        image: '/images/pos-pc-ticket.jpg',
      },
    ],
    mobileSlides: [
      {
        id: 'pos-mob-1',
        label: 'App Mesero',
        title: 'Resumen de orden y descuentos en Android',
        caption: 'Seguimiento de comandas, IVA incluido y solicitud de cuenta desde el móvil.',
        image: '/images/pos-phone-2.png',
      },
    ],
  },
  {
    id: 'droby',
    index: '03',
    areaLabel: 'IA Generativa · RAG',
    title: 'Drobby',
    subtitle: 'Asistente institucional en WhatsApp con GraphRAG y Qdrant',
    status: 'Agente Conversacional',
    liveUrl: null,
    summary:
      'Agente conectado a la API oficial de Meta en WhatsApp que responde dudas, guía trámites paso a paso y entrega documentos y formatos oficiales usando recuperación documental.',
    theme: {
      solidBg: '#2F2163',
      panelBg: 'radial-gradient(circle at 65% 45%, #463291 0%, #261A52 64%, #150E30 100%)',
      surface: 'rgba(12, 8, 28, 0.38)',
      border: 'rgba(196, 181, 253, 0.28)',
      accent: '#6EE7B7',
      accentSolid: '#34D399',
      accentSoft: 'rgba(110, 231, 183, 0.16)',
      textMuted: 'rgba(235, 230, 255, 0.88)',
    },
    stack: ['GraphRAG', 'Qdrant', 'n8n', 'LLM', 'WhatsApp API'],
    desktopSlides: [
      {
        id: 'droby-web-1',
        label: 'Orientación',
        title: 'Orientación paso a paso en WhatsApp Web',
        caption: 'Respuestas verificadas desde manuales oficiales con costos, pasos y sugerencias rápidas.',
        image: '/images/droby-web-1.png',
      },
      {
        id: 'droby-web-2',
        label: 'Guías PDF',
        title: 'Envío directo de guías y manuales PDF',
        caption: 'Entrega automática de documentación institucional oficial dentro de la conversación.',
        image: '/images/droby-web-2.jpg',
      },
    ],
    mobileSlides: [
      {
        id: 'droby-mob-1',
        label: 'Formatos Móvil',
        title: 'Entrega de formatos oficiales en WhatsApp Móvil',
        caption: 'Envío inmediato de formatos editables (.docx) y seguimiento guiado desde el teléfono.',
        image: '/images/droby-mobile-1.jpg',
      },
    ],
  },
  {
    id: 'alert-bot',
    index: '04',
    areaLabel: 'Automatización',
    title: 'AlertBot',
    subtitle: 'Monitor de disponibilidad y alertas instantáneas en Telegram',
    status: 'Automatización Web',
    liveUrl: null,
    summary:
      'Flujo automatizado para detectar disponibilidad en plataformas web de alta demanda, extrayendo fecha, sección, fila, asientos y precio para notificar al instante vía n8n y Telegram.',
    theme: {
      solidBg: '#123354',
      panelBg: 'radial-gradient(circle at 65% 45%, #1A4B7A 0%, #0E2945 64%, #071729 100%)',
      surface: 'rgba(6, 16, 28, 0.40)',
      border: 'rgba(125, 211, 252, 0.28)',
      accent: '#7DD3FC',
      accentSolid: '#38BDF8',
      accentSoft: 'rgba(125, 211, 252, 0.16)',
      textMuted: 'rgba(224, 242, 254, 0.88)',
    },
    stack: ['Python', 'Playwright', 'n8n', 'Telegram API'],
    desktopSlides: [],
    mobileSlides: [
      {
        id: 'bts-1',
        label: 'Telegram',
        title: 'Alerta real despachada con n8n',
        caption: 'Detección en tiempo real con sección, fila, asiento y precio.',
        image: '/images/bot-telegram.jpg',
      },
    ],
  },
  {
    id: 'geo-api',
    index: '05',
    areaLabel: 'Geoespacial · GIS',
    title: 'GeoAPI',
    subtitle: 'Servicio REST para persistencia espacial y cartografía',
    status: 'Prototipo GIS',
    liveUrl: null,
    summary:
      'API RESTful en Django orientada a estructurar y consultar datos geográficos, estableciendo las bases de persistencia espacial con PostGIS y visualización de mapas históricos en QGIS.',
    theme: {
      solidBg: '#143D2E',
      panelBg: 'radial-gradient(circle at 65% 45%, #1E5943 0%, #103326 64%, #081C15 100%)',
      surface: 'rgba(6, 20, 14, 0.38)',
      border: 'rgba(110, 231, 183, 0.28)',
      accent: '#6EE7B7',
      accentSolid: '#10B981',
      accentSoft: 'rgba(110, 231, 183, 0.16)',
      textMuted: 'rgba(220, 252, 238, 0.88)',
    },
    stack: ['Python', 'Django', 'PostgreSQL', 'PostGIS', 'QGIS'],
    galleryType: 'gis-layers',
    desktopSlides: [
      {
        id: 'gis-1',
        label: 'Capas GIS',
        title: 'Integración QGIS → Django → PostGIS',
        caption: 'Persistencia de geometrías y consulta espacial estructurada.',
        image: null,
      },
    ],
    mobileSlides: [],
  },
]

export const EXPERIENCE = [
  {
    company: 'Drobot',
    role: 'Desarrollador Backend y Automatización',
    period: 'Marzo 2025 – Presente',
    modality: 'Híbrido',
    shortSummary:
      'Estandarización backend con Python/PostgreSQL/Docker, agentes RAG en n8n y servicios FastAPI que redujeron 70% el tiempo operativo manual.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Docker', 'n8n', 'RAG'],
  },
]

export const CERTIFICATIONS = [
  {
    name: 'Google Cloud Computing Foundations Certificate',
    issuer: 'Google Cloud',
    date: 'Oct 2026',
    url: 'https://www.credly.com/badges/2cd3866b-0507-4f2a-9415-b793c710a524/public_url',
    img: 'https://images.credly.com/images/4dda8ae4-99ee-476c-bca3-6f0adbab42fe/image.png',
  },
  {
    name: 'Prompt Design in Vertex AI',
    issuer: 'Google Cloud Skill Badge',
    date: 'Nov 2026',
    url: 'https://www.credly.com/badges/fd5a269c-ce22-4212-bff6-2c4e7de438e5/public_url',
    img: 'https://images.credly.com/images/cef82b2e-970a-4318-8e59-c3e26b7f5c19/image.png',
  },
  {
    name: 'Prepare Data for ML APIs on Google Cloud',
    issuer: 'Google Cloud Skill Badge',
    date: 'Oct 2026',
    url: 'https://www.credly.com/badges/e79b60e6-a8b5-42e5-a8a1-1d0db1482334/public_url',
    img: 'https://images.credly.com/images/68756311-9319-4eeb-a2b7-76defc8dd8a2/image.png',
  },
  {
    name: 'Build a Secure Google Cloud Network',
    issuer: 'Google Cloud Skill Badge',
    date: 'Oct 2026',
    url: 'https://www.credly.com/badges/700d8768-cac9-473b-8a7d-7c29b2f6599e/public_url',
    img: 'https://images.credly.com/images/e1131ae3-4a52-4af1-9801-b7853767cf79/image.png',
  },
  {
    name: 'Implement Load Balancing on Compute Engine',
    issuer: 'Google Cloud Skill Badge',
    date: 'Oct 2026',
    url: 'https://www.credly.com/badges/ae1ed48b-8858-4403-985b-5cde6a8b3146/public_url',
    img: 'https://images.credly.com/images/eea11cba-2a98-4bbe-bad2-447878dd34a2/image.png',
  },
  {
    name: 'Set Up an App Dev Environment on Google Cloud',
    issuer: 'Google Cloud Skill Badge',
    date: 'Oct 2026',
    url: 'https://www.credly.com/badges/dc407be0-24f5-485d-8cee-b2f9aa8260e3/public_url',
    img: 'https://images.credly.com/images/42326d44-14ff-4eda-b9c5-7d8f12919253/image.png',
  },
]

export const EXTRA_CERT = {
  name: 'Fundamentos de Cartografía y Datos Geoespaciales',
  issuer: 'CentroGeo',
  date: 'Sep 2026',
  folio: 'is_ibma_fcypdg2026',
}

export const EDUCATION = {
  degree: 'Ingeniería en Sistemas Computacionales',
  school: 'Instituto Tecnológico Superior de Poza Rica (ITSPR)',
  period: '2022 – Ene 2027',
  extra: 'INNOVATEC TecNM · Innovación tecnológica orientada a marketing digital',
}

export const PROFILE = {
  name: 'Israel Ibarra Martínez',
  displayFirst: 'Israel',
  displaySecond: 'Martínez',
  title: 'Ingeniero en Sistemas Computacionales',
  email: 'israel.ibarra.dev@gmail.com',
  location: 'México',
  cvUrl: '/cv/CV_ISRAEL_IBARRA_MARTINEZ_2026.pdf',
  links: {
    linkedin: 'https://www.linkedin.com/in/israel-ibarra-dev',
    github: 'https://github.com/Isra-xo',
    credly: 'https://www.credly.com/users/israel-ibarra-martinez.a71d8044',
    exploraLive: 'https://explora.drobot.mx',
  },
}
