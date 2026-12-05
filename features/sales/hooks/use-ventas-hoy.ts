import { useQuery } from "@tanstack/react-query"
import { fetchTotalHoy } from "../services/ventas.service"

export function useVentasHoy() {
  return useQuery({
    queryKey: ["ventas-hoy"],
    queryFn: fetchTotalHoy,
  })
}
