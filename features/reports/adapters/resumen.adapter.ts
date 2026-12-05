import type { VentaRow } from "../services/resumen.service"
import type { ResumenDia } from "../types"

export function toResumenDia(rows: VentaRow[]): ResumenDia {
  const items = rows.map((row) => ({
    id: row.id,
    producto: row.producto,
    cantidad: row.cantidad,
    precio_unitario: Number(row.precio_unitario),
    total: Number(row.total),
  }))

  return {
    totalGeneral: items.reduce((sum, item) => sum + item.total, 0),
    cantidadVentas: items.length,
    items,
  }
}
