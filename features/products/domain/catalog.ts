import type { NewProduct, Product, SoldItem } from "./types"

const GENERIC_KEYS = new Set(["varios", "otros"])

function collapseSpaces(text: string): string {
  return text.trim().replace(/\s+/g, " ")
}

export function productKey(name: string): string {
  return collapseSpaces(name.normalize("NFD").replace(/[̀-ͯ]/g, "")).toLowerCase()
}

export function searchProducts(products: Product[], query: string, limit = 5): Product[] {
  const needle = productKey(query)
  if (!needle) return []

  const rank = (product: Product): number => (productKey(product.name).startsWith(needle) ? 0 : 1)

  return products
    .filter((product) => productKey(product.name).includes(needle))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
    .slice(0, limit)
}

export function newProductsFromSale(items: SoldItem[]): NewProduct[] {
  const byKey = new Map<string, NewProduct>()

  for (const item of items) {
    const key = productKey(item.name)
    if (key && !GENERIC_KEYS.has(key) && !byKey.has(key)) {
      byKey.set(key, { key, name: collapseSpaces(item.name), price: item.price })
    }
  }

  return Array.from(byKey.values())
}

export function filterProducts(products: Product[], query: string): Product[] {
  return productKey(query) ? searchProducts(products, query, products.length) : products
}
