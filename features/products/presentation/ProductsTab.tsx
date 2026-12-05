"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { useProducts } from "../application/useProducts"
import { displayCode, filterProducts } from "../domain/catalog"
import { EditPriceDialog } from "./EditPriceDialog"
import { NewProductDialog } from "./NewProductDialog"
import type { Product } from "../domain/types"

function emptyMessage(isLoading: boolean, isError: boolean): string {
  if (isLoading) return "Cargando..."
  if (isError) return "No se pudo cargar el catálogo"
  return "No hay productos"
}

export function ProductsTab() {
  const { products, isLoading, isError } = useProducts()
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<Product | null>(null)
  const [adding, setAdding] = useState(false)
  const matches = filterProducts(products, query)

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="shrink-0 px-5 pt-5 pb-3">
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar producto o código"
          autoComplete="off"
          className="h-12 rounded-xl border border-gray-200 bg-white px-4 text-lg text-gray-900 md:text-lg"
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-3">
        {matches.length === 0 ? (
          <p className="py-10 text-center text-base text-gray-500">
            {emptyMessage(isLoading, isError)}
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {matches.map((product) => (
              <li key={product.id}>
                <button
                  type="button"
                  onClick={() => setSelected(product)}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-4 py-4 text-left shadow-sm"
                >
                  <span className="flex flex-col">
                    <span className="text-base font-semibold text-gray-800">
                      {product.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      {displayCode(product)}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end">
                    <span className="text-base font-bold text-[#C04422]">
                      S/ {product.price.toFixed(2)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {product.minPrice === null
                        ? "sin mínimo"
                        : `mín. S/ ${product.minPrice.toFixed(2)}`}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="shrink-0 border-t border-gray-100 px-5 py-3">
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="w-full rounded-2xl bg-[#C04422] py-4 text-lg font-semibold text-white active:opacity-80"
        >
          + Agregar producto
        </button>
      </div>

      {adding && <NewProductDialog onClose={() => setAdding(false)} />}
      {selected && (
        <EditPriceDialog product={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
