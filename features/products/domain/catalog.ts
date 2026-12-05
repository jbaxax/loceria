import type { NewProduct, Product, SoldItem } from "./types"

const GENERIC_KEYS = new Set(["varios", "otros"])

export function collapseSpaces(text: string): string {
  return text.trim().replace(/\s+/g, " ")
}

export function productKey(name: string): string {
  return collapseSpaces(name.normalize("NFD").replace(/[̀-ͯ]/g, "")).toLowerCase()
}

function codeKeys(product: Product): string[] {
  const keys = [String(product.number)]
  if (product.code) keys.push(productKey(product.code))
  return keys
}

function matchRank(product: Product, needle: string): number | null {
  if (codeKeys(product).includes(needle)) return 0
  const name = productKey(product.name)
  if (name.startsWith(needle)) return 1
  return name.includes(needle) ? 2 : null
}

export function searchProducts(products: Product[], query: string, limit = 5): Product[] {
  const needle = productKey(query)
  if (!needle) return []

  return products
    .flatMap((product) => {
      const rank = matchRank(product, needle)
      return rank === null ? [] : [{ product, rank }]
    })
    .sort((a, b) => a.rank - b.rank || a.product.name.localeCompare(b.product.name))
    .slice(0, limit)
    .map(({ product }) => product)
}

export function resolveProductName(products: Product[], typed: string): string {
  const needle = productKey(typed)
  if (products.some((product) => productKey(product.name) === needle)) return typed
  const match =
    products.find((product) => product.code !== null && productKey(product.code) === needle) ??
    products.find((product) => String(product.number) === needle)
  return match?.name ?? typed
}

export function toOwnCode(code: string | null, number: number): string | null {
  return code === null || code === String(number) ? null : code
}

export function isCodeTaken(products: Product[], productId: string, code: string): boolean {
  const needle = productKey(code)
  return products.some((product) => product.id !== productId && codeKeys(product).includes(needle))
}

export function displayCode(product: Product): string {
  return product.code ?? `#${product.number}`
}

export function isRealName(name: string): boolean {
  const key = productKey(name)
  return key !== "" && !GENERIC_KEYS.has(key) && !/^\d+$/.test(key)
}

export function newProductsFromSale(items: SoldItem[]): NewProduct[] {
  const byKey = new Map<string, NewProduct>()

  for (const item of items) {
    const key = productKey(item.name)
    if (isRealName(item.name) && !byKey.has(key)) {
      byKey.set(key, { key, name: collapseSpaces(item.name), price: item.price })
    }
  }

  return Array.from(byKey.values())
}

export function filterProducts(products: Product[], query: string): Product[] {
  return productKey(query) ? searchProducts(products, query, products.length) : products
}
