export type SpiceLevel = 0 | 1 | 2 | 3

export interface PriceVariant {
  label: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  price: number | PriceVariant[]
  description: string
  categoryId: string
  isVeg: boolean
  spiceLevel: SpiceLevel
  isPopular?: boolean
  isChefRecommendation?: boolean
}

export interface MenuCategory {
  id: string
  name: string
  description: string
  icon: string
}
