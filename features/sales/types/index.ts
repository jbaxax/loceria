export const TABS = ["Vender", "Productos", "Resumen", "Proveedores"] as const
export type Tab = (typeof TABS)[number]
