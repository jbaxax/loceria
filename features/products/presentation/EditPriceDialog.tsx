"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useProducts } from "../application/useProducts"
import { isCodeTaken, toOwnCode } from "../domain/catalog"
import { useUpdatePrices } from "../application/useUpdatePrices"
import { priceSchema, toOptionalPrice, type PriceFormData, type PriceFormInput } from "./schemas/priceSchema"
import type { Product } from "../domain/types"

interface Props {
  product: Product
  onClose: () => void
}

const INPUT_CLASS =
  "h-12 rounded-xl border border-gray-200 bg-white px-4 text-lg md:text-lg text-gray-900"

export function EditPriceDialog({ product, onClose }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<PriceFormInput, unknown, PriceFormData>({
    resolver: zodResolver(priceSchema),
    defaultValues: {
      price: product.price,
      minPrice: product.minPrice,
      code: product.code ?? String(product.number),
    },
  })
  const { mutate, isPending } = useUpdatePrices()

  const { products } = useProducts()

  const onSubmit = (data: PriceFormData) => {
    const code = toOwnCode(data.code, product.number)
    if (code && isCodeTaken(products, product.id, code)) {
      toast.error("Ese código ya lo usa otro producto")
      return
    }
    mutate({ id: product.id, ...data, code }, { onSuccess: onClose })
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="mx-auto max-w-sm rounded-2xl bg-[#FAF8F5] p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">{product.name}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-600">
            Precio normal (S/)
            <Input
              {...register("price", { valueAsNumber: true })}
              type="number"
              step="0.01"
              inputMode="decimal"
              className={INPUT_CLASS}
            />
            {errors.price && <span className="text-sm text-red-500">Escribe un precio mayor a 0</span>}
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-600">
            Precio mínimo (opcional)
            <Input
              {...register("minPrice", { setValueAs: toOptionalPrice })}
              type="number"
              step="0.01"
              inputMode="decimal"
              className={INPUT_CLASS}
            />
            {errors.minPrice && <span className="text-sm text-red-500">Déjalo vacío o mayor a 0</span>}
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-600">
            Código (puedes cambiarlo)
            <Input
              {...register("code")}
              placeholder={String(product.number)}
              autoComplete="off"
              className={INPUT_CLASS}
            />
          </label>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-2xl bg-[#C04422] py-4 text-base font-semibold text-white disabled:opacity-60"
          >
            {isPending ? "Guardando..." : "Guardar"}
          </button>
          <button type="button" onClick={onClose} className="text-sm text-gray-500">
            Cancelar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
