import { describe, expect, it } from "vitest"
import { toInsertRows } from "./venta.adapter"

describe("toInsertRows", () => {
  it("stores every item with the given puesto id", () => {
    const item = { producto: "Plato", precio_unitario: 5, cantidad: 2 }

    expect(toInsertRows([item], "p1")).toEqual([{ puesto_id: "p1", ...item }])
  })
})
