import { describe, expect, it } from "vitest"
import {
  displayCode,
  isCodeTaken,
  newProductsFromSale,
  resolveProductName,
  searchProducts,
  toOwnCode,
} from "./catalog"

const product = (name: string, number: number, code: string | null = null) => ({
  id: name,
  name,
  price: 10,
  minPrice: null,
  number,
  code,
})

const products = [product("Olla 105 litros", 101), product("Espejo", 105), product("Tina", 106, "T-1")]

describe("search by code", () => {
  it("puts the exact number before a name containing it", () => {
    expect(searchProducts(products, "105").map((p) => p.name)).toEqual(["Espejo", "Olla 105 litros"])
  })

  it("finds the own code ignoring case", () => {
    expect(searchProducts(products, "t-1")[0].name).toBe("Tina")
  })
})

describe("resolveProductName", () => {
  it("replaces an exact number or own code with the product name", () => {
    expect(resolveProductName(products, "105")).toBe("Espejo")
    expect(resolveProductName(products, " t-1 ")).toBe("Tina")
  })

  it("leaves any other text as typed", () => {
    expect(resolveProductName(products, "10")).toBe("10")
    expect(resolveProductName(products, "Balde")).toBe("Balde")
  })
})

describe("codes and the catalog", () => {
  it("never creates a product named only with digits", () => {
    expect(newProductsFromSale([{ name: "999", price: 5 }])).toEqual([])
  })

  it("shows the own code when set, otherwise the number", () => {
    expect(displayCode(products[2])).toBe("T-1")
    expect(displayCode(products[1])).toBe("#105")
  })
})

describe("own code", () => {
  it("stores nothing when the field keeps the automatic number or is empty", () => {
    expect(toOwnCode("105", 105)).toBeNull()
    expect(toOwnCode(null, 105)).toBeNull()
  })

  it("stores a different code", () => {
    expect(toOwnCode("T-9", 105)).toBe("T-9")
  })

  it("is taken when it matches the number or code of another product", () => {
    expect(isCodeTaken(products, "Olla 105 litros", "105")).toBe(true)
    expect(isCodeTaken(products, "Olla 105 litros", "t-1")).toBe(true)
    expect(isCodeTaken(products, "Espejo", "105")).toBe(false)
  })

  it("wins over another product's number", () => {
    const clash = [product("Primero", 200), product("Segundo", 201, "200")]

    expect(resolveProductName(clash, "200")).toBe("Segundo")
  })
})
