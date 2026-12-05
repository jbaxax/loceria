import { supabase } from "@/lib/supabase"
import { fetchDefaultPuestoId } from "@/lib/default-puesto"
import { toInsertRows } from "../adapters/venta.adapter"
import type { VentaFormData } from "../schemas/venta.schema"

export async function insertVentas(items: VentaFormData["items"]): Promise<void> {
  const puestoId = await fetchDefaultPuestoId()
  const { error } = await supabase.from("ventas").insert(toInsertRows(items, puestoId))
  if (error) throw error
}
