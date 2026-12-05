import { useQueryClient } from "@tanstack/react-query"
import { newProductsFromSale } from "../domain/catalog"
import type { SoldItem } from "../domain/types"
import { insertMissingProducts } from "../infrastructure/productService"

export function useRememberProducts(): (items: SoldItem[]) => void {
  const queryClient = useQueryClient()

  return (items) => {
    insertMissingProducts(newProductsFromSale(items))
      .then(() => queryClient.invalidateQueries({ queryKey: ["productos"] }))
      .catch((error: unknown) => console.warn("Catalog not updated", error))
  }
}
