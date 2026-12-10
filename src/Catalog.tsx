import { ArrowRight, Plus, SlidersHorizontal } from 'lucide-react'
import { categories, materials, money, products, type Product } from './products'
import { FavoriteButton, Photo } from './ui'
import type { Shop } from './shop'

export type Filters = {
  category: string; material: string; finish: string; price: string; size: string; available: boolean; query: string; order: string
}
export const emptyFilters: Filters = { category: '', material: '', finish: '', price: '', size: '', available: false, query: '', order: '' }
const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('es-CL')

export function resultsFor(filters: Filters) {
  const words = normalize(filters.query).trim().split(/\s+/)
  const [min, max] = filters.price ? filters.price.split('-').map(Number) : [0, Infinity]
  return products.filter(product => {
    const searchable = normalize([product.name, product.category, product.material, product.description, ...product.variants.map(variant => variant.finish)].join(' '))
    return words.every(word => searchable.includes(word)) &&
      (!filters.category || product.category === filters.category) &&
      (!filters.material || product.material === filters.material) &&
      product.price >= min && product.price < max &&
      product.variants.some(variant => (!filters.finish || variant.finish === filters.finish) &&
        (!filters.size || variant.size === filters.size) && (!filters.available || variant.stock > 0))
  }).sort((a, b) => {
    if (filters.order === 'asc') return a.price - b.price
    if (filters.order === 'desc') return b.price - a.price
    if (filters.order === 'new') return Number(b.newest) - Number(a.newest)
    return Number(b.featured) - Number(a.featured)
  })
}

export function FilterFields({ filters, change, clear }: {
  filters: Filters; change: (filters: Filters) => void; clear: () => void
}) {
  const fields = [
    { key: 'category', label: 'Categoría', options: categories.map(({ name }) => [name, name]) },
    { key: 'material', label: 'Material', options: materials.map(material => [material, material]) },
    { key: 'finish', label: 'Acabado', options: [['Dorado', 'Dorado'], ['Plateado', 'Plateado']] },
    { key: 'price', label: 'Precio', options: [['0-25000', 'Menos de $25.000'], ['25000-35000', '$25.000 a $34.999'], ['35000-Infinity', 'Desde $35.000']] },
    { key: 'size', label: 'Talla de anillo', options: ['12','14','16','18'].map(size => [size, size]) },
  ] as const

  return <div className="filter-fields">
    {fields.map(({ key, label, options }) => <label key={key}>{label}
      <select value={filters[key]} onChange={event => change({ ...filters, [key]: event.target.value })}>
        <option value="">Todas las opciones</option>
        {options.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
      </select>
    </label>)}
    <label className="check"><input type="checkbox" checked={filters.available} onChange={event => change({ ...filters, available: event.target.checked })} /> Solo disponibles</label>
    <button className="text-button" onClick={clear}>Limpiar todos los filtros</button>
  </div>
}

export type ProductActions = { shop: Shop; detail: (product: Product) => void; quickAdd: (product: Product) => void }

export function ProductCard({ product, shop, detail, quickAdd }: ProductActions & { product: Product }) {
  const inStock = product.variants.some(variant => variant.stock > 0)
  return <article className="product-card">
    <div className="product-frame">
      <button className="product-photo" aria-label={`Ver ${product.name}`} onClick={() => detail(product)}>
        <Photo name={product.photos[0]} alt={`${product.name}, imagen ilustrativa`} />
        {product.photos[1] && <Photo className="alternate" name={product.photos[1]} alt="" />}
      </button>
      <FavoriteButton product={product} active={shop.favorites.includes(product.id)} toggle={() => shop.toggleFavorite(product.id)} />
      {!inStock && <span className="sold-out">Agotado</span>}
    </div>
    <div className="product-info">
      <div><button className="product-name" onClick={() => detail(product)}>{product.name}</button><p>{money(product.price)}</p></div>
      {inStock && <button className="icon-button quick-add" aria-label={`Agregar ${product.name} a la bolsa`} onClick={() => quickAdd(product)}><Plus /></button>}
    </div>
  </article>
}

export function ProductGrid({ items, ...actions }: ProductActions & { items: Product[] }) {
  return <div className="product-grid">{items.map(product => <ProductCard key={product.id} product={product} {...actions} />)}</div>
}

export function Catalog({ filters, change, active, showAll, showFilters, actions }: {
  filters: Filters; change: (filters: Filters) => void; active: boolean; showAll: () => void; showFilters: () => void; actions: ProductActions
}) {
  const results = active ? resultsFor(filters) : products.filter(product => product.featured)
  return <section id="catalogo" className="section shell catalog" aria-labelledby="catalog-title">
    <div className="section-head">
      <h2 id="catalog-title">{active ? filters.category || 'Explorar joyas' : 'Joyas destacadas'}</h2>
      {!active && <button className="text-button link-arrow" onClick={showAll}>Ver todas las joyas <ArrowRight /></button>}
    </div>
    {active && <>
      <div className="catalog-controls">
        <button className="button button-outline filter-trigger" onClick={showFilters}><SlidersHorizontal /> Filtros</button>
        <label className="catalog-search">Buscar joyas<input type="search" value={filters.query} onChange={event => change({ ...filters, query: event.target.value })} placeholder="Ej. collar, perla" /></label>
        <label className="sort">Ordenar por<select value={filters.order} onChange={event => change({ ...filters, order: event.target.value })}>
          <option value="">Destacados</option><option value="new">Novedades</option><option value="asc">Menor precio</option><option value="desc">Mayor precio</option>
        </select></label>
      </div>
      <div className="desktop-filters"><FilterFields filters={filters} change={change} clear={() => change(emptyFilters)} /></div>
      <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'joya' : 'joyas'}</p>
    </>}
    {results.length ? <ProductGrid items={results} {...actions} /> : <div className="empty"><p>No encontramos joyas con estos filtros.</p><button className="button button-outline" onClick={() => change(emptyFilters)}>Limpiar filtros</button></div>}
  </section>
}
