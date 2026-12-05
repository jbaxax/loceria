import { describe, expect, it } from "vitest"
import { productRowSchema } from "./productSchemas"

describe("productRowSchema", () => {
  it("maps a database row and keeps a missing minimum price as null", () => {
    const row = { id: "1", nombre: "Olla", precio_normal: "60", precio_minimo: null }

    expect(productRowSchema.parse(row)).toEqual({
      id: "1",
      name: "Olla",
      price: 60,
      minPrice: null,
    })
  })
})
