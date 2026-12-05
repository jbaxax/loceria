"use client"

import { displayCode, searchProducts } from "../domain/catalog"
import type { Product } from "../domain/types"

interface Props {
  products: Product[]
  query: string
  onSelect: (product: Product) => void
}

export function ProductSuggestions({ products, query, onSelect }: Props) {
  const matches = searchProducts(products, query)
  if (matches.length === 0) return null

  return (
    <ul className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {matches.map((product) => (
        <li key={product.id} className="border-b border-gray-100 last:border-b-0">
          <button
            type="button"
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => onSelect(product)}
            className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left active:bg-gray-50"
          >
            <span className="flex flex-col">
              <span className="text-base font-medium text-gray-900">{product.name}</span>
              <span className="text-sm text-gray-500">{displayCode(product)}</span>
            </span>
            <span className="flex shrink-0 flex-col items-end">
              <span className="text-base font-bold text-[#C04422]">S/ {product.price.toFixed(2)}</span>
              {product.minPrice !== null && (
                <span className="text-sm text-gray-500">mín. S/ {product.minPrice.toFixed(2)}</span>
              )}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
