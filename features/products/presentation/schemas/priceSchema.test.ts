import { describe, expect, it } from "vitest"
import { priceSchema, toOptionalPrice } from "./priceSchema"

describe("priceSchema", () => {
  it("accepts a normal price without a minimum", () => {
    expect(priceSchema.parse({ price: 60, minPrice: toOptionalPrice(""), code: "" })).toEqual({
      price: 60,
      minPrice: null,
      code: null,
    })
  })

  it("accepts a minimum price", () => {
    expect(priceSchema.parse({ price: 60, minPrice: toOptionalPrice("50"), code: "" }).minPrice).toBe(50)
  })

  it("rejects an empty normal price and a zero minimum", () => {
    expect(priceSchema.safeParse({ price: NaN, minPrice: null, code: "" }).success).toBe(false)
    expect(priceSchema.safeParse({ price: 60, minPrice: 0, code: "" }).success).toBe(false)
  })

  it("stores a trimmed uppercase own code", () => {
    expect(priceSchema.parse({ price: 60, minPrice: null, code: " t-1 " }).code).toBe("T-1")
  })
})
