import { describe, expect, it } from "vitest"
import { newProductSchema } from "./newProductSchema"

const input = (name: string, price = 20) => ({ name, price, minPrice: null })

describe("newProductSchema", () => {
  it("cleans the name before validating it", () => {
    expect(newProductSchema.parse(input("  Olla   grande ")).name).toBe("Olla grande")
  })

  it("rejects empty, generic and digit-only names", () => {
    for (const name of ["   ", "Varios", "otros", "105"]) {
      expect(newProductSchema.safeParse(input(name)).success).toBe(false)
    }
  })

  it("requires a price above zero", () => {
    expect(newProductSchema.safeParse(input("Olla", 0)).success).toBe(false)
  })
})
