import { describe, expect, it } from "vitest"
import { toResumenDia } from "./resumen.adapter"

const row = (id: string, total: string) => ({
  id,
  producto: "Plato",
  cantidad: 1,
  precio_unitario: total,
  total,
})

describe("toResumenDia", () => {
  it("sums every sale into one total, count and list", () => {
    const resumen = toResumenDia([row("a", "10.50"), row("b", "4.50")])

    expect(resumen.totalGeneral).toBe(15)
    expect(resumen.cantidadVentas).toBe(2)
    expect(resumen.items.map((item) => item.id)).toEqual(["a", "b"])
  })

  it("returns an empty summary for a day without sales", () => {
    expect(toResumenDia([])).toEqual({ totalGeneral: 0, cantidadVentas: 0, items: [] })
  })
})
