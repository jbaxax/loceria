import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query"
import { toast } from "sonner"
import { insertProduct } from "../infrastructure/productService"
import type { ManualProduct } from "../domain/types"

export function useAddProduct(): UseMutationResult<void, Error, ManualProduct> {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: insertProduct,
    onSuccess: () => {
      toast.success("Producto agregado")
      queryClient.invalidateQueries({ queryKey: ["productos"] })
    },
    onError: (error: Error) => {
      toast.error(`Error al agregar: ${error.message}`)
    },
  })
}
