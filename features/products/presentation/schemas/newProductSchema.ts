import { z } from "zod"
import { collapseSpaces, isRealName } from "../../domain/catalog"

export const newProductSchema = z.object({
  name: z.string().transform(collapseSpaces).refine(isRealName),
  price: z.number().positive(),
  minPrice: z.number().positive().nullable(),
})

export type NewProductFormData = z.infer<typeof newProductSchema>
