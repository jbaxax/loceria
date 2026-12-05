import { z } from "zod"

export const priceSchema = z.object({
  price: z.number().positive(),
  minPrice: z.number().positive().nullable(),
  code: z.string().transform((code) => code.trim().toUpperCase() || null),
})

export type PriceFormInput = z.input<typeof priceSchema>
export type PriceFormData = z.output<typeof priceSchema>

export function toOptionalPrice(value: unknown): number | null {
  return value === "" || value === null || value === undefined ? null : Number(value)
}
