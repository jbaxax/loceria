import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { insertProveedor } from "../services/proveedores.service"

export function useAgregarProveedor() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (nombre: string) => insertProveedor(nombre),
    onSuccess: () => {
      toast.success("Proveedor agregado")
      queryClient.invalidateQueries({ queryKey: ["proveedores"] })
    },
    onError: (err: Error) => {
      toast.error(`Error: ${err.message}`)
    },
  })
}
