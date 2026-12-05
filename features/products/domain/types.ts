export type Product = {
  id: string
  name: string
  price: number
  minPrice: number | null
  number: number
  code: string | null
}

export type NewProduct = {
  key: string
  name: string
  price: number
}

export type ManualProduct = NewProduct & {
  minPrice: number | null
}

export type SoldItem = {
  name: string
  price: number
}

export type PriceUpdate = {
  id: string
  price: number
  minPrice: number | null
  code: string | null
}
