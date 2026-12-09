// Fuente única de precios y slugs de los planes X2.
export const PLAN_PRICES = {
  basico: '$121.000',
  intermedio: '$189.000',
  avanzado: '$221.000',
} as const;

export type PlanSlug = keyof typeof PLAN_PRICES;

export const PLAN_NAMES: Record<PlanSlug, string> = {
  basico: 'Plan Básico',
  intermedio: 'Plan Intermedio',
  avanzado: 'Plan Avanzado',
};

export const isPlanSlug = (value: string | null): value is PlanSlug =>
  value !== null && value in PLAN_PRICES;

export interface PlanDetail {
  users: string;
  tagline: string;
  features: string[];
  /** Índices de features que se muestran en negrita. */
  bold: number[];
  /** Índices de features que llevan el ícono de WhatsApp. */
  whatsapp: number[];
  notes?: string[];
}

const WHATSAPP_FEATURE =
  'Integración WhatsApp Business (Meta).* Los costos de los mensajes de WhatsApp son asumidos por el cliente';

export const PLAN_DETAILS: Record<PlanSlug, PlanDetail> = {
  basico: {
    users: '3 usuarios',
    tagline: 'Diseñado para establecimientos que buscan organizar y controlar la operación esencial.',
    features: [
      'Gestión de clientes y vehículos por placa',
      'Registro multimedia: 4 fotos por vehículo',
      'Administración de catálogo de servicios y tarifas',
      'Generación y seguimiento de órdenes de servicio',
      'Control de ventas y medios de pago',
      'Apertura, arqueo y cierre de caja',
      'Reportes de ventas y operación general',
      'Administración de usuarios y soporte técnico',
      'Liquidación de trabajadores',
      WHATSAPP_FEATURE,
    ],
    bold: [1],
    whatsapp: [9],
    notes: ['No incluye facturación electrónica.'],
  },
  intermedio: {
    users: '5 usuarios',
    tagline: 'Orientado a lavaderos que requieren facturación electrónica, reservas e inventario.',
    features: [
      'Incluye la totalidad del Plan Básico, más:',
      'Registro multimedia: 8 fotos por vehículo',
      'Facturación electrónica DIAN',
      'Módulo de agendamiento y reservas estándar',
      'Gestión y control de inventarios',
      'Registro de entradas y salidas (Kardex)',
      'Reportes ampliados de operación',
      WHATSAPP_FEATURE,
    ],
    bold: [0, 1],
    whatsapp: [7],
    notes: ['No incluye certificado digital de firma.'],
  },
  avanzado: {
    users: 'Usuarios ilimitados',
    tagline: 'La solución integral definitiva con inteligencia artificial, registro audiovisual completo y certificado digital.',
    features: [
      'Incluye la totalidad del Plan Intermedio, más:',
      'Reservas con Inteligencia Artificial (IA) para agendamiento automatizado',
      'Registro multimedia completo: hasta 10 fotos y 1 video (30s) por vehículo',
      'Certificado digital de firma incluido',
      'Acceso para usuarios ilimitados',
      'Acceso completo sin restricciones operativas',
      'Atención y soporte prioritario',
      WHATSAPP_FEATURE,
    ],
    bold: [0, 1, 2],
    whatsapp: [7],
  },
};
