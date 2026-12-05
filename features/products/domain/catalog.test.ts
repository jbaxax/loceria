import { describe, expect, it } from "vitest"
import { filterProducts, newProductsFromSale, productKey, searchProducts } from "./catalog"

const product = (name: string) => ({ id: name, name, price: 10, minPrice: null, number: 101, code: null })

describe("productKey", () => {
  it("ignores accents, case and extra spaces", () => {
    expect(productKey("  Olla  de BARRÓ ")).toBe("olla de barro")
  })
})

describe("searchProducts", () => {
  const products = [product("Tapa de olla"), product("Ollá grande"), product("Espejo")]

  it("matches without accents and ranks names that start with the query first", () => {
    expect(searchProducts(products, "olla").map((p) => p.name)).toEqual([
      "Ollá grande",
      "Tapa de olla",
    ])
  })

  it("returns nothing for a blank query", () => {
    expect(searchProducts(products, "  ")).toEqual([])
  })

  it("limits the number of results", () => {
    expect(searchProducts(products, "a", 1)).toHaveLength(1)
  })
})

describe("newProductsFromSale", () => {
  it("creates one product per name, keeping the first price", () => {
    const sale = [
      { name: " Olla ", price: 60 },
      { name: "olla", price: 40 },
    ]

    expect(newProductsFromSale(sale)).toEqual([{ key: "olla", name: "Olla", price: 60 }])
  })

  it("never turns a generic name into a product", () => {
    const sale = [
      { name: "Varios", price: 5 },
      { name: " OTROS ", price: 8 },
    ]

    expect(newProductsFromSale(sale)).toEqual([])
  })

  it("skips blank names", () => {
    expect(newProductsFromSale([{ name: "   ", price: 5 }])).toEqual([])
  })
})

describe("filterProducts", () => {
  const products = [product("Ollá grande"), product("Espejo")]

  it("returns every product for a blank query", () => {
    expect(filterProducts(products, " ")).toEqual(products)
  })

  it("filters ignoring accents and case", () => {
    expect(filterProducts(products, "OLLA").map((p) => p.name)).toEqual(["Ollá grande"])
  })
})
