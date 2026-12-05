import { describe, expect, it } from "vitest"
import { ventaSchema } from "./venta.schema"

const sale = (producto: string, precio_unitario = 5) => ({
  items: [{ producto, precio_unitario, cantidad: 1 }],
})

describe("ventaSchema", () => {
  it("names a sale without product Varios", () => {
    expect(ventaSchema.parse(sale("")).items[0].producto).toBe("Varios")
    expect(ventaSchema.parse(sale("   ")).items[0].producto).toBe("Varios")
  })

  it("keeps a typed product name", () => {
    expect(ventaSchema.parse(sale("Olla")).items[0].producto).toBe("Olla")
  })

  it("still requires a price above zero", () => {
    expect(ventaSchema.safeParse(sale("", NaN)).success).toBe(false)
    expect(ventaSchema.safeParse(sale("", 0)).success).toBe(false)
  })
})
