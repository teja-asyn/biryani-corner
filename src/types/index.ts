export type { MenuItem, MenuCategory, PriceVariant, SpiceLevel } from './menu'

export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
  rating: number
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Award {
  id: string
  title: string
  year: string
  description: string
}
