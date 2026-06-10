export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text
  return text.slice(0, length) + '...'
}

export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING: '#FBBF24',
  CONFIRMED: '#3B82F6',
  PACKED: '#8B5CF6',
  SHIPPED: '#10B981',
  DELIVERED: '#34A853',
  CANCELLED: '#EF4444',
}

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const COLORS = ['Black', 'White', 'Blue', 'Red', 'Green', 'Pink', 'Gold', 'Ivory', 'Beige', 'Navy', 'Maroon', 'Teal']
