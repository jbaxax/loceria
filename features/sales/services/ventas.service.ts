import { supabase } from "@/lib/supabase"
import { fetchDefaultPuestoId } from "@/lib/default-puesto"
import { dayRange } from "../domain/day-range"
import { toInsertRows } from "../adapters/venta.adapter"
import type { VentaFormData } from "../schemas/venta.schema"

export async function fetchTotalHoy(): Promise<number> {
  const { from, to } = dayRange(Date.now())
  const { data, error } = await supabase
    .from("ventas")
    .select("total")
    .gte("created_at", from)
    .lte("created_at", to)
  if (error) throw error
  return (data ?? []).reduce((sum, row) => sum + Number(row.total), 0)
}

export async function insertVentas(items: VentaFormData["items"]): Promise<void> {
  const puestoId = await fetchDefaultPuestoId()
  const { error } = await supabase.from("ventas").insert(toInsertRows(items, puestoId))
  if (error) throw error
}
