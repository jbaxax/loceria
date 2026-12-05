"use client"

import { useState } from "react"
import { useForm, useFieldArray, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { X } from "lucide-react"
import { ventaSchema, defaultItem, type VentaFormData } from "../schemas/venta.schema"
import { useRegistrarVenta } from "../hooks/use-registrar-venta"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { useProducts } from "@/features/products/application/useProducts"
import { ProductSuggestions } from "@/features/products/presentation/ProductSuggestions"
import type { Product } from "@/features/products/domain/types"
import { resolveProductName } from "@/features/products/domain/catalog"

interface Props {
  totalHoy: number
}

export function VenderTab({ totalHoy }: Props) {
  const { register, control, handleSubmit, reset, setValue, formState: { errors } } =
    useForm<VentaFormData>({
      resolver: zodResolver(ventaSchema),
      defaultValues: { items: [defaultItem()] },
    })

  const { fields, append, remove } = useFieldArray({ control, name: "items" })
  const watchedItems = useWatch({ control, name: "items" })
  const { products } = useProducts()
  const [activeRow, setActiveRow] = useState<number | null>(null)

  const selectProduct = (index: number, product: Product) => {
    setValue(`items.${index}.producto`, product.name, { shouldValidate: true })
    setValue(`items.${index}.precio_unitario`, product.price, { shouldValidate: true })
    setActiveRow(null)
  }

  const { mutate, isPending } = useRegistrarVenta()

  const onSubmit = (data: VentaFormData) => {
    const items = data.items.map((item) => ({
      ...item,
      producto: resolveProductName(products, item.producto),
    }))
    mutate({ items }, { onSuccess: () => reset({ items: [defaultItem()] }) })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-1 flex-col px-5 pt-5"
    >
      {/* Vendido hoy */}
      <div className="mb-5 flex items-center justify-between rounded-2xl bg-[#FDDDD0] px-4 py-3">
        <span className="text-sm font-medium text-[#C04422]">
          Vendido hoy
        </span>
        <span className="font-bold text-[#C04422]">S/ {totalHoy.toFixed(2)}</span>
      </div>

      {/* Item rows */}
      <div className="flex flex-col gap-2">
        {fields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-[1fr_4.5rem_2.5rem] gap-2">
            <div className="col-span-full flex flex-col gap-1">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-gray-400">
                Producto
              </span>
              <Input
                {...register(`items.${index}.producto`, { onBlur: () => setActiveRow(null) })}
                onFocus={() => setActiveRow(index)}
                onInput={() => setActiveRow(index)}
                placeholder="¿Qué vendiste? (vacío = Varios)"
                autoComplete="off"
                className={cn(
                  "h-12 rounded-xl border bg-white px-3 py-2.5 text-lg md:text-lg text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#C04422]/40 focus:ring-2 focus:ring-[#C04422]/15",
                  errors.items?.[index]?.producto ? "border-red-300" : "border-gray-200"
                )}
              />
              {activeRow === index && (
                <ProductSuggestions
                  products={products}
                  query={watchedItems?.[index]?.producto ?? ""}
                  onSelect={(product) => selectProduct(index, product)}
                />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-gray-400">
                Precio
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  S/
                </span>
                <Input
                  {...register(`items.${index}.precio_unitario`, { valueAsNumber: true })}
                  type="number"
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  className={cn(
                    "rounded-xl border bg-white py-2.5 pr-1.5 pl-9 text-lg md:text-lg text-gray-900 outline-none focus:border-[#C04422]/40 focus:ring-2 focus:ring-[#C04422]/15 h-12",
                    errors.items?.[index]?.precio_unitario ? "border-red-300" : "border-gray-200"
                  )}
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-gray-400">
                Cant.
              </span>
              <Input
                {...register(`items.${index}.cantidad`, { valueAsNumber: true })}
                type="number"
                min="1"
                placeholder="1"
                className={cn(
                  "rounded-xl border bg-white py-2.5 text-center text-lg md:text-lg text-gray-900 outline-none focus:border-[#C04422]/40 focus:ring-2 focus:ring-[#C04422]/15 h-12",
                  errors.items?.[index]?.cantidad ? "border-red-300" : "border-gray-200"
                )}
              />
            </div>
            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
              className="self-end flex h-12 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 disabled:opacity-30"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Add product */}
      <button
        type="button"
        onClick={() => append(defaultItem())}
        className="mt-3 w-full rounded-2xl border border-dashed border-gray-300 py-3.5 text-base text-gray-500 transition-colors hover:bg-gray-50"
      >
        + Agregar producto
      </button>

      <div className="flex-1" />

      {/* Submit */}
      <div className="py-5">
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-2xl bg-[#C04422] py-4 text-lg font-semibold text-white transition-opacity active:opacity-80 disabled:opacity-60"
        >
          {isPending ? "Registrando..." : "Registrar venta"}
        </button>
      </div>
    </form>
  )
}
