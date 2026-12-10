import { ArrowRight, Minus, Plus, Search, Trash2, ZoomIn } from 'lucide-react'
import { useState } from 'react'
import { ProductGrid, resultsFor, emptyFilters, type ProductActions } from './Catalog'
import { whatsappUrl } from './config'
import { money, products, variantLabel, type Product, type Variant } from './products'
import { formatOrder, lineKey, type Shop } from './shop'
import { FavoriteButton, Modal, Photo } from './ui'

export function SearchPanel({ actions, showAll }: { actions: ProductActions; showAll: (query: string) => void }) {
  const [query, setQuery] = useState('')
  const results = query.trim() ? resultsFor({ ...emptyFilters, query }) : []
  return <div className="panel-content">
    <form className="search-form" role="search" onSubmit={event => { event.preventDefault(); showAll(query) }}>
      <label>Buscar por nombre, material o tipo de joya<input type="search" autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Ej. aros, perla, Éclat" /></label>
      <button className="icon-button" type="submit" aria-label="Ver resultados"><Search /></button>
    </form>
    {query.trim() && <p aria-live="polite">{results.length ? `${results.length} coincidencias` : 'No encontramos joyas con esa búsqueda.'}</p>}
    {results.length > 0 && <>
      <ProductGrid items={results.slice(0, 4)} {...actions} />
      <button className="text-button link-arrow panel-link" onClick={() => showAll(query)}>Ver todos los resultados <ArrowRight /></button>
    </>}
  </div>
}

export function FavoritesPanel({ actions, browse }: { actions: ProductActions; browse: () => void }) {
  const items = products.filter(product => actions.shop.favorites.includes(product.id))
  return <div className="panel-content">
    {items.length ? <ProductGrid items={items} {...actions} /> :
      <div className="empty"><p>Aún no tienes joyas favoritas.</p><button className="button button-dark" onClick={browse}>Explorar joyas</button></div>}
  </div>
}

export function Quantity({ value, set, max, min = 1, label }: { value: number; set: (n: number) => void; max: number; min?: number; label: string }) {
  return <div className="quantity" role="group" aria-label={label}>
    <button className="icon-button" aria-label={`Reducir ${label.toLowerCase()}`} disabled={value <= min} onClick={() => set(value - 1)}><Minus /></button>
    <output aria-label={label}>{value}</output>
    <button className="icon-button" aria-label={`Aumentar ${label.toLowerCase()}`} disabled={value >= max} onClick={() => set(value + 1)}><Plus /></button>
  </div>
}

