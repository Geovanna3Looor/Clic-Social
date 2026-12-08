export type NicheId = 'ropa' | 'belleza' | 'accesorios' | 'servicios';

export const WHATSAPP_DISPLAY = '097 974 8342';
export const WHATSAPP_INTL = '593979748342';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export const FREE_SAMPLE_OPTIONS = [
  {
    id: 'diseno_ig',
    label: '1 diseño de muestra para Instagram',
    shortNote: 'Personalizado con el nombre y estilo de tu negocio',
  },
  {
    id: 'semana_redes',
    label: '1 semana de prueba en redes',
    shortNote: 'Publicaciones listas + orden visual de tu perfil',
  },
  {
    id: 'muestra_web',
    label: 'Muestra de página web catálogo',
    shortNote: 'Vista previa de tu catálogo con precios y WhatsApp',
  },
] as const;

export type FreeSampleId = (typeof FREE_SAMPLE_OPTIONS)[number]['id'];

export const HERO_STUDIO_IMAGE =
  './src/assets/images/clic_social_hero_studio_1796717869520.jpg';

export const ANTES_AMATEUR_IMAGE =
  './src/assets/images/antes_foto_oscura_1796718259585.jpg';

export const LIFESTYLE_STYLING_IMAGE =
  './src/assets/images/feed_lifestyle_styling_1796718260944.jpg';

export const ENTREGA_EMPAQUE_IMAGE =
  './src/assets/images/feed_entrega_empaque_1796718260546.jpg';

export const BELLEZA_REAL_IMAGE =
  './src/assets/images/belleza_tratamiento_real_1796718261395.jpg';

export const SOLUCION_DISENO_IMAGE =
  './src/assets/images/solucion_diseno_canva_1796718261955.jpg';

export const SOLUCION_WEB_IMAGE =
  './src/assets/images/solucion_web_movil_1796718262069.jpg';

export interface CatalogItem {
  id: string;
  name: string;
  price: number;
  tag: string;
  description: string;
  accentBg: string;
  image: string;
}

export interface NicheExample {
  id: NicheId;
  label: string;
  brandName: string;
  handle: string;
  city: string;
  image: string;
  imageAlt: string;
  palette: string[];
  headline: string;
  beforeCaption: string;
  beforeIssue: string;
  afterCaption: string;
  afterFormat: string;
  posts: {
    title: string;
    subtitle: string;
    bg: string;
    ink: string;
    badge: string;
    caption: string;
    cta: string;
    image: string;
  }[];
  catalogTitle: string;
  catalogSubtitle: string;
  catalogItems: CatalogItem[];
}

