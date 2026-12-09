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
