import { useQuery } from "@tanstack/react-query"
import { fetchProducts } from "../infrastructure/productService"
import type { Product } from "../domain/types"

type ProductsState = {
  products: Product[]
  isLoading: boolean
  isError: boolean
}

export function useProducts(): ProductsState {
  const { data = [], isLoading, isError } = useQuery({
    queryKey: ["productos"],
    queryFn: fetchProducts,
    retry: false,
  })
  return { products: data, isLoading, isError }
}
