import { useQuery } from "@tanstack/react-query"
import { fetchProducts } from "../infrastructure/productService"
import type { Product } from "../domain/types"

export function useProducts(): Product[] {
  const { data = [] } = useQuery({
    queryKey: ["productos"],
    queryFn: fetchProducts,
    retry: false,
  })
  return data
}