export function CartPanel({ shop, close, browse, notice }: { shop: Shop; close: () => void; browse: () => void; notice: (message: string) => void }) {
  const [showOrder, setShowOrder] = useState(false)
  const message = formatOrder(shop.items)

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(message)
      notice('Resumen del pedido copiado.')
    } catch {
      const field = document.getElementById('order-summary') as HTMLTextAreaElement | null
      field?.focus()
      field?.select()
      notice('Seleccionamos el resumen para que puedas copiarlo.')
    }
  }

  if (!shop.count) return <div className="empty panel-content"><p>Tu bolsa está vacía.</p><button className="button button-dark" onClick={browse}>Explorar joyas</button></div>
  return <>
    <ul className="cart-lines panel-content">
      {shop.items.map(line => {
        const { product, variant, quantity } = line
        return <li key={lineKey(line)}>
          <Photo name={product.photos[0]} alt={product.name} />
          <div>
            <h3>{product.name}</h3><p>{variantLabel(variant)}</p><p>{money(product.price)} c/u</p>
            <Quantity value={quantity} max={variant.stock} label={`Cantidad de ${product.name}, ${variantLabel(variant)}`} set={n => shop.setQuantity(product, variant, n)} />
          </div>
          <div className="line-total"><strong aria-label={`Subtotal: ${money(product.price * quantity)}`}>{money(product.price * quantity)}</strong>
            <button className="icon-button" aria-label={`Eliminar ${product.name}, ${variantLabel(variant)}`} onClick={() => shop.setQuantity(product, variant, 0)}><Trash2 /></button>
          </div>
        </li>
      })}
    </ul>
    <div className="cart-footer">
      <div className="total"><span>Total de la compra</span><strong>{money(shop.total)}</strong></div>
      <p>Despacho por confirmar.</p>
      {whatsappUrl ? <a className="button button-dark" href={`${whatsappUrl}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">Realizar pedido por WhatsApp</a> :
        <button className="button button-dark" onClick={() => setShowOrder(true)}>Preparar pedido</button>}
      {showOrder && !whatsappUrl && <>
        <label htmlFor="order-summary">Resumen del pedido</label>
        <textarea id="order-summary" value={message} readOnly rows={6} />
        <button className="button button-outline" onClick={copyOrder}>Copiar resumen</button>
        <p className="small">El número de WhatsApp está pendiente de configuración.</p>
      </>}
      <button className="text-button" onClick={close}>Continuar comprando</button>
    </div>
  </>
}

export function Detail({ product, actions, add, close, message }: {
  product: Product; actions: ProductActions; add: (product: Product, variant: Variant, quantity: number) => void; close: () => void; message: string
}) {
  const [selected, setSelected] = useState(product.variants.find(variant => variant.stock > 0) ?? product.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [photo, setPhoto] = useState(0)
  const [zoom, setZoom] = useState(false)
  const { shop } = actions
  const remaining = selected.stock - shop.quantity(product, selected)
  const finishes = [...new Set(product.variants.map(variant => variant.finish))]
  const options = product.variants.filter(variant => variant.finish === selected.finish)
  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 4)

  function choose(variant: Variant) {
    setSelected(variant)
    setQuantity(1)
  }

  return <Modal title={product.name} kind="detail" onClose={close}>
    <div className="detail-layout">
      <div className="detail-gallery">
        <button className="detail-image" aria-label="Ampliar imagen" onClick={() => setZoom(true)}>
          <Photo name={product.photos[photo]} alt={`${product.name}, vista ${photo + 1}`} /><ZoomIn />
        </button>
        {product.photos.length > 1 && <div className="thumbnails">
          {product.photos.map((name, index) => <button key={name} aria-label={`Ver imagen ${index + 1}`} aria-pressed={photo === index} onClick={() => setPhoto(index)}><Photo name={name} alt="" /></button>)}
        </div>}
        <p className="small">Imágenes ilustrativas del catálogo demo.</p>
      </div>
      <div className="detail-info">
        <span>{product.category}</span>
        <p className="detail-price">{money(product.price)}</p>
        <p>{product.description}</p>
        <dl><div><dt>Material</dt><dd>{product.material}</dd></div><div><dt>Medidas</dt><dd>{product.dimensions}</dd></div></dl>
        <div className="variant-fields">
          <label>Acabado<select value={selected.finish} onChange={event => {
            const matching = product.variants.filter(variant => variant.finish === event.target.value)
            choose(matching.find(variant => variant.size === selected.size) ?? matching[0])
          }}>{finishes.map(finish => <option key={finish}>{finish}</option>)}</select></label>
          {product.category === 'Anillos' && <label>Talla<select value={selected.id} onChange={event => choose(options.find(option => option.id === event.target.value)!)}>
            {options.map(option => <option key={option.id} value={option.id}>{option.size}{!option.stock ? ' · Agotado' : ''}</option>)}
          </select></label>}
        </div>
        <p className="availability" aria-live="polite">{selected.stock ? `Disponibles: ${selected.stock} · En tu bolsa: ${selected.stock - remaining}` : 'Variante agotada'}</p>
        {remaining > 0 && <Quantity value={quantity} set={setQuantity} max={remaining} label="Cantidad" />}
        <div className="detail-actions">
          <button className="button button-dark" disabled={remaining < 1} onClick={() => { add(product, selected, quantity); setQuantity(1) }}>Agregar a la bolsa</button>
          <FavoriteButton product={product} active={shop.favorites.includes(product.id)} toggle={() => shop.toggleFavorite(product.id)} />
        </div>
        <details><summary>Cuidados</summary><p>Limpia con un paño suave y guarda cada pieza por separado. Evita el contacto directo con perfumes y humedad.</p></details>
        {product.category === 'Anillos' && <details><summary>Guía de tallas de anillos</summary><p>Mide el diámetro interior de un anillo que te quede bien. Referencia orientativa de la demo: talla 12 ≈ 16,6 mm, 14 ≈ 17,2 mm, 16 ≈ 17,8 mm, 18 ≈ 18,5 mm.</p></details>}
      </div>
    </div>
    <section className="related"><h3>También te puede gustar</h3><ProductGrid items={related} {...actions} /></section>
    <p className={message ? 'toast in-modal' : 'visually-hidden'} role="status">{message}</p>
    {zoom && <Modal title={`Imagen ampliada de ${product.name}`} kind="zoom" onClose={() => setZoom(false)}><Photo name={product.photos[photo]} alt={product.name} /></Modal>}
  </Modal>
}
