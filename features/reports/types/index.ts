export interface VentaItem {
  id: string
  producto: string
  cantidad: number
  precio_unitario: number
  total: number
}

export interface ResumenDia {
  totalGeneral: number
  cantidadVentas: number
  items: VentaItem[]
}