export const NICHES: NicheExample[] = [
  {
    id: 'ropa',
    label: 'Ropa',
    brandName: 'Brisa Boutique',
    handle: '@brisaboutique.ec',
    city: 'Guayaquil',
    image: './src/assets/images/niche_ropa_boutique_1796717868439.jpg',
    imageAlt:
      'Conjunto de lino color menta con cartera tejida y gafas de sol para Brisa Boutique',
    palette: ['#FF78C4', '#9DF3E2', '#0E1238', '#FFE5D0'],
    headline: 'Colección urbana que transmite confianza desde la primera vista',
    beforeCaption: 'blusa linda disponible info al dm 20 dolares',
    beforeIssue: 'Fotos oscuras, sin precios visibles y cero identidad de marca.',
    afterCaption:
      'Nuevo Drop Fin de Semana · Tallas S, M y L · Envíos hoy en Guayaquil.',
    afterFormat: 'Carrusel 4 láminas + Plantilla Canva reutilizable',
    posts: [
      {
        title: 'Drop Urbano',
        subtitle: 'Tallas S · M · L',
        bg: '#FFE5D0',
        ink: '#0E1238',
        badge: 'Nuevo',
        caption:
          'Llegó la nueva colección de lino fresco. Pide tu talla favorita por DM o en nuestro catálogo web.',
        cta: 'Link en bio para pedir',
        image: './src/assets/images/niche_ropa_boutique_1796717868439.jpg',
      },
      {
        title: 'Cómo combinar tu set',
        subtitle: '3 ideas reales',
        bg: '#9DF3E2',
        ink: '#0E1238',
        badge: 'Guía',
        caption:
          'Del trabajo a una salida con las mismas 2 piezas. Guarda este carrusel para tu próximo look.',
        cta: 'Guardar publicación',
        image: './src/assets/images/feed_lifestyle_styling_1796718260944.jpg',
      },
      {
        title: 'Envíos Guayaquil',
        subtitle: 'Pide por WhatsApp',
        bg: '#EB9DFF',
        ink: '#0E1238',
        badge: 'Entrega',
        caption:
          'Entregas el mismo día dentro de la ciudad y envíos seguros a todo Ecuador.',
        cta: 'Escribir al WhatsApp',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
    catalogTitle: 'Catálogo Web · Brisa Boutique',
    catalogSubtitle:
      'Así se ve tu página de $50 lista para recibir pedidos por WhatsApp.',
    catalogItems: [
      {
        id: 'ropa-1',
        name: 'Set Lino Tropical',
        price: 28,
        tag: 'Más vendido',
        description:
          'Top + pantalón fresco en tonos arena y menta. Tallas S a L.',
        accentBg: '#9DF3E2',
        image: './src/assets/images/niche_ropa_boutique_1796717868439.jpg',
      },
      {
        id: 'ropa-2',
        name: 'Cartera + Pañuelo Resort',
        price: 34,
        tag: 'Edición limitada',
        description:
          'Cartera tejida con asas y pañuelo satinado en tonos pasteles.',
        accentBg: '#EB9DFF',
        image: './src/assets/images/feed_lifestyle_styling_1796718260944.jpg',
      },
      {
        id: 'ropa-3',
        name: 'Gift Box Sorpresa',
        price: 24,
        tag: 'Regalo',
        description:
          'Empaque personalizado con lazo y tarjeta dedicatoria incluida.',
        accentBg: '#FFE5D0',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
  },
  {
    id: 'belleza',
    label: 'Belleza',
    brandName: 'Aura Glow Studio',
    handle: '@auraglow.gye',
    city: 'Guayaquil',
    image: './src/assets/images/niche_belleza_studio_1796717868564.jpg',
    imageAlt:
      'Sérums faciales, rodillo de cuarzo rosa y cremas hidratantes para Aura Glow Studio',
    palette: ['#EB9DFF', '#FF78C4', '#FFE5D0', '#0E1238'],
    headline: 'Agenda llena cada semana con reservas directas',
    beforeCaption: 'citas disponibles esta semana escribir aqui',
    beforeIssue:
      'Horarios confusos, flyers saturados de texto y mensajes sin responder.',
    afterCaption:
      'Lifting de pestañas + diseño de cejas · Reserva tu horario en 1 clic.',
    afterFormat: 'Plantilla de agenda semanal + Historias interactivas',
    posts: [
      {
        title: 'Horarios Libres',
        subtitle: 'Martes a Sábado',
        bg: '#EB9DFF',
        ink: '#0E1238',
        badge: 'Agenda',
        caption:
          'Turnos disponibles esta semana para skincare, lifting y laminado. Elige tu hora favorita sin demoras.',
        cta: 'Reservar por WhatsApp',
        image: './src/assets/images/niche_belleza_studio_1796717868564.jpg',
      },
      {
        title: 'Antes y Después',
        subtitle: 'Cuidado real',
        bg: '#FFE5D0',
        ink: '#0E1238',
        badge: 'Real',
        caption:
          'Resultado natural en 50 minutos con bruma hidratante y diseño de cejas personalizado.',
        cta: 'Ver precios en web',
        image: './src/assets/images/belleza_tratamiento_real_1796718261395.jpg',
      },
      {
        title: 'Kit Regalo Glow',
        subtitle: 'Listo para entregar',
        bg: '#9DF3E2',
        ink: '#0E1238',
        badge: 'Regalo',
        caption:
          'Sorprende con nuestros kits de cuidado facial en caja decorada.',
        cta: 'Pedir por DM',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
    catalogTitle: 'Página Web · Aura Glow Studio',
    catalogSubtitle:
      'Lista de servicios clara con botones directos a tu WhatsApp.',
    catalogItems: [
      {
        id: 'bel-1',
        name: 'Sérum + Rodillo Facial',
        price: 22,
        tag: 'Favorito',
        description:
          'Kit iluminador de rosa mosqueta con rodillo de cuarzo natural.',
        accentBg: '#EB9DFF',
        image: './src/assets/images/niche_belleza_studio_1796717868564.jpg',
      },
      {
        id: 'bel-2',
        name: 'Diseño de Cejas + Bruma',
        price: 18,
        tag: 'Combo',
        description:
          'Visagismo personalizado + hidratación facial con agua de rosas.',
        accentBg: '#FFE5D0',
        image: './src/assets/images/belleza_tratamiento_real_1796718261395.jpg',
      },
      {
        id: 'bel-3',
        name: 'Box Cuidado Diario',
        price: 25,
        tag: 'Presentación',
        description:
          'Empaque pastel listo para regalo con tarjeta de bienvenida.',
        accentBg: '#9DF3E2',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
  },
  {
    id: 'accesorios',
    label: 'Accesorios',
    brandName: 'Sol & Perla',
    handle: '@solyperla.ec',
    city: 'Guayaquil',
    image: './src/assets/images/niche_accesorios_jewelry_1796717867732.jpg',
    imageAlt:
      'Argollas doradas y collar de perla minimalista sobre plato cerámico para Sol & Perla',
    palette: ['#FFE5D0', '#5CE1E6', '#0E1238', '#FF78C4'],
    headline: 'Piezas delicadas presentadas como marca boutique',
    beforeCaption: 'aretes nuevos varios modelos preguntar precio',
    beforeIssue:
      'Fondos distintos en cada foto y clientes preguntando lo mismo por DM.',
    afterCaption:
      'Acero inoxidable hipoalergénico · Arma tu combo de 3 pares desde $18.',
    afterFormat: 'Grilla armónica + Catálogo web organizado por precios',
    posts: [
      {
        title: 'Combo 3x$18',
        subtitle: 'Acero dorado',
        bg: '#FFE5D0',
        ink: '#0E1238',
        badge: 'Promo',
        caption:
          'Combina 3 pares de argollas y collares en acero inoxidable por solo $18.',
        cta: 'Armar mi combo',
        image: './src/assets/images/niche_accesorios_jewelry_1796717867732.jpg',
      },
      {
        title: 'Estilo Verano',
        subtitle: 'Uso diario',
        bg: '#9DF3E2',
        ink: '#0E1238',
        badge: 'Calidad',
        caption:
          'Complementos ligeros pensados para combinar con tu cartera y gafas.',
        cta: 'Ver catálogo',
        image: './src/assets/images/feed_lifestyle_styling_1796718260944.jpg',
      },
      {
        title: 'Empaque Regalo',
        subtitle: 'Listo para entregar',
        bg: '#EB9DFF',
        ink: '#0E1238',
        badge: 'Detalle',
        caption:
          'Cada pedido incluye caja protectora y tarjeta personalizada sin costo adicional.',
        cta: 'Pedir para regalo',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
    catalogTitle: 'Catálogo Web · Sol & Perla',
    catalogSubtitle:
      'Tus clientes eligen sus piezas sin esperar horas por respuesta.',
    catalogItems: [
      {
        id: 'acc-1',
        name: 'Set Argollas + Collar Perla',
        price: 15,
        tag: 'Acero',
        description: 'No se oscurecen con el agua ni irritan la piel.',
        accentBg: '#FFE5D0',
        image: './src/assets/images/niche_accesorios_jewelry_1796717867732.jpg',
      },
      {
        id: 'acc-2',
        name: 'Pack Gafas + Pañuelo',
        price: 20,
        tag: 'Nuevo',
        description: 'Accesorios combinados para días de sol y salidas.',
        accentBg: '#9DF3E2',
        image: './src/assets/images/feed_lifestyle_styling_1796718260944.jpg',
      },
      {
        id: 'acc-3',
        name: 'Caja Regalo Especial',
        price: 12,
        tag: 'Regalo',
        description: 'Incluye tarjeta dedicatoria y lazo satinado.',
        accentBg: '#EB9DFF',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
    ],
  },
  {
    id: 'servicios',
    label: 'Servicios',
    brandName: 'Dulce Mesa GYE',
    handle: '@dulcemesa.gye',
    city: 'Guayaquil',
    image: './src/assets/images/niche_servicios_bocaditos_1796717869044.jpg',
    imageAlt:
      'Caja regalo de bocaditos artesanales con alfajores y tartaletas de Dulce Mesa GYE',
    palette: ['#9DF3E2', '#FF78C4', '#0E1238', '#8F6BFF'],
    headline: 'Cotizaciones claras que convierten consultas en pedidos',
    beforeCaption: 'hacemos bocaditos para eventos escribir al numero',
    beforeIssue:
      'Sin paquetes claros, poca confianza visual para eventos grandes.',
    afterCaption:
      'Cajas de 25, 50 y 100 bocaditos con entrega puntual en toda la ciudad.',
    afterFormat: 'Post comparativo de paquetes + Gestión de DMs diarios',
    posts: [
      {
        title: 'Box 50 Bocaditos',
        subtitle: 'Sal y dulce',
        bg: '#9DF3E2',
        ink: '#0E1238',
        badge: 'Paquete',
        caption:
          'El paquete favorito para cumpleaños y reuniones en oficina. Elige tus 4 sabores.',
        cta: 'Cotizar caja',
        image: './src/assets/images/niche_servicios_bocaditos_1796717869044.jpg',
      },
      {
        title: 'Empaque Corporativo',
        subtitle: 'Con tarjeta propia',
        bg: '#EB9DFF',
        ink: '#0E1238',
        badge: 'Empresas',
        caption:
          'Presentación cuidada con lazo y dedicatoria para clientes y colaboradores.',
        cta: 'Solicitar proforma',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
      {
        title: 'Pedidos en 1 clic',
        subtitle: 'Catálogo digital',
        bg: '#FFE5D0',
        ink: '#0E1238',
        badge: 'Reserva',
        caption:
          'Revisa sabores y precios al instante desde tu celular sin esperar cotización.',
        cta: 'Apartar fecha',
        image: './src/assets/images/solucion_web_movil_1796718262069.jpg',
      },
    ],
    catalogTitle: 'Página Web · Dulce Mesa GYE',
    catalogSubtitle:
      'Paquetes ordenados para que coticen rápido desde el celular.',
    catalogItems: [
      {
        id: 'ser-1',
        name: 'Caja Degustación (25 uds)',
        price: 19,
        tag: 'Reuniones',
        description:
          'Mix de alfajores, tartaletas y dulces recién horneados.',
        accentBg: '#9DF3E2',
        image: './src/assets/images/niche_servicios_bocaditos_1796717869044.jpg',
      },
      {
        id: 'ser-2',
        name: 'Box Corporativo con Lazo',
        price: 36,
        tag: 'Más pedido',
        description:
          'Presentación premium lista para regalar o servir en eventos.',
        accentBg: '#FFE5D0',
        image: './src/assets/images/feed_entrega_empaque_1796718260546.jpg',
      },
      {
        id: 'ser-3',
        name: 'Mesa Completa Eventos',
        price: 75,
        tag: 'Eventos',
        description:
          '100 bocaditos variados + organización visual en Guayaquil.',
        accentBg: '#EB9DFF',
        image: './src/assets/images/clic_social_hero_studio_1796717869520.jpg',
      },
    ],
  },
];

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

export const PROBLEMS: ProblemItem[] = [
  {
    number: '01',
    title: 'Sin tiempo para publicar',
    description:
      'No tienen tiempo para diseñar y publicar con constancia mientras atienden ventas y entregas.',
    image: ANTES_AMATEUR_IMAGE,
  },
  {
    number: '02',
    title: 'Sin identidad visual',
    description:
      'No saben usar herramientas de diseño ni cuentan con colores, tipografías o plantillas propias.',
    image: SOLUCION_DISENO_IMAGE,
  },
  {
    number: '03',
    title: 'Desconfianza al comprar',
    description:
      'Una imagen improvisada o descuidada frena a clientes nuevos y hace perder ventas diarias.',
    image: SOLUCION_WEB_IMAGE,
  },
];

export interface SolutionItem {
  id: string;
  title: string;
  highlight: string;
  description: string;
  surface: string;
  image: string;
  imageAlt: string;
}

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'diseno',
    title: 'Diseño en Canva',
    highlight: 'A la medida de tu marca',
    description:
      'Publicaciones e identidad visual diseñadas para que tu perfil se vea profesional y ordenado.',
    surface: '#9DF3E2',
    image: SOLUCION_DISENO_IMAGE,
    imageAlt: 'Laptop y tablet mostrando plantillas de diseño en Canva para redes sociales',
  },
  {
    id: 'gestion',
    title: 'Gestión de redes',
    highlight: 'Constancia semanal',
    description:
      'Publico tu contenido, respondo mensajes y mantengo tu cuenta activa cada semana.',
    surface: '#EB9DFF',
    image: HERO_STUDIO_IMAGE,
    imageAlt: 'Creadora de contenido organizando fotos y publicaciones para Instagram',
  },
  {
    id: 'web',
    title: 'Página web',
    highlight: 'Presentación o catálogo',
    description:
      'Una página sencilla y rápida en celular para que tus clientes vean precios y te contacten.',
    surface: '#FFE5D0',
    image: SOLUCION_WEB_IMAGE,
    imageAlt: 'Celular mostrando catálogo web limpio y adaptable de emprendimiento',
  },
];

export interface PricingPlan {
  id: 'basico' | 'plus' | 'web_only';
  name: string;
  price: number;
  billing: string;
  badge: string;
  summary: string;
  surface: string;
  recommended?: boolean;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basico',
    name: 'Plan Básico',
    price: 40,
    billing: 'al mes',
    badge: 'Ideal para empezar',
    summary:
      'Para emprendedores que necesitan verse profesionales sin gastar de más.',
    surface: '#EB9DFF',
    features: [
      '12 publicaciones diseñadas al mes',
      'Identidad visual simple (paleta y estilo)',
      'Portadas para historias destacadas',
      'Entrega lista para publicar en Canva',
    ],
  },
  {
    id: 'plus',
    name: 'Plan Plus',
    price: 70,
    billing: 'al mes',
    badge: 'Todo en uno',
    recommended: true,
    summary:
      'Te olvidas de diseñar y publicar: nos encargamos de mantener tu cuenta activa.',
    surface: '#9DF3E2',
    features: [
      'Todo lo incluido en el Plan Básico',
      'Programación y publicación semanal',
      'Atención y respuesta de mensajes diarios',
      'Reporte sencillo de avances cada mes',
    ],
  },
  {
    id: 'web_only',
    name: 'Página web',
    price: 50,
    billing: 'pago único',
    badge: 'Complemento o independiente',
    summary:
      'Tu página de presentación o mini catálogo conectada directo a WhatsApp.',
    surface: '#FFE5D0',
    features: [
      'Diseño adaptado a celular y computadora',
      'Catálogo con precios o servicios claros',
      'Botón directo a tu WhatsApp e Instagram',
      'Sin mensualidades ocultas (pago único)',
    ],
  },
];

export interface GoToMarketStep {
  step: number;
  title: string;
  shortDesc: string;
  detail: string;
  deliverable: string;
  metricLabel: string;
}

export const GTM_STEPS: GoToMarketStep[] = [
  {
    step: 1,
    title: 'Vitrina',
    shortDesc: 'Muestro mis diseños en mi Instagram.',
    detail:
      'Publico ejemplos reales de antes y después para negocios de ropa, belleza, accesorios y servicios.',
    deliverable: 'Portafolio visual activo en Instagram',
    metricLabel: 'Primer contacto orgánico',
  },
  {
    step: 2,
    title: 'Prueba gratis',
    shortDesc: 'Un diseño de muestra o una semana de prueba.',
    detail:
      'El emprendedor comprueba el cambio visual en su propia marca antes de comprometer su presupuesto.',
    deliverable: '1 diseño personalizado sin costo',
    metricLabel: 'Cero riesgo para empezar',
  },
  {
    step: 3,
    title: 'Primera venta',
    shortDesc: 'Cierro por WhatsApp con el Plan Básico.',
    detail:
      'Conversación cercana, explicación clara de alcances y arranque rápido con $40 al mes.',
    deliverable: '12 diseños mensuales + guía visual',
    metricLabel: 'Plan Básico · $40/mes',
  },
  {
    step: 4,
    title: 'Crecer',
    shortDesc: 'Subo al cliente a Plus o web y pido referidos.',
    detail:
      'Cuando el negocio vende más, suma gestión semanal, su catálogo web de $50 y recomienda con descuento.',
    deliverable: 'Plan Plus ($70) + Web ($50) + Referidos',
    metricLabel: 'Crecimiento sostenible',
  },
];

export const ABOUT_TRIAD = [
  {
    title: 'Misión',
    body: 'Ayudar a emprendedores a tener una imagen profesional en redes sin gastar de más.',
    surface: '#9DF3E2',
  },
  {
    title: 'Visión',
    body: 'Ser la agencia digital de confianza para negocios nuevos de la ciudad.',
    surface: '#EB9DFF',
  },
  {
    title: 'Valores',
    body: 'Creatividad, cercanía, puntualidad y precios justos en cada entrega.',
    surface: '#FFE5D0',
  },
];
