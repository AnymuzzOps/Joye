import { useEffect, useState } from 'react'
import { brandName } from './config'
import { byId, money, variantLabel, type Product, type Variant } from './products'

export type CartLine = { productId: string; variantId: string; quantity: number }
export type OrderLine = CartLine & { product: Product; variant: Variant }

export const lineKey = (line: CartLine) => `${line.productId}/${line.variantId}`

function stored(key: string): unknown[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function savedCart(key: string): CartLine[] {
  const lines = new Map<string, CartLine>()
  for (const entry of stored(key)) {
    if (!entry || typeof entry !== 'object') continue
    const { productId, variantId, quantity } = entry as CartLine
    const variant = byId.get(productId)?.variants.find(item => item.id === variantId)
    if (variant && variant.stock && Number.isSafeInteger(quantity) && quantity > 0) {
      const line = { productId, variantId, quantity: Math.min(quantity, variant.stock) }
      lines.set(lineKey(line), line)
    }
  }
  return [...lines.values()]
}

function useLocalSelection<T>(key: string, read: (key: string) => T[]) {
  const [value, setValue] = useState(() => read(key))
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) setValue(read(key))
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [key, read])

  function save(next: T[]) {
    setValue(next)
    try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* Session state remains usable. */ }
  }
  return [value, save] as const
}

const savedFavorites = (key: string) => [...new Set(stored(key).filter((id): id is string => typeof id === 'string' && byId.has(id)))]

export function useShop() {
  const [cart, saveCart] = useLocalSelection('aurea.cart.v1', savedCart)
  const [favorites, saveFavorites] = useLocalSelection('aurea.favorites.v1', savedFavorites)
  const items = cart.flatMap((line): OrderLine[] => {
    const product = byId.get(line.productId)
    const variant = product?.variants.find(option => option.id === line.variantId)
    return product && variant ? [{ ...line, product, variant }] : []
  })

  function quantity(product: Product, variant: Variant) {
    return cart.find(line => line.productId === product.id && line.variantId === variant.id)?.quantity ?? 0
  }

  function setQuantity(product: Product, variant: Variant, count: number) {
    if (!Number.isSafeInteger(count) || count < 0 || count > variant.stock) return false
    const line = { productId: product.id, variantId: variant.id, quantity: count }
    const existingIndex = cart.findIndex(item => lineKey(item) === lineKey(line))
    const next = [...cart]
    if (existingIndex < 0 && count) next.push(line)
    else if (existingIndex >= 0 && count) next[existingIndex] = line
    else if (existingIndex >= 0) next.splice(existingIndex, 1)
    saveCart(next)
    return true
  }

  function toggleFavorite(id: string) {
    saveFavorites(favorites.includes(id) ? favorites.filter(item => item !== id) : [...favorites, id])
  }

  return {
    items, favorites, toggleFavorite, quantity, setQuantity,
    count: items.reduce((sum, line) => sum + line.quantity, 0),
    total: items.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
  }
}

export type Shop = ReturnType<typeof useShop>

export function formatOrder(items: OrderLine[]) {
  return [
    `Hola, ${brandName}. Quisiera realizar el siguiente pedido:`,
    '',
    ...items.map(({ product, variant, quantity }) => `• ${product.name} — ${variantLabel(variant)} · ${quantity} × ${money(product.price)} = ${money(product.price * quantity)}`),
    '',
    `Total de productos: ${items.reduce((sum, line) => sum + line.quantity, 0)}`,
    `Total del pedido: ${money(items.reduce((sum, line) => sum + line.quantity * line.product.price, 0))} CLP`,
    '¿Podrían confirmar la disponibilidad y las opciones y el costo de despacho?',
  ].join('\n')
}
