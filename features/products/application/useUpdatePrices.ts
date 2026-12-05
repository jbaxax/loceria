import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query"
import { toast } from "sonner"
import { updatePrices } from "../infrastructure/productService"
import type { PriceUpdate } from "../domain/types"

export function useUpdatePrices(): UseMutationResult<void, Error, PriceUpdate> {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updatePrices,
    onSuccess: () => {
      toast.success("Precios guardados")
      queryClient.invalidateQueries({ queryKey: ["productos"] })
    },
    onError: (error: Error) => {
      toast.error(`Error al guardar: ${error.message}`)
    },
  })
}
