import type { MenuItem, PriceVariant } from '@/types'

export function formatPrice(price: number | PriceVariant[]): string {
  if (typeof price === 'number') {
    return `$${price.toFixed(2)}`
  }
  return price.map((v) => `${v.label} $${v.price.toFixed(2)}`).join(' · ')
}

export function getLowestPrice(price: number | PriceVariant[]): number {
  if (typeof price === 'number') return price
  return Math.min(...price.map((v) => v.price))
}

export function getSpiceLabel(level: number): string {
  const labels = ['Mild', 'Medium', 'Hot', 'Extra Hot']
  return labels[level] ?? 'Mild'
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id.replace('#', ''))
  if (el) {
    const offset = 80
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
