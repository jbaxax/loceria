import { supabase } from "@/lib/supabase"
import type { ManualProduct, NewProduct, PriceUpdate, Product } from "../domain/types"
import { productRowSchema } from "./productSchemas"

const PAGE_SIZE = 1000

export async function fetchProducts(): Promise<Product[]> {
  const products: Product[] = []

  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await supabase
      .from("catalogo")
      .select("id, nombre, precio_normal, precio_minimo, numero, codigo")
      .order("clave")
      .range(from, from + PAGE_SIZE - 1)
    if (error) throw error

    products.push(...data.map((row) => productRowSchema.parse(row)))
    if (data.length < PAGE_SIZE) return products
  }
}

export async function insertMissingProducts(products: NewProduct[]): Promise<void> {
  if (products.length === 0) return

  const { data: existing, error: lookupError } = await supabase
    .from("catalogo")
    .select("clave")
    .in("clave", products.map((product) => product.key))
  if (lookupError) throw lookupError

  const known = new Set(existing.map((row) => row.clave))
  const missing = products.filter((product) => !known.has(product.key))
  if (missing.length === 0) return

  const rows = missing.map((product) => ({
    clave: product.key,
    nombre: product.name,
    precio_normal: product.price,
  }))
  const { error } = await supabase
    .from("catalogo")
    .upsert(rows, { onConflict: "clave", ignoreDuplicates: true })
  if (error) throw error
}

export async function updatePrices(update: PriceUpdate): Promise<void> {
  const { data, error } = await supabase
    .from("catalogo")
    .update({
      precio_normal: update.price,
      precio_minimo: update.minPrice,
      codigo: update.code,
    })
    .eq("id", update.id)
    .select("id")
  if (error?.code === "23505") throw new Error("Ese código ya lo usa otro producto")
  if (error) throw error
  if (data.length === 0) throw new Error("No se actualizó ningún producto")
}

export async function insertProduct(product: ManualProduct): Promise<void> {
  const { error } = await supabase.from("catalogo").insert({
    clave: product.key,
    nombre: product.name,
    precio_normal: product.price,
    precio_minimo: product.minPrice,
  })
  if (error?.code === "23505") throw new Error("Ese producto ya existe")
  if (error) throw error
}
