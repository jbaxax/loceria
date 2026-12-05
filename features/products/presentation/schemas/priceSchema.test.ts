import { describe, expect, it } from "vitest"
import { priceSchema, toOptionalPrice } from "./priceSchema"

describe("priceSchema", () => {
  it("accepts a normal price without a minimum", () => {
    expect(priceSchema.parse({ price: 60, minPrice: toOptionalPrice("") })).toEqual({
      price: 60,
      minPrice: null,
    })
  })

  it("accepts a minimum price", () => {
    expect(priceSchema.parse({ price: 60, minPrice: toOptionalPrice("50") }).minPrice).toBe(50)
  })

  it("rejects an empty normal price and a zero minimum", () => {
    expect(priceSchema.safeParse({ price: NaN, minPrice: null }).success).toBe(false)
    expect(priceSchema.safeParse({ price: 60, minPrice: 0 }).success).toBe(false)
  })
})
