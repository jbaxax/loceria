import { supabase } from "@/lib/supabase"

export async function fetchDefaultPuestoId(): Promise<string> {
  const { data, error } = await supabase
    .from("puestos")
    .select("id")
    .order("nombre")
    .limit(1)
    .single()
  if (error) throw error
  return data.id
}
