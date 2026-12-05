import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import { insertVentas } from "../services/ventas.service"
import { useRememberProducts } from "@/features/products/application/useRememberProducts"
import type { VentaFormData } from "../schemas/venta.schema"

export function useRegistrarVenta() {
  const queryClient = useQueryClient()
  const rememberProducts = useRememberProducts()

  return useMutation({
    mutationFn: (data: VentaFormData) => insertVentas(data.items),
    onSuccess: (_result, data) => {
      rememberProducts(
        data.items.map((item) => ({ name: item.producto, price: item.precio_unitario })),
      )
      toast.success("Venta registrada")
      queryClient.invalidateQueries({ queryKey: ["ventas-hoy"] })
      queryClient.invalidateQueries({ queryKey: ["resumen-dia"] })
    },
    onError: (err: Error) => {
      toast.error(`Error al registrar: ${err.message}`)
    },
  })
}
