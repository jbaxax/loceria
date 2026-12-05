import { useQuery } from "@tanstack/react-query"
import { fetchProveedoresConSaldo } from "../services/proveedores.service"

export function useProveedores() {
  return useQuery({
    queryKey: ["proveedores"],
    queryFn: fetchProveedoresConSaldo,
  })
}
