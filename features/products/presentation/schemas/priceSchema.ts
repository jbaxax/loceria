import { z } from "zod"

export const priceSchema = z.object({
  price: z.number().positive(),
  minPrice: z.number().positive().nullable(),
})

export type PriceFormData = z.infer<typeof priceSchema>

export function toOptionalPrice(value: unknown): number | null {
  return value === "" || value === null || value === undefined ? null : Number(value)
}
