export const TABS = ["Vender", "Resumen", "Proveedores"] as const
export type Tab = (typeof TABS)[number]
