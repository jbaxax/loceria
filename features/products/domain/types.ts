export type Product = {
  id: string
  name: string
  price: number
  minPrice: number | null
}

export type NewProduct = {
  key: string
  name: string
  price: number
}

export type SoldItem = {
  name: string
  price: number
}

export type PriceUpdate = {
  id: string
  price: number
  minPrice: number | null
}
