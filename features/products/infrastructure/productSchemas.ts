import { z } from "zod"
import type { Product } from "../domain/types"

export const productRowSchema = z
  .object({
    id: z.string(),
    nombre: z.string(),
    precio_normal: z.coerce.number(),
    precio_minimo: z.coerce.number().nullable(),
    numero: z.number(),
    codigo: z.string().nullable(),
  })
  .transform((row): Product => ({
    id: row.id,
    name: row.nombre,
    price: row.precio_normal,
    minPrice: row.precio_minimo,
    number: row.numero,
    code: row.codigo,
  }))
