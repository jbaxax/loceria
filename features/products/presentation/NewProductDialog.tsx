"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { useAddProduct } from "../application/useAddProduct"
import { productKey } from "../domain/catalog"
import { newProductSchema, type NewProductFormData } from "./schemas/newProductSchema"
import { toOptionalPrice } from "./schemas/priceSchema"

interface Props {
  onClose: () => void
}

const INPUT_CLASS =
  "h-12 rounded-xl border border-gray-200 bg-white px-4 text-lg md:text-lg text-gray-900"

export function NewProductDialog({ onClose }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<NewProductFormData>({
    resolver: zodResolver(newProductSchema),
    defaultValues: { name: "", minPrice: null },
  })
  const { mutate, isPending } = useAddProduct()

  const onSubmit = (data: NewProductFormData) =>
    mutate({ ...data, key: productKey(data.name) }, { onSuccess: onClose })

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="mx-auto max-w-sm rounded-2xl bg-[#FAF8F5] p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">Nuevo producto</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 flex flex-col gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-600">
            Nombre
            <Input
              {...register("name")}
              placeholder="ej. Olla de barro grande"
              autoComplete="off"
              className={INPUT_CLASS}
            />
            {errors.name && <span className="text-sm text-red-500">Escribe el nombre del producto</span>}
          </label>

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

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-2xl bg-[#C04422] py-4 text-base font-semibold text-white disabled:opacity-60"
          >
            {isPending ? "Agregando..." : "Agregar producto"}
          </button>
          <button type="button" onClick={onClose} className="text-sm text-gray-500">
            Cancelar
          </button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
